import vsSampler from '../vsSampler.js';

export default function VS_Bassdrum(options) {

	options.name = 'Bassdrum';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 7;
	options.format = 'mp3';
	options.filePrefix = 'Bassdrum';
	options.fileSuffix = '';
	options.notes = ['C1',];

	return new vsSampler(options);

}