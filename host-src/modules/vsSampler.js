import * as Tone from 'tone';

/* Velocity-switched round-robin sampler
   Designed to extend Tone.js's sample,
   allowing for multiple velocity and round robin samples that are
   automatically played on the appropriate sub-sampler 
*/

export default class vsSampler {
	
	constructor(options) {
		
		this.folder = options.name ? './samples/'+options.name+'/' : '';
		this.monitor = options.monitor ? options.monitor : null;
		this.intrinsicGain = options.intrinsicGain ? options.intrinsicGain : 1.0;
		this.numRoundRobinLayers = options.numRoundRobinLayers ? options.numRoundRobinLayers : 1;
		this.numVelocityLayers = options.numVelocityLayers ? options.numVelocityLayers : 1;
		this.notes = options.notes ? options.notes : {};
		this.format = options.format ? options.format : 'mp3';
		this.filePrefix = options.filePrefix ? options.filePrefix+'_' : '';
		this.fileSuffix = options.fileSuffix ? options.fileSuffix : '';
		this.destination = options.destination ? options.destination : null;
		this.synth = options.synth ? options.synth : false;

		this.legato = options.legato ? options.legato : false;

		this._rr = 0;

		
		if (this.monitor) this.monitor.quantity += this.numRoundRobinLayers * this.numVelocityLayers;
		

		this.matrix = []; // to contain matrix of subsamplers

		if(this.synth) {
			this.matrix.push([]);
			this.matrix[0].push(new Tone.Synth({
				oscillator: {
					type: "amsine",
					harmonicity: 1,
					modulationType: "square"
				},
				envelope: {
					attackCurve: "exponential",
					attack: 0.02,
					release: 0.1,
				},
				portamento: 0.0
			}).connect(this.destination));
			if (this.monitor) this.monitor.callback();
		} else {
			for(var v = 1; v < this.numVelocityLayers+1; v++) {
				
				var rrs = [];
					
				for(var r = 1; r < this.numRoundRobinLayers+1; r++) {
				
					var urls = {};
					for (var i = 0; i < this.notes.length; i++) {
						urls[ this.notes[i] ] = this.filePrefix+this.notes[i].replace('#','sharp')+'_v'+v+'_rr'+r+this.fileSuffix+'.'+this.format;
					}

					var s = new Tone.Sampler({
						urls: urls,
						baseUrl: this.folder,
						onload: () => { this.monitor.callback() }
					}).connect(this.destination);	
					s.attack = 0.01;
					s.release = 0.125;

					rrs.push(s);
				}

				this.matrix.push(rrs);
			}
		}

		

		// console.log('pindle',this.matrix);

		return this;

    }

    get rr() {
    	this._rr++;
    	return this._rr % this.numRoundRobinLayers;
    }

    // Painted Ground: true once every sub-sampler has its buffers
    isReady() {
    	if(this.synth) return true;
    	return this.matrix.every(row => row.every(s => s.loaded !== false));
    }

    play(note, vel, time, duration = 0.5, velocityOffset = 0) {

 		// determine velocity layer
 		vel += velocityOffset;
 		vel = Math.min(0.9999, vel);
 		vel = Math.max(0, vel);

 		var v = Math.floor( vel * this.numVelocityLayers );
 		// console.log('velocity layer: ',v,vel,' of '+this.numVelocityLayers+'. round robin layer: ',this.rr);
 		
 		v = this.synth ? 0 : v;

 		// Painted Ground: a sampler added to the pool on the fly may still be loading; skip rather than throw
 		if(!this.synth && this.matrix[v] && this.matrix[v][this.rr] && this.matrix[v][this.rr].loaded === false) return;
 		
 		if(this.legato) { 

 			this.matrix[v][this.rr].triggerAttack(note, time, vel);
 			this.matrix[v][this.rr].triggerRelease(note, time+3, vel);
 		} else {
 			
 			this.matrix[v][this.rr].triggerAttackRelease(note, duration , time, vel);
 		}

 		return this;

    }

    mute(time) {

    	if(this.legato) {
    		for(var v in this.matrix) {
	    		for(var rr in this.matrix[v]) {
	    			this.matrix[v][rr].releaseAll('+0.05');
	    		}
	    	}
    	}

    	return this;
    }

}
