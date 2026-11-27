import vsSampler from '../vsSampler.js';

export default function VS_YamahaGrandPianoStac(options) {

	options.name = 'YamahaGrandPianoStac';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 14;
	options.format = 'mp3';
	options.filePrefix = 'YamahaGrandPianoStac';
	options.fileSuffix = '';
	options.notes = [];

	return new vsSampler(options);

}