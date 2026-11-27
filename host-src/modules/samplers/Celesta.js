import vsSampler from '../vsSampler.js';

export default function VS_Celesta(options) {

	options.name = 'Celesta';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'Celesta';
	options.fileSuffix = '';
	options.notes = ['C6','C7','E4','E5','E6','E7','G#4','G#5','G#7',];

	return new vsSampler(options);

}