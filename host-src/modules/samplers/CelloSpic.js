import vsSampler from '../vsSampler.js';

export default function VS_CelloSpic(options) {

	options.name = 'CelloSpic';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'CelloSpic';
	options.fileSuffix = '';
	options.notes = ['A2','B1','B3','C1','C3','D2','D4','E1','E3','F2','F4','G1','G3',];

	return new vsSampler(options);

}