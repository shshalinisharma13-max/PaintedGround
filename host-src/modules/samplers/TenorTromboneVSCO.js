import vsSampler from '../vsSampler.js';

export default function VS_TenorTromboneVSCO(options) {

	options.name = 'TenorTromboneVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 4;
	options.format = 'mp3';
	options.filePrefix = 'TenorTromboneVSCO';
	options.fileSuffix = '';
	options.notes = ['A#0','A#1','D3','F1','F2','F3',];

	return new vsSampler(options);

}