import vsSampler from '../vsSampler.js';

export default function VS_PianoUpright(options) {

options.name = 'PianoUpright';
options.numRoundRobinLayers = 1;
options.numVelocityLayers = 3;
options.format = 'mp3';
options.filePrefix = 'PianoUpright';
options.fileSuffix = '';
options.notes = ['C0','C1','C2','C3','C4','C5','G0','G1','G2','G3','G4',];

return new vsSampler(options);

}