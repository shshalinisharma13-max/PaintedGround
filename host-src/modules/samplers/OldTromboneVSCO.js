import vsSampler from '../vsSampler.js';

export default function VS_OldTromboneVSCO(options) {

	options.name = 'OldTromboneVSCO';
	options.numRoundRobinLayers = 4;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'OldTromboneVSCO';
	options.fileSuffix = '';
	options.notes = ['A#2','A1','A2','C2','D#2','D2','D3','F2','F3','G1','G2',];

	return new vsSampler(options);

}