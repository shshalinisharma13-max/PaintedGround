import vsSampler from '../vsSampler.js';

export default function VS_Bongo(options) {

	options.name = 'Bongo';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'Bongo';
	options.fileSuffix = '';
	options.notes = ['G1','C1',];

	return new vsSampler(options);

}