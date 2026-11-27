import vsSampler from '../vsSampler.js';

export default function VS_TubaStac(options) {

options.name = 'TubaStac';
options.numRoundRobinLayers = 4;
options.numVelocityLayers = 2;
options.format = 'mp3';
options.filePrefix = 'TubaStac';
options.fileSuffix = '';
options.notes = ['A#0','A#1','A#2','D#1','D2','D3','F1','F2',];

return new vsSampler(options);

}