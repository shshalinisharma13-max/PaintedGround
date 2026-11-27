import * as Tone from 'tone'; // WebAudio API wrapper
import scales from './scales.js';

class NoteAtStep {
	
	constructor(data, parent) {
		// this.patternIndex = patternIndex;
		// this.chordIndex = chordIndex;
		this.data = data;
		
		if(!this.data.active) {
			this.data.active = true;
		}

		this.parent = parent;
    }

    harmonise(interval) {

    	const l = this.parent.scale.length;
    	
    	switch(interval) {
			case 'III':
				return scales[this.parent.scaleType][this.parent.global.scaleDegree].full.I[ (this.scaleIndex + 2) % l ];
				break;
			case 'IV':
				return scales[this.parent.scaleType][this.parent.global.scaleDegree].full.I[ (this.scaleIndex + 3) % l ];
				break;
			case 'V':
				return scales[this.parent.scaleType][this.parent.global.scaleDegree].full.I[ (this.scaleIndex + 4) % l ];
				break;
			default:
				console.log('ERROR!');
				return false;
		}
    }

    get vel() {
    	// pass through velocity from child note
    	return this.data.vel;
    }

    dur(div) {
    	// derive absolute duration from divisor
    	return Math.round(div/this.data.dur);
    }

    note(octave, harmoniseInterval = null) {

    	var scaleIndex = this.data.scaleIndex;

    	var subscale = 'I';
    	var register = '';
		switch(this.parent.partType) {
			case 'static':
				register = 'full';
				break;
			case 'melodic': 
				subscale = this.parent._modulationData.schedule[this.parent._modulationData.pos];
				register = 'full';
				break;
			case 'bass':
				subscale = this.parent._modulationData.schedule[this.parent._modulationData.pos];
				register = 'bass';
				break;
			case 'bassFree':
				subscale = this.parent._modulationData.schedule[this.parent._modulationData.pos];
				register = 'bassFree';

		}


    	const l = scales[this.parent.scaleType][this.parent.global.scaleDegree][register][subscale].length;

    	var harmoniseIsAbsolute = false;

    	switch(harmoniseInterval) {
			case 'III':
				scaleIndex += 2;
				break;
			case 'IV':
				scaleIndex += 3;
				break;
			case 'V':
				scaleIndex += 4;
				break;
			default:
				if(typeof harmoniseInterval === 'number') {
					harmoniseIsAbsolute = true;
				}
		}

		scaleIndex = scaleIndex % l;

    	var n = (harmoniseIsAbsolute ? harmoniseInterval : 0) + this.parent.getRelativeNote(scaleIndex, harmoniseInterval) + 60 + (octave - 4) * 12;
    	



    	return Tone.Frequency(n,'midi').toNote();

    }


}

export default class Part {

	constructor(pattern = [], globalSettings, partType = 'melodic', offset = 0, noFormat = false) {
		
		switch(this.partType) {
			case 'static':
				subscale = 'I';
				register = 'full';
				break;
			case 'melodic': 
				subscale = this._modulationData.schedule[this._modulationData.pos];
				register = 'full';
				break;
			case 'bass':
				subscale = this._modulationData.schedule[this._modulationData.pos];
				register = 'bass';
				break;
			case 'bassFree':
				subscale = this._modulationData.schedule[this._modulationData.pos];
				register = 'bassFree';

		}

		this.scaleType = 'reich';
		this.global = globalSettings;

		this._masterPart = null;

		this.pattern = [];

		this.partType = partType;

		this._buildCount = 0;
		this._buildRounds = 0;

		this._modulationData = {
			schedule: ['I'],
			init: true,
			pos: 0
		}

		this._foreignModulationData = false;
		
		this._transpose = { value: offset };

		this._positions = {};

		this._activeSpeeds = {};
		
		// unformatted input pattern; format with default velocity and note duration		
		
		
		if(!noFormat)
			pattern = this.format(pattern, 1, 1);

		for(var i = 0; i < pattern.length; i++) {
			var notes = [];
			for(var j = 0; j < pattern[i].length; j++) {
				notes.push( new NoteAtStep(pattern[i][j], this) );
			}
			this.pattern.push(notes);
		}
		
		
		
		return this;

    }



