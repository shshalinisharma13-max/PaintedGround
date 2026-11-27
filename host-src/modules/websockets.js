export default {

	config: {
		host: 'ws://localhost',
		port: '5001',
		validCommands: [ 'newPart', 'newMovement' ],
		shapeParamsToNormalise: {
			'area': 2,
			'length': 1,
			'centre': 1,
			'points': 1
		}
	},

	socketOpen: false,
	nextMsgID: 1,

	stringify: function(obj) {
	  let cache = [];
	  let str = JSON.stringify(obj, function(key, value) {
	    if (typeof value === "object" && value !== null) {
	      if (cache.indexOf(value) !== -1) {
	        // Circular reference found, discard key
	        return;
	      }
	      // Store value in our collection
	      cache.push(value);
	    }
	    return value;
	  });
	  cache = null; // reset the cache
	  return str;
	},

	msgID: function() {
		this.nextMsgID++;
		return 'f' + parseInt(this.nextMsgID - 1);
	},

	validate: function(object) {
		
		// only receive messages from back-end
		if(object.sender !== 'back-end') {
			console.log(`Sender ${object.sender} is not back-end`);
			return false;
		}
		
		// only receive commands from whitelist
		if(!this.config.validCommands.includes(object.command)) {
			console.log(`Command ${object.command} is invalid`);
			return false;
		}

		// only receive commands from whitelist
		if(!object.messageID) {
			console.log(`Missing messageID`);
			return false;
		}

		return true;

	},

	send: function(payload, command, requesterMessageID = null) {
		
		const obj = {
			sender: 'front-end',
			command: command,
			payload: payload,
			messageID: this.msgID(),
			responseToMessageID: requesterMessageID
		}

		const msg = this.stringify(obj);
		console.log(`Sending message to back-end`);

		if(this.socketOpen) {
			this.socket.send(msg);
			return true;
		} else {
			console.log('Websocket connection not available for following message:');
			console.log(obj);
			return false;
		}

	},

	filterShape(shape, dim) {
		// remove unnecessary properties
		const s = { ...shape, group: undefined, playhead: undefined };

		// normalise params
		for(var n in this.config.shapeParamsToNormalise) {
			if(Array.isArray(s[n])) {
				for(var i = 0; i < s[n].length; i++) {
					if(Array.isArray(s[n][i])) {
						for(var j = 0; j < s[n][i].length; j++) {
							s[n][i][j] /= Math.pow(dim, this.config.shapeParamsToNormalise[n]);
						}
					} else {
						s[n][i] /= Math.pow(dim, this.config.shapeParamsToNormalise[n]);
					}
				}
			} else {
				s[n] /= Math.pow(dim, this.config.shapeParamsToNormalise[n]);
			}
		}

		return s;
	},

	filterShapes(shapes, dim) {
		const s = {};
		for(var shape in shapes) {
			s[shape] = this.filterShape(shapes[shape], dim);
		}

		return s;
	},

	sendShape: function(shape, shapeHash, dim) {
		// back-end has requested shape data
  		const payload = {
  			mode: 'new',
  			shapes: []
  		}
  		payload.shapes.push(this.filterShape(shape, dim));
  		payload.shapes[0].id = shapeHash;

  		console.log('PAYLOAD', payload, 'updateShapes');

  		this.send(payload, 'updateShapes');
	},

	sendMute: function(mode, hash) {
		
		if(mode == 'mute' || mode == 'unmute') {
			// back-end has requested shape data
	  		const payload = {
	  			id: hash
	  		}

	  		console.log('PAYLOAD', payload, mode);

	  		this.send(payload, mode);
		}
		
	},

	sendDelete: function(hash) {
		
		
		// back-end has requested shape data
  		const payload = {
  			id: hash
  		}

  		console.log('PAYLOAD', payload, 'delete');

  		this.send(payload, 'delete');
		
		
	},


	init: function(piece, openCallback = false) {

		const _this = this;

		this.openCallback = openCallback;
		
		this.piece = piece; // reference to main piece object
		this.socket = new WebSocket(this.config.host + ':' + this.config.port);

		this.socket.onopen = function(e) {

			console.log("[open] Connection established");
			_this.socketOpen = true;
			_this.openCallback();
		};

		this.socket.onclose = function(e) {

			console.log("[close] Connection closed");
			_this.socketOpen = false;

			if(_this.piece.global.ai) {
				// switch out of AI mode
				_this.piece.global.aiLost = true;
				document.querySelector('#toggleAI').click();
			}


			document.querySelector('#toggleAI').style.display = 'none';
		};

		this.socket.onmessage = function(event) {
		  // console.log(`[message] Data received from server: ${event.data}`);

		  if(_this.piece.global.ai) {
		  	  const data = JSON.parse(event.data);
			  
			  _this.piece.receiveCommand(data);
			  
		  } else {
		  	console.log('Received message from AI, but AI mode disabled in front-end.');
		  }

		};

		this.socket.onerror = function(error) {
		  console.log(`[error]`);
		};
	},


}