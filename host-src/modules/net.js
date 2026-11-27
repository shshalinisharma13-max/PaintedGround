/* Painted Ground: network layer for the host screen.
   Receives team shapes from the server and feeds them into Sam Healy's Painting Music engine,
   draws builds in progress on top of the canvas, and keeps the server in sync when the
   engine drops a shape by itself. */

import { io } from 'socket.io-client';
import * as Tone from 'tone';
import interaction from './interaction.js';
import messages from './messages.js';
import groove from './groove.js';

const net = {

	piece: null,
	socket: null,
	state: null,
	ready: false,          // samplers loaded
	failed: new Set(),     // shapes the engine could not render (reported back to the server)
	clockOffset: 0,

	// call BEFORE piece.init()
	prepare: function(piece) {
		this.piece = piece;
		interaction.config.networked = true;
		interaction.config.canDraw = false;
		piece._global.noBassFromShapes = true; // bass stays a host layer, team shapes never become the bass

		// Sam's on-screen tips talk about tapping on this screen; on the host they would confuse people
		for (const k of Object.keys(interaction)) {
			if (k.indexOf('msg') === 0 && typeof interaction[k] === 'function') {
				interaction[k] = function() {};
			}
		}
		interaction.msgWelcome = () => {
			messages.showBigMessage('Scan the code to join a team.<br/>Build shapes together, one tap each.');
		};

		// know when samples are loaded
		const hide = interaction.hideLoadingScreen.bind(interaction);
		interaction.hideLoadingScreen = () => {
			hide();
			this.ready = true;
			try { groove.init(this.piece); } catch (e) { console.warn('groove init failed', e); }
			this.showUnlock();
			if (this.state) this.reconcile();
		};
	},

	// call AFTER piece.init()
	init: function() {
		const piece = this.piece;
		const params = new URLSearchParams(location.search);

		this.socket = io({ query: { role: 'host', key: params.get('key') || '' } });
		this.socket.on('hostDenied', () => {
			document.body.innerHTML = '<p style="padding:40px;font-size:24px">Host key missing or wrong. Add ?key=… to the address.</p>';
		});
		this.socket.on('state', (s) => this.onState(s));
		this.socket.on('pointAdded', (p) => this.flashPoint(p));
		this.socket.on('shapeCaptured', (c) => this.flashCapture(c));
		this.socket.on('connect', () => document.body.classList.remove('pgOffline'));
		this.socket.on('disconnect', () => document.body.classList.add('pgOffline'));

		// engine dropped a shape (instrument pool, pruning, reset button): tell the server
		piece.onShapeKilled = (id) => {
			if (id && id.indexOf('pg') === 0) this.socket.emit('engineRemoved', { id });
		};

		const reset = document.querySelector('button#reset');
		if (reset) reset.addEventListener('click', () => this.socket.emit('reset'));

		// overlay layers drawn above Sam's shapes (outside his wobble filter)
		this.buildLayer = piece.svg.group().addClass('pgBuilds');
		this.flashLayer = piece.svg.group().addClass('pgFlashes');
		this.territoryLayer = piece.svg.group().addClass('pgTerritory');

		fetch('/join-url').then(r => r.json()).then(({ url }) => {
			const el = document.getElementById('pgUrl');
			if (el) el.textContent = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
		}).catch(() => {});

		document.getElementById('pgUnlock').addEventListener('click', () => this.unlock());

		// round controls
		document.querySelectorAll('#pgRound [data-mode]').forEach(btn => {
			btn.addEventListener('click', () => {
				const mode = btn.dataset.mode;
				const running = this.state && this.state.round.phase === 'running';
				if (running && !confirmSwitch()) return;
				this.socket.emit('startRound', { mode }, () => {});
			});
		});
		const confirmSwitch = () => window.confirm('A round is running. Start the new one and clear the canvas?');
		document.getElementById('pgEnd').addEventListener('click', () => this.socket.emit('endRound', {}, () => {}));
		document.getElementById('pgLobby').addEventListener('click', () => this.socket.emit('toLobby'));
		document.getElementById('pgResults').addEventListener('click', () => document.getElementById('pgResults').classList.remove('on'));
		this.initSetup();
		this.groove = groove; // for debugging: PG.groove.level

		requestAnimationFrame(() => this.tickPanel());
	},

	showUnlock: function() {
		document.getElementById('pgUnlock').classList.add('on');
	},

	unlock: async function() {
		try { await Tone.start(); } catch (e) {}
		document.getElementById('pgUnlock').classList.remove('on');
		if (Object.keys(this.piece.shapes).length) this.piece.transportCommand('start');
	},

	onState: function(s) {
		this.state = s;
		this.clockOffset = s.serverNow - Date.now();
		this.renderBuilds();
		this.renderTeams();
		this.renderTerritory();
		this.renderRound();
		if (this.ready) this.reconcile();
		this.applyGroove();
	},

	serverNow: function() { return Date.now() + this.clockOffset; },

	renderRound: function() {
		const r = this.state.round;
		document.getElementById('pgMode').textContent = r.label + (r.phase === 'ended' ? ' · over' : '');
		const subs = {
			lobby: 'Players can join and pick teams.',
			practice: 'Learn to build a shape together. No capturing.',
			compete: 'Cover more than half of a rival shape to capture it.',
			cooperate: 'Even out the territory to unlock the groove.',
			free: 'Open play, no timer.'
		};
		document.getElementById('pgModeSub').textContent = subs[r.mode] || '';
		document.querySelectorAll('#pgRound [data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === r.mode));
		document.getElementById('pgEnd').disabled = r.phase !== 'running';
		document.getElementById('pgSetupBtn').disabled = r.phase === 'running';
		document.getElementById('pgGroove').classList.toggle('on', !!r.groove);

		// results card
		const res = document.getElementById('pgResults');
		if (r.phase === 'ended' && r.results && r.mode !== 'practice') {
			if (this.shownResultsFor !== r.results) {
				this.shownResultsFor = r.results;
				this.renderResults(r);
				res.classList.add('on');
			}
		} else {
			res.classList.remove('on');
			this.shownResultsFor = null;
		}
	},

	renderResults: function(r) {
		const teams = this.state.teams;
		const name = id => (teams.find(t => t.id === id) || {}).name || id;
		const w = r.results.winners;
		let title = 'Round over';
		let sub = '';
		if (r.mode === 'compete') {
			if (!w.length) title = 'No territory, no winner';
			else if (w.length === 1) { title = name(w[0]) + ' wins!'; sub = 'Listen: ' + name(w[0]) + "'s section plays alone for a moment."; }
			else { title = w.map(name).join(' & ') + ' tie!'; sub = 'The tied sections play alone for a moment.'; }
		} else if (r.mode === 'cooperate') {
			title = 'Balance: ' + Math.round((r.results.balance || 0) * 100) + '%';
			sub = 'How even the territory was at the end (100% = perfectly shared).';
		}
		document.getElementById('pgResTitle').textContent = title;
		document.getElementById('pgResSub').textContent = sub;
		const rows = teams.slice().sort((a, b) => (r.results.shares[b.id] || 0) - (r.results.shares[a.id] || 0)).map(t => {
			const pct = Math.round((r.results.shares[t.id] || 0) * 100);
			return `<div class="pgResRow"><span>${t.name}</span><div class="pgResBar"><div style="width:${pct}%;background:${t.colour}"></div></div><span class="pgResPct">${pct}%</span></div>`;
		});
		document.getElementById('pgResBars').innerHTML = rows.join('');
	},

	// Cooperate: groove follows how even the territory is
	applyGroove: function() {
		const r = this.state.round;
		let level = 0;
		if (r.groove && this.state.shapes.length) {
			const b = this.state.balance || 0;
			const x = Math.max(0, Math.min(1, (b - 0.3) / (0.75 - 0.3)));
			level = x * x * (3 - 2 * x); // smoothstep
		}
		groove.setLevel(level);
		const fill = document.getElementById('pgGrooveFill');
		if (fill) fill.style.width = Math.round(level * 100) + '%';
	},

	// ---------- setup panel ----------
	initSetup: function() {
		const modal = document.getElementById('pgSetup');
		const countSel = document.getElementById('pgTeamCount');
		document.getElementById('pgSetupBtn').addEventListener('click', () => {
			if (!this.state) return;
			countSel.value = String(this.state.teams.length);
			this.renderSetupRows();
			const d = this.state.durations;
			document.getElementById('pgDurPractice').value = d.practice;
			document.getElementById('pgDurCompete').value = d.compete;
			document.getElementById('pgDurCooperate').value = d.cooperate;
			modal.classList.add('on');
		});
		countSel.addEventListener('change', () => this.renderSetupRows());
		document.getElementById('pgSetupCancel').addEventListener('click', () => modal.classList.remove('on'));
		document.getElementById('pgSetupSave').addEventListener('click', () => {
			const rows = Array.from(document.querySelectorAll('.pgTeamRow'));
			const teams = rows.map(row => ({
				name: row.querySelector('.pgName').value,
				colour: row.querySelector('.pgColour').value,
				instType: row.querySelector('.pgInst').value
			}));
			const durations = {
				practice: document.getElementById('pgDurPractice').value,
				compete: document.getElementById('pgDurCompete').value,
				cooperate: document.getElementById('pgDurCooperate').value
			};
			this.socket.emit('configure', { teams, durations }, (r) => {
				if (r && r.ok) modal.classList.remove('on');
				else window.alert('Could not save: ' + (r && r.reason === 'roundRunning' ? 'a round is running' : 'unknown error'));
			});
		});
	},

	renderSetupRows: function() {
		const n = parseInt(document.getElementById('pgTeamCount').value, 10);
		const box = document.getElementById('pgTeamRows');
		// keep what was typed so far
		const typed = Array.from(box.querySelectorAll('.pgTeamRow')).map(row => ({
			name: row.querySelector('.pgName').value, colour: row.querySelector('.pgColour').value, instType: row.querySelector('.pgInst').value
		}));
		const s = this.state;
		const rows = [];
		for (let i = 0; i < n; i++) {
			const cur = typed[i] || s.teams[i] || s.slotDefaults[i];
			const opts = s.instruments.map(it => `<option value="${it.id}"${it.id === cur.instType ? ' selected' : ''}>${it.label}</option>`).join('');
			rows.push(`<div class="pgTeamRow">
				<input type="color" class="pgColour" value="${cur.colour}">
				<input type="text" class="pgName" maxlength="20" value="${cur.name}">
				<select class="pgInst">${opts}</select>
			</div>`);
		}
		box.innerHTML = rows.join('');
	},

	// make the engine's shapes match the server's list
	reconcile: function() {
		const piece = this.piece;
		const want = new Map(this.state.shapes.map(s => [s.id, s]));

		for (const id of Object.keys(piece.shapes)) {
			if (id.indexOf('pg') === 0 && !want.has(id)) {
				try { piece.killShape(id); } catch (e) { console.warn('kill failed', id, e); delete piece.shapes[id]; }
			}
		}
		for (const sh of this.state.shapes) {
			if (!piece.shapes[sh.id] && !this.failed.has(sh.id)) this.addShape(sh);
		}

		// captured shapes: new team colour and instrument family, same part
		for (const sh of this.state.shapes) {
			const local = piece.shapes[sh.id];
			if (local && local.group && local.teamId !== sh.teamId) {
				try { piece.reassignShape(sh.id, sh.instType, sh.colour); } catch (e) { console.warn('reassign failed', e); }
				local.teamId = sh.teamId;
			}
		}

		this.applyLocks();
		this.applyGains();
	},

	// touching shapes play at their group leader's speed, in phase with it
	applyLocks: function() {
		const piece = this.piece;
		for (const sh of this.state.shapes) {
			const local = piece.shapes[sh.id];
			if (!local || !local.group || !local.speed) continue;
			if (!local.origSpeed) local.origSpeed = local.speed;

			const leader = sh.lockLeader ? piece.shapes[sh.lockLeader] : null;
			const target = leader && leader.group ? (leader.origSpeed || leader.speed) : local.origSpeed;
			if (local.speed === target) continue;

			const from = local.speed;
			local.group.removeClass('s_' + from.replace('.', 'dotted')).addClass('s_' + target.replace('.', 'dotted'));
			local.speed = target;
			for (const lid of local.layerIDs) if (piece.layers[lid]) piece.layers[lid].speed = target;

			const part = piece.parts[local.partID];
			if (part) {
				part._activeSpeeds[target] = true;
				if (leader) {
					const lp = piece.parts[leader.partID];
					const lpos = lp && lp._positions[target] ? lp._positions[target] : 0;
					part._positions[target] = part.pattern.length ? lpos % part.pattern.length : 0;
				}
			}
		}
	},

	// each team's loudness follows its share of visible territory (server sends dB relative to the leader)
	applyGains: function() {
		const piece = this.piece;
		const factor = {};
		for (const t of this.state.teams) factor[t.id] = Math.pow(10, (t.gainDb || 0) / 20);

		// end of Compete: the winning section plays alone for a moment
		const r = this.state.round;
		if (r.phase === 'ended' && r.results && r.results.winners.length && !r.results.soloDone) {
			for (const t of this.state.teams) factor[t.id] = r.results.winners.includes(t.id) ? 1 : 0;
		}
		for (const sh of this.state.shapes) {
			const local = piece.shapes[sh.id];
			if (!local || !local.layerIDs) continue;
			const f = typeof factor[sh.teamId] === 'number' ? factor[sh.teamId] : 1; // 0 is valid (solo)
			for (const lid of local.layerIDs) {
				const l = piece.layers[lid];
				if (!l || !l.s) continue;
				if (l.teamGain === f) continue;
				l.teamGain = f;
				const g = l.s.sampler.intrinsicGain * l.gain * f;
				try { l.s.gainer.gain.rampTo(g, 0.6); } catch (e) { l.s.gainer.gain.value = g; }
			}
		}
	},

	// thin bar across the top of the canvas, split by visible territory (no numbers)
	renderTerritory: function() {
		const L = this.territoryLayer;
		if (!L) return;
		const dim = interaction.config.dim;
		L.clear();
		const total = this.state.teams.reduce((a, t) => a + (t.territory || 0), 0);
		if (total <= 0) return;
		let x = 0;
		for (const t of this.state.teams) {
			const w = (t.territory || 0) / total * dim;
			if (w <= 0) continue;
			L.rect(w, 14).move(x, 0).fill(t.colour);
			x += w;
		}
	},

	flashCapture: function({ byTeam, captured }) {
		if (!this.flashLayer || !this.state) return;
		const t = this.state.teams.find(tt => tt.id === byTeam);
		if (!t) return;
		const dim = interaction.config.dim;
		for (const c of captured) {
			const poly = this.flashLayer.polygon(c.points.map(p => [p.x * dim, p.y * dim]))
				.fill('none').stroke({ color: t.colour, width: 18, linejoin: 'round' }).opacity(1);
			poly.animate(900).attr({ 'stroke-width': 2, opacity: 0 }).after(() => poly.remove());
		}
	},

	addShape: function(sh) {
		const piece = this.piece;
		const dim = interaction.config.dim;

		messages.closeBigMessage();
		interaction.exitDrawingMode();
		interaction.points = sh.points.map(p => [p.x * dim, p.y * dim]);
		piece.instType = sh.instType;
		interaction.netColour = sh.colour;
		interaction.netTeamId = sh.teamId;

		try {
			interaction.drawShape(sh.id);
		} catch (e) {
			console.warn('engine could not render shape', sh.id, e);
		}

		interaction.netColour = null;
		interaction.netTeamId = null;

		if (!piece.shapes[sh.id] || !piece.shapes[sh.id].group) {
			delete piece.shapes[sh.id];
			interaction.points = [];
			interaction.pendingPath = null;
			this.failed.add(sh.id);
			this.socket.emit('engineRemoved', { id: sh.id });
		}
	},

	// rings, paths and points of shapes still being built
	renderBuilds: function() {
		const L = this.buildLayer;
		if (!L) return;
		const dim = interaction.config.dim;
		L.clear();

		// shapes that can't be captured yet get a dashed outline
		const now = Date.now() + this.clockOffset;
		let nextExpiry = Infinity;
		if (this.state.config.captureEnabled) {
			for (const sh of this.state.shapes) {
				if (sh.protectedUntil > now) {
					nextExpiry = Math.min(nextExpiry, sh.protectedUntil);
					L.polygon(sh.points.map(p => [p.x * dim, p.y * dim]))
						.fill('none').stroke({ color: '#1d1d1d', width: 3, dasharray: '6 8', opacity: 0.7 });
				}
			}
		}
		clearTimeout(this.expiryTimer);
		if (nextExpiry < Infinity) this.expiryTimer = setTimeout(() => this.renderBuilds(), nextExpiry - now + 50);

		for (const t of this.state.teams) {
			const b = t.build;
			if (!b) continue;
			L.circle(b.radius * 2 * dim).center(b.centre.x * dim, b.centre.y * dim)
				.fill({ color: t.colour, opacity: 0.08 })
				.stroke({ color: t.colour, width: 4, dasharray: '14 10', opacity: 0.9 });
			if (b.points.length > 1) {
				L.polyline(b.points.map(p => [p.x * dim, p.y * dim]))
					.fill('none').stroke({ color: '#1d1d1d', width: 4, linecap: 'round', linejoin: 'round' });
			}
			b.points.forEach((p, i) => {
				L.circle(i === 0 ? 26 : 16).center(p.x * dim, p.y * dim)
					.fill(t.colour).stroke({ color: '#1d1d1d', width: 3 });
			});
		}
	},

	flashPoint: function({ teamId, x, y }) {
		if (!this.flashLayer || !this.state) return;
		const t = this.state.teams.find(tt => tt.id === teamId);
		if (!t) return;
		const dim = interaction.config.dim;
		const c = this.flashLayer.circle(20).center(x * dim, y * dim).fill(t.colour).opacity(0.9);
		c.animate(700).attr({ r: 70, opacity: 0 }).after(() => c.remove());
	},

	renderTeams: function() {
		const box = document.getElementById('pgTeams');
		if (!box) return;
		const s = this.state;
		box.innerHTML = s.teams.map(t => `
			<div class="pgTeam" data-team="${t.id}">
				<span class="pgSw" style="background:${t.colour}"></span>
				<span class="pgNm">${t.name}<small>${t.instLabel}</small></span>
				<span class="pgCt">${t.count}/${s.config.maxPerTeam}</span>
				<span class="pgShapes">${'●'.repeat(t.shapeCount)}${'○'.repeat(Math.max(0, s.config.maxShapesPerTeam - t.shapeCount))}</span>
				<span class="pgTurn" data-team="${t.id}"></span>
			</div>`).join('');
	},

	tickPanel: function() {
		if (this.state) {
			const r = this.state.round;
			const timer = document.getElementById('pgTimer');
			if (timer) {
				let txt = '';
				if (r.phase === 'running' && r.endsAt) {
					const left = Math.max(0, Math.ceil((r.endsAt - this.serverNow()) / 1000));
					txt = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
					timer.classList.toggle('low', left <= 15);
				} else if (r.phase === 'ended') txt = '0:00';
				if (timer.textContent !== txt) timer.textContent = txt;
			}
			const now = Date.now() + this.clockOffset;
			for (const t of this.state.teams) {
				const el = document.querySelector(`.pgTurn[data-team="${t.id}"]`);
				if (!el) continue;
				let txt = '';
				if (!t.count) txt = 'no players';
				else if (r.phase !== 'running') txt = 'ready';
				else if (now < t.cooldownUntil) txt = 'breathing';
				else {
					const i = t.members.findIndex(m => m.id === t.turnPlayerId);
					const secs = t.turnEndsAt ? Math.max(0, Math.ceil((t.turnEndsAt - now) / 1000)) : '';
					txt = (i > -1 ? 'P' + (i + 1) : '') + (t.build ? ' adding' : ' to start') + (secs !== '' ? ' · ' + secs + 's' : '');
				}
				if (el.textContent !== txt) el.textContent = txt;
			}
		}
		requestAnimationFrame(() => this.tickPanel());
	}
};

export default net;