    randInt(max) {
    	return Math.floor( Math.random() * max);
    }

    setMasterTranspose(part) {
    	this._transpose = part._transpose;
    }

    setMasterModulation(part) {
    	this._modulationData = part._modulationData;
    	this._foreignModulationData = true;
    }

    setMasterPositions(part) {

    	this._positions = part._positions;
    	this._foreignPositionData = true;
    }

    initBuild(rounds, speed, mode = 'forward', skipFirst = 0) {

    	var _this = this;

    	this._buildRounds = rounds;
    	this._buildSpeed = speed;
    	this._stepsToActivate = [];

    	this._populatedSteps = [];

    	this.eachNote((n, i) => {
    		if(i >= skipFirst) {
    			n.data.active = false;
	    		if(!this._populatedSteps.includes(i)) 
	    			this._populatedSteps.push(i);
    		}
    		
    	});

    	switch(mode) {

			case 'forward': // build notes from beginning to end
				this._stepsToActivate = this._populatedSteps;
				break;
			
			case 'backward': // build notes from end to beginning
				this._stepsToActivate = this._populatedSteps.reverse();
				break;
			
			case 'random': // build notes randomly
				this._stepsToActivate = this._populatedSteps
				    .map(value => ({ value, sort: Math.random() }))
				    .sort((a, b) => a.sort - b.sort)
				    .map(({ value }) => value);
				break;
			
			case 'zip': // alternate between forward and backward every second step
				
				this._stepsToActivate = this._populatedSteps
				    .map((value, index, arr) =>  {
				    	return index % 2 == 0 ? arr[index / 2] : arr[this._populatedSteps.length - ((index + 1) / 2) ];
				    });
				break;
			
			case 'spread': // build notes from middle outward (left/right every second step)
				
				this._stepsToActivate = this._offset(this._populatedSteps, Math.round(this._populatedSteps.length / 2));
				this._stepsToActivate = this._stepsToActivate
				    .map((value, index, arr) =>  {
				    	return index % 2 == 0 ? arr[index / 2] : arr[this._populatedSteps.length - ((index + 1) / 2) ];
				    });
				break;
			
			default:
				console.log('ERROR!');
				return false;

		}

    	this.build();
    	this._buildCount = -1;

    	return this;
    }

    scheduleModulation(ms) {

    	this._modulationData.schedule = ms;
    	this._foreignModulationData = false;
    	return this; 

    }

    euclid(options) {

    	/* Thank you Torben Jansen, twitter.com/torbenjansen_, https://observablehq.com/@toja/euclidean-rhythms */

    	let pulses = options.pulses;
    	let steps = options.steps;
    	let onNotes = options.onNotes;
    	let offNotes = options.offNotes;
    	let onVel = options.onVel ? options.onVel : 0.6;
    	let offVel = options.offVel ? options.offVel : 0.3;

    	let onDur = options.onDur ? options.onDur : 1;
    	let offDur = options.offDur ? options.offDur : 1;

    	let rotate = options.rotate ? options.rotate : 0;

    	if (pulses > steps) pulses = steps;

		// step 0
		let a = "1";
		let b = "0"; 
		let k = pulses;
		let m = steps - pulses;

		let cpy, tmp;

		do {	
			cpy = a;
		a += b;
			if (k <= m) {  // step 1  
		  m -= k;
			} else {       // step 2, 3
		  b = cpy;
		  tmp = k;
		  k = m;
				m = tmp - m;
			}
		} while (m > 1 & k > 1);

		// step 4
		let rhythm = "";
		while (k > 0) (rhythm += a, --k);
		while (m > 0) (rhythm += b, --m);
		
		if(rotate) {
			rhythm = this.rotate(rhythm, rotate);
		}

		this.pattern = [];
		for(var char of rhythm) {
			
			var notes = char == 1 ? onNotes : offNotes;
			var outNotes = [];

			for(var j = 0; j < notes.length; j++) {
				var n = { scaleIndex: notes[j], vel: char == 1 ? onVel : offVel, dur: char == 1 ? onDur : offDur }
				outNotes.push(new NoteAtStep(n, this));
			}

			this.pattern.push(outNotes);
		}

		return this;

    }

    rotate(arr, places) {
    	const n = -places % arr.length;
  		return arr.slice(n) + arr.slice(0, n);
    }

