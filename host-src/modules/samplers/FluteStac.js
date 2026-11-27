import vsSampler from '../vsSampler.js';

export default function VS_FluteStac(options) {

	options.name = 'FluteStac',
	options.numRoundRobinLayers = 2,
	options.numVelocityLayers = 3,
	options.format = 'mp3',
	options.filePrefix = 'FluteStac',
	options.fileSuffix = '',
	options.notes = ['A3','A4','A5','C5','E5',] 

	return new vsSampler(options);
}
