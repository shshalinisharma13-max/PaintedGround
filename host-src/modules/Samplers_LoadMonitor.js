/* Target for sampler-loading callbacks; for doing stuff when ALL samples have loaded
*/

export default class Samplers_LoadMonitor {
	
	constructor(topCallback, loadNextCallback) {
		
		this.topCallback = topCallback;
		this.loadNextCallback = loadNextCallback;
		this.quantity = 0; // each vsSampler instance increments this quantity by the number of subsamplers it contains
		this.numLoaded = 0; // once this reaches quantity, meaning all subsamplers have been loaded, the main topCallback function is called
		return this;

    }

    callback() {
    	
    	const _this = this;

    	this.numLoaded++;
    	console.log(this.numLoaded + ' samplers loaded');
    	if(this.numLoaded >= this.quantity) {
    		this.loadNextCallback();
    	} else {

    	}
    	/* window.setTimeout(function() {
    		console.log('waiting');
    		_this.loadNextCallback();
    	}, 500); */
    }
}
