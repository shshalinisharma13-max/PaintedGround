import vsSampler from '../vsSampler.js';

export default function VS_Piano(options) {

options.name = 'Piano';
options.numRoundRobinLayers = 1;
options.numVelocityLayers = 3;
options.format = 'mp3';
options.filePrefix = 'Piano';
options.fileSuffix = '';
options.notes = ['A-1','A0','A1','A2','A3','A4','A5','A6','B-1','B0','B1','B2','B3','B4','B5','B6','C#0','C#1','C#2','C#3','C#4','C#5','C#6','C7','D#0','D#1','D#2','D#3','D#4','D#5','D#6','F0','F1','F2','F3','F4','F5','F6','G0','G1','G2','G3','G4','G5','G6',];

return new vsSampler(options);

}