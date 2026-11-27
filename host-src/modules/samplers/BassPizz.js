import vsSampler from '../vsSampler.js';

export default function VS_BassPizz(options) {

	options.name = 'BassPizz';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'BassPizz';
	options.fileSuffix = '';
	options.notes = ['A#0','A1','B2','C#2','C1','D1','E0','E1','F#0','G#2','G0',];

	return new vsSampler(options);

}