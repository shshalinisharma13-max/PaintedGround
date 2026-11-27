import vsSampler from '../vsSampler.js';

export default function VS_Marimba(options) {

options.name = 'Marimba';
options.numRoundRobinLayers = 1;
options.numVelocityLayers = 3;
options.format = 'mp3';
options.filePrefix = 'Marimba';
options.fileSuffix = '';
options.notes = ['b3','a6','a4','a2','c7','c5','c3','b5','d6','d4','e5','e3','g4','f2','f6','g3','f4',];

return new vsSampler(options);

}