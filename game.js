// Painted Ground: game state and rules (stage 1).
// Pure logic, no networking, so it can be tested on its own.
// Coordinates are normalised: the canvas is 0..1 on both axes.

const pc = require('polygon-clipping');

const CONFIG = {
	maxPerTeam: 6,          // hard cap on players per team
	turnMs: 8000,           // time each player has for their turn before it skips
	cooldownMs: 2000,       // team breath between shapes
	maxShapesPerTeam: 5,    // placing a 6th removes the team's oldest shape
	ringRadius: 0.2,        // build ring around the first point (about 12.5% of the canvas)
	minArea: 0.01,          // shapes under 1% of the canvas fizzle
	closeRadius: 0.065,     // how near the first point a tap must be to close the shape (players can also press Finish)
	minPointGap: 0.02,      // points closer than this to an existing point are rejected
	maxPoints: 12,          // after this the team has to close the shape

	// stage 2
	captureEnabled: true,   // Compete: covering more than captureThreshold of a rival shape flips it
	captureThreshold: 0.5,
	protectMs: 8000,        // new and just-captured shapes cannot be captured for this long
	touchEps: 0.008,        // shapes closer than this count as touching (they lock rhythmically)
	minGainDb: -12          // quietest a team can get relative to the team with most territory
};

// Colour-blind-safe defaults (Okabe-Ito palette). Colour and instrument are separate settings.
const DEFAULT_TEAMS = [
	{ id: 'orange', name: 'Orange', colour: '#E69F00', instType: 'tunedPerc' },
	{ id: 'sky', name: 'Sky', colour: '#56B4E9', instType: 'woodwind' },
	{ id: 'green', name: 'Green', colour: '#009E73', instType: 'brass' },
	{ id: 'purple', name: 'Purple', colour: '#CC79A7', instType: 'strings' },
	{ id: 'vermilion', name: 'Vermilion', colour: '#D55E00', instType: 'tunedPerc' },
	{ id: 'yellow', name: 'Yellow', colour: '#F0E442', instType: 'woodwind' }
];

// Stage 3: what each mode changes. Everything else (turns, ring, caps, locking, loudness) is shared,
// so Compete and Cooperate differ only in capture and the shared goal.
const MODES = {
	lobby: { label: 'Waiting to start', canDraw: false },
	practice: { label: 'Practice', canDraw: true, cooldownMs: 0, captureEnabled: false, groove: false },
	compete: { label: 'Compete', canDraw: true, cooldownMs: 2000, captureEnabled: true, groove: false },
	cooperate: { label: 'Cooperate', canDraw: true, cooldownMs: 2000, captureEnabled: false, groove: true },
	free: { label: 'Open play', canDraw: true, cooldownMs: 2000, captureEnabled: true, groove: false } // no timer (testing)
};

const DEFAULT_DURATIONS = { practice: 40, compete: 180, cooperate: 180 }; // seconds
const SOLO_MS = 8000;

const INST_LABELS = {
	tunedPerc: 'Keys',
	woodwind: 'Woodwind',
	brass: 'Brass',
	strings: 'Strings',
	percussion: 'Percussion'
};

// ---------- geometry ----------

function dist(a, b) {
	return Math.hypot(a.x - b.x, a.y - b.y);
}

function polygonArea(pts) {
	let s = 0;
	for (let i = 0; i < pts.length; i++) {
		const a = pts[i], b = pts[(i + 1) % pts.length];
		s += a.x * b.y - b.x * a.y;
	}
	return Math.abs(s / 2);
}

function orient(a, b, c) {
	const v = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
	if (Math.abs(v) < 1e-12) return 0;
	return v > 0 ? 1 : -1;
}

function onSegment(a, b, p) {
	return Math.min(a.x, b.x) - 1e-12 <= p.x && p.x <= Math.max(a.x, b.x) + 1e-12 &&
		Math.min(a.y, b.y) - 1e-12 <= p.y && p.y <= Math.max(a.y, b.y) + 1e-12;
}

