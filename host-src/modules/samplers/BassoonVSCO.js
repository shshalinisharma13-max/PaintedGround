import vsSampler from '../vsSampler.js';

export default function VS_BassoonVSCO(options) {

	options.name = 'BassoonVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'BassoonVSCO';
	options.fileSuffix = '';
	options.notes = ['A1','A2','C2','C3','C4','E2','E3','F1','G2','G3',];

	return new vsSampler(options);

}