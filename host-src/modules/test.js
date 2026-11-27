export default  {
	
	inventPart: function() {
		const length = 4 + Math.round(Math.random() * 15);
		const part = [];
		for(var i = 0; i <= length; i++) {
			const slot = [];
			if(Math.random() > 0.2) {
				// non-rest
				for(var j = 0; j <= Math.round(Math.random() * 2); j++) {
					slot.push({
						'scaleIndex': Math.round(Math.random() * 8),
						'vel': 1,
						'dur': 0.5
					});
				}
			}
			part.push(slot);
		}

		return part;
	},

	pickSpeed: function() {
		const speeds = [8, 16, 16, 16];
		const speedDivisors = ['n', 'n', 't', 'n.'];
		return speeds[ Math.floor(Math.random() * speeds.length) ] + speedDivisors[ Math.floor(Math.random() * speedDivisors.length) ];
	},

	pickPartType: function() {
		const p = ['bed', 'pulse', 'builder', 'legato', 'melodic'];
		return p[ Math.floor(Math.random() * p.length) ];
	},

	pickRange: function() {
		const p = ['high', 'mid'];
		return p[ Math.floor(Math.random() * p.length) ];
	},
	
	pickInstType: function() {
		const p = ['tunedPerc', 'strings', 'woodwind', 'brass', 'percussion'];
		return p[ Math.floor(Math.random() * p.length) ];
	},

	pickHarmony: function() {
		const p = [null, null, null, null, 'III', 'IV', 'IV', 'V', 'V'];
		return p[ Math.floor(Math.random() * p.length) ];
	},

	pickScaleDegree: function() {
		const p = ['minor', 'minorFruity'];
		return p[ Math.floor(Math.random() * p.length) ];
	},

	pickMovementType: function() {
		const p = ['pulsar', 'melodic', 'ostinato'];
		return p[ Math.floor(Math.random() * p.length) ];
	},

	pickTranspose: function() {
		return -3 + Math.floor(Math.random() * 6);
	},

	pickTransposeEvery: function() {
		return Math.pow(2, 1 + Math.floor(Math.random() * 3));
	},

	pickBpm: function() {
		return 90 + Math.floor(Math.random() * 30);
	},

	newMovement: function() {
		return {
			command: 'newMovement',
			payload: {
				bpm: this.pickBpm(),
				transpose: this.pickTranspose(),
				scaleDegree: this.pickScaleDegree(),
				movementType: this.pickMovementType(), 
				transposeEvery: this.pickTransposeEvery()
			}
		}
	},

	newPart: function(shapeHash) 
	{
		
		return {
			command: 'newPart',
			payload: {
				shapeHash: shapeHash,
				part: this.inventPart(),
				partID: 'testPartID' + Date.now(),
				partType: this.pickPartType(),
				bassPartMode: null,
				speed: this.pickSpeed(),
				layers: [
					{
						instType: this.pickInstType(),
						range: this.pickRange(),
						harmony: this.pickHarmony(),
						gain: 1.0,
						pan: -1,
						
					}, 
					{
						instType: this.pickInstType(),
						range: this.pickRange(),
						harmony: this.pickHarmony(),
						gain: 1.0,
						pan: 1,
						
					}, 
				]	
			}
		}
		
	},

	bingoPart: function(partID, shapeHash) 
	{
		return {
			command: 'newPart',
			payload: {
				shapeHash: shapeHash,
				partID: partID,
				layers: [
					{
						instType: this.pickInstType(),
						range: this.pickRange(),
						harmony: this.pickHarmony(),
						gain: 1.0,
						pan: -1,
						
					}, 
					{
						instType: this.pickInstType(),
						range: this.pickRange(),
						harmony: this.pickHarmony(),
						gain: 1.0,
						pan: 1,
						
					}, 
				]	
			}
		}
		
	},

	newPartBass: function(shapeHash) {
		return {

			command: 'newPart',
			payload: {
				shapeHash: shapeHash,
				part: [
					[ { 'scaleIndex': 1, vel: 1, dur: 1.0 } ],
					[],
					[ { 'scaleIndex': 1, vel: 1, dur: 1.0 } ],
					[ { 'scaleIndex': 1, vel: 1, dur: 1.0 } ],
					[],
					[ { 'scaleIndex': 3, vel: 1, dur: 1.0 } ],
					[ { 'scaleIndex': 1, vel: 1, dur: 1.0 } ],
					[ { 'scaleIndex': 3, vel: 1, dur: 1.0 } ],
					[ { 'scaleIndex': 4, vel: 1, dur: 1.0 } ],
					[ { 'scaleIndex': 5, vel: 1, dur: 1.0 } ],
					[],
					[ { 'scaleIndex': 7, vel: 1, dur: 1.0 } ],
					[ { 'scaleIndex': 8, vel: 1, dur: 1.0 } ],
				],
				partID: 'bass',
				partType: 'bass',
				speed: '16n',
				modulationSchedule: ['I', 'I', 'III', 'IV', 'I', 'I', 'V', 'V'],
				layers: [
					{
						instType: 'bass',
						range: 'bass',
						harmony: null,
						gain: 1.0,
						pan: -0.3,
						
					}, 
					{
						range: 'bass',
						instType: 'bass',
						harmony: 'IV',
						gain: 1.0,
						pan: 0.3,
						
					}, 
				]	
			}
	
		}
	} 
	
	

};
