import { SVG, Color, extend as SVGextend, Element as SVGElement } from '@svgdotjs/svg.js';
import * as Tone from 'tone'; // WebAudio API wrapper
import messages from './messages.js';
import test from './test.js';

SVGextend(SVGElement, {

	wobble: function() {
		
		var timeScale = 5000;
		var spaceScale = 5;
		var tick = 500;

		var _this = this;
		var t = 0;

		this.wobbleDaemon = window.setInterval(move,tick);
		
		function move() {
			
			if(Tone.Transport.state == 'started') {
				var x = spaceScale * (Math.random() - 0.5);
				var y = spaceScale * (Math.random() - 0.5);

				var s = "translate("+x+"px,"+y+"px)";

				_this.node.style.transform = s;

				t+=tick/timeScale;
			}
			

		}


		return this;
	},

	removeWobble: function() {
		
		if(typeof this.wobbleDaemon !== 'undefined') {
			console.log('clearing wobble daemon');
			window.clearInterval(this.wobbleDaemon);
		}
		return this;

	},

});


export default {

	points: [],

	piece: false,
	drawing: false,
	delayedWelcome: false,

	config: {
		strokeColor: '#333333',
		strokeWidth: '3',
		bgColor: 'white',
		dim: 1000,
		densityEstimationSteps: 12,
		instColors: {
			'tunedPerc': '#ee8888',
			'woodwind': '#88ee88',
			'brass': '#88eeee',
			'strings': '#8888ee',
			'percussion': '#cccc66',
			'bass': '#335555'
		},
		instNames: {
			'tunedPerc': 'KEYBOARDS',
			'woodwind': 'WOODWIND',
			'brass': 'BRASS',
			'strings': 'STRINGS',
			'percussion': 'PERCUSSION',
			'bass': 'BASS'
		},
		bassTargetGrowthRate: 20,
		newMovementMsgTimeout: 120000,
		canDraw: true,
		networked: false // Painted Ground: shapes arrive from phones, not from local taps
	},

	tap: function(e) {

		if(this.config.networked) { e.stopPropagation(); return; }

		messages.closeBigMessage();
		if(this.delayedWelcome) {
			window.clearTimeout(this.delayedWelcome);
			this.delayedWelcome = false;
		}

		if(this.config.canDraw) {
			if(e.target.classList && e.target.classList[0] == 'firstPoint') {
				if(this.points.length > 1) this.drawShape();
			} else {
				if(!this.points.length) {
					this.drawing = true;
					this.drawingGroup = this.piece.draw.group();
					this.dotsGroup = this.piece.draw.group();
					this.linesGroup = this.piece.draw.group();
					this.drawingGroup.add(this.linesGroup);
					this.drawingGroup.add(this.dotsGroup);
				}

				const factor = this.config.dim / document.querySelector('svg.main').getBoundingClientRect().width;
				this.addPoint(e.offsetX * factor, e.offsetY * factor);
			}

		}
		
		
		
		e.stopPropagation();
		
	},

	updateProgressBar: function(progress) {
		document.querySelector('.progressBarInner').style.width = parseInt(progress * 296) + 'px';
	},

	hideLoadingScreen: function() {
		this.hide('.modal#loading');
	},

	hide: function(query) {
		const el = document.querySelector(query);
		el.style.opacity = 0;
		window.setTimeout(function() {
			el.style.visibility = 'hidden';
		}, 550);
	},


	show: function(query) {
		const el = document.querySelector(query);
		el.style.visibility = 'visible';
		el.style.opacity = 1;
		
	},

	getDensityEstimate: function() {

		const bb = document.querySelector('svg.main').getBoundingClientRect();
		const factor = bb.width / this.config.dim;
		var x = bb.x;
		var y = bb.y;
		const step = factor * this.config.dim / this.config.densityEstimationSteps;
		console.log('factor',factor, 'step', step);

		const startX = x + step/2;
		const startY = y + step/2;

		var count = 0;



		for(var i = 0; i < this.config.densityEstimationSteps; i++) {
			for(var j = 0; j < this.config.densityEstimationSteps; j++) {
				var e = document.elementFromPoint(startX + j * step, startY + i * step);
				
				if(e != null && e.tagName != 'svg') {
					count++;
				}
				
			}
		}

		return count / (this.config.densityEstimationSteps * this.config.densityEstimationSteps);

	},

	colourMsg: function(instType) {
		switch (instType) {
			case 'tunedPerc':
				this.msgKeys();
				break;
			case 'woodwind':
				this.msgWoodwind();
				break;
			case 'brass':
				this.msgBrass();
				break;
			case 'strings':
				this.msgStrings();
				break;
			case 'percussion':
				this.msgPercussion();
				break;
		}
	},

	init: function(piece) {


		this.piece = piece;
		this.piece.instType = 'tunedPerc';

		const _this = this;

		this.piece.activeInstType = 'tunedPerc';

		// test SVG drawing
		const draw = SVG().addTo('#mainSVGContainer').size(this.config.dim, this.config.dim).addClass('main');

		draw.add(SVG('<filter id="svgjsfilter1"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="1" result="turbs"></feTurbulence><feDisplacementMap in2="turbs" in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap></filter>'));

		draw.viewbox(0, 0, this.config.dim, this.config.dim);
		draw.attr('preserveAspectRatio', 'xMidYMid meet');

		const g = draw.group().attr('style','filter: url("#svgjsfilter1")');

		draw.click(function(e){
			_this.tap(e);
		});

		draw.node.addEventListener('mousedown', (e) => {
			if(e.button == 2) {
				console.log('density', this.getDensityEstimate());
			}
		});

		this.piece.draw = g;
		this.piece.svg = draw;

		// add bass target circle
		this.piece.bassTarget = this.piece.draw.circle(2).addClass('bassTarget').fill('#eeeeee').center(this.config.dim/2, this.config.dim/2); 
		this.piece.bassRadius = 1;

		document.addEventListener('click', function(e) {
			
			if((e.target.classList && e.target.classList[0] == 'removeShape')) {
				_this.piece.killShape(e.target.dataset.hash.replace('dotted','.'));
			} else {
				if ((e.target.parentElement.classList && e.target.parentElement.classList[0] == 'removeShape')) {
					_this.piece.killShape(e.target.parentElement.dataset.hash.replace('dotted','.'));
				}
			}

			if((e.target && e.target.id == 'prune') || (e.target.parentElement && e.target.parentElement.id == 'prune')) {
				if(_this.piece.global.transitioning == 'pruning') {
					_this.piece.stopPruning();
				} else {
					_this.piece.startPruning();
					_this.msgPrune();
				}
			}


			if((e.target && e.target.id == 'toggleAI') || (e.target.parentElement && e.target.parentElement.id == 'toggleAI')) {
				if(_this.piece.global.ai) {
					
					if(_this.piece.global.aiLost) {
						_this.piece.global.aiLost = false;
						window.setTimeout(function() {
							messages.messageDisplayed = false;
							_this.msgAILost();
						}, 3000);
					} else {

						_this.msgAIDisabled();
					}

					_this.piece.stopAI();
				} else {
					_this.piece.startAI();
					_this.msgAIEnabled();
				}
			}

			if((e.target && e.target.id == 'stopDiluendo') || (e.target.parentElement && e.target.parentElement.id == 'stopDiluendo')) {
				if(_this.piece.global.transitioning == 'diluendo') {
					_this.piece.cancelDiluendo();
				} else {
					_this.piece.initDiluendo();
					_this.msgDecrescendo();
				}
			}


			if((e.target && e.target.id == 'stopCrescendo') || (e.target.parentElement && e.target.parentElement.id == 'stopCrescendo')) {
				if(_this.piece.global.transitioning == 'crescendo') {
					_this.piece.cancelCrescendo();
				} else {
					_this.piece.initCrescendo();
					_this.msgCrescendo();
				}
			}

			if((e.target.classList && e.target.classList[0] == 'muteShape')) {
				_this.muteShape(e.target.dataset.hash.replace('dotted','.'));
			} else {
				if ((e.target.parentElement.classList && e.target.parentElement.classList[0] == 'muteShape')) {
					_this.muteShape(e.target.parentElement.dataset.hash.replace('dotted','.'));
				}
			}

		});


		document.getElementById('manifestHeader').addEventListener('click', function(e){
			_this.toggleManifest();
		});


		document.querySelector('button#newmov').addEventListener('click',function(){

			_this.msgNewMovementDone();

			if(_this.nmt) {
				window.clearTimeout(_this.nmt);
			}

			_this.nmt = window.setTimeout(function() {
				_this.msgNewMovement();
			}, _this.config.newMovementMsgTimeout);

			if(_this.piece.global.ai) {
				// _this.piece.receiveCommand( test.newMovement() );
				// _this.piece.requestNewMovement();
			} else {
				_this.piece.permuteMovement();
			}
		});

		document.querySelector('button#reset').addEventListener('click',function(){
			_this.piece.killAllShapes();
			
		});
		
		this.colorButtons = document.querySelectorAll('button.color');

		this.colorButtons.forEach((button) => {
			button.style.backgroundColor = _this.config.instColors[button.dataset['insttype']];
			button.addEventListener('click',function(e){
				if(!e.target.classList.contains('disabled')) {
					var newInstType = e.target.dataset['insttype'];
					_this.piece.instType = newInstType;
					if(!_this.piece.global.ai) _this.colourMsg(newInstType);
					document.querySelector('button.color.active').classList.remove('active');
					document.querySelector('button.color[data-insttype="'+newInstType+'"]').classList.add('active');
				}
				
			});
		});

		

		const b = document.querySelector('button#start');
		b.addEventListener('click', function() { 
			// _this.piece.loadTestPayload();
			_this.piece.toggleTransport(); 
		});

	},

	msgWelcome: function() {
		messages.showBigMessage('Welcome to Painting Music! Start drawing a shape on this canvas by <strong>tapping points</strong>. To complete a shape, tap the larger first point again.');
		
	},

	msgKeys: function() {
		messages.newMessage(`This colour represents KEYBOARD instruments like piano, marimba and xylophone.`);
	},


	msgWoodwind: function() {
		messages.newMessage(`This colour represents WOODWIND instruments like clarinet, oboe and flute.`);
	},

	msgBrass: function() {
		messages.newMessage(`This colour represents BRASS instruments like trumpet, trombone and tuba.`);
	},

	msgStrings: function() {
		messages.newMessage(`This colour represents STRING instruments like violin, viola and cello.`);
	},

	msgPercussion: function() {
		messages.newMessage(`This colour represents PERCUSSION instruments like bongos and congas.`);
	},

	msgFirstShape: function() {
		messages.newMessage('Nice job! You can change colours (and instruments) by tapping the buttons above.');
		
	},

	msgNewMovementDone: function() {
		messages.newMessage(`You've created a NEW MOVEMENT, which changes the tempo, key and style of the music.`);
		
	},

	msgAllUsed: function() {
		messages.newMessage(`You have used up all the available instruments, but don't worry... just open the shapes panel and remove some shapes, use the PRUNE button next to PLAY, which will gradually remove shapes at random, or use the RESET button to clear everything.`);
		
	},

	msgProvocation: function() {
		const _this = this;

		messages.closeMessage();
		window.setTimeout(function() {
			messages.showBigMessage(`Who do you feel 'owns' the images and music just created? You, Painting Music, you <i>and</i> Painting Music, or nobody?`, true);
			
			_this.delayedWelcome = window.setTimeout(function() {
				messages.closeBigMessage();
				window.setTimeout(function(){
					_this.msgWelcome();
				}, 1000);
			}, 12000);
		}, 1000);
		
	},

	msgBass: function() {
		messages.newMessage(`You've created the all-important BASS PART! This is special because it controls the larger structure of the piece, introducing chord changes and transpositions.`);
		
	},

	msgNewMovement: function() {
		messages.newMessage(`If you've had enough of the current movement, you can just PAUSE it, or you can end on a CRESCENDO or DECRESCENDO, or you can create a NEW MOVEMENT which will remove the bass shape if it's present.`);
		
	},

	msgCrescendo: function() {
		messages.newMessage(`You've selected CRESCENDO, which will increase the music to maximum volume and then stop.`);
		
	},
	
	msgDecrescendo: function() {
		messages.newMessage(`You've selected DECRESCENDO, which will decrease the music to minimum volume and then stop.`);
		
	},
	
	msgPrune: function() {
		messages.newMessage(`You've selected PRUNE, which will gradually remove shapes/layers until only three remain.`);
	},
		
	msgAIEnabled: function() {
		messages.newMessage(`You've activated AI MODE. Behind the scenes, a trained model will collaborate with you in generating music.`);
	},	

	msgAIDisabled: function() {
		messages.newMessage(`You've deactivated AI MODE. Music will now be generated by probabilistic and heuristic methods.`);
	},
	msgAILost: function() {
		messages.newMessage(`Oops! Connection to the AI backend was lost, so we've switched you back to probabilistic and heuristic methods.`);
	},


	samplersLoaded: function(numLoaded) {

		const _this = this;

		// callback for all samplers loaded here.

		// const b = document.querySelector('#playStates .loading ');
		console.log('loaded '+numLoaded+' samplers');

		// b.style.display = 'none';

		// document.querySelector('button#start').disabled = false;


		// const p = document.querySelector('#playStates .paused ');
		// p.style.display = 'block';

		

		
	},

	initSync: function() {

		var _this = this;
		sync.init(function() {
			_this.piece.transportCommand('start');
			document.querySelector('#start').classList.remove('awaitingSync');
		});

		document.addEventListener('keydown', (event) => {
			
			if(event.key == 's' && !event.repeat) {
				if(sync.running) {
					console.log('stopping sync daemon');
					document.querySelector('#start').classList.remove('awaitingSync');
					sync.stopDaemon();

				} else {
					sync.startDaemon();
					console.log('starting sync daemon');
					this.piece.transportCommand('stop');
					document.querySelector('#start').classList.add('awaitingSync');
				}
			}
		});
	},

	toggleManifest: function() {
		const m = document.querySelector('#manifest');
		const mH = document.querySelector('#manifestHeader');
		const a = document.querySelector('ion-icon.arrow');

		if(m.style.display == 'block') {
			m.style.display = 'none';
			a.name = 'chevron-down-outline';
			mH.classList.remove('down');
		} else {
			m.style.display = 'block';
			a.name = 'chevron-up-outline';
			mH.classList.add('down');
		}
	},

	removeAllShapes: function() {
		this.piece.bassRadius = 1;
		this.piece.bassTarget.radius(this.piece.bassRadius);
		document.querySelector('#manifest').innerHTML = '';

		for(var k in this.piece.shapes) {
			this.piece.shapes[k].group._element.remove();
		}

	},

	removeShape: function(killShapeKey) {

		const _this = this;
		// remove shape from canvas

		if(this.piece.shapes[killShapeKey].group) {
			this.piece.shapes[killShapeKey].group.removeWobble().attr('data-hash','dying').animate().attr({'opacity': 0}).after(function(sit) { this._element.remove() });
		}
		
		
		if(!this.piece.global.ai) {
			this.piece.bassRadius -= this.config.bassTargetGrowthRate;
			console.log('bass radius', this.piece.bassRadius);
			this.piece.bassTarget.radius(this.piece.bassRadius);
		}
		

		// remove from list
		document.querySelector('#manifest_'+killShapeKey.replace('.','dotted')).remove();

		if (Object.keys(this.piece.shapes).length <= 1) {
			window.setTimeout(function() {
				_this.msgProvocation();
			}, 1000);
		}

		

	},

	muteShape: function(hash) {

		var s = document.querySelector('g[data-hash="'+hash+'"]');
		if(s) {
				
			var shape = this.piece.shapes[hash];

			shape.active = shape.active ? false : true;

			if (shape.active) {
				s.classList.add('activeShape');
				s.classList.remove('inactiveShape');

				var b = document.querySelector('.muteShape[data-hash="'+hash+'"] .led');
				if(b) {
					b.classList.remove('on');
				}
				
				if(this.piece.global.ai) {
					this.piece.ws.sendMute( 'unmute', hash );
				}
			} else {
				s.classList.remove('activeShape');
				s.classList.add('inactiveShape');

				var b = document.querySelector('.muteShape[data-hash="'+hash+'"] .led');
				if(b) {
					b.classList.add('on');
					this.piece.ws.sendMute( 'mute', hash );
				}
			}

		}
			

	},

	excludeProps: ['playhead', 'group'],

	flash: function() {
		return true;
		document.querySelector('svg.main').classList.add('newmovement');
		window.setTimeout(function(){
			document.querySelector('svg.main').classList.remove('newmovement');
		}, 500);
	},

	showAIButton() {
		document.querySelector('#toggleAI').style.display = 'block';
	},

	setPlayButton(state = 'playing') {
		if(state == 'paused') {			
			document.querySelector('#start .led').classList.remove('on');	
			document.querySelector('#playStates .paused').style.display = 'block';
			document.querySelector('#playStates .playing').style.display = 'none';
		} else {
			document.querySelector('#start .led').classList.add('on');	
			document.querySelector('#playStates .paused').style.display = 'none';
			document.querySelector('#playStates .playing').style.display = 'block';
		}

		
	},

	setDiluendoButton(state = 'on') {
		if(state == 'off') {
			document.querySelector('#stopDiluendo .led').classList.remove('on');
		} else {
			document.querySelector('#stopDiluendo .led').classList.add('on');
		}
	},

	setCrescendoButton(state = 'on') {
		if(state == 'off') {
			document.querySelector('#stopCrescendo .led').classList.remove('on');
		} else {
			document.querySelector('#stopCrescendo .led').classList.add('on');
		}
	},

	setPruningButton(state = 'on') {
		if(state == 'off') {
			document.querySelector('#prune .led').classList.remove('on');
		} else {
			document.querySelector('#prune .led').classList.add('on');
		}
	},

	setAIButton(state = 'on') {
		if(state == 'off') {
			document.querySelector('#toggleAI .led').classList.remove('on');
		} else {
			document.querySelector('#toggleAI .led').classList.add('on');
		}
	},

	drawShape: function(hashOverride = null) {

		const _this = this;
		const hash = hashOverride || ('s' + Date.now());

		this.piece.stopPruning();

		var path = "M "+this.points[0][0]+" "+this.points[0][1]+" ";
		const centre = [this.points[0][0], this.points[0][1]];

		for(var i = 1; i < this.points.length; i++) {
			path += "L "+this.points[i][0]+" "+this.points[i][1]+" ";
			centre[0] += this.points[i][0];
			centre[1] += this.points[i][1];
		}
		path += "Z";

		this.pendingPath = path;

		centre[0] /= this.points.length;
		centre[1] /= this.points.length;


		// get area of polygon
		var ar = 0;
		this.points.push(this.points[0]);
		for(var i = 0; i < this.points.length - 1; i++) {
			ar += this.points[i][0] * this.points[i + 1][1] - this.points[i][1] * this.points[i + 1][0];
		}

		// get path length
		var pl = 0;
		for(var i = 0; i < this.points.length - 1; i++) {
			pl += Math.sqrt( Math.pow(this.points[i + 1][0] - this.points[i][0], 2) + Math.pow(this.points[i + 1][1] - this.points[i][1], 2));
		}

		ar = Math.abs(ar/2);
		var cp = pl / Math.sqrt(ar);

		if(this.points.length <= 3) {
			ar = 0.000001;
			cp = 0.000001;
			pl *= 0.5;
		}

		// var vectorToCog = this.piece.cog();
		// vectorToCog[0] -= centre[0];
		// vectorToCog[1] -= centre[1];
		// var distToCog = Math.sqrt( vectorToCog[0] * vectorToCog[0] + vectorToCog[1] * vectorToCog[1]);

		var vectorToCentre = [this.config.dim / 2, this.config.dim / 2];

		vectorToCentre[0] -= centre[0];
		vectorToCentre[1] -= centre[1];

		const distToCentre = Math.sqrt( vectorToCentre[0] * vectorToCentre[0] + vectorToCentre[1] * vectorToCentre[1] );
		
		this.points.pop(); // remove last reconnecting point

		this.piece.shapes[hash] = {};
		this.piece.shapes[hash].centre = centre;
		this.piece.shapes[hash].sides = this.points.length;
		this.piece.shapes[hash].area = ar;
		this.piece.shapes[hash].complexity = cp;
		this.piece.shapes[hash].length = pl;
		this.piece.shapes[hash].points = this.points;
		this.piece.shapes[hash].color = this.netColour || this.config.instColors[ this.piece.instType ];
		this.piece.shapes[hash].teamId = this.netTeamId || null;

		const panCentre = 2 * (centre[0] - (this.config.dim / 2)) / this.config.dim;	

		// now request musical counterparts either from internal heuristics or external AI model
		this.piece.newLayers( {
			hash: hash,
			sides: this.points.length, 
			area: ar, 
			length: pl, 
			complexity: cp, 
			distFromCentre: distToCentre, 
			panCentre: panCentre,
		}); 

	},

	exitDrawingMode: function() {

		this.drawing = false;
		
		if(this.drawingGroup) {
			this.drawingGroup.remove(); 
		}
		delete this.drawingGroup;
		delete this.dotsGroup;
		delete this.lineGroup;



		this.points = [];
						
	},

	renderShape: function(ids) {

		const _this = this;

		if(!ids) {
			console.log('no insts left!');
			return false;
		}

		const hash = ids.hash;

		this.piece.shapes[hash].instType = ids.partType == 'bass' ? 'bass' : this.piece.instType;
		
		if(ids.partType == 'bass') {
			// replace colour
			this.piece.shapes[hash].color = this.config.instColors['bass'];
		}
		
		var layerID = ids.layerID;
		var partID = ids.partID;
		var speed = ids.speed;
		var allLayerIDs = ids.allLayerIDs;
		var partType = ids.partType;

		

		if (!this.piece.global.partsInShapes[partID]) this.piece.global.partsInShapes[partID] = {};
		
		this.piece.global.partsInShapes[partID][hash] = true;

		var color = new Color( (ids.partType != 'bass' && this.netColour) ? this.netColour : this.config.instColors[ ids.partType == 'bass' ? 'bass' : this.piece.instType ]).to('#000');	

		if(!this.piece.layers[layerID].speed) {
			console.log('BROKEN!!!!!!', this.piece.layers[layerID]);
		}

		this.piece.shapes[hash].group = this.piece.draw.group().addClass('p_'+this.piece.layers[layerID].part).addClass('s_'+this.piece.layers[layerID].speed.replace('.','dotted'));

		this.piece.shapes[hash].group.attr('data-hash',hash).attr('fill-opacity', 0).addClass('activeShape');

		this.piece.shapes[hash].group.wobble();

		this.piece.shapes[hash].partID = partID;
		this.piece.shapes[hash].speed = speed;
		this.piece.shapes[hash].layerIDs = allLayerIDs;
		this.piece.shapes[hash].partType = partType;
		this.piece.shapes[hash].active = true;

		var shape = this.piece.draw.path(this.pendingPath).fill( color.at((this.netColour ? 0.12 : 0.4) * Math.random()).toHex() ).stroke({color: this.config.strokeColor, width:  this.config.strokeWidth});
		this.pendingPath = null;

		this.piece.shapes[hash].group.add(shape);

		if(this.piece.parts[ this.piece.layers[layerID].part]) {

			this.piece.parts[ this.piece.layers[layerID].part ]._activeSpeeds[ this.piece.layers[layerID].speed ] = true;
		} else {
			console.log('BAD', layerID, this.piece.layers[layerID].part, this.piece.parts);
		}


		// decorate it

		var playhead = this.piece.draw.circle(15).addClass('playhead').fill(color).stroke({color: this.config.strokeColor, width: this.config.strokeWidth});
		playhead.center( this.points[0][0], this.points[0][1]); 

		this.piece.shapes[hash].group.add(playhead);
		this.piece.shapes[hash].playhead = playhead;

		var steps = this.piece.parts[ this.piece.layers[layerID].part ].pattern.length;
		var inc = this.piece.shapes[hash].length / steps;

		for(var j = 0; j < steps; j++) {

			var d = inc * j;
			var c = shape.pointAt(d);

			var hasNotes = null;

			if(partType == 'ML') {
				hasNotes = typeof this.piece.parts[ this.piece.layers[layerID].part ].pattern[j] !== 'undefined';
			} else {
				hasNotes = ( this.piece.parts[ this.piece.layers[layerID].part ].pattern[j].length && this.piece.parts[ this.piece.layers[layerID].part ].pattern[j][0].data.active);
			}


			this.piece.shapes[hash].group.add( this.piece.draw.circle(0).center( c.x, c.y ).fill(this.config.bgColor).stroke({color: this.config.strokeColor, width: this.config.strokeWidth}).opacity(1).addClass('step').addClass(hasNotes ? 'active' : '').attr('id','step'+ j ) );

		}
	


    	// this.piece.lockBassPercUpbeat();

		

		
		this.piece.shapes[hash].group.animate({
			duration: 300,
			delay: 0,
			when: 'now'
		}).attr({
			'fill-opacity': 0.85
		});
		

		// add item to manifest
		var html = document.getElementById('manifestItemTemplate').innerHTML.replaceAll('+++SHAPEHASH+++', hash.replace('.','dotted'));
		html = html.replaceAll('+++SHAPEHASHRAW+++', hash);
		var content = '';
		

		html = html.replace('+++SPEED+++', this.piece.shapes[hash].speed);
		html = html.replace('+++PARTTYPE+++', this.piece.shapes[hash].partType);
		html = html.replace('+++ID+++', 'manifest_'+hash.replace('.','dotted'));

		var insts = [];
		for(var i in this.piece.shapes[hash].layerIDs) {
			var tmp = this.piece.shapes[hash].layerIDs[i].split('_');
			insts.push(tmp[tmp.length - 1]);

		}
		html = html.replace('+++INSTRUMENTS+++', insts.join('<br/>'));


		document.getElementById('manifest').innerHTML = html + document.getElementById('manifest').innerHTML;


		var s = SVG().addTo('#manifest_'+hash.replace('.','dotted')+' .svgHolder').size(80, 80).attr('style','background-color:'+this.config.bgColor);
		var scale = 80/1030;
		s.add(shape.clone().attr('style','transform:scale('+scale+')'));

		// set 'learning' properties 
		if(partType != 'bass' && partType != 'percussion') {
			if(!ids.matchSides) {
				this.piece.global.masterSideShapes[this.piece.shapes[hash].sides] = hash;
			}
			if(!ids.matchArea) {
				this.piece.global.masterAreaShapes[this.piece.shapes[hash].area] = hash;
			}
			if(!ids.matchComplexity) {
				this.piece.global.masterComplexityShapes[this.piece.shapes[hash].complexity] = hash;
			}
		}
	

		// set/update centre of gravity
		if(this.piece.global.cogDenominator == 0) {
			this.cog = this.piece.draw.circle(30).addClass('cog').fill('purple').stroke(this.config.strokeColor);
		}

		this.updateCentreOfGravity(this.piece.shapes[hash].area, this.piece.shapes[hash].centre, 1);


		// increase bass target size

		this.piece.bassRadius += this.config.bassTargetGrowthRate;
		console.log('bass radius', this.piece.bassRadius);
		if(this.piece.bassRadius < this.config.dim * 2) this.piece.bassTarget.radius(this.piece.bassRadius);

		// check if any instruments remain of chosen type; if not, disable button 
		this.updateInstButtonsState();



		const n = Object.keys(this.piece.shapes).length;
		
		if(n == 1) {
			if(ids.partType == 'bass') {
				this.msgBass();
			} else {
				this.msgFirstShape();
			}

			this.nmt = window.setTimeout(function() {
				_this.msgNewMovement();
			}, this.config.newMovementMsgTimeout);
		} else if (ids.partType == 'bass') {
			this.msgBass();
		}

		// start playing if stopped
		this.piece.transportCommand('start');	
		
		// switch out of drawing mode

		this.exitDrawingMode();
	},

	updateInstButtonsState: function() {

		if(this.config.networked) { this.config.canDraw = false; return; }

		var moveToType = false;
		var noneActive = true;
		var canMoveTo = [];

    	this.colorButtons.forEach((button) => {

    		if(button.classList.contains('active')) {
    			noneActive = false;
    		}

    		const remainingInsts = this.piece.grabAnyCategory(button.dataset.insttype);
			if(!remainingInsts) {
				button.classList.add('disabled');
				if(button.classList.contains('active')) {
					moveToType = true;
					button.classList.remove('active');
				}
			} else {
				button.classList.remove('disabled');
				canMoveTo.push(button);
			}


		});

    	if(moveToType || noneActive) {
    		if(canMoveTo.length) {
    			const i = this.piece.randElement(canMoveTo);
    			i.classList.add('active');
    			const oldInstType = this.piece.instType;
    			this.piece.instType = i.dataset.insttype;
    			this.config.canDraw = true;
    			messages.newMessage(`You've used up all the instruments in the `+this.config.instNames[oldInstType]+` category, so we've switched you to the ` + this.config.instNames[i.dataset.insttype] + ` category.`);
    			
    		} else {
    			console.log('ERROR! Literally no instruments left.');
    			this.msgAllUsed();
    			this.config.canDraw = false;
    		}
    	} else {
    		this.config.canDraw = true;
    	}

	},

	updateCentreOfGravity: function(area, centre, mode = 1) {
		
		this.piece.global.cogDenominator += mode * area;
		this.piece.global.cogNumerator[0] += mode * area * centre[0];
		this.piece.global.cogNumerator[1] += mode * area * centre[1];
	
		const newCog = [this.piece.global.cogNumerator[0] / this.piece.global.cogDenominator, this.piece.global.cogNumerator[1] / this.piece.global.cogDenominator];

		this.cog.center(newCog[0], newCog[1]);

	},

	length: function(x1, y1, x2, y2) {
		return Math.sqrt( Math.pow((x2 - x1), 2) + Math.pow((y2 - y1), 2) );
	},

	addPoint: function(x, y) {
		this.points.push([x, y]);

		if(this.piece) {
			if(this.points.length > 1) {
				var i = this.points.length - 2;
				var l = this.length(this.points[i][0], this.points[i][1], this.points[i+1][0], this.points[i+1][1]);
				var line = this.linesGroup.line(this.points[i][0], this.points[i][1], this.points[i+1][0], this.points[i+1][1]).stroke({color:this.config.strokeColor, width: this.config.strokeWidth}).attr('stroke-dashoffset', l).attr('stroke-dasharray', l);
				line.animate({
						duration: 150,
						delay: 0,
						when: 'now'
					}).ease('-').attr({
							'stroke-dashoffset': 0
						});
			}
			var c = this.dotsGroup.circle(this.points.length > 1 ? 10 : 30).center(x, y).fill(this.config.bgColor).stroke({color: this.config.strokeColor, width: this.config.strokeWidth});
			if(this.points.length == 1 ) c.addClass('firstPoint');
		} else {
			console.log('ERROR! No piece set');
		}
	}



}