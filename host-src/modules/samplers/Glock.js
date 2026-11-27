import vsSampler from '../vsSampler.js';

export default function VS_Glock(options) {

	options.name = 'Glock';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 1;
	options.format = 'mp3';
	options.filePrefix = 'Glock';
	options.fileSuffix = '';
	options.notes = ['C5','C6','C7','G4','G5','G6',];

	return new vsSampler(options);

}