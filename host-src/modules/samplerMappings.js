import VS_ClarinetStaccatoTrimmed from './samplers/ClarinetStaccatoTrimmed.js';
import VS_ClarinetVSCO from './samplers/ClarinetVSCO.js';
import VS_OboeVSCO from './samplers/OboeVSCO.js';
import VS_FluteVSCO from './samplers/FluteVSCO.js';
import VS_BassoonVSCO from './samplers/BassoonVSCO.js';
import VS_CelloSpic from './samplers/CelloSpic.js';
import VS_ViolinPizzVSCO from './samplers/ViolinPizzVSCO.js';
import VS_ViolaSpicVSCO from './samplers/ViolaSpicVSCO.js';
import VS_FluteStac from './samplers/FluteStac.js';
import VS_OboeStac from './samplers/OboeStac.js';
import VS_TrumpetStac from './samplers/TrumpetStac.js';
import VS_TrumpetVSCO from './samplers/TrumpetVSCO.js';
import VS_Vibraphone from './samplers/Vibraphone.js';
import VS_TubaStac from './samplers/TubaStac.js';
import VS_TromboneStac from './samplers/TromboneStac.js';
import VS_TenorTromboneVSCO from './samplers/TenorTromboneVSCO.js';
import VS_OldTromboneVSCO from './samplers/OldTromboneVSCO.js';
import VS_Piano from './samplers/Piano.js';
import VS_PianoUpright from './samplers/PianoUpright.js';
import VS_Marimba from './samplers/Marimba.js';
import VS_BassPizz from './samplers/BassPizz.js';
import VS_Glock from './samplers/Glock.js';
import VS_Celesta from './samplers/Celesta.js';
import VS_BassSynth from './samplers/BassSynth.js';
import VS_Shaker from './samplers/shaker.js';
import VS_Conga from './samplers/Conga.js';
import VS_Bongo from './samplers/Bongo.js';
import VS_Snare from './samplers/Snare.js';
import VS_Bassdrum from './samplers/Bassdrum.js';


/*
export const samplerPool = {
	bass: {
		bass: ['bassSynth', 'piano', 'pianoUpright']
	},
	
	mid: {
		woodwind: ['fluteStac', 'fluteVSCO', 'clarinet', 'clarinet', 'oboeStac', 'oboeVSCO', 'fluteStac', 'clarinetVSCO', 'oboeStac', 'bassoonVSCO', 'bassoonVSCO'],
		brass: [ 'trumpetStac', 'tromboneStac', 'tenorTromboneVSCO', 'oldTromboneVSCO', 'tenorTromboneVSCO', 'trumpetVSCO', 'trumpetVSCO', 'trumpetVSCO' ],
		strings: ['violinSpic','violaSpic', 'violaSpic'],
		tunedPerc: ['marimba', 'piano', 'piano', 'marimba', 'vibraphone', 'vibraphone', 'marimba', 'piano', 'piano']
	},
	
}
*/

export const samplerPool = {
	bass: {
		bass: ['bassSynth', 'piano', 'pianoUpright']
	},
	// percussion: {
	//	percussion: ['shaker']
	// },
	// 
	mid: {
		woodwind: ['fluteStac', 'fluteVSCO', 'clarinet', 'clarinetVSCO', 'oboeStac', 'bassoonVSCO'],
		brass: [ 'trumpetVSCO', 'trumpetStac' ],
		strings: ['violinSpic','violaSpic'],
		tunedPerc: ['vibraphone', 'marimba', 'piano']
	},
	high: {
		woodwind: ['clarinet', 'fluteStac', 'fluteVSCO', 'clarinetVSCO' ],
		brass: [ 'trumpetStac', 'trumpetVSCO', 'trumpetVSCO','tromboneStac', 'tenorTromboneVSCO','oldTromboneVSCO'],
		strings: ['violinSpic', 'violaSpic'],
		tunedPerc: ['celesta', 'piano', 'marimba']
	},
	bed: {
		tunedPerc: ['piano', 'pianoUpright', 'celesta', 'vibraphone' ]
	},
	percussion: {
		percussion: ['shaker', 'bongo', 'conga' ]
	},
	legato: {
		tunedPerc: ['marimba', 'pianoUpright', 'vibraphone', 'celesta', 'glock']
	}
} 


export function samplerMapping(name, destination, monitor, legato) {
	
	switch(name) {
		case 'clarinet':
			return VS_ClarinetStaccatoTrimmed({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.4 });
			break;
		case 'clarinetVSCO':
			return VS_ClarinetVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.9 });
			break;
		case 'celloSpic':
			return VS_CelloSpic({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.1});
			break;
		case 'violinSpic':
			return VS_ViolinPizzVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.6});
			break;
		case 'violaSpic':
			return VS_ViolaSpicVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.2});
			break;
		case 'fluteStac':
			return VS_FluteStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.1});
			break;
		case 'fluteVSCO':
			return VS_FluteVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.3});
			break;
		case 'oboeStac':
			return VS_OboeStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.2});
			break;
		case 'oboeVSCO':
			return VS_OboeVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.5});
			break;
		case 'bassoonVSCO':
			return VS_BassoonVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.3});
			break;
		case 'trumpetStac':
			return VS_TrumpetStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.5 });
			break;
		case 'trumpetVSCO':
			return VS_TrumpetVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.9 });
			break;
		case 'vibraphone':
			return VS_Vibraphone({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.55});
			break;
		case 'tubaStac':
			return VS_TubaStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.25});
			break;
		case 'tromboneStac':
			return VS_TromboneStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.6});
			break;
		case 'tenorTromboneVSCO':
			return VS_TenorTromboneVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.6});
			break;
		case 'oldTromboneVSCO':
			return VS_OldTromboneVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.3});
			break;
		case 'piano':
			return VS_Piano({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.8});
			break;
		case 'pianoUpright':
			return VS_Piano({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.0});
			break;
		case 'marimba':
			return VS_Marimba({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.0});
			break;
		case 'bassPizz':
			return VS_BassPizz({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.3});
			break;
		case 'glock':
			return VS_Glock({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.8});
			break;
		case 'celesta':
			return VS_Celesta({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.7});
			break;
		case 'bassSynth':
			return VS_BassSynth({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.35});
			break;
		case 'shaker':
			return VS_Shaker({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 1.0 });
			break;
		case 'conga':
			return VS_Conga({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 3.9});
			break;
		case 'bongo':
			return VS_Bongo({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 3.9});
			break;
		case 'snare':
			return VS_Snare({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 2.3});
			break;
		case 'bassdrum':
			return VS_Bassdrum({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 1.9});
			break;
		default:
			console.log('error: no matching multisampler function for '+name);
			return false;
	}
}
