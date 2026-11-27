import vsSampler from '../vsSampler.js';

export default function VS_BassSynth(options) {

	options.name = 'Bass Synth';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 1;
	options.format = null;
	options.filePrefix = '';
	options.fileSuffix = '';
	options.synth = true;
	options.notes = [];

	return new vsSampler(options);

}