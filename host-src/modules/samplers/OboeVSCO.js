import vsSampler from '../vsSampler.js';

export default function VS_OboeVSCO(options) {

	options.name = 'OboeVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'OboeVSCO';
	options.fileSuffix = '';
	options.notes = ['A#2','A#3','A#4','D3','D4','F3','F4','F5',];

	return new vsSampler(options);

}