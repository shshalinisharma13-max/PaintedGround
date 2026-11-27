import vsSampler from '../vsSampler.js';

export default function VS_OboeStac(options) {

	options.name = 'OboeStac',
	options.numRoundRobinLayers = 2,
	options.numVelocityLayers = 3,
	options.format = 'mp3',
	options.filePrefix = 'OboeStac',
	options.fileSuffix = '',
	options.notes = ['A#2','A#3','D4','F3','F4','F5',] 

	return new vsSampler(options);
}
