import vsSampler from '../vsSampler.js';

export default function VS_YamahaGrandPianoSustain(options) {

	options.name = 'YamahaGrandPianoSustain';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 28;
	options.format = 'mp3';
	options.filePrefix = 'YamahaGrandPianoSustain';
	options.fileSuffix = '';
	options.notes = [];

	return new vsSampler(options);

}