    clone() {

    	var clonedPattern = [];
    	for(var step in this.pattern) {

    		var s = [];
    		for(var n in this.pattern[step]) {
    			var i = this.pattern[step][n].data.scaleIndex;
    			var v = this.pattern[step][n].data.vel;
    			var d = this.pattern[step][n].data.dur;

    			s.push({
    				scaleIndex: i,
    				vel: v,
    				dur: d
    			});
    		}
    		clonedPattern.push(s);

    	}

    	var c = new Part(clonedPattern, this.global, this.partType, this._transpose, true);

    	return c;

    }

    chain(p2, location = 'after') {
    	
    	p2 = this.format(p2, 1, 1);

		var newPattern = [];

		for(var i = 0; i < p2.length; i++) {
			var notes = [];
			for(var j = 0; j < p2[i].length; j++) {
				notes.push( new NoteAtStep(p2[i][j], this) );
			}
			newPattern.push(notes);
		}

		var start = location == 'before' ? 0 : this.pattern.length;

		this.pattern.splice(start, 0, ...newPattern);

		return this;

    }

    prepend(p2) {
    	return this.chain(p2, 'before');
    }

    append(p2) {
    	return this.chain(p2, 'after');
    }

    offset(value) {
    	// toroidally offset notes
    	this.pattern = this._offset(this.pattern, value);
    	return this;
    }

    _offset(arr, offset) {
    	return [...arr.slice(-offset), ...arr.slice(0, -offset)];
    }

    eachNote(callback) {
    	for(var i = 0; i < this.pattern.length; i++) {
			for(var j = 0; j < this.pattern[i].length; j++) {
				callback(this.pattern[i][j], i);
			}
		}
    }

    inc(speed) {

    	if(!this._positions[speed] && !this._foreignPositionData) {
    		this._positions[speed] = 0;
    	}
    	if(!this._buildCount) {
    		this._buildCount = 0;
    	}
    	

    	if(this._positions[speed] == 0 && this._buildRounds > 0 && speed == this._buildSpeed) {
    		
    		this._buildCount++;
    		if(this._buildCount >= this._buildRounds) {
    			// activate next note
    			this.build();
    			this._buildCount = 0;
    		}
    	}
    		

		
    	if(this._foreignPositionData && typeof this._positions == 'undefined') {
    		// master part has been deleted; set back to own
    		this._foreignPositionData = false;
    	}
		
    	
    	if(!this._foreignPositionData) {
    		this._positions[speed]++;
    		this._positions[speed] = this._positions[speed] % this.pattern.length;
    	}

    }

    preInc(speed) {
    	if(!this._foreignModulationData) {
			this._modulationData.init = false;
		}

    	if(this._positions[speed] == 0 && !this._modulationData.init && !this._foreignModulationData) {
			
			this._modulationData.pos++;
			if(this._modulationData.pos >= this._modulationData.schedule.length) {
				// activate next modulation position
				this._modulationData.pos = 0;
			}

		}
    }

    build() {
    	
    	if(this._stepsToActivate.length) {
    		var stepToActivate = this._stepsToActivate.shift();

    		for(var n in this.pattern[stepToActivate]) {
				this.pattern[stepToActivate][n].data.active = true;
			}
    	}

    	return this;
    }

    unbuild() {

    }

    pos(speed) {
    	return this._positions[speed] ? this._positions[speed] : 0;
    }

    curNotes(octave, harmoniseInterval, speed) {
    	
    	var out = [];
    	var p = this._positions[speed] ? this._positions[speed] : 0;

    	for(var i in this.pattern[p]) {
    		if(this.pattern[p][i].data.active) 
    			out.push([ this.pattern[p][i].note(octave, harmoniseInterval), this.pattern[p][i].data.vel, this.pattern[p][i].data.dur ]);
    	}

    	return out;

    }

    format(p, vel, dur) {

		/* Formats a nested array of notes in the appropriate format for importing into a Part object */
		if(p.length && (p[0] === null || (p[0] !== null && p[0][0] !== null && !p[0][0].scaleIndex ))) {
			// unformatted input pattern; format with default velocity and note duration
			console.log('formatting');		
			const pattern = [];
			
			for(var i in p) {
				var n = [];
				for(var j in p[i]) {
					n.push( {
						'scaleIndex': p[i][j],
						'vel': vel,
						'dur': dur
					});
				}
				pattern.push(n);
			}

			return pattern;
		} else {
			return p;
		}
	}

