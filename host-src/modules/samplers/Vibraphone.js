import vsSampler from '../vsSampler.js';

export default function VS_Vibraphone(options) {

options.name = 'Vibraphone';
options.numRoundRobinLayers = 1;
options.numVelocityLayers = 4;
options.format = 'mp3';
options.filePrefix = 'Vibraphone';
options.fileSuffix = '';
options.notes = ['A3','A4','A5','B3','B4','B5','C3','C4','C5','C6','D3','D4','D5','D6','E3','E4','E5','E6','F3','F4','F5','F6','G3','G4','G5',];

return new vsSampler(options);

}