function segmentsIntersect(p1, p2, q1, q2) {
	const o1 = orient(p1, p2, q1), o2 = orient(p1, p2, q2);
	const o3 = orient(q1, q2, p1), o4 = orient(q1, q2, p2);
	if (o1 !== o2 && o3 !== o4) return true;
	if (o1 === 0 && onSegment(p1, p2, q1)) return true;
	if (o2 === 0 && onSegment(p1, p2, q2)) return true;
	if (o3 === 0 && onSegment(q1, q2, p1)) return true;
	if (o4 === 0 && onSegment(q1, q2, p2)) return true;
	return false;
}

// Would the segment a->b cross any edge of the open path pts, ignoring the edges listed in skip?
function crossesPath(pts, a, b, skip) {
	for (let i = 0; i < pts.length - 1; i++) {
		if (skip.includes(i)) continue;
		if (segmentsIntersect(a, b, pts[i], pts[i + 1])) return true;
	}
	return false;
}

// do a->b and c->d cross properly (each one's ends on opposite sides of the other)?
function properCross(a, b, c, d) {
	return orient(a, b, c) * orient(a, b, d) < 0 && orient(c, d, a) * orient(c, d, b) < 0;
}

// Turn the points into a closed shape whose edges don't cross, keeping every point and the first
// point first. A zig-zag path often can't be closed with a straight line back to the start, so
// instead of refusing we "uncross" it: whenever two edges cross, reverse the run of points between
// them (a 2-opt move). Each move shortens the outline, so it always finishes, and a shape that was
// already fine comes back unchanged.
function untangle(pts) {
	const p = pts.slice();
	const n = p.length;
	if (n < 4) return p;
	for (let guard = 0; guard < 500; guard++) {
		let moved = false;
		for (let i = 0; i < n - 2 && !moved; i++) {
			for (let j = i + 2; j < n; j++) {
				if (i === 0 && j === n - 1) continue; // these two edges share the first point
				if (properCross(p[i], p[i + 1], p[j], p[(j + 1) % n])) {
					for (let a = i + 1, b = j; a < b; a++, b--) { const tmp = p[a]; p[a] = p[b]; p[b] = tmp; }
					moved = true;
					break;
				}
			}
		}
		if (!moved) break;
	}
	return p;
}

// polygon-clipping helpers
function toPoly(pts) {
	return [pts.map(p => [p.x, p.y])];
}

function ringArea(r) {
	let s = 0;
	for (let i = 0; i < r.length; i++) {
		const a = r[i], b = r[(i + 1) % r.length];
		s += a[0] * b[1] - b[0] * a[1];
	}
	return Math.abs(s / 2);
}

// area of a polygon-clipping MultiPolygon (outer rings minus holes)
function multiArea(mp) {
	let total = 0;
	for (const poly of mp || []) {
		poly.forEach((ring, i) => { total += i === 0 ? ringArea(ring) : -ringArea(ring); });
	}
	return Math.max(0, total);
}

function safeClip(fn, ...args) {
	try { return fn(...args); } catch (e) { return null; }
}

function bbox(pts) {
	let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
	for (const p of pts) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
	return { x0, y0, x1, y1 };
}