    velocityRamp(options) {

    	const defaultOptions = {
    		type: 'linear',
    		maxPos: 0.6,
    		min: 0.01,
    		max: 1
    	}

    	options = Object.assign(defaultOptions, options );

    	const o = options;
    	const l = this.pattern.length;


    	const iMaxPos = Math.round( o.maxPos * l);



    	var i = 0;

    	for(var i in this.pattern) {

    		var t = i/l;
    		var vel = o.min;
    		var dVel = 0;

    		if(t <= o.maxPos) {
    			dVel = (i / iMaxPos);
    			
    		} else {
    			dVel = (1 - (i - iMaxPos) / (l - iMaxPos));
    		}


    		
    		if(o.type == 'fast') {
    			dVel = Math.sqrt(dVel);
    		} else if (o.type == 'slow') {
    			dVel = Math.pow(dVel, 2);
    		}

    		dVel *= (o.max - o.min);

    		vel += dVel;
    		
    		
    		if(this.pattern[i] !== []) {

    			for(var n in this.pattern[i]) {
    				this.pattern[i][n].data.vel = vel;
    			}
    			
    		}
    		
    	}

    	return this;

    }

    fixDur(value) {
    	this.eachNote(function(note, i) {
    		note.data.dur = value;
    	});
    	return this;
    }

    scaleDur(value) {
    	this.eachNote(function(note, i) {
    		note.data.dur *= value;
    	});
    	return this;
    }

    fixVel(value) {
    	this.eachNote(function(note, i) {
    		note.data.vel = value;
    	});
    	return this;
    }

    scaleVel(value) {
    	this.eachNote(function(note, i) {
    		note.data.vel *= value;
    	});
    	return this;
    }

    randVel(min = 0, max = 1) {
    	this.eachNote(function(note, i) {
    		var newVel = min + Math.random() * (max - min);
    		note.data.vel = newVel;
    	});
    	return this;
    }

    flip() {

    	this.pattern.reverse();
    	return this;

    }


    fill(notes, patternLength = this.pattern.length, velocity = 1, duration = 1) {


    	if(!Array.isArray(notes[0])) {
    		notes = [ notes ];
    	}

    	var index = 0;

    	this.pattern = [];

    	for(var i = 0; i < patternLength; i++) {	
			var notesOut = [];

			if(notes[index] == null) {
				notes[index] = [];
			}

			for(var j = 0; j < notes[index].length; j++) {
				notesOut.push( new NoteAtStep({ 'scaleIndex': notes[index][j], 'vel': typeof velocity === 'object' ? 1 : velocity, 'dur': duration }, this) );
			}
    		this.pattern.push(notesOut);

    		index++;
    		index = index % notes.length;
    	}

    	if(typeof velocity === 'object') {
    		this.velocityRamp(velocity);
    	} 


    	return this;
    }

    generate(options) {
  
    	var register = this.partType == 'melodic' ? 'full' : this.partType;
		var sl = scales[this.scaleType][this.global.scaleDegree][register]['I'].length;
  	
    	const defaultOptions = {
    		density: 0.5,
    		polyphonic: false,
    		length: this.pattern.length,
    		polyphonicDensity: 0.5,
    		duration: 1,
    		velMin: 0.3,
    		velMax: 0.9
    	}

    	options = Object.assign(defaultOptions, options );

    	const o = options;

    	this.pattern = [];

    	for(var i = 0; i < o.length; i++) {
    		
    		var notes = [];
    		var numNotes = (Math.random() < o.density ? (
				o.polyphonic ? (
					( Math.random() < o.polyphonicDensity ? 2 : 1 )
				) : 1
			) : 0);
			
			var vel = o.velMin + (o.velMax - o.velMin) * Math.random();

    		for(var j = 0; j < numNotes; j++) {

    			var scaleIndex = this.randInt(sl);
				
				if(notes.length) {
					// check for melodic clash
					var prevIndex = notes[0].data.scaleIndex;
					if(prevIndex == scaleIndex) {
						scaleIndex += 2;
					} else if (Math.abs(prevIndex - scaleIndex) == 1) {
						scaleIndex++;
					}
				}
    			notes.push( new NoteAtStep({ 'scaleIndex': scaleIndex, 'vel': vel, 'dur': o.duration }, this) );
    		}

    		this.pattern.push(notes);
    	}

    	return this;

    }

