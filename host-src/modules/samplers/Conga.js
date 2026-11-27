import vsSampler from '../vsSampler.js';

export default function VS_Conga(options) {

	options.name = 'Conga';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'Conga';
	options.fileSuffix = '';
	options.notes = ['C1',];

	return new vsSampler(options);

}