function segPointDist(p, a, b) {
	const dx = b.x - a.x, dy = b.y - a.y;
	const len2 = dx * dx + dy * dy;
	let t = len2 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2 : 0;
	t = Math.max(0, Math.min(1, t));
	return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function segSegDist(a, b, c, d) {
	if (segmentsIntersect(a, b, c, d)) return 0;
	return Math.min(segPointDist(a, c, d), segPointDist(b, c, d), segPointDist(c, a, b), segPointDist(d, a, b));
}

// do two shapes overlap or come within eps of each other?
function shapesTouch(A, B, eps) {
	const ba = bbox(A), bb = bbox(B);
	if (ba.x1 + eps < bb.x0 || bb.x1 + eps < ba.x0 || ba.y1 + eps < bb.y0 || bb.y1 + eps < ba.y0) return false;
	for (let i = 0; i < A.length; i++) {
		const a1 = A[i], a2 = A[(i + 1) % A.length];
		for (let j = 0; j < B.length; j++) {
			if (segSegDist(a1, a2, B[j], B[(j + 1) % B.length]) <= eps) return true;
		}
	}
	// no edges close: one may sit entirely inside the other
	const inter = safeClip(pc.intersection, toPoly(A), toPoly(B));
	return multiArea(inter) > 0;
}

// ---------- game ----------

class Game {

	constructor(opts = {}) {
		this.config = { ...CONFIG, ...(opts.config || {}) };
		this.now = opts.now || (() => Date.now());
		this.onEvent = opts.onEvent || (() => {});
		this.players = new Map(); // playerId -> { id, teamId, connected }
		this.shapes = [];         // { id, teamId, points, area, created }
		this.shapeCounter = 0;
		this.durations = { ...DEFAULT_DURATIONS };
		this.round = { mode: 'lobby', phase: 'idle', startedAt: 0, endsAt: 0, durationMs: 0, results: null };
		this.setTeams((opts.teams || DEFAULT_TEAMS).slice(0, opts.teamCount || 4));
		if (opts.round) this.startRound(opts.round);
	}

	// ----- rounds -----

	isRunning() {
		return this.round.phase === 'running' && MODES[this.round.mode] && MODES[this.round.mode].canDraw;
	}

	// start a round: clears the canvas, applies the mode's rules, starts everyone's turns
	startRound(mode) {
		if (!MODES[mode] || mode === 'lobby') return { ok: false, reason: 'badMode' };
		const m = MODES[mode];
		this.config.cooldownMs = m.cooldownMs;
		this.config.captureEnabled = m.captureEnabled;
		this.clearCanvas();
		const t = this.now();
		const secs = this.durations[mode];
		this.round = {
			mode,
			phase: 'running',
			startedAt: t,
			endsAt: secs ? t + secs * 1000 : 0,
			durationMs: secs ? secs * 1000 : 0,
			results: null
		};
		for (const team of this.teams.values()) {
			team.cooldownUntil = 0;
			team.turnEndsAt = 0;
			this.startTurn(team, true);
		}
		this.onEvent('roundStarted', { mode });
		return { ok: true };
	}

	// end the round: freeze drawing, work out shares and (in Compete) the winner
	endRound() {
		if (this.round.phase !== 'running') return { ok: false, reason: 'notRunning' };
		const t = this.now();
		for (const team of this.teams.values()) { team.build = null; team.turnEndsAt = 0; }
		this.recompute();
		const total = Array.from(this.teams.values()).reduce((a, tm) => a + (tm.territory || 0), 0);
		const shares = {};
		for (const tm of this.teams.values()) shares[tm.id] = total > 0 ? (tm.territory || 0) / total : 0;
		let winners = [];
		if (this.round.mode === 'compete' && total > 0) {
			const best = Math.max(...Object.values(shares));
			winners = Object.keys(shares).filter(id => Math.abs(shares[id] - best) < 1e-9);
		}
		this.round.phase = 'ended';
		this.round.endedAt = t;
		this.round.results = {
			shares,
			winners,
			balance: this.balance,
			soloUntil: winners.length ? t + SOLO_MS : 0
		};
		this.onEvent('roundEnded', { mode: this.round.mode, results: this.round.results });
		return { ok: true };
	}

	toLobby() {
		this.clearCanvas();
		this.round = { mode: 'lobby', phase: 'idle', startedAt: 0, endsAt: 0, durationMs: 0, results: null };
		for (const team of this.teams.values()) { team.turnEndsAt = 0; team.cooldownUntil = 0; }
	}

	clearCanvas() {
		for (const s of this.shapes.slice()) this.removeShape(s.id, 'reset', false);
		for (const team of this.teams.values()) team.build = null;
		this.recompute();
	}

	// host setup: team names, colours, instruments, number of teams, round lengths (not during a round)
	configure({ teams, durations } = {}) {
		if (this.round.phase === 'running') return { ok: false, reason: 'roundRunning' };
		if (durations) {
			for (const k of Object.keys(DEFAULT_DURATIONS)) {
				const v = Number(durations[k]);
				if (v >= 10 && v <= 1800) this.durations[k] = Math.round(v);
			}
		}
		if (Array.isArray(teams)) {
			const n = Math.max(2, Math.min(DEFAULT_TEAMS.length, teams.length));
			const keep = new Set();
			for (let i = 0; i < n; i++) {
				const slot = DEFAULT_TEAMS[i];
				const want = teams[i] || {};
				keep.add(slot.id);
				let team = this.teams.get(slot.id);
				if (!team) {
					team = { ...slot, members: [], pointer: 0, build: null, cooldownUntil: 0, turnEndsAt: 0 };
					this.teams.set(slot.id, team);
				}
				if (typeof want.name === 'string' && want.name.trim()) team.name = want.name.trim().slice(0, 20);
				if (/^#[0-9a-fA-F]{6}$/.test(want.colour || '')) team.colour = want.colour;
				if (INST_LABELS[want.instType] && want.instType !== 'percussion') team.instType = want.instType;
			}
			// removed teams: their players go back to the team picker
			for (const [id, team] of Array.from(this.teams.entries())) {
				if (!keep.has(id)) {
					for (const pid of team.members) this.players.delete(pid);
					this.teams.delete(id);
				}
			}
			// keep slot order
			const ordered = new Map();
			for (const slot of DEFAULT_TEAMS) if (this.teams.has(slot.id)) ordered.set(slot.id, this.teams.get(slot.id));
			this.teams = ordered;
			this.clearCanvas();
		}
		return { ok: true };
	}

	setTeams(defs) {
		this.teams = new Map();
		for (const d of defs) {
			this.teams.set(d.id, {
				...d,
				members: [],      // playerIds in turn order
				pointer: 0,       // index into members whose turn it is
				build: null,      // shape under construction
				cooldownUntil: 0,
				turnEndsAt: 0
			});
		}
	}

	// ----- membership -----

	connectedMembers(team) {
		return team.members.filter(id => this.players.get(id) && this.players.get(id).connected);
	}

	join(playerId, teamId) {
		const team = this.teams.get(teamId);
		if (!team) return { ok: false, reason: 'noTeam' };

		let p = this.players.get(playerId);
		if (p && p.teamId === teamId) {
			p.connected = true;
			this.ensureTurn(team);
			return { ok: true };
		}
		if (this.connectedMembers(team).length >= this.config.maxPerTeam) {
			return { ok: false, reason: 'teamFull' };
		}
		if (p && p.teamId && this.teams.has(p.teamId) && this.round.phase === 'running') {
			return { ok: false, reason: 'locked' };
		}
		if (p && p.teamId) this.leave(playerId, true);

		p = { id: playerId, teamId, connected: true };
		this.players.set(playerId, p);
		team.members.push(playerId);
		this.ensureTurn(team);
		return { ok: true };
	}

	leave(playerId, force = false) {
		const p = this.players.get(playerId);
		if (!p || !p.teamId) return { ok: false };
		if (!force && this.round.phase === 'running') return { ok: false, reason: 'locked' };
		const team = this.teams.get(p.teamId);
		if (team) {
			const idx = team.members.indexOf(playerId);
			if (idx > -1) {
				const wasCurrent = this.currentTurnId(team) === playerId;
				team.members.splice(idx, 1);
				if (idx < team.pointer) team.pointer--;
				if (team.members.length) team.pointer = team.pointer % team.members.length;
				else team.pointer = 0;
				if (team.build) team.build.turnsTaken.delete(playerId);
				if (wasCurrent) this.startTurn(team, true);
				if (!this.connectedMembers(team).length) team.build = null;
			}
		}
		this.players.delete(playerId);
		return { ok: true };
	}

	setConnected(playerId, connected) {
		const p = this.players.get(playerId);
		if (!p) return;
		p.connected = connected;
		const team = this.teams.get(p.teamId);
		if (!team) return;
		if (!connected && this.currentTurnId(team) === playerId) {
			if (team.build) team.build.turnsTaken.add(playerId);
			this.advanceTurn(team);
		} else {
			this.ensureTurn(team);
		}
	}

	// ----- turns -----

	currentTurnId(team) {
		if (!team.members.length) return null;
		return team.members[team.pointer % team.members.length];
	}

	// Make sure the pointer sits on a connected player and a deadline is running.
	ensureTurn(team) {
		const live = this.connectedMembers(team);
		if (!live.length) { team.turnEndsAt = 0; return; }
		const cur = this.players.get(this.currentTurnId(team));
		if (!cur || !cur.connected) { this.advanceTurn(team); return; }
		if (!team.turnEndsAt) this.startTurn(team, false);
	}

	startTurn(team, resetPointerCheck) {
		if (resetPointerCheck) {
			const cur = this.players.get(this.currentTurnId(team));
			if (!cur || !cur.connected) { this.advanceTurn(team); return; }
		}
		if (!this.connectedMembers(team).length || !this.isRunning()) { team.turnEndsAt = 0; return; }
		team.turnEndsAt = Math.max(this.now(), team.cooldownUntil) + this.config.turnMs;
	}

	advanceTurn(team) {
		const n = team.members.length;
		if (!n || !this.connectedMembers(team).length) { team.turnEndsAt = 0; return; }
		for (let i = 0; i < n; i++) {
			team.pointer = (team.pointer + 1) % n;
			const p = this.players.get(team.members[team.pointer]);
			if (p && p.connected) break;
		}
		this.startTurn(team, false);
	}

	// Called regularly by the server. Skips players whose time is up.
	tick() {
		let changed = false;
		const t = this.now();
		if (this.round.phase === 'running' && this.round.endsAt && t >= this.round.endsAt) {
			this.endRound();
			return true;
		}
		if (this.round.phase === 'ended' && this.round.results && this.round.results.soloUntil && t >= this.round.results.soloUntil && !this.round.results.soloDone) {
			this.round.results.soloDone = true;
			changed = true;
		}
		for (const team of this.teams.values()) {
			if (team.turnEndsAt && t >= team.turnEndsAt) {
				const skipped = this.currentTurnId(team);
				if (team.build && skipped) team.build.turnsTaken.add(skipped);
				this.advanceTurn(team);
				this.onEvent('turnSkipped', { teamId: team.id, playerId: skipped });
				changed = true;
			}
		}
		return changed;
	}

	// ----- drawing -----

	// shared checks for anything a player does on their turn: returns { team } or { error }
	turnCheck(playerId) {
		const p = this.players.get(playerId);
		if (!p || !p.teamId) return { error: { ok: false, reason: 'notInTeam' } };
		const team = this.teams.get(p.teamId);
		if (!team) return { error: { ok: false, reason: 'notInTeam' } };
		if (!this.isRunning()) return { error: { ok: false, reason: this.round.phase === 'ended' ? 'roundOver' : 'notStarted' } };
		if (this.currentTurnId(team) !== playerId) return { error: { ok: false, reason: 'notYourTurn' } };
		if (this.now() < team.cooldownUntil) return { error: { ok: false, reason: 'cooldown' } };
		return { team };
	}

	// why this player can't close their team's shape right now (null = they can)
	closeBlocker(team, playerId) {
		const b = team.build;
		if (!b) return 'noBuild';
		if (b.points.length < 3) return 'needMorePoints';
		const waiting = this.connectedMembers(team).filter(id => !b.turnsTaken.has(id) && id !== playerId);
		if (waiting.length) return 'everyoneFirst';
		return null;
	}

	// the Finish button on the phone: close the shape without having to hit the first point
	finish(playerId) {
		const { team, error } = this.turnCheck(playerId);
		if (error) return error;
		return this.tryClose(team, playerId);
	}

	tap(playerId, x, y) {
		const { team, error } = this.turnCheck(playerId);
		if (error) return error;
		if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return { ok: false, reason: 'outsideCanvas' };
		const t = this.now();

		const q = { x, y };

		// first point opens the build ring
		if (!team.build) {
			team.build = {
				points: [{ x, y, by: playerId }],
				centre: { x, y },
				radius: this.config.ringRadius,
				turnsTaken: new Set([playerId]),
				startedAt: t
			};
			this.onEvent('pointAdded', { teamId: team.id, playerId, x, y, index: 0 });
			this.advanceTurn(team);
			return { ok: true, kind: 'start' };
		}

		const b = team.build;
		const pts = b.points;

		// tap on (or near) the first point = close, if the team is allowed to.
		// If it isn't allowed yet, a tap that isn't right on top of the first point just adds a point,
		// so the bigger close target doesn't steal space from the ring.
		const dFirst = dist(q, pts[0]);
		if (dFirst <= this.config.closeRadius) {
			const why = this.closeBlocker(team, playerId);
			if (!why) return this.tryClose(team, playerId);
			if (dFirst < this.config.minPointGap) return { ok: false, reason: why };
		}

		if (dist(q, b.centre) > b.radius) return { ok: false, reason: 'outsideRing' };
		if (pts.some(pt => dist(pt, q) < this.config.minPointGap)) return { ok: false, reason: 'tooClose' };
		if (pts.length >= this.config.maxPoints) return { ok: false, reason: 'tooManyPoints' };

		const last = pts[pts.length - 1];
		// skip the edge that ends at `last` (it shares an endpoint with the new segment)
		if (crossesPath(pts, last, q, [pts.length - 2])) return { ok: false, reason: 'crossing' };

		pts.push({ x, y, by: playerId });
		b.turnsTaken.add(playerId);
		this.onEvent('pointAdded', { teamId: team.id, playerId, x, y, index: pts.length - 1 });
		this.advanceTurn(team);
		return { ok: true, kind: 'point' };
	}

	tryClose(team, playerId) {
		const why = this.closeBlocker(team, playerId);
		if (why) return { ok: false, reason: why };

		// If the straight line back to the start would cross the path (zig-zags), the team used to be
		// stuck. Now the points are reordered into a shape that doesn't cross itself (see untangle).
		const pts = untangle(team.build.points);
		const untangled = pts.some((pt, i) => pt !== team.build.points[i]);

		const area = polygonArea(pts);
		team.build = null;
		team.cooldownUntil = this.now() + this.config.cooldownMs;

		if (area < this.config.minArea) {
			this.onEvent('fizzle', { teamId: team.id, area });
			this.advanceTurn(team);
			return { ok: true, kind: 'fizzle' };
		}

		const t = this.now();
		const shape = {
			id: 'pg' + (++this.shapeCounter) + 't' + t.toString(36),
			teamId: team.id,
			points: pts.map(pt => ({ x: pt.x, y: pt.y, by: pt.by })),
			area,
			created: t,
			ownedSince: t,
			protectedUntil: t + this.config.protectMs
		};
		this.shapes.push(shape);
		this.onEvent('shapeAdded', { shape: this.publicShape(shape), untangled });

		const captured = this.config.captureEnabled ? this.captureUnder(shape) : [];

		// cap: this team keeps its most recently acquired shapes (captures count too)
		const mine = this.shapes.filter(s => s.teamId === team.id).sort((a, b) => a.ownedSince - b.ownedSince || a.created - b.created);
		while (mine.length > this.config.maxShapesPerTeam) {
			const oldest = mine.shift();
			this.removeShape(oldest.id, 'cap', false);
		}

		this.recompute();
		this.advanceTurn(team);
		return { ok: true, kind: 'close', shapeId: shape.id, captured: captured.length, untangled };
	}

	// flip rival shapes that the new shape covers by more than the threshold
	captureUnder(shape) {
		const t = this.now();
		const captured = [];
		const poly = toPoly(shape.points);
		for (const s of this.shapes) {
			if (s === shape || s.teamId === shape.teamId) continue;
			if (t < s.protectedUntil) continue;
			const inter = safeClip(pc.intersection, poly, toPoly(s.points));
			const covered = multiArea(inter) / s.area;
			if (covered > this.config.captureThreshold) {
				const from = s.teamId;
				s.teamId = shape.teamId;
				s.ownedSince = t;
				s.protectedUntil = t + this.config.protectMs;
				captured.push({ id: s.id, from, covered });
			}
		}
		if (captured.length) {
			this.onEvent('shapeCaptured', {
				byTeam: shape.teamId,
				byShape: shape.id,
				captured: captured.map(c => ({ id: c.id, from: c.from, points: this.shapes.find(s => s.id === c.id).points }))
			});
		}
		return captured;
	}

	// visible territory per team, loudness per team, and touching groups
	recompute() {
		// visible area: later shapes sit on top and own any overlap
		let cover = null;
		for (let i = this.shapes.length - 1; i >= 0; i--) {
			const s = this.shapes[i];
			const poly = toPoly(s.points);
			if (!cover) {
				s.visibleArea = s.area;
				cover = [poly];
			} else {
				const vis = safeClip(pc.difference, poly, cover);
				s.visibleArea = vis ? multiArea(vis) : s.area;
				cover = safeClip(pc.union, cover, poly) || cover;
			}
		}

		let maxT = 0;
		for (const team of this.teams.values()) {
			team.territory = this.shapes.filter(s => s.teamId === team.id).reduce((a, s) => a + (s.visibleArea || 0), 0);
			maxT = Math.max(maxT, team.territory);
		}
		// Cooperate goal: how even is territory across teams that have players? (min / max, 0..1)
		const active = Array.from(this.teams.values()).filter(tm => this.connectedMembers(tm).length > 0);
		if (active.length && maxT > 0) {
			const ts = active.map(tm => tm.territory);
			const hi = Math.max(...ts);
			this.balance = hi > 0 ? Math.min(...ts) / hi : 0;
		} else {
			this.balance = 0;
		}

		for (const team of this.teams.values()) {
			if (maxT <= 0 || team.territory <= 0) team.gainDb = maxT > 0 ? this.config.minGainDb : 0;
			else team.gainDb = Math.max(this.config.minGainDb, 20 * Math.log10(team.territory / maxT));
		}

		// touching groups (union-find); the oldest shape in a group leads the pulse
		const n = this.shapes.length;
		const parent = this.shapes.map((_, i) => i);
		const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
		for (let i = 0; i < n; i++) {
			for (let j = i + 1; j < n; j++) {
				if (find(i) !== find(j) && shapesTouch(this.shapes[i].points, this.shapes[j].points, this.config.touchEps)) {
					parent[find(i)] = find(j);
				}
			}
		}
		const groups = new Map();
		this.shapes.forEach((s, i) => {
			const r = find(i);
			if (!groups.has(r)) groups.set(r, []);
			groups.get(r).push(s);
		});
		for (const members of groups.values()) {
			const leader = members.reduce((a, b) => (b.created < a.created ? b : a));
			for (const s of members) {
				s.lockGroup = members.length > 1 ? leader.id : null;
				s.lockLeader = members.length > 1 && s !== leader ? leader.id : null;
			}
		}
	}

	removeShape(id, reason = 'removed', recompute = true) {
		const i = this.shapes.findIndex(s => s.id === id);
		if (i === -1) return false;
		this.shapes.splice(i, 1);
		this.onEvent('shapeRemoved', { id, reason });
		if (recompute) this.recompute();
		return true;
	}

	reset() {
		for (const s of this.shapes.slice()) this.removeShape(s.id, 'reset', false);
		this.recompute();
		for (const team of this.teams.values()) {
			team.build = null;
			team.cooldownUntil = 0;
			this.startTurn(team, true);
		}
	}

	// ----- views -----

	publicShape(s) {
		const team = this.teams.get(s.teamId);
		return {
			id: s.id,
			teamId: s.teamId,
			colour: team ? team.colour : '#888',
			instType: team ? team.instType : 'tunedPerc',
			points: s.points,
			area: s.area,
			visibleArea: s.visibleArea,
			created: s.created,
			protectedUntil: s.protectedUntil || 0,
			lockGroup: s.lockGroup || null,
			lockLeader: s.lockLeader || null
		};
	}

	snapshot() {
		const teams = [];
		for (const team of this.teams.values()) {
			teams.push({
				id: team.id,
				name: team.name,
				colour: team.colour,
				instType: team.instType,
				instLabel: INST_LABELS[team.instType] || team.instType,
				members: team.members.map(id => ({ id, connected: !!(this.players.get(id) && this.players.get(id).connected) })),
				count: this.connectedMembers(team).length,
				full: this.connectedMembers(team).length >= this.config.maxPerTeam,
				turnPlayerId: this.currentTurnId(team),
				turnEndsAt: team.turnEndsAt,
				cooldownUntil: team.cooldownUntil,
				build: team.build ? {
					points: team.build.points,
					centre: team.build.centre,
					radius: team.build.radius,
					turnsTaken: Array.from(team.build.turnsTaken),
					// what the shape would look like if the team finished now (phones draw it faintly)
					preview: team.build.points.length >= 3 ? untangle(team.build.points).map(p => ({ x: p.x, y: p.y })) : null
				} : null,
				shapeCount: this.shapes.filter(s => s.teamId === team.id).length,
				territory: team.territory || 0,
				gainDb: typeof team.gainDb === 'number' ? team.gainDb : 0
			});
		}
		return {
			serverNow: this.now(),
			config: {
				maxPerTeam: this.config.maxPerTeam,
				turnMs: this.config.turnMs,
				cooldownMs: this.config.cooldownMs,
				maxShapesPerTeam: this.config.maxShapesPerTeam,
				ringRadius: this.config.ringRadius,
				closeRadius: this.config.closeRadius,
				minArea: this.config.minArea,
				protectMs: this.config.protectMs,
				captureEnabled: this.config.captureEnabled
			},
			round: {
				mode: this.round.mode,
				label: MODES[this.round.mode] ? MODES[this.round.mode].label : this.round.mode,
				phase: this.round.phase,
				endsAt: this.round.endsAt,
				durationMs: this.round.durationMs,
				results: this.round.results,
				groove: !!(MODES[this.round.mode] && MODES[this.round.mode].groove)
			},
			balance: this.balance || 0,
			durations: this.durations,
			instruments: Object.keys(INST_LABELS).filter(k => k !== 'percussion').map(k => ({ id: k, label: INST_LABELS[k] })),
			slots: DEFAULT_TEAMS.length,
			slotDefaults: DEFAULT_TEAMS,
			teams,
			shapes: this.shapes.map(s => this.publicShape(s))
		};
	}
}

module.exports = { Game, CONFIG, DEFAULT_TEAMS, INST_LABELS, MODES, polygonArea, segmentsIntersect, shapesTouch, multiArea, untangle };