    generateModulationSchedule(options) {
    	
    	this._modulationData.schedule = [];
    	this._foreignModulationData = false;

    	const defaultOptions = {
    		excludeMods: [], // exclude particular modulations, e.g. ['II','III']
    		repeats: 2,
    		startWithTonic: true,
    		scheme: 'ABABC'
    	}

    	options = Object.assign(defaultOptions, options );
    	const o = options;
    	
    	o.mods = ['I','II','III','IV','V','VI','VII'];
    	if(o.startWithTonic) {
    		o.mods.pop();
    	}

    	o.mods = o.mods.filter(x => !o.excludeMods.includes(x) );

    	o.mods = this.shuffle(o.mods);




    	const l = {};

    	for(var i = 0; i < o.scheme.length; i++) {
    		for(var j = 0; j < o.repeats; j++) {
    			var cl = o.scheme[i];
    			if(!l[cl]) {
    				// new letter in scheme, choose mod
    				var newMod = o.mods;
    				l[cl] = cl == 'A' && o.startWithTonic ? 'I' : o.mods.pop();
    			}
    			this._modulationData.schedule.push(l[cl]);

    		}
    	}

    	// console.log('FINISHED generating modulation schedule',this._modulationData.schedule);

    	return this;

    }

    shuffle(array) {

	  let currentIndex = array.length,  randomIndex;

	  // While there remain elements to shuffle.
	  while (currentIndex != 0) {

	    // Pick a remaining element.
	    randomIndex = Math.floor(Math.random() * currentIndex);
	    currentIndex--;

	    // And swap it with the current element.
	    [array[currentIndex], array[randomIndex]] = [
	      array[randomIndex], array[currentIndex]];
	  }

	  return array;
	}

    getRelativeNote(scaleIndex, harmony) {

  
    	let subscale = null;
    	let register = null;

    	switch(this.partType) {
			case 'static':
				subscale = 'I';
				register = 'full';
				break;
			case 'melodic': 
				subscale = this._modulationData.schedule[this._modulationData.pos];
				register = 'full';
				break;
			case 'bass':
				subscale = this._modulationData.schedule[this._modulationData.pos];
				register = 'bass';
				break;
			case 'bassFree':
				subscale = this._modulationData.schedule[this._modulationData.pos];
				register = 'bassFree';

		}

		var myScale = scales[this.scaleType][this.global.scaleDegree][register][subscale];
		// check for subscales

		// console.log(this.scaleType, this.global.scaleDegree, scales[this.scaleType][this.global.scaleDegree]);
		if( scales[this.scaleType][this.global.scaleDegree].subScales && scales[this.scaleType][this.global.scaleDegree].subScales[subscale] && scales[this.scaleType][this.global.scaleDegree].subScales[subscale][harmony]) {
			myScale = scales[this.scaleType][this.global.scaleDegree].subScales[subscale][harmony];
		}

		var sl = myScale.length;
    	
    	var normalisedIndex = scaleIndex % sl;

    	var o = 0;
    	if(normalisedIndex < 0) {
    		normalisedIndex += sl;
    		o = -1;
    	}

    	o += (scaleIndex - (scaleIndex % sl)) / sl;
    	o = 0;

    	// const subscale = this.partType === 'static' ? 'I' : this._modulationData.schedule[this._modulationData.pos];

    	// return this._transpose.value + this._modulationData.schedule[this._modulationData.pos] + (o * 12) + scales[this.scaleType][this.scaleDegree].full.I[ normalisedIndex ];
    	return this.global.transpose + (o * 12) + myScale[ normalisedIndex ];

    }

    transpose(offset) {
    	this._transpose.value += offset;
    	if (this._transpose.value < -6) { 
    		this._transpose.value += 12;
    	} else if (this._transpose > 4) {
    		this._transpose.value -= 12;
    	}
    	return this;
    }



}
