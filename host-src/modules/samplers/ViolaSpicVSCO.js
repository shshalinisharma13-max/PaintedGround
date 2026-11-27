import vsSampler from '../vsSampler.js';

export default function VS_ViolaSpicVSCO(options) {

	options.name = 'ViolaSpicVSCO';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'ViolaSpicVSCO';
	options.fileSuffix = '';
	options.notes = ['A3','B2','B4','C2','C4','D3','D5','E2','E4','F3','G2','G4',];

	return new vsSampler(options);

}