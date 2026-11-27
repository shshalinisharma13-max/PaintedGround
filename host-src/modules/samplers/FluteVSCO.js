import vsSampler from '../vsSampler.js';

export default function VS_FluteVSCO(options) {

	options.name = 'FluteVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'FluteVSCO';
	options.fileSuffix = '';
	options.notes = ['A3','A4','A5','C5','E4','E5',];

	return new vsSampler(options);

}