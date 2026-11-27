import vsSampler from '../vsSampler.js';

export default function VS_Snare(options) {

	options.name = 'Snare';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 4;
	options.format = 'mp3';
	options.filePrefix = 'Snare';
	options.fileSuffix = '';
	options.notes = ['C1',];

	return new vsSampler(options);

}