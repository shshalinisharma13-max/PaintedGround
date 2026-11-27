import vsSampler from '../vsSampler.js';

export default function VS_BassRecorder({options}) {

	options.name = 'BassRecorder';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 1;
	options.format = 'mp3';
	options.filePrefix = 'BassRecorder';
	options.fileSuffix = '';
	options.notes = ['A#2','A3','B3','C4','D3','F2','F3','G3',] ;

	return new vsSampler(options);
}