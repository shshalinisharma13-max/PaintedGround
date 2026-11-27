/* Master piece object */

import Part from './Part.js'; // Part functions
import PartML from './PartML.js'; // Part functions
import { samplerMapping, samplerPool } from './samplerMappings.js'; // maps layer names to the appropriate constructor function
import * as Tone from 'tone'; // WebAudio API wrapper
import { Color } from '@svgdotjs/svg.js'; // Painted Ground: recolouring captured shapes
import interaction from './interaction.js';
import loopHandler from './loopHandler.js'; 
import scales from './scales.js';
import test from './test.js';
import ws from './websockets.js';
import Samplers_LoadMonitor from './Samplers_LoadMonitor.js'; // samplers-loaded callback class

export default  {
	
	_global: {
		bpm: 118,
		ai: false,
		transpose: 0,
		scaleDegree: false,
		movementType: false, // ['pulsar', 'figure']
		transposeEvery: false,
		scheduleCounter: 0,
		bassPart: false,
		transitioning: false,
		ending: false,
		saveShape: false,
		noBassFromShapes: false,
		partsRoster: {},
		partsInShapes: {},
		masterSideShapes: {},
		masterAreaShapes: {},
		masterComplexityShapes: {},
		cogNumerator: [0, 0],
		cogDenominator: 0
	},

	ticks: {'n': 0,'t': 0, 'n.': 0},
	loopHeartbeats: {},

	cog: function() {

		if(this.global.cogNumerator == 0) {
			return [0, 0];
		} else {
			return [this.global.cogNumerator[0] / this.global.cogDenominator, this.global.cogNumerator[1] / this.global.cogDenominator];
		}

	},

	lengthFactor: 60,

	areaBins: [0, 0.5, 1.6],
	complexityBins: [0, 0.66, 1.33],

	movementTypes: ['pulsar', 'ostinato', 'melodic'],
	movementType_weights: [0.5, 0.4, 0.1],
	// movementType_weights: [0,0,1],

	scaleDegrees: ['minorFruity', 'minor'],
	scaleDegree_weights: [0.3, 0.7],

	harmonies: ['III', 'IV', 'V'],
	bassTransposes: ['I', 'I', 'I', 'III', 'IV', 'V', 'VI', 'VII'],

	speeds: [8, 16, 16, 16],
	speedDivisors: ['n', 'n', 't', 'n.'],

	speedsLegato: ['4'],

	speedsBass: ['16n', '8t', '8n', '8n.'],
	speedsPulseBass: ['16n.', '16n', '16n', '16n', '16n', '8t', '8n.'],

	speedsPercussion: ['16n', '16n.', '8n.', '8n'],

	speedsBed: ['16n', '16n', '8t', '16n.', '8t', '8n.'],

	partTypes_pulsar: ['bed', 'pulse', 'builder', 'legato'],
	partTypeWeights_pulsar: [0.2, 0.6, 0.1, 0.1],

	partTypes_ostinato: ['bed', 'melodic', 'builder', 'legato'],
	partTypeWeights_ostinato: [0.3, 0.5, 0.1, 0.1],

	partTypes_melodic: ['bed', 'pulse', 'builder', 'legato', 'melodic'],
	partTypeWeights_melodic: [0.2, 0.2, 0.2, 0.1, 0.3],


	intervals: ['n','d','t'],
	intervalWeights: [0.5, 0.25, 0.25],


	instrumentRanges: {
		bass: {
			'piano': 1,
			'bassSynth': 2,
			'pianoUpright': 3,
			'tubaStac': 3
		},
		percussion: {
			'conga': 1,
			'bongo': 1,
			'bassdrum': 0,
			'snare': 1,
			'shaker': 1
		},
		mid: {
			'clarinet': 3,
			'clarinetVSCO': 3,
			'oboeStac': 3,
			'trumpetStac': 3,
			'trumpetVSCO': 3,
			'fluteStac': 4,
			'fluteVSCO': 4,
			'tromboneStac': 3,
			'oboeVSCO': 3,
			'bassoonVSCO': 3,
			'tenorTromboneVSCO': 3,
			'oldTromboneVSCO': 3,
			'tubaStac': 3,
			'marimba': 4,
			'violinSpic': 3,
			'violaSpic': 3,
			'piano': 4,
			'vibraphone': 5,
			'tubaStac': 2
		},	
		high: {
			'celesta': 5,
			'clarinet': 3,
			'clarinetVSCO': 3,
			'oldTromboneVSCO': 3,
			'tenorTromboneVSCO': 3,
			'tromboneStac': 3,
			'oboeStac': 4,
			'oboeVSCO': 4,
			'fluteStac': 5,
			'fluteVSCO': 5,
			'violinSpic': 4,
			'violaSpic': 4,
			'trumpetStac': 3,
			'trumpetVSCO': 3,
			'marimba': 5,
			'piano': 5,
			'vibraphone': 5
		},
		bed: {
			'celesta': 4,
			'fluteStac': 4,
			'piano': 4,
			'pianoUpright': 4,
			'marimba': 4,
			'clarinet': 3,
			'vibraphone': 4,
			'oboeStac': 4
		},
		legato: {
			'glock': 5,
			'celesta': 5,
			'piano': 5,
			'pianoUpright': 5,
			'marimba': 6,
			'vibraphone': 5
		}
	},

	matchBin: function(param, value) {
		
		console.log('doing the bin on '+param+', '+value);

		var ps = 'master' + param.charAt(0).toUpperCase() + param.slice(1) + 'Shapes';

		var list = this.global[ps];

		console.log(p, list);

		var closestShape = false;
		var closestValue = -1;
		var delta = Infinity;

		for(var p in list) {
			const test = Math.abs(value - p);
			if(test < delta) {
				delta = test;
				closestShape = list[p];
				closestValue = p;
			}
		}

		if(param == 'area') console.log('checking value '+value+ ' is more than '+closestValue * this[param+'Bins'][1]+' and less than '+closestValue * this[param+'Bins'][2], closestShape, closestValue, delta);
		if(closestShape && value > closestValue * this[param+'Bins'][1] && value < closestValue * this[param+'Bins'][2]) {
			return closestShape;
		} else {
			if(param == 'area') console.log('no closest shape!')
		}
		return false;

	},

	deleteFromArray: function(a, el) {
		var index = a.indexOf(el);
		if (index !== -1) {
		  a.splice(index, 1);
		}
	},
	
	matchSidesToType: function(sides) {
		if(this.global.masterSideShapes[sides]) {
			return this.global.masterSideShapes[sides];
		}
		return false;
	},

	matchAreaToSpeed: function(area) {
		return this.matchBin('area', area);
	},

	matchComplexityToDivisor: function(complexity) {
		return this.matchBin('complexity', complexity);
	},


	permuteMovement: function( options = {} ) {
		
		// UI
		interaction.flash();

		if(this.global.bassShapeID) {
			// console.log('killing bass part before transition...');
			this.killShape('seek');
		}

		// kill all inactive parts
		this.killAllInactiveShapes();

		// randomise instrument pool

		for(var cat in this.pool) {
			for(var instType in this.pool[cat]) {
				this.pool[cat][instType] = this.shuffleArray(this.pool[cat][instType]);
			}
		}

		if(!options.bpm || !(options.bpm >= 85 && options.bpm <= 125)) {
			options.bpm = 90 + this.randInt(21);
		} 		

		if(!options.transpose || !(options.transpose >= -3 && options.bpm <= 3)) {
			options.transpose = this.randInt(6) - 3;
		}

		if(!options.scaleDegree || !(this.scaleDegrees.includes(options.scaleDegree))) {
			options.scaleDegree = this.randWeightedElement(this.scaleDegrees, this.scaleDegree_weights, 0);
		}

		if(!options.movementType || !(this.movementTypes.includes(options.movementType))) {
			options.movementType = this.randWeightedElement(this.movementTypes, this.movementType_weights, 0.2);
		}

		if(!options.transposeEvery && options.movementType != 'melodic') {
			// probabilistic transpose
			if(this.prob(1)) {
				console.log('probabilistically transposing');
				options.transposeEvery = 2;
			}
		}

		if(options.transposeEvery % 2 > 0) {
			options.transposeEvery += 1; // only even numbers
		}

		Tone.Transport.bpm.rampTo(options.bpm, 5);
		this.transpose(options.transpose);
		this.global.transposeEvery = options.transposeEvery;
		this.global.bpm = options.bpm;
		this.global.scaleDegree = options.scaleDegree;
		this.global.movementType = options.movementType;

		// ws.send({ global: this._global }, 'permuteMovement');

	},

	killAllInactiveShapes: function() {
		var k = true;
		while(k) {
			k = this.killShape(false, 'exclusive', true, true);
		}
	},

	requestNewMovement: function() {
		ws.send({}, 'requestNewMovement');
	},

	killAllShapes: function() {
		const keys = Object.keys(this.shapes);
		const n = keys.length;
		for(var k in this.shapes) {
			this.killShape(k, 'prioritise', k == keys[n - 1], false);
		}

		interaction.exitDrawingMode();

		if(this.global.ai) {
			ws.send({ state: 'reset' }, 'resetCommand');
		} else {
			this.permuteMovement();
		}
	},

	killShape: function(method = false, onlyInactive = 'prioritise', updateBtns = true, sendNotification = true) {

		// method == 'seek': preferentially find bass shape to kill
		// method == 'avoid': exclude bass shape from kill list

		var killShapeKey = null;


		if(method && method != 'seek' && method != 'avoid') {
			// kill specific shape
			killShapeKey = method;
		} else {
			if(method && this.global.bassShapeID) {
				// get speed
				
				if(method == 'seek') {
					killShapeKey = this.global.bassShapeID;
				} else {
					killShapeKey = this.randKey(this.shapes, killShapeKey = this.global.bassShapeID, 'active', false, onlyInactive == 'exclusive');
				}

			} else {
				killShapeKey = this.randKey(this.shapes, false, 'active', false, onlyInactive == 'exclusive');
			}
			
			if(typeof killShapeKey == 'undefined' || killShapeKey == null) {
				return false;
			}	
		}

	

		interaction.removeShape(killShapeKey);


		// check if part is in use by others layers before deleting
		if(this.global.partsInShapes[ this.shapes[killShapeKey].partID ][killShapeKey]) {
			delete this.global.partsInShapes[ this.shapes[killShapeKey].partID ][killShapeKey];
			if(!Object.keys(this.global.partsInShapes[ this.shapes[killShapeKey].partID ]).length) {
				console.log('no other shapes using part, deleting');
				delete this.parts[ this.shapes[killShapeKey].partID ];
				delete this.global.partsInShapes[ this.shapes[killShapeKey].partID ];
			} else {
				console.log('other shapes using part, not deleting');
			}
		}




		var pt = this.shapes[killShapeKey].partType;

		if(pt == 'bass') {
			console.log('updating global bass setting');
			this.global.bassShapeID = false;
		} else if (pt == 'percussion') {
			console.log('updating global percussion setting');
			this.global.percussionShapeID = false;
		}

		if(this.global.partsRoster[pt]) {
			for(var i in this.global.partsRoster[pt]) {
				if(this.global.partsRoster[pt][i] == this.shapes[killShapeKey].partID) {
					// console.log('found parts roster deleting', this.shapes[killShapeKey].partID);
					this.deleteFromArray(this.global.partsRoster[pt], this.shapes[killShapeKey].partID);
					if(!this.global.partsRoster[pt].length) {
						// console.log('also deleting empty roster cateogry', pt);
						delete this.global.partsRoster[pt];
						// console.log(this.global.partsRoster[pt]);
					}
				}
			}
		}

		// kill layers (return samplers to pool)
		for(var l = 0; l < this.shapes[killShapeKey].layerIDs.length; l++) {
			var lid = this.shapes[killShapeKey].layerIDs[l];
			var s = this.layers[lid].s;
			
			this.pool[s.cat][s.instType].push(this.layers[lid].s);
			delete this.layers[lid];
		}

		
		// remove shape from similarity lists if present
		for(var i of ['Area', 'Side', 'Complexity']) {

			var v = Object.values(this.global['master'+i+'Shapes']);
			var k = Object.keys(this.global['master'+i+'Shapes']);

			
			var j = v.indexOf(killShapeKey);
			if(j > -1) {
				// console.log('deleting shake key from similarity list');
				delete this.global['master'+i+'Shapes'][ k[j] ];
			}
		}

		
		
		// update centre of gravity
		interaction.updateCentreOfGravity(this.shapes[killShapeKey].area, this.shapes[killShapeKey].centre, -1);

		delete this.shapes[killShapeKey];

		// Painted Ground: tell the network layer the engine dropped this shape
		if(typeof this.onShapeKilled === 'function') this.onShapeKilled(killShapeKey);
		
		if (killShapeKey.indexOf('bass') == -1 && updateBtns) {
			console.log('updating button states');
			interaction.updateInstButtonsState();
		}

		if(sendNotification) {
			if(this.global.ai) ws.send({ hash: killShapeKey }, 'killShape');
		}

		
		return killShapeKey;

	},

	reinitLoop: function(divisor) {
		loopHandler(divisor, this.ticks, this, scales);
	},

	addPartFromBackend: function(data) {

		const _this = this;
		const synth = new Tone.PolySynth().toDestination();

		data = JSON.parse(data);

		// format the data
		const noteData = [];
		for(var n in data.notes) {
			const note = data.notes[n];
			noteData.push({
				time: note.start_time,
				velocity: note.velocity / 127,
				note: note.notes.map((n) => Tone.Frequency(n, "midi").toNote()),
				duration: note.duration
			});
		}

		console.log('bork', noteData, _this.pool.bed.tunedPerc[0]);

		const part = new Tone.Part(((time, value) => {
				console.log('woot', value);
				// the value is an object which contains both the note and the velocity
				_this.pool.bed.tunedPerc[0].sampler.play( value.note, value.velocity, time, '8n');
			}),noteData).start(0);
		
		part.loop = true;
		part.loopStart = 0;

		const lastNote = data.notes[ data.notes.length - 1];

		part.loopEnd = lastNote.start_time + lastNote.duration;
		Tone.Transport.start();

		// const synth = new Tone.Synth().toDestination();

	},

	loadTestPayload: function() {

		const _this = this;

		// get test data
		var xhr = new XMLHttpRequest();

		// Setup our listener to process request state changes
		xhr.onreadystatechange = function () {

			// Only run if the request is complete
			if (xhr.readyState !== 4) return;

			// Process our return data
			if (xhr.status >= 200 && xhr.status < 300) {
				// This will run when the request is successful
				// It checks to make sure the status code is in the 200 range

				_this.addPartFromBackend(xhr.response);


				console.log('success!', _this.testJSON);
			} else {
				// This will run when it's not
				console.log('The request failed!');
			}

			// This will run either way
			// All three of these are optional, depending on what you're trying to do
			console.log('This always runs...');

		};

		// Create and send a GET request
		// The first argument is the request type (GET, POST, PUT, DELETE, etc.)
		// The second argument is the endpoint URL
		xhr.open('GET', './markov_data_packet_example.json');
		xhr.send();
	},

	init: function() {

		const _this = this;



		// set Tone.js parameters				
		Tone.context._latencyHint = "playback";
		Tone.context._latencyHint = 0;
		Tone.context.lookAhead = 0.2;
		Tone.context.lookAhead = 0.0;
		// Tone.context.debug = true;
		// Tone.Loop.debug = true;

		// init WebSockets		
		// Painted Ground: no AI back end, so the WebSocket to localhost:5001 is not opened.
		// ws.init(this, interaction.showAIButton);
		this.ws = ws;

		this.global = new Proxy(this._global, {
			set: function (target, key, val) {
				target[key] = val;
				
				var d = document.getElementById('global_'+key);
				if (d) d.innerHTML = val;

				return true;
			}
		});

		// interaction.initSync();

		/* TONE.JS master routings */
		this.masterGain = new Tone.Gain(0.5).toDestination();
		this.masterCompressor = new Tone.Compressor(-22, 3).connect(this.masterGain);
		this.masterReverb = new Tone.Reverb(1.5).connect(this.masterCompressor);
		this.masterReverb.wet.value = 0.333;

		this.preReverbGain = new Tone.Gain(1.0).connect(this.masterReverb);

		this.hpFilter = new Tone.Filter(220, "highpass").connect(this.preReverbGain);

		


		interaction.init(this);

		Tone.Transport.bpm.value = this.global.bpm;

		for(var d in this.ticks) {
			loopHandler(d, this.ticks, this, scales);
		}

		// debug loop monitor to find disappearing loop handlers
		console.log('setting up loop monitor');
		window.setInterval(function() {	
			if ( !_this.global.ai && Tone.Transport.state == 'started' ) {
				const t = Date.now();
				for(var n in _this.loopHeartbeats) {
					if(t - _this.loopHeartbeats[n] > 1000) {
						/* document.getElementById('logos').innerHTML = `
							<b>DORMANT LOOP HANDLER FOR ${n}</b>. Attempting to automatically restart...
						`;
						*/
						document.getElementById('logos').style.opacity = 0.5;
						console.log(`DORMANT LOOP HANDLER FOR ${n}. Attempting to restart automatically...`);
						_this.reinitLoop(n);
					}
				}

			}
			
		}, 1000);
		


		/* Start loading samplers; first set up monitor callback */
		this.monitor = new Samplers_LoadMonitor(interaction.samplersLoaded, function() {
			_this.loadNextSampler();
		});



		this.pool = {};

		this.unrolledInstruments = [];
		for(var cat in samplerPool) {
			for(var instType in samplerPool[cat]) {
				for(var inst in samplerPool[cat][instType]) {
					this.unrolledInstruments.push({
						inst: samplerPool[cat][instType][inst],
						instType: instType,
						cat: cat
					});
				}
			}
		}

		console.log(this.unrolledInstruments);
		this.instrumentIndex = 0;
		/* for(var cat in samplerPool) {
			
			this.pool[cat] = {};
			for (var instType in samplerPool[cat]) {

				this.pool[cat][instType] = [];

				for (var id in samplerPool[cat][instType]) {

					var inst = samplerPool[cat][instType][id];

					var m = monitor;

					var dest = this.hpFilter;
					if(cat == 'bass') {
						dest = this.preReverbGain; // bypass HPF for bass-register samplers
						if(inst == 'bassSynth') m = null; // disable load monitor, not needed for synth
					}

					var gainer = new Tone.Gain(1.0).connect(dest);
					var panner = new Tone.Panner(0).connect(gainer);
					var sampler = samplerMapping( inst, panner, m, cat == 'legato' );

					this.pool[cat][instType].push({
						inst: inst,
						gainer: gainer,
						panner: panner,
						sampler: sampler,
						instType: instType,
						cat: cat
					});
				}

			}
		} */

		/* // sample options object for permuteMovement()
		{
			bpm: 85,
			transpose: -3,
			transposeEvery: 2,
			scaleDegree: 'minorFruity',
			movementType: 'ostinato'
		}
		*/

		this.permuteMovement();

		this.loadNextSampler();


	},

	newSampler: function(cat, instType, inst = false, noMonitor = false) {
		var m = this.monitor;
		var dest = this.hpFilter;

		console.log('batch loading '+inst, instType, cat);
		if(cat == 'bass') {
			dest = this.preReverbGain; // bypass HPF for bass-register samplers
			if(inst == 'bassSynth') {
				m = null; // disable load monitor, not needed for synth
				
			}
		}

		if(noMonitor) {
			m = null; // runtime instantiation of sampler, no monitor needed
		}

		const gainer = new Tone.Gain(1.0).connect(dest);
		const panner = new Tone.Panner(0).connect(gainer);
		const sampler = samplerMapping( inst, panner, m, cat == 'legato' );
		return {
			inst: inst,
			gainer: gainer,
			panner: panner,
			sampler: sampler,
			instType: instType,
			cat: cat
		}
	},

	loadNextSampler: function() {
		const _this = this;

		interaction.updateProgressBar( parseFloat(this.instrumentIndex / this.unrolledInstruments.length) );

		if(this.instrumentIndex < this.unrolledInstruments.length) {

			const i = this.unrolledInstruments[this.instrumentIndex];
			const cat = i.cat;
			const instType = i.instType;


			if(!this.pool[cat]) {
				this.pool[cat] = {};
			}
			if(!this.pool[cat][instType]) {
				this.pool[cat][instType] = [];
			}

			var inst = i.inst;

			this.pool[cat][instType].push( this.newSampler( cat, instType, inst) );			
			
			this.instrumentIndex++;
			if(cat == 'bass') {
				if(inst == 'bassSynth') {
					this.loadNextSampler();	
				}
			}


		} else {
			console.log('Finished batching sampler loads');
			this.monitor.topCallback();
			interaction.hideLoadingScreen();
			
			interaction.msgWelcome();
		}

		
	},

	toggleTransport: function() {

		this.transportCommand(Tone.Transport.state == 'started' ? 'stop' : 'start');	
		
	},

	transportCommand: function(command = 'stop') {

		const _this = this;
		if(command == 'stop') {
			interaction.setPlayButton('paused');
			Tone.Transport.stop(); 
			Tone.Transport.seconds = 0;

			_this.fadeTimeout = window.setTimeout(function(){
				_this.preReverbGain.gain.rampTo(0, 0.1);
			}, 200);

			if(this.global.ai) ws.send({ state: 'stopped' }, 'transportCommand');

		} else {

			if(_this.fadeTimeout) {
				console.log('clearing fadeTimeout');
				window.clearTimeout(_this.fadeTimeout);
				delete _this.fadeTimeout;
			}

			interaction.setPlayButton('playing');
			Tone.start();

			this.preReverbGain.gain.value = 1.0;
			Tone.Transport.start(); 


			if(this.global.ai) ws.send({ state: 'playing' }, 'transportCommand');
		}
	},

	shuffleArray: function(arr) {
		var narr = arr
		    .map(value => ({ value, sort: Math.random() }))
		    .sort((a, b) => a.sort - b.sort)
		    .map(({ value }) => value);
		   
		return narr;
	},

	startAI() {
		this.global.ai = true;
		this.global.movementType = 'AI';
		this.killAllShapes();
		interaction.setAIButton('on');
		ws.send({ state: 'on' }, 'aiCommand');
	},

	stopAI() {
		this.global.ai = false;
		this.killAllShapes();
		this.global.movementType = 'pulsar';
		interaction.setAIButton('off');
		ws.send({ state: 'off' }, 'aiCommand');
	},

	startPruning() {
		this.global.pruning = true;
		this.global.transitioning = 'pruning';
		console.log('starting pruning');
		this.tickPruning();

		if(this.global.ai) ws.send({ state: 'starting' }, 'pruningCommand');
	},

	stopPruning() {
		this.global.pruning = false;
		this.global.transitioning = false;
		interaction.setPruningButton('off');
		if(this.global.ai) ws.send({ state: 'stopping' }, 'pruningCommand');
	},

	tickPruning() {

		var _this = this;

		if(this.global.pruning && Object.keys(this.shapes).length > 3) {

			interaction.setPruningButton('on');
			this.killShape('seek');
			window.setTimeout(function() {
				_this.tickPruning();
			}, 300 + Math.random() * 300);
		} else {
			this.global.pruning = false;
			this.global.transitioning = false;		
			interaction.setPruningButton('off');

			if(this.global.ai) ws.send({ state: 'stopping' }, 'pruningCommand');
		}
	},

	initDiluendo() {

		this.global.transitioning = 'diluendo';
		this.global.velMult = 1;
		interaction.setDiluendoButton('on');

		if(this.global.ai) ws.send({ state: 'starting' }, 'diluendoCommand');

	},

	cancelDiluendo() {

		this.global.transitioning = false;
		this.global.velMult = 1;
		interaction.setDiluendoButton('off');
		if(this.global.ai) ws.send({ state: 'stopping' }, 'diluendoCommand');

	},

	initCrescendo() {

		this.global.transitioning = 'crescendo';
		this.global.velMult = 1;
		interaction.setCrescendoButton('on');
		if(this.global.ai) ws.send({ state: 'starting' }, 'crescendoCommand');

	},

	cancelCrescendo() {

		this.global.transitioning = false;
		this.global.velMult = 1;
		interaction.setCrescendoButton('off');
		if(this.global.ai) ws.send({ state: 'stopping' }, 'crescendoCommand');

	},

	randInt(range) {
		return Math.floor( Math.random() * range );
	},

	makePart(partType, length = 10 + Math.floor( Math.random() * 12), speed = null) {
		
		switch(partType) {

			case 'bassPulse':
				var dur = 1.1;
				if(speed == '8t') {
					dur = 1.5;
				} else if (speed == '8n.') {
					dur = 4.5;
				}
				return new Part([], this.global, 'bass').fill([ [0] ], length, 1, dur).velocityRamp({'min': 0, 'maxPos': 0.6, 'type': 'linear'}).generateModulationSchedule({
					excludeMods: ['II'], // exclude particular modulations, e.g. ['II','III']
					repeats: (speed == '8n.' || speed == '8t' ? 1 : 2) + this.randInt(3),
					startWithTonic: this.prob(0.7),
					scheme: 'ABABCDABABEE'
				});

			case 'bass':
				var dur = 1.15;
				if(speed == '8t') {
					dur = 1.5;
				} else if (speed == '8n.' || speed == '8n') {
					dur = 3;
				}


				var notes = [];
				var numRests = this.randInt(5);

				var build = this.prob(0.3);

				if(build) {
					numRests = 0;
				}

				for(var i = 0; i < length; i++) {
					var n = this.randInt(7);
					for(var j = 0; j < 2; j++) {
						if (i < length - numRests) {
							notes.push([n]);
						} else {
							notes.push([]);
						}
					}
				}

				var p = new Part(notes, this.global, 'bassFree').generateModulationSchedule({
					// excludeMods: ['VI', 'VII'], // exclude particular modulations, e.g. ['II','III']
					repeats: 3 + this.randInt(2),
					startWithTonic: true,
					scheme: 'ABACDE'
				}).fixDur(dur);
				
				if(build) {
					p.initBuild(2, speed, 'forward', 3);
				}

				return p; 

			case 'bassTransposer':
				var dur = 1.0;
				if(speed == '8t') {
					dur = 1.5;
				} else if (speed == '8n.' || speed == '8n') {
					dur = 2.5;
				}
				
				var subLen = Math.ceil(length / 4);
				var m = [];

				for(var i = 0; i < 3 + this.randInt(4); i ++) {
					var n = this.randElement(this.bassTransposes);
					var repeats = 1 + this.randInt(3);
					for(var j = 0; j < repeats; j++) {
						m.push(n);
					}
				}


				this.global.transposeEvery = speed.indexOf('16') > -1 ? 4 : 2; // speed == '16n' ? 4 : 3;

				var p = new Part([[ 0 ]], this.global, 'bass').fill([[ 0 ]], subLen, 0.8, dur);
				p._modulationData.schedule = m;


				return p;

			case 'pulse':
				var notes = [];
				var figLength = 2 + this.randInt(2);
				for(var i = 0; i < figLength; i++) {
					var n1 = this.prob(0.75) ? 0 : (this.prob(0.5) ? 3 : 4);
					var n2 = n1 == 0 ? (this.prob(0.5) ? 3 : 4) : (this.prob(0.5) ? 0 : 5);
					if (this.prob(0.33)) {
						notes.push([n1]);
					} else {
						notes.push([n1, n2]);
					}
				}
				return new Part([], this.global, 'melodic').fill( notes, length, 2).velocityRamp({'min': 0.2, 'max': 0.8, 'maxPos': 0.5, 'type': 'linear'});

			case 'percussion':
				var n1 = this.randInt(6);
				var n2 = this.randInt(6);
				var notes = [[n1], [n1], [n2], [n1], [n1], [n1, n2], [n1], [n1] ];
				var p = new Part(notes, this.global, 'static');
				for(var i = 0; i < p.pattern.length; i++) {
					for(var j = 0; j < p.pattern[i].length; j++) {
						p.pattern[i][j].data.vel = i % 2 == 0 ? 0.9 : 0.5;
						p.pattern[i][j].data.dur = 2;
					}
					
				}
				return p;


			case 'bed':
				var notes = [];
				var figLength = 3 + this.randInt(3);
				for(var i = 0; i < figLength; i++) {
					var n1 = this.prob(0.75) ? 0 : (this.prob(0.5) ? 2 : 3);
					var n2 = n1 == 0 ? (this.prob(0.5) ? 3 : 4) : (this.prob(0.5) ? 5 : 6);
					notes.push([n1, n2]);
				}
				var b = new Part([], this.global, 'melodic').fill(notes, length, 1, 1) // 
				// velocity ramp?
				if (this.prob(0.35)) {
					b.velocityRamp({ type: 'slow' });
				} else {
					b.randVel(0.2, 0.6);
				}
				return b;

			case 'melodic':
				return new Part([], this.global, 'melodic').generate({
					density: 0.7,
					polyphonic: true,
					length: length,
					polyphonicDensity: 0.3,
					duration: 1.5,
					velMin: 0.65,
					velMax: 0.85
				});
			case 'builder':
				return new Part( [], this.global, 'melodic').generate({
					density: 0.8,
					polyphonic: true,
					length: length,
					polyphonicDensity: 0.4,
					duration: 1.5,
					velMin: 0.7,
					velMax: 0.9
				}).initBuild(2, speed, 'forward');
				break;
			case 'legato':
				var p = new Part([], this.global, 'melodic').generate({
					density: 0.45,
					polyphonic: true,
					length: length,
					polyphonicDensity: 0.4,
					duration: 1.5,
					velMin: 0.8,
					velMax: 1.0
				});
				p._wasOriginalLegato = true;
				return p;


			default:
				console.log('ERROR! Invalid part type ' + partType);
				return false;
		}

	},

	transpose: function(offset, time) {
    	this.global.transpose += offset;
    	if (this.global.transpose <= -6) { 
    		this.global.transpose += 12;
    	} else if (this.global.transpose > 6) {
    		this.global.transpose -= 12;
    	}

    	if(this.global.ai) ws.send({ value: this.global.transpose }, 'transposeCommand');

    	this.muteAllLegato(time);
    	
    },

    muteAllLegato: function(time) {
    	for(var l in this.layers) {
    		if(this.layers[l].legato) {
    			//  console.log('legato muting: '+l);
    			this.layers[l].s.sampler.mute(time);
    		}
    	}

    },

    weightsToRanges(weights) {
    	var r = [];
    	var t = 0;
    	for(var w in weights) {
    		t += weights[w];
    		r.push(t);
    	}
    	return r;
    },

    randElement(arr) {
    	return arr[ Math.floor( Math.random() * arr.length) ];
    },

    randProp(obj, exclude = false) {
    	var k = Object.keys(obj);
    	if (exclude) this.deleteFromArray(k, exclude);
    	var n = Math.floor(Math.random() * k.length);
    	return obj[ k[n] ];
    },

    randKey(obj, exclude = false, prioritiseProp = false, prioritisePropValue = false, exclusive = false) {
    	
    	var k = Object.keys(obj);

    	if (exclude) this.deleteFromArray(k, exclude);

    	if(prioritiseProp) {
    		var k2 = [];
    		for(var i in k) {
    			// console.log('i',i,'k',k, obj[ k[i] ], obj);
    			if(obj[ k[i] ][prioritiseProp] == prioritisePropValue) {
    				k2.push(k[i]);
    			}
    		}
    		if(k2.length || exclusive) {
    			k = k2;
    		} 
    	}
    	return k[ Math.floor( Math.random() * k.length) ];
    },

    randWeightedElement: function(arr, weights, update) {

    	

    	var ranges = this.weightsToRanges(weights);
    	var k = Math.random();

    	var i = ranges.length;
    	while(ranges[i-1] > k) {
    		i--;
    	}

    	if(update) {
    		// update weights to favour others
    		var debitMe = weights[i] * update;
    		var creditOthers = debitMe / (weights.length - 1);

    		for(var w in weights) {
    			if(w == i) {
    				weights[w] -= debitMe;
    			} else {
    				weights[w] += creditOthers;
    			}
    		}


    	}

    	return arr[i];


    },


    prob: function(probability = 0.5) {
    	return Math.random() < probability;
    },

    rPartType: function(updateWeights = 0.05) {
    	if(!this['partTypeWeights_'+this.global.movementType+'_live']) {
    		this['partTypeWeights_'+this.global.movementType+'_live'] = [...this['partTypeWeights_'+this.global.movementType]]; // clone unaltered weights

    	}
    	return this.randWeightedElement(this['partTypes_'+this.global.movementType], this['partTypeWeights_'+this.global.movementType+'_live'], updateWeights);
    },

    rInterval: function(updateWeights = 0.05) {
    	if(!this.intervalWeights_live) {
    		this.intervalWeights_live = [...this.intervalWeights]; // clone unaltered weights
    	}
    	return this.randWeightedElement(this.intervals, this.intervalWeights_live, updateWeights);
    },

    rSpeed: function(updateWeights = 0.05) {
    	if(!this.speedWeights_live) {
    		this.speedWeights_live = [...this.speedWeights]; // clone unaltered weights
    	}
    	return this.randWeightedElement(this.speeds, this.speedWeights_live, updateWeights);
    },

    grabInstrument: function(match) {
    	for(var cat in this.pool) {
    		for(var instCat in this.pool[cat]) {
    			for(var i in this.pool[cat][instCat]) {
    				if(this.pool[cat][instCat][i].inst.indexOf(match) > -1) {
    					return this.pool[cat][instCat].splice(i, 1)[0];
    				}
    			}
    		}
    	}
    	return null;
    },

    // Painted Ground: a captured shape keeps its part (notes and rhythm) but changes to the
    // capturing team's instrument family and colour.
    reassignShape: function(hash, instType, colour) {
    	const shape = this.shapes[hash];
    	if(!shape) return false;
    	for(const lid of shape.layerIDs) {
    		const layer = this.layers[lid];
    		if(!layer || !layer.s || layer.s.instType === instType) continue;
    		const old = layer.s;
    		let range = old.cat;
    		let cat = this.pool[range] ? this.pool[range][instType] : null;
    		if(!cat || !cat.length) {
    			const t = this.grabAnyCategory(instType);
    			if(!t) { console.log('no free '+instType+' instrument, keeping old timbre'); continue; }
    			cat = t.category;
    			range = t.range;
    		}
    		// prefer an instrument whose samples have finished loading
    		let idx = cat.length - 1;
    		for(let k = cat.length - 1; k >= 0; k--) {
    			if(!cat[k].sampler.isReady || cat[k].sampler.isReady()) { idx = k; break; }
    		}
    		const s = cat.splice(idx, 1)[0];
    		s.sampler.legato = old.sampler.legato;
    		this.pool[old.cat][old.instType].push(old);
    		layer.s = s;
    		const oct = this.instrumentRanges[range] ? this.instrumentRanges[range][s.inst] : undefined;
    		if(typeof oct !== 'undefined') layer.octave = oct;
    		s.panner.pan.value = layer.pan;
    		s.gainer.gain.value = s.sampler.intrinsicGain * layer.gain * (layer.teamGain || 1);
    	}
    	shape.instType = instType;
    	shape.color = colour;
    	if(shape.group) {
    		const base = new Color(colour).to('#000');
    		shape.group.find('path').forEach(p => p.fill(base.at(0.12 * Math.random()).toHex()));
    		const ph = shape.group.findOne('.playhead');
    		if(ph) ph.fill(colour);
    	}
    	this.replenishPool();
    	return true;
    },

    grabAnyCategory: function(instType = false) {
    	for(var i in this.pool) {
    		if(i != 'bass' /* && i != 'percussion' */) {
    			for (var j in this.pool[i]) {
    				if(this.pool[i][j].length > 0 && (!instType || j == instType)) {
    					return { category: this.pool[i][j], range: i };
    				}
    			}
    		} else {
    			console.log('ignoring pool '+i);
    		}
    	}

    	return false;
    },

    lockBassPercUpbeat: function() {

		if(this.global.bassShapeID && this.global.percussionShapeID) {

			var bp = this.parts[ this.shapes[this.global.bassShapeID].partID ];
			var pp = this.parts[ this.shapes[this.global.percussionShapeID].partID ];
			

			var pSpeed = this.shapes[this.global.percussionShapeID].speed;

			// lock new part to up-beat
			var b = bp._positions[ this.shapes[ this.global.bassShapeID ].speed ];

			// console.log('existing bass part position: '+b, this.shapes[ this.global.bassShapeID ].speed);

			pp._positions[ pSpeed ] = b % 2 == 0 ? 0 : 1;

			console.log('perc part', pp);
			return true;
		} else {
			return false;
		}
		

    },

    receiveCommand( data ) {

    	const _this = this;

    	console.log('NEW DATA', data);

    	// THIS IS BAD! GET BACK-END TO RETURN HASH
    	if(!data.id) {
    		const keys = Object.keys(this.shapes).sort();
    		data.id = keys[ keys.length - 1];
    		console.log('bad hash: ', data.id);
    	} else {
    		console.log('good hash: ', data.id);
    	}


    	const ts = Date.now();

    	const layerIDs = [];

    	const speed = '16n';

    	if(data.bpm ) {

    		const inst = data.instrument;
    		const partID = 'p_' + ts;
    		
    		// update tempo
    		this.global.bpm = data.bpm;
    		Tone.Transport.bpm.value = this.global.bpm;

    		const partML = new PartML(data.notes, data.id);

    		let s = null;
    		if(inst == 'bass') {
    			s = this.pool.bass.bass.shift();
    			console.log('BASS',s);
    		} else {
    			s = this.grabInstrument(inst);
    		}
    		
    		this.parts[partID] = partML;


    		const part = new Tone.Part(((time, value) => {
    			// console.log('borko', time, value);
				// the value is an object which contains both the note and the velocity
				if(value.velocity > 0) {

					if(_this.shapes[value.shapeHash] && _this.shapes[value.shapeHash].active) {
						for(var i in value.notes) {
							s.sampler.play(value.notes[i], value.velocity, time, value.duration);
						}
					}
					
					Tone.Draw.schedule(() => {
					
						if(_this.shapes[value.shapeHash]) {
							const shape = _this.shapes[value.shapeHash];
							var currentStep = shape.group.findOne('[data-hash="' + value.shapeHash + '"] .step#step' + value.index);
							currentStep.animate(50, 0, 'now').attr({
								'r': 5 + 15 * 1,
								'opacity': 1.0
							}).animate(750, 100, 'after').attr({
								'r': 0,
								'opacity': 1.0
							});
							shape.playhead.center( currentStep.attr('cx'), currentStep.attr('cy'));
						}

					}, time + 0.1);
					
				}

				//triggerAttackRelease(value.notes.map( (n) => Tone.Frequency(n, "midi").toNote() ), value.duration, time, value.velocity);
			}), partML.pattern ).start(0);

			part.loop = true;
			part.loopStart = 0;

			const lastNote = data.notes[ data.notes.length - 1];

			part.loopEnd = lastNote.start_time + lastNote.duration;


			Tone.Transport.start();




    		if(s == null) {
    			console.error("Could not find free instrument matching " + inst);
    			return false;
    		}

	    	const layerID = 'layer_' + Date.now() + '_' + s.inst;

			this.layers[layerID] = {
				s: s,
				gain: 1,
				pan: 0,
				part: partID,
				speed: speed,
				legato: false,
				harmony: null,
				octave: 0
			}

			this.layers[layerID].s.gainer.gain.value = this.layers[layerID].s.sampler.intrinsicGain * this.layers[layerID].gain;
			this.layers[layerID].s.panner.pan.value = this.layers[layerID].pan;

			layerIDs.push(layerID);
    		
    		
	    	// replenish pool
	    	if(inst !== 'bass') {

	    		
	    		const cat = s.cat;
	    		const instType = s.instType;
	    		const instrument = s.inst;
	    		console.log(`in AI mode, loading new sampler to pool ${cat} ${instType} ${instrument}`);
	    		this.pool[cat][instType].push( this.newSampler(cat, instType, instrument, true) );
	    	}

	    	interaction.renderShape({
	    		hash: data.id,
	    		layerID: layerID, 
	    		partID: partID, 
	    		speed: speed, 
	    		allLayerIDs: layerIDs,
	    		partType: 'ML',
	    		matchSides: false,
				matchArea: false,
				matchComplexity: false
	    	});

	    	
		    
    	} else if (data.command == 'newMovement') {
    		this.permuteMovement(data.payload);
    	}
    },

    shuffle: function(array) {
	  for (let i = array.length - 1; i > 0; i--) {
	    let j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i

	    // swap elements array[i] and array[j]
	    // we use "destructuring assignment" syntax to achieve that
	    // you'll find more details about that syntax in later chapters
	    // same can be written as:
	    // let t = array[i]; array[i] = array[j]; array[j] = t
	    [array[i], array[j]] = [array[j], array[i]];
	  }
	},

    replenishPool: function() {
    	
	    const replenish = {};
    	

    	// category-based replenishing
    	for(var range in this.pool) {
    		
    		if(range !== 'bass') {
    			for (var instType in this.pool[range]) {
    				
	    			if(!this.pool[range][instType].length) {
	    				console.log(`empty category: ${range} / ${instType}`);
	    				
	    				const keys = Object.keys(this.layers);
	    				this.shuffle(keys);

	    				for(var k in keys) {
	    					const l = this.layers[ keys[k] ];
	    					if(l.s.instType == instType) {
	    						const newInst = l.s.inst;
	    						console.log(`found matching instrument ${newInst}`);
	    						if(!replenish[range]) {
	    							replenish[range] = {};
	    						}
	    						replenish[range][instType] = newInst;
	    						break;
	    					}
	    				}
	    			}
	    		}
    		}
    		
    	}

    	for(var range in replenish) {
    		for(var instType in replenish[range]) {
    			const inst = replenish[range][instType];
    			console.log(`replenishing ${range}->${instType} with ${inst}`);
    			this.pool[range][instType].push( this.newSampler(range, instType, inst, true) );
    		}
    	}
    
    	

    },

    newLayers: function(options = {}) {

    	if(this.global.ai) {
    		
    		// TESTING
    		// ai mode enabled -- send info to back-end

    		ws.sendShape( JSON.parse(JSON.stringify( this.shapes[ options.hash ] )), options.hash, interaction.config.dim);
    		
    		return true;

    		/*
    		let newPart = null;
    		
    		if(Object.keys(this.parts).length == 3) {
    			// create bass part if three shapes already on canvas
    			newPart = test.newPartBass(options.hash);
    		} else {
    			// apply 'bingo part' (new shape follows existing shape exactly) if existing line found
    			
    			let foundBingo = false;
    			for(var s in this.shapes) {
    				if(this.shapes[s].sides == 2) {
    					foundBingo = this.shapes[s].partID;
    					break;
    				}
    			}
    			if(foundBingo) {
    				console.log('bingoing');
    				newPart = test.bingoPart(foundBingo, options.hash);
    			} else {
    				newPart = test.newPart(options.hash); // randomised new part
    			}
    		}
			
			console.log(newPart);
    		this.receiveCommand( newPart );
    		*/
    		
    	} 

    	var hash = options.hash;
    	var sides = options.sides;
    	var area = options.area;
    	var length = options.length;
    	var complexity = options.complexity;
    	var distFromCentre = options.distFromCentre; 
    	var panCentre = options.panCentre;

    	var now = Date.now();
    	var layerID = null;

    	var layerIDs = [];

    	// check what's already happening; choose new part category
    	var newPartType = 'melodic';

    	var partID = '';
    	var speed = 0;
    	var speedDivisor = '';
    	var partToCopy = false;

    	var nl = Object.keys(this.layers).length;

    	var bassPart = this.global.bassShapeID ? this.parts[ this.shapes[this.global.bassShapeID].partID ] : false;
    	// var percPart = this.global.percussionShapeID ? this.parts[ this.shapes[this.global.percussionShapeID].partID ] : false;

    	var matchSides = false;
		var matchArea = false;
		var matchComplexity = false;

		const patternLength = Math.max(4, Math.round(length / this.lengthFactor));



    	var remainingInsts = this.grabAnyCategory();
    	if(!remainingInsts) {
    		// kill existing shape/layers/part
    		this.killShape('avoid');
    	}

    	if(nl === 0) {
    		newPartType = 'bed';
    	} else {
    		// check if bass layer already present
    		var ns = Object.keys(this.shapes).length;
    		if(!bassPart && !this.global.noBassFromShapes && distFromCentre <= this.bassRadius) {
				
				// create bass layer
				newPartType = 'bass';
				var length = 0;

				switch (this.global.movementType) {
					case 'pulsar':
						partID = 'bassPulse';
						length = 6 * (6 + Math.floor(Math.random() * 4 ));
						break;
					case 'melodic':
						partID = 'bassTransposer';
						length = 6 * (5 + Math.floor(Math.random() * 4 ));
						break;
					default:
						partID = 'bass';
						length = 5 + (Math.floor(Math.random() * 7));
				}

				speed = this.global.movementType == 'pulsar' ? this.randElement(this.speedsPulseBass) : this.randElement(this.speedsBass); 

				// create bass part
				this.parts[partID] = this.makePart(partID, length, speed);


				
				while (this.pool.bass.bass.length) {				

					var s = this.pool.bass.bass.pop();

					var harmony = s.inst == 'pianoUpright' ? (this.prob(0.6) ? 'V' : 'IV') : null;

					layerID = 'bass_'+s.inst;


					var pan = -0.75;

					var gain = 0.5;
					if(s.inst == 'bassSynth') {
						gain = 1.7;
						pan = 0;
					}

					if(s.inst == 'piano') {
						pan = 0.75;
						gain = 0.5;
					}


					this.layers[layerID] = {
						s: s,
						gain: gain,
						pan: pan,
						part: partID,
						speed: speed,
						harmony,
						octave: this.instrumentRanges.bass[s.inst]
					}


					s.panner.pan.value = pan;
					s.gainer.gain.value = gain;
					layerIDs.push(layerID);

				}

				this.global.bassShapeID = hash;

				for(var pt in this.parts) {
					if(pt != partID) {
						this.parts[pt].setMasterModulation(this.parts[partID]);
					}
				}

				/* if(percPart) {
					// adjust percussion part to match new bass
					var pSpeed = speed;
	    			if(pSpeed[0] == 8) {
	    				pSpeed = '16' + pSpeed.slice(1);
	    				console.log('doubled percussion speed to '+pSpeed);
	    			}

	    			percPart._positions[pSpeed] = 0;
	    			percPart._activeSpeeds[pSpeed] = true;
	    			this.layers[ this.shapes[this.global.percussionShapeID].layerIDs[0] ].speed = pSpeed; 

				} */

    		} else {
    			
    			// LOGIC: 
				// if SIDES, AREA, and COMPLEXITY all match (will they match the same shape)? and match the same shape,
				// use exact copy of part
				// 
				// otherwise:
				// if SIDES match, use same part type (but new part)
				// if AREA matches, use same speed
				// if COMPLEXITY matches, use same speed divisor

				// and for each of the three criteria, only add to the manifests if there ISN'T a match.

				var bingo = false;
				
				if(this.instType == 'percussion') {
					newPartType = 'percussion';
				} else {

					matchSides = this.matchSidesToType(sides);
					matchArea = this.matchAreaToSpeed(area);
					matchComplexity = this.matchComplexityToDivisor(complexity);

					console.log('pl',patternLength);
					console.log('sides shape',sides, matchSides);
					console.log('area shape',matchArea);
					console.log('complexity shape',matchComplexity);

					
					if(matchSides) {
						newPartType = this.prob(0.8) ? this.shapes[matchSides].partType : this.rPartType();
					} else {
						newPartType = this.rPartType();
					}
					if(matchArea) {
						speed = this.shapes[matchArea].speed.replace(/\D+/,'');
					}
					if(matchComplexity) {
						speedDivisor = this.shapes[matchComplexity].speed.replace(/\d+/,'');
					}


	    			if(matchArea && matchArea == matchComplexity) {
	    				partToCopy = this.shapes[matchArea].partID;
	    			}

	    			
					if(matchSides && matchSides == matchArea && matchArea == matchComplexity) {
						// bingo! copy existing part 'verbatim'
						bingo = true;
						console.log('bingo part! '+bingo);
					}
				}

				
    		}
    		
    	}


    	if(newPartType !== 'bass') {

    		var noRoster = false;
    		
    		console.log('xspeed',speed,'sxpeedDivisor',speedDivisor);

    		if(newPartType == 'bed') {
    			if(speedDivisor && speed) {
    				speed += speedDivisor;
    			} else {
    				speed = this.randElement(this.speedsBed);
    			}
    		} else {

    			if(newPartType == 'percussion') {
    				speed = this.randElement(this.speedsPercussion);
    				noRoster = true;
    			} else {
    				if(speed == 0) speed = newPartType == 'legato' ? this.randElement(this.speedsLegato) : this.randElement(this.speeds);
	    		
		    		if(newPartType == 'legato') speed = this.randElement(this.speedsLegato);
	    			if(speedDivisor == '') {
	    				var rDiv = this.randElement(this.speedDivisors);

	    				if(speed == 16 && rDiv == 't') {
	    					rDiv = 'n.';
	    				}
	    				speed += rDiv;
	    			} else {
	    				speed += speedDivisor;
	    			}
    			}

    			
	    		
    		}


    		if(speed == '16t') speed = '16n'; // 16t is too goddamn fast.
    		

    		partID = partToCopy ? partToCopy : newPartType + '_' + now;

    		var createNewPart = partToCopy ? false : true;

    		var harmony = null;

    		if(createNewPart) {
    			console.log('new part');
    			this.parts[partID] = this.makePart(newPartType, patternLength, speed);
    			
				if (bassPart) {
	    			this.parts[partID].setMasterModulation(bassPart);
	    		}
    		} else {
    			
    			console.log('using existing part', partToCopy);
    			// use existing part, apply harmony
    			partID = partToCopy ? partToCopy : this.randElement(this.global.partsRoster[newPartType]);
    			
    			// same speed, i.e. exact copy?
    			if (bingo) {
    				console.log('exact copy');
    				speed = speed > 0 ? speed : Object.keys(this.parts[partID]._positions)[0];
    				noRoster = true;
    			} else {
    				console.log('modified copy');
    				this.parts['clonePart_'+now] = this.parts[partID].clone();
    				partID = 'clonePart_'+now;
    				if(newPartType == 'builder') {
	    				this.parts[partID].initBuild(2, speed, this.prob(0.5) ? 'forward' : 'backward');
	    			}
	    			if (bassPart) {
		    			this.parts[partID].setMasterModulation(bassPart);
		    		}
    			}

    			harmony = this.randElement(this.harmonies);	
    		}


    		var numInsts = newPartType == 'legato' ? 2 : Math.ceil(Math.random() * 2);
    		
    		console.log('about to go making layers with');
    		console.log('newPartType', newPartType);
    		console.log('speed', speed);
    		console.log('partID', partID);
    		console.log('numInsts', numInsts);

    		var lastInst = null;

    		for(var i = 0; i < numInsts; i++) {

    			var range = newPartType;
	    		if(newPartType == 'melodic' || newPartType == 'builder' || newPartType == 'pulse') {
	    			range = this.prob(0.5) ? 'high' : 'mid';
	    		}

	    		console.log('range', range,'instType', this.instType);
	    		// var instrumentCategory = this.randProp(this.pool[range]);
	    		var instrumentCategory = this.pool[range][this.instType];

	    		var s = null;

	    		if(!instrumentCategory || !instrumentCategory.length) {

	    			// none left in desired category, broaden search
	    			var t = this.grabAnyCategory(this.instType);
	    			instrumentCategory = t.category;
	    			range = t.range;

	    			if(!instrumentCategory) {
	    				console.log('ALL INSTS IN USE!');
	    				if(i == 0) {
	    					// remove unused part
	    					delete this.parts[partID];
	    					noRoster = true;
	    				} else {
	    					numInsts = 1;
	    				}
	    				break;
	    			}
	    		} 

				var s = instrumentCategory.pop();

				s.sampler.legato = newPartType == 'legato' && this.parts[partID]._wasOriginalLegato;

	    		layerID = newPartType + '_' + Date.now() + '_' + i + '_' + s.inst;

	    		if(newPartType == 'percussion' || (harmony == null && i == 1)) {
	    			harmony = this.prob(0.8) ? null : this.randElement(this.harmonies);	
	    		}

	    		if(lastInst == s.inst) {
	    			console.log('ENFORCING HARMONIES for double instrument: '+lastInst);
	    			harmony = this.randElement(this.harmonies);	
	    		}

				lastInst = s.inst;

	    		// var panRange = 0.75 + 0.25 * Math.random(); // [0.5, 1]
	    		var pan = numInsts == 1 ? panCentre : (panCentre + 0.3 * (1 - (2 * i)));
	    		pan = Math.min(1.0, pan);
	    		pan = Math.max(-1.0, pan);

	    		console.log('pan: '+pan, i);

				this.layers[layerID] = {
					s: s,

					gain: 1.0 * numInsts == 1 ? 1.0 : 1.2,
					pan: pan,
					part: partID,
					speed: speed,
					legato: newPartType == 'legato',
					harmony: harmony,
					octave: this.instrumentRanges[range][s.inst]
				}

				this.layers[layerID].s.gainer.gain.value = this.layers[layerID].s.sampler.intrinsicGain * this.layers[layerID].gain;
				this.layers[layerID].s.panner.pan.value = this.layers[layerID].pan;

				// console.log('inst',s.inst);

				layerIDs.push(layerID);

    		}
    		
    		if(!noRoster) {
	    		if(!this.global.partsRoster[newPartType]) {
					this.global.partsRoster[newPartType] = [];
				}
				this.global.partsRoster[newPartType].push(partID);
    		} else {
    			console.log('not rosterising ',partID, newPartType);
    		}

			
    	}

    	console.log('handing over to interaction with');

    	console.log('layerID', layerID);
    	console.log('allLayerIDs', layerIDs);

    	Tone.context.resume(); // bugfix?


    	this.replenishPool();

    	if(layerID !== null) {
	    	interaction.renderShape({
	    		hash: hash,
	    		layerID: layerID, 
	    		partID: partID, 
	    		speed: speed, 
	    		allLayerIDs: layerIDs,
	    		partType: newPartType,
	    		matchSides: matchSides,
				matchArea: matchArea,
				matchComplexity: matchComplexity
	    	});
	    } else {
	    	
	    	console.log('error! no layer ID');
	    	return false;

	    }
    },

	parts: {

	},

	layers: {	
		
	},
	shapes: {

	}

};
