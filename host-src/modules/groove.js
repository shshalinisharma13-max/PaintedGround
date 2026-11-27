/* Painted Ground: the shared groove for Cooperate.
   A percussion-only layer (shaker, conga, bongo) locked to the piece's tempo, so it can never clash
   with the key changes in Sam's engine. It fades in as the teams' territories even out. */

import * as Tone from 'tone';

// 16 sixteenth-note steps per bar; numbers are velocities (0 = rest)
const PATTERNS = {
	shaker: [.55, .2, .35, .2, .5, .2, .35, .25, .55, .2, .35, .2, .5, .2, .35, .3],
	conga:  [.65, 0, 0, 0, 0, 0, .5, 0, 0, 0, .55, 0, 0, .4, 0, 0],
	bongo:  [0, 0, 0, .4, 0, 0, 0, .45, 0, 0, 0, .4, 0, 0, .35, .5]
};
const MIX = { shaker: 0.7, conga: 1.0, bongo: 0.8 };

const groove = {

	piece: null,
	voices: {},
	level: 0,
	step: 0,
	loop: null,

	init: function(piece) {
		this.piece = piece;
		for (const inst of Object.keys(PATTERNS)) {
			// a separate sampler, not borrowed from Sam's pool, so the teams' shapes are unaffected
			const v = piece.newSampler('percussion', 'percussion', inst, true);
			v.gainer.gain.value = 0;
			v.panner.pan.value = inst === 'conga' ? -0.25 : inst === 'bongo' ? 0.25 : 0;
			this.voices[inst] = v;
		}
		this.loop = new Tone.Loop((time) => this.tick(time), '16n').start(0);
	},

	tick: function(time) {
		const step = this.step;
		this.step = (this.step + 1) % 16;
		if (this.level < 0.01) return;
		for (const inst of Object.keys(PATTERNS)) {
			const vel = PATTERNS[inst][step];
			const v = this.voices[inst];
			if (!vel || !v) continue;
			if (v.sampler.isReady && !v.sampler.isReady()) continue;
			try { v.sampler.play('C1', vel, time + 0.1 + Math.random() * 0.01, 0.4); } catch (e) {}
		}
	},

	// 0 = silent, 1 = full groove
	setLevel: function(level) {
		level = Math.max(0, Math.min(1, level));
		if (Math.abs(level - this.level) < 0.005) return;
		this.level = level;
		for (const inst of Object.keys(this.voices)) {
			const v = this.voices[inst];
			const g = v.sampler.intrinsicGain * MIX[inst] * level;
			try { v.gainer.gain.rampTo(g, 1.5); } catch (e) { v.gainer.gain.value = g; }
		}
	}
};

export default groove;
