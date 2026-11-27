import vsSampler from '../vsSampler.js';

export default function VS_ViolinPizzVSCO(options) {

	options.name = 'ViolinPizzVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'ViolinPizzVSCO';
	options.fileSuffix = '';
	options.notes = ['A2','A3','B2','B4','C4','D3','D5','E4','F#3','G2','G4',];

	return new vsSampler(options);

}