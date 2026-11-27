import vsSampler from '../vsSampler.js';

export default function VS_ClarinetVSCO(options) {

	options.name = 'ClarinetVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'ClarinetVSCO';
	options.fileSuffix = '';
	options.notes = ['A#2','A#3','A#4','D2','D3','D4','F2','F3','F4','F5',];

	return new vsSampler(options);

}