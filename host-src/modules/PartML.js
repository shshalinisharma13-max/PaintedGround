import * as Tone from 'tone'; // WebAudio API wrapper

export default class PartML {

	constructor(data = [], shapeHash = '') {
		
		this.numMeasures = 64;
		this.numSubdivisions = 16;
		this.shapeHash = shapeHash;
		
		this.pattern = this.format(data);
		
		this._positions = {};

		this._activeSpeeds = { '16n' : true };
		return this;

    }


    format(data) {
    	const pattern = [];
    	let index = 0;
    	for(var i in data) {
    		pattern.push({
    			time: data[i].start_time,
    			notes: data[i].notes.map( (n) => Tone.Frequency(n, "midi").toNote() ),
    			velocity: data[i].velocity / 127,
    			duration: data[i].duration,
    			shapeHash: this.shapeHash,
    			index: index
    		});
    		index++;
    	}

    	return pattern;

    }


}
