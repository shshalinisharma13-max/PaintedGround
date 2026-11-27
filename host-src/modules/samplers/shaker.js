import vsSampler from '../vsSampler.js';

export default function VS_Shaker(options) {

options.name = 'shaker'; // Painted Ground: folder is lowercase; 'Shaker' 404s on Linux servers
options.numRoundRobinLayers = 8;
options.numVelocityLayers = 2;
options.format = 'mp3';
options.filePrefix = 'shaker';
options.fileSuffix = '';
options.notes = ['C1'];

return new vsSampler(options);

}