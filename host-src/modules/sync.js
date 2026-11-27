// BEGIN implementation of setZeroTimeout

// Only add setZeroTimeout to the window object, and hide everything
// else in a closure.
(function() {
	

    var timeouts = [];
    var messageName = "zero-timeout-message";

    // Like setTimeout, but only takes a function argument.  There's
    // no time argument (always zero) and no arguments (you have to
    // use a closure).
    function setZeroTimeout(fn) {
        timeouts.push(fn);
        window.postMessage(messageName, "*");
    }

    function handleMessage(event) {
        if (event.source == window && event.data == messageName) {
            event.stopPropagation();
            if (timeouts.length > 0) {
                var fn = timeouts.shift();
                fn();
            }
        }
    }

    window.addEventListener("message", handleMessage, true);

    // Add the one thing we want added to the window object.
    window.setZeroTimeout = setZeroTimeout;
})();

// END implementation of setZeroTimeout
import * as Tone from 'tone'; // WebAudio API wrapper

var _this = null;

export default {

	accs: {
		i: 0,
		waiter: 0
	},

	floorLevel: -80,
	ceilingLevel: -40,

	running: false,
	reachedCeiling: false,
	reachedFloor: false,

	checkLevel: function() {
		var val = _this.meter.getValue();

		if(!_this.reachedFloor && val < _this.floorLevel && _this.accs.waiter > 2000) {
			console.log('Reached floor', val);
			_this.reachedFloor = true;
		}


		if(val > _this.ceilingLevel && _this.reachedFloor) {
			console.log('Reached ceiling, triggering callback', val, _this.accs.waiter);
			
			_this.callback();

			_this.accs.waiter = 0;
			_this.running = false;
		}


		if(_this.running) setZeroTimeout(_this.checkLevel);
		_this.accs.waiter++;
		_this.accs.i++;
		/* if(_this.accs.i % 10000 == 0) {
			console.log('iteration '+_this.accs.i, val, _this.accs.waiter);
		} */
	},

	init: function(callback) {

		_this = this;

		Tone.UserMedia.enumerateDevices().then((devices) => {
			// print the device labels
			var deviceID = -1;
			console.log(devices);
			for(var i in devices) {
				if(devices[i].label.indexOf("AG03") > -1) {
					deviceID = i;
				}
			}
			if(deviceID == -1) {
				alert('Could not find expected input device.');
			}


			_this.meter = new Tone.Meter();
			_this.mic = new Tone.UserMedia();

			_this.callback = callback;

			_this.mic.open(parseInt(deviceID));
			// connect mic to the meter
			_this.mic.connect(_this.meter);


			const level = _this.meter.getValue();
			console.log('level', level, 'deviceID', deviceID);
			

		});

		

	},

	startDaemon: function() {
		if(!this.running) {
			this.accs.waiter = 0;
			this.reachedCeiling = false;
			this.reachedFloor = false;
			this.running = true;
			setZeroTimeout(this.checkLevel);
		}
	},


	stopDaemon: function() {
		if(this.running) {
			this.running = false;
		}
	}
}






