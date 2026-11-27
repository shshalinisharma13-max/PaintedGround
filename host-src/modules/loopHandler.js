import * as Tone from 'tone';
import { SVG, Color, extend as SVGextend, Element as SVGElement } from '@svgdotjs/svg.js';


const animQueue = {};

export default function loopHandler(d, ticks, piece, scales) {

	const parts = piece.parts;
	const layers = piece.layers;
	const shapes = piece.shapes;

	return new Tone.Loop((time) => {

		if(piece.global.ai) {
			return false;
		}

		var velMult = 1;

		if(piece.global.transitioning == 'diluendo') {

			velMult = piece.global.velMult;
			if(d == 'n') {
				piece.global.velMult *= 0.975;
			}

			if(velMult <= 0.15) {
				piece.toggleTransport();
				piece.cancelDiluendo();
				piece.killAllShapes();

			}

		} else if(piece.global.transitioning == 'crescendo') {

			velMult = piece.global.velMult;
			if(d == 'n') {
				piece.global.velMult *= 1.02;
			}

			if(velMult >= 1.85) {
				piece.toggleTransport();
				piece.cancelCrescendo();
				piece.killAllShapes();
			}
		}


		var transposing = false;

		var bShape = null;
		var bPart = null;

		if(piece.global.bassShapeID) {
			bShape = shapes[piece.global.bassShapeID];
			bPart = parts[bShape.partID];
		}

		var humanise = 0;
		var interval = 16;
		var sp = null;

		function process(sp, bassOnly = false) {
			

			var partsToIncrement = {};
			var shapesToAnimate = {};
			var layersToIncrement = {};

				
			// speed matches

			if(bassOnly && bShape && bPart && !piece.global.transitioning) bPart.preInc(bShape.speed);

			for(var shapeHash in shapes) {

				var shape = shapes[shapeHash];


				for(var li in shapes[shapeHash].layerIDs) {

					var layerID = shapes[shapeHash].layerIDs[li];

					if((!bassOnly && (!bShape || piece.global.bassShapeID != shapeHash)) || (bassOnly && bShape && piece.global.bassShapeID == shapeHash)) {

						const l = layers[layerID];
						
						if(shape.speed == sp && parts[l.part]) {



							

							if(shape.active) {
								var notes = parts[ l.part ].curNotes(l.octave, l.harmony, sp);
								humanise = Math.random() * 0.025;


								for(var n of notes) {

									if(n[0] == 'undefinedNaN') {
										console.log('BORKED! ',l, parts[l.part]);
									} else {
										
										// console.log('NOTES: ', n[0]);
										var t = time + 0.1 + humanise;
										var i = (n[2]/interval)+d;
										
										l.s.sampler.play( n[0], n[1] * velMult, t, i);
									}

								}	
							}

							
							partsToIncrement[ l.part ] = true;		
							shapesToAnimate[ shapeHash ] = true;
							
						}
					}
					
				}
			}

			

			for(var shapeHash in shapesToAnimate) {
				
				var shape = shapes[shapeHash];
				var p = shape.partID;

				var _pos = typeof parts[ p ]._positions[ sp ] === 'undefined' ? 0 : parts[ p ]._positions[ sp ];
				
				const anim = {
					hash: shapeHash,
					speed: sp,
					part: p,
					pos: _pos
				};

				if(animQueue['t'+time]) {
					animQueue['t'+time].push(anim);
				} else {
					animQueue['t'+time] = [ anim ]; 
				}

				Tone.Draw.schedule(() => {
					
					if(animQueue['t'+time]) {
						while(animQueue['t'+time].length) {
							var a = animQueue['t'+time].pop();
							
							a.speed = a.speed.replace('.','dotted');

							if(shapes[a.hash]) {
								var currentStep = shapes[a.hash].group.findOne('.p_'+a.part+'.s_'+a.speed+' .step#step'+a.pos);
								if(!currentStep) continue; // Painted Ground: shape changed speed (rhythmic lock) since this was queued			
								var musicalStep = parts[ a.part ].pattern[ a.pos ];

								var hasNotes = musicalStep.length && musicalStep[0].data.active;
								
								if( hasNotes ) {
									currentStep.animate(50, 0, 'now').attr({
										'r': 5 + 15 * musicalStep[0].data.vel,
										'opacity': 1.0
									}).animate(750, 100, 'after').attr({
										'r': 0,
										'opacity': 1.0
									});
								}

								// update build/demolish
								if( hasNotes && !currentStep.hasClass('active')) {
									
									currentStep.addClass('active');
									// currentStep.attr('fill', 'white');
								}
								if( !hasNotes && currentStep.hasClass('active')) {
									currentStep.removeClass('active');
									// currentStep.attr('fill', 'white');
								}

								shapes[a.hash].playhead.center( currentStep.attr('cx'), currentStep.attr('cy'));
							}


						}
					}

					delete animQueue['t'+time];
					


				}, time + 0.1);
					

				
			}



			for(var p in partsToIncrement) {
				
				

				parts[ p ].inc(sp);	
				
				

			}
		}
		

		// process bass part first if present, to keep transpositions aligned
		if(bPart && bShape) {
			sp = bShape.speed;
			var intervalB = parseInt(sp);
			var modB = 16/intervalB;
			

			if(ticks[d] % modB == 0 && d == sp.replace(/\d+/,'')) {
				
				// if(bShape && sp == bShape.speed && bPart._positions[bShape.speed] == bPart.pattern.length - 1 && piece.global.transposeEvery && bPart._modulationData.pos == bPart._modulationData.schedule.length - 1) {
				// console.log('bassCheck',bPart._positions[bShape.speed], piece.global.transposeEvery ,bPart._modulationData.pos ,bPart._modulationData.schedule.length - 1);
				if(!piece.global.transitioning && bPart._positions[bShape.speed] == 0 && piece.global.transposeEvery && bPart._modulationData.pos == bPart._modulationData.schedule.length - 1) {		
					console.log('sc',piece.global.scheduleCounter,'te',piece.global.transposeEvery);
					piece.global.scheduleCounter++;

					if(piece.global.scheduleCounter >= piece.global.transposeEvery) {
						var t = 3 - 2 * Math.round(Math.random() * 3); // [-3, 3]
						// t = t * (Math.random() > 0.5 ? -1 : 1);
						piece.transpose(t);
						piece.global.scheduleCounter = 0;
					}

				}

				process(sp, true);
				
			}
			
		}

		for(var div = 0; div <=2; div++) {

			var mod = Math.pow(2, div); // 1, 2, 4
			sp = interval+d;
			
			if(ticks[d] % mod == 0) {
				
				process(sp, false);
				
			}


			interval /= 2;
		}
	
		piece.loopHeartbeats[d] = Date.now();
		ticks[d]++;

	}, 16+d).start(0);
}
