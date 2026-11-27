import vsSampler from '../vsSampler.js';

export default function VS_TrumpetVSCO(options) {

	options.name = 'TrumpetVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'TrumpetVSCO';
	options.fileSuffix = '';
	options.notes = ['A#3','A2','A4','C3','C5','D#3','D4','F2','F3','F4','G3',];

	return new vsSampler(options);

}