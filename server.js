// Painted Ground server: serves the phone page and the host screen, and runs the game.
// Node + Express + Socket.IO (same pattern as the Collaborative Hero Soundboard).

const path = require('path');
const fs = require('fs');
const os = require('os');
const http = require('http');
const express = require('express');
const QRCode = require('qrcode');
const { Server } = require('socket.io');
const { Game } = require('./game');

const PORT = process.env.PORT || 3000;
const HOST_KEY = process.env.HOST_KEY || '';        // optional password for the host screen
const TEAM_COUNT = parseInt(process.env.TEAMS || '4', 10);
const PUBLIC_URL = process.env.PUBLIC_URL || '';     // e.g. https://painted-ground.onrender.com

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// ---------- static files ----------

// Sam's samples, styles and images: use local copies if `npm run copy-assets` has been run,
// otherwise fall back to the Painting Music project folder this one sits inside.
function assetDir(name) {
	if (name === 'samples' && process.env.SAMPLES_DIR) return process.env.SAMPLES_DIR;
	// looks in host/<name>, then <name> next to this file, then Sam's project folder
	for (const dir of [path.join(__dirname, 'host', name), path.join(__dirname, name), path.join(__dirname, '..', 'public', name)]) {
		if (fs.existsSync(dir)) return dir;
	}
	return path.join(__dirname, 'host', name);
}

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'phone', 'index.html')));
app.use('/host/samples', express.static(assetDir('samples')));
app.use('/host/icons', express.static(assetDir('icons')));
app.use('/host', express.static(path.join(__dirname, 'host')));

app.get('/qr.svg', async (req, res) => {
	const url = joinUrl(req);
	const svg = await QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#111111', light: '#ffffff' } });
	res.type('image/svg+xml').send(svg);
});

app.get('/join-url', (req, res) => res.json({ url: joinUrl(req) }));

// the laptop's address on the local network (Wi-Fi / hotspot), so phones can reach it
function lanAddress() {
	for (const list of Object.values(os.networkInterfaces())) {
		for (const a of list || []) {
			if (a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.')) return a.address;
		}
	}
	return null;
}

function joinUrl(req) {
	if (PUBLIC_URL) return PUBLIC_URL.replace(/\/$/, '') + '/';
	const host = req.get('host') || '';
	const proto = req.get('x-forwarded-proto') || req.protocol;
	// opened as localhost on the laptop: phones can't use that, so give them the laptop's network address
	if (/^(localhost|127\.0\.0\.1|\[::1\])(:|$)/.test(host)) {
		const ip = lanAddress();
		if (ip) return `http://${ip}:${PORT}/`;
	}
	return `${proto}://${host}/`;
}

// ---------- game ----------

const game = new Game({
	teamCount: TEAM_COUNT,
	onEvent: (type, payload) => {
		if (type === 'shapeAdded' || type === 'shapeRemoved' || type === 'pointAdded' || type === 'fizzle' || type === 'turnSkipped' || type === 'shapeCaptured' || type === 'roundStarted' || type === 'roundEnded') {
			io.emit(type, payload);
		}
	}
});

let pending = false;
function broadcast() {
	if (pending) return;
	pending = true;
	setImmediate(() => {
		pending = false;
		io.emit('state', game.snapshot());
	});
}

setInterval(() => {
	if (game.tick()) broadcast();
}, 200);

// socket.id -> playerId, and playerId -> number of open sockets (a phone may reconnect)
const socketPlayer = new Map();
const playerSockets = new Map();

io.on('connection', (socket) => {
	const role = socket.handshake.query.role === 'host' ? 'host' : 'phone';

	if (role === 'host') {
		if (HOST_KEY && socket.handshake.query.key !== HOST_KEY) {
			socket.emit('hostDenied');
			socket.disconnect(true);
			return;
		}
		socket.join('hosts');
		socket.emit('state', game.snapshot());

		// the audio engine dropped a shape by itself (e.g. ran out of instruments)
		socket.on('engineRemoved', ({ id }) => {
			if (game.removeShape(id, 'engine')) broadcast();
		});
		socket.on('reset', () => { game.reset(); broadcast(); });

		// rounds and setup (host only)
		socket.on('startRound', ({ mode }, ack) => { const r = game.startRound(mode); if (typeof ack === 'function') ack(r); broadcast(); });
		socket.on('endRound', (_, ack) => { const r = game.endRound(); if (typeof ack === 'function') ack(r); broadcast(); });
		socket.on('toLobby', () => { game.toLobby(); broadcast(); });
		socket.on('configure', (cfg, ack) => { const r = game.configure(cfg || {}); if (typeof ack === 'function') ack(r); broadcast(); });
		return;
	}

	// ---- phones ----
	const playerId = String(socket.handshake.query.playerId || socket.id).slice(0, 64);
	socketPlayer.set(socket.id, playerId);
	playerSockets.set(playerId, (playerSockets.get(playerId) || 0) + 1);
	if (game.players.has(playerId)) game.setConnected(playerId, true);
	socket.emit('welcome', { playerId });
	socket.emit('state', game.snapshot());
	broadcast();

	socket.on('join', ({ teamId }, ack) => {
		const r = game.join(playerId, teamId);
		if (typeof ack === 'function') ack(r);
		broadcast();
	});

	socket.on('leave', (_, ack) => {
		const r = game.leave(playerId);
		if (typeof ack === 'function') ack(r);
		broadcast();
	});

	socket.on('tap', ({ x, y }, ack) => {
		const r = game.tap(playerId, Number(x), Number(y));
		if (typeof ack === 'function') ack(r);
		broadcast();
	});

	// Finish button: close the team's shape without hitting the first point
	socket.on('finish', (_, ack) => {
		const r = game.finish(playerId);
		if (typeof ack === 'function') ack(r);
		broadcast();
	});

	socket.on('disconnect', () => {
		socketPlayer.delete(socket.id);
		const n = (playerSockets.get(playerId) || 1) - 1;
		if (n <= 0) {
			playerSockets.delete(playerId);
			game.setConnected(playerId, false);
			broadcast();
		} else {
			playerSockets.set(playerId, n);
		}
	});
});

server.listen(PORT, () => {
	console.log(`Painted Ground running on port ${PORT}`);
	const ip = lanAddress();
	console.log(`  Phones: ${ip ? `http://${ip}:${PORT}/` : `http://localhost:${PORT}/`} (or scan the QR code on the host screen)`);
	console.log(`  Host screen: http://localhost:${PORT}/host/${HOST_KEY ? '?key=' + HOST_KEY : ''}`);
});
