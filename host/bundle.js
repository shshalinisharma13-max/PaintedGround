(function () {
	'use strict';

	var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

	var Tone = {exports: {}};

	/*! For license information please see Tone.js.LICENSE.txt */

	(function (module, exports) {
		!function(t,e){module.exports=e();}("undefined"!=typeof self?self:commonjsGlobal,(()=>(()=>{var t={382:function(t,e,s){!function(t,e,s,n){var i=function(t,e,s){return {endTime:e,insertTime:s,type:"exponentialRampToValue",value:t}},o=function(t,e,s){return {endTime:e,insertTime:s,type:"linearRampToValue",value:t}},r=function(t,e){return {startTime:e,type:"setValue",value:t}},a=function(t,e,s){return {duration:s,startTime:e,type:"setValueCurve",values:t}},c=function(t,e,s){var n=s.startTime,i=s.target,o=s.timeConstant;return i+(e-i)*Math.exp((n-t)/o)},h=function(t){return "exponentialRampToValue"===t.type},l=function(t){return "linearRampToValue"===t.type},u=function(t){return h(t)||l(t)},p=function(t){return "setValue"===t.type},d=function(t){return "setValueCurve"===t.type},f=function t(e,s,n,i){var o=e[s];return void 0===o?i:u(o)||p(o)?o.value:d(o)?o.values[o.values.length-1]:c(n,t(e,s-1,o.startTime,i),o)},_=function(t,e,s,n,i){return void 0===s?[n.insertTime,i]:u(s)?[s.endTime,s.value]:p(s)?[s.startTime,s.value]:d(s)?[s.startTime+s.duration,s.values[s.values.length-1]]:[s.startTime,f(t,e-1,s.startTime,i)]},m=function(t){return "cancelAndHold"===t.type},g=function(t){return "cancelScheduledValues"===t.type},v=function(t){return m(t)||g(t)?t.cancelTime:h(t)||l(t)?t.endTime:t.startTime},y=function(t,e,s,n){var i=n.endTime,o=n.value;return s===o?o:0<s&&0<o||s<0&&o<0?s*Math.pow(o/s,(t-e)/(i-e)):0},x=function(t,e,s,n){return s+(t-e)/(n.endTime-e)*(n.value-s)},w=function(t,e){var s=e.duration,n=e.startTime,i=e.values;return function(t,e){var s=Math.floor(e),n=Math.ceil(e);return s===n?t[s]:(1-(e-s))*t[s]+(1-(n-e))*t[n]}(i,(t-n)/s*(i.length-1))},b=function(t){return "setTarget"===t.type},T=function(){return n((function t(e){s(this,t),this._automationEvents=[],this._currenTime=0,this._defaultValue=e;}),[{key:Symbol.iterator,value:function(){return this._automationEvents[Symbol.iterator]()}},{key:"add",value:function(t){var e=v(t);if(m(t)||g(t)){var s=this._automationEvents.findIndex((function(s){return g(t)&&d(s)?s.startTime+s.duration>=e:v(s)>=e})),n=this._automationEvents[s];if(-1!==s&&(this._automationEvents=this._automationEvents.slice(0,s)),m(t)){var c=this._automationEvents[this._automationEvents.length-1];if(void 0!==n&&u(n)){if(void 0!==c&&b(c))throw new Error("The internal list is malformed.");var p=void 0===c?n.insertTime:d(c)?c.startTime+c.duration:v(c),f=void 0===c?this._defaultValue:d(c)?c.values[c.values.length-1]:c.value,_=h(n)?y(e,p,f,n):x(e,p,f,n),w=h(n)?i(_,e,this._currenTime):o(_,e,this._currenTime);this._automationEvents.push(w);}if(void 0!==c&&b(c)&&this._automationEvents.push(r(this.getValue(e),e)),void 0!==c&&d(c)&&c.startTime+c.duration>e){var T=e-c.startTime,S=(c.values.length-1)/c.duration,k=Math.max(2,1+Math.ceil(T*S)),A=T/(k-1)*S,C=c.values.slice(0,k);if(A<1)for(var D=1;D<k;D+=1){var O=A*D%1;C[D]=c.values[D-1]*(1-O)+c.values[D]*O;}this._automationEvents[this._automationEvents.length-1]=a(C,c.startTime,T);}}}else {var M=this._automationEvents.findIndex((function(t){return v(t)>e})),E=-1===M?this._automationEvents[this._automationEvents.length-1]:this._automationEvents[M-1];if(void 0!==E&&d(E)&&v(E)+E.duration>e)return  false;var R=h(t)?i(t.value,t.endTime,this._currenTime):l(t)?o(t.value,e,this._currenTime):t;if(-1===M)this._automationEvents.push(R);else {if(d(t)&&e+t.duration>v(this._automationEvents[M]))return  false;this._automationEvents.splice(M,0,R);}}return  true}},{key:"flush",value:function(t){var e=this._automationEvents.findIndex((function(e){return v(e)>t}));if(e>1){var s=this._automationEvents.slice(e-1),n=s[0];b(n)&&s.unshift(r(f(this._automationEvents,e-2,n.startTime,this._defaultValue),n.startTime)),this._automationEvents=s;}}},{key:"getValue",value:function(t){if(0===this._automationEvents.length)return this._defaultValue;var s=this._automationEvents.findIndex((function(e){return v(e)>t})),n=this._automationEvents[s],i=(-1===s?this._automationEvents.length:s)-1,o=this._automationEvents[i];if(void 0!==o&&b(o)&&(void 0===n||!u(n)||n.insertTime>t))return c(t,f(this._automationEvents,i-1,o.startTime,this._defaultValue),o);if(void 0!==o&&p(o)&&(void 0===n||!u(n)))return o.value;if(void 0!==o&&d(o)&&(void 0===n||!u(n)||o.startTime+o.duration>t))return t<o.startTime+o.duration?w(t,o):o.values[o.values.length-1];if(void 0!==o&&u(o)&&(void 0===n||!u(n)))return o.value;if(void 0!==n&&h(n)){var r=_(this._automationEvents,i,o,n,this._defaultValue),a=e(r,2),m=a[0],g=a[1];return y(t,m,g,n)}if(void 0!==n&&l(n)){var T=_(this._automationEvents,i,o,n,this._defaultValue),S=e(T,2),k=S[0],A=S[1];return x(t,k,A,n)}return this._defaultValue}}])}();t.AutomationEventList=T,t.createCancelAndHoldAutomationEvent=function(t){return {cancelTime:t,type:"cancelAndHold"}},t.createCancelScheduledValuesAutomationEvent=function(t){return {cancelTime:t,type:"cancelScheduledValues"}},t.createExponentialRampToValueAutomationEvent=function(t,e){return {endTime:e,type:"exponentialRampToValue",value:t}},t.createLinearRampToValueAutomationEvent=function(t,e){return {endTime:e,type:"linearRampToValue",value:t}},t.createSetTargetAutomationEvent=function(t,e,s){return {startTime:e,target:t,timeConstant:s,type:"setTarget"}},t.createSetValueAutomationEvent=r,t.createSetValueCurveAutomationEvent=a;}(e,s(424),s(690),s(728));},897:t=>{t.exports=function(t,e){(null==e||e>t.length)&&(e=t.length);for(var s=0,n=new Array(e);s<e;s++)n[s]=t[s];return n},t.exports.__esModule=true,t.exports.default=t.exports;},372:t=>{t.exports=function(t){if(Array.isArray(t))return t},t.exports.__esModule=true,t.exports.default=t.exports;},690:t=>{t.exports=function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")},t.exports.__esModule=true,t.exports.default=t.exports;},728:(t,e,s)=>{var n=s(62);function i(t,e){for(var s=0;s<e.length;s++){var i=e[s];i.enumerable=i.enumerable||false,i.configurable=true,"value"in i&&(i.writable=true),Object.defineProperty(t,n(i.key),i);}}t.exports=function(t,e,s){return e&&i(t.prototype,e),s&&i(t,s),Object.defineProperty(t,"prototype",{writable:false}),t},t.exports.__esModule=true,t.exports.default=t.exports;},872:t=>{t.exports=function(t,e){var s=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=s){var n,i,o,r,a=[],c=true,h=false;try{if(o=(s=s.call(t)).next,0===e){if(Object(s)!==s)return;c=!1;}else for(;!(c=(n=o.call(s)).done)&&(a.push(n.value),a.length!==e);c=!0);}catch(t){h=true,i=t;}finally{try{if(!c&&null!=s.return&&(r=s.return(),Object(r)!==r))return}finally{if(h)throw i}}return a}},t.exports.__esModule=true,t.exports.default=t.exports;},218:t=>{t.exports=function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")},t.exports.__esModule=true,t.exports.default=t.exports;},424:(t,e,s)=>{var n=s(372),i=s(872),o=s(116),r=s(218);t.exports=function(t,e){return n(t)||i(t,e)||o(t,e)||r()},t.exports.__esModule=true,t.exports.default=t.exports;},36:(t,e,s)=>{var n=s(698).default;t.exports=function(t,e){if("object"!=n(t)||!t)return t;var s=t[Symbol.toPrimitive];if(void 0!==s){var i=s.call(t,e||"default");if("object"!=n(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return ("string"===e?String:Number)(t)},t.exports.__esModule=true,t.exports.default=t.exports;},62:(t,e,s)=>{var n=s(698).default,i=s(36);t.exports=function(t){var e=i(t,"string");return "symbol"==n(e)?e:e+""},t.exports.__esModule=true,t.exports.default=t.exports;},698:t=>{function e(s){return t.exports=e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},t.exports.__esModule=true,t.exports.default=t.exports,e(s)}t.exports=e,t.exports.__esModule=true,t.exports.default=t.exports;},116:(t,e,s)=>{var n=s(897);t.exports=function(t,e){if(t){if("string"==typeof t)return n(t,e);var s=Object.prototype.toString.call(t).slice(8,-1);return "Object"===s&&t.constructor&&(s=t.constructor.name),"Map"===s||"Set"===s?Array.from(t):"Arguments"===s||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s)?n(t,e):void 0}},t.exports.__esModule=true,t.exports.default=t.exports;}},e={};function s(n){var i=e[n];if(void 0!==i)return i.exports;var o=e[n]={exports:{}};return t[n].call(o.exports,o,o.exports,s),o.exports}s.d=(t,e)=>{for(var n in e)s.o(e,n)&&!s.o(t,n)&&Object.defineProperty(t,n,{enumerable:true,get:e[n]});},s.o=(t,e)=>Object.prototype.hasOwnProperty.call(t,e),s.r=t=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:true});};var n={};return (()=>{s.r(n),s.d(n,{AMOscillator:()=>$o,AMSynth:()=>Cr,Abs:()=>pr,Add:()=>nr,AmplitudeEnvelope:()=>Sr,Analyser:()=>Xa,AudioToGain:()=>Xo,AutoFilter:()=>ua,AutoPanner:()=>da,AutoWah:()=>_a,BaseContext:()=>Ci,BiquadFilter:()=>Dr,BitCrusher:()=>ga,Buffer:()=>Dc,BufferSource:()=>Mc,Buffers:()=>Oc,Channel:()=>sc,Chebyshev:()=>ya,Chorus:()=>Sa,Clock:()=>vo,Compressor:()=>cc,Context:()=>Di,Convolver:()=>fc,CrossFade:()=>ca,DCMeter:()=>Ja,Delay:()=>yo,Destination:()=>yc,Distortion:()=>ka,Draw:()=>Sc,DuoSynth:()=>Rr,EQ3:()=>dc,Emitter:()=>Ai,Envelope:()=>xr,FFT:()=>Ha,FMOscillator:()=>Ho,FMSynth:()=>qr,FatOscillator:()=>Ko,FeedbackCombFilter:()=>Br,FeedbackDelay:()=>Ca,Filter:()=>Or,Follower:()=>fa,Freeverb:()=>Ra,Frequency:()=>Ji,FrequencyClass:()=>Yi,FrequencyEnvelope:()=>Mr,FrequencyShifter:()=>Oa,Gain:()=>ho,GainToAudio:()=>dr,Gate:()=>hc,GrainPlayer:()=>ur,GreaterThan:()=>gr,GreaterThanZero:()=>mr,IntervalTimeline:()=>Co,JCReverb:()=>Va,LFO:()=>rr,Limiter:()=>lc,Listener:()=>bc,Loop:()=>$r,LowpassCombFilter:()=>Gr,Master:()=>xc,MembraneSynth:()=>Vr,Merge:()=>wa,MetalSynth:()=>Ir,Meter:()=>$a,MidSideCompressor:()=>uc,MidSideMerge:()=>Ba,MidSideSplit:()=>Wa,Midi:()=>To,MidiClass:()=>bo,Mono:()=>nc,MonoSynth:()=>Er,MultibandCompressor:()=>pc,MultibandSplit:()=>ic,Multiply:()=>Yo,Negate:()=>fr,Noise:()=>Lo,NoiseSynth:()=>Nr,Offline:()=>xo,OfflineContext:()=>qi,OmniOscillator:()=>sr,OnePoleFilter:()=>Ur,Oscillator:()=>Zo,PWMOscillator:()=>tr,PanVol:()=>ec,Panner:()=>pa,Panner3D:()=>rc,Param:()=>no,Part:()=>Hr,Pattern:()=>ra,Phaser:()=>La,PingPongDelay:()=>Pa,PitchShift:()=>ja,Player:()=>hr,Players:()=>lr,PluckSynth:()=>Qr,PolySynth:()=>Zr,Pow:()=>Fo,PulseOscillator:()=>Jo,Recorder:()=>ac,Reverb:()=>za,Sampler:()=>Xr,Scale:()=>ir,ScaleExp:()=>vr,Sequence:()=>aa,Signal:()=>po,Solo:()=>tc,Split:()=>xa,StateTimeline:()=>so,StereoWidener:()=>Ga,Subtract:()=>_r,SyncedSignal:()=>yr,Synth:()=>kr,Ticks:()=>ko,TicksClass:()=>So,Time:()=>Xi,TimeClass:()=>Zi,Timeline:()=>wi,ToneAudioBuffer:()=>Ri,ToneAudioBuffers:()=>wo,ToneAudioNode:()=>io,ToneBufferSource:()=>jo,ToneEvent:()=>Yr,ToneOscillatorNode:()=>Qo,Transport:()=>gc,TransportTime:()=>to,TransportTimeClass:()=>Ki,Tremolo:()=>Qa,Unit:()=>e,UserMedia:()=>Uo,Vibrato:()=>Za,Volume:()=>Oo,WaveShaper:()=>qo,Waveform:()=>Ka,Zero:()=>or,connect:()=>ro,connectSeries:()=>oo,connectSignal:()=>fo,context:()=>Ac,dbToGain:()=>ji,debug:()=>t,defaultArg:()=>pi,disconnect:()=>ao,fanIn:()=>co,ftom:()=>Bi,gainToDb:()=>Li,getContext:()=>Vi,getDestination:()=>wc,getDraw:()=>kc,getListener:()=>Tc,getTransport:()=>vc,immediate:()=>mc,intervalToFrequencyRatio:()=>zi,isArray:()=>Ln,isBoolean:()=>jn,isDefined:()=>In,isFunction:()=>Vn,isNote:()=>Wn,isNumber:()=>Nn,isObject:()=>Pn,isString:()=>zn,isUndef:()=>Fn,loaded:()=>Cc,mtof:()=>Gi,now:()=>_c,optionsFromArguments:()=>ui,setContext:()=>Ni,start:()=>Pi,supported:()=>qn,version:()=>i});var t={};s.r(t),s.d(t,{assert:()=>Bn,assertContextRunning:()=>Gn,assertRange:()=>Un,assertUsedScheduleTime:()=>Yn,enterScheduledCallback:()=>Xn,log:()=>Jn,setLogger:()=>Hn,warn:()=>Kn});var e={};s.r(e);const i="14.9.17";var o=s(382);const r=new WeakSet,a=new WeakMap,c=new WeakMap,h=new WeakMap,l=new WeakMap,u=new WeakMap,p=new WeakMap,d=new WeakMap,f=new WeakMap,_=new WeakMap,m={construct:()=>m},g=/^import(?:(?:[\s]+[\w]+|(?:[\s]+[\w]+[\s]*,)?[\s]*\{[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?(?:[\s]*,[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?)*[\s]*}|(?:[\s]+[\w]+[\s]*,)?[\s]*\*[\s]+as[\s]+[\w]+)[\s]+from)?(?:[\s]*)("([^"\\]|\\.)+"|'([^'\\]|\\.)+')(?:[\s]*);?/,v=(t,e)=>{const s=[];let n=t.replace(/^[\s]+/,""),i=n.match(g);for(;null!==i;){const t=i[1].slice(1,-1),o=i[0].replace(/([\s]+)?;?$/,"").replace(t,new URL(t,e).toString());s.push(o),n=n.slice(i[0].length).replace(/^[\s]+/,""),i=n.match(g);}return [s.join(";"),n]},y=t=>{if(void 0!==t&&!Array.isArray(t))throw new TypeError("The parameterDescriptors property of given value for processorCtor is not an array.")},x=t=>{if(!(t=>{try{new new Proxy(t,m);}catch{return  false}return  true})(t))throw new TypeError("The given value for processorCtor should be a constructor.");if(null===t.prototype||"object"!=typeof t.prototype)throw new TypeError("The given value for processorCtor should have a prototype.")},w=(t,e)=>{const s=t.get(e);if(void 0===s)throw new Error("A value with the given key could not be found.");return s},b=(t,e)=>{const s=Array.from(t).filter(e);if(s.length>1)throw Error("More than one element was found.");if(0===s.length)throw Error("No element was found.");const[n]=s;return t.delete(n),n},T=(t,e,s,n)=>{const i=w(t,e),o=b(i,(t=>t[0]===s&&t[1]===n));return 0===i.size&&t.delete(e),o},S=t=>w(p,t),k=t=>{if(r.has(t))throw new Error("The AudioNode is already stored.");r.add(t),S(t).forEach((t=>t(true)));},A=t=>"port"in t,C=t=>{if(!r.has(t))throw new Error("The AudioNode is not stored.");r.delete(t),S(t).forEach((t=>t(false)));},D=(t,e)=>{!A(t)&&e.every((t=>0===t.size))&&C(t);},O={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",fftSize:2048,maxDecibels:-30,minDecibels:-100,smoothingTimeConstant:.8},M=(t,e)=>t.context===e,E=t=>{try{t.copyToChannel(new Float32Array(1),0,-1);}catch{return  false}return  true},R=()=>new DOMException("","IndexSizeError"),q=t=>{var e;t.getChannelData=(e=t.getChannelData,s=>{try{return e.call(t,s)}catch(t){if(12===t.code)throw R();throw t}});},F={numberOfChannels:1},I=-34028234663852886e22,V=-I,N=t=>r.has(t),P={buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:false,loopEnd:0,loopStart:0,playbackRate:1},j=t=>w(a,t),L=t=>w(h,t),z=(t,e)=>{const{activeInputs:s}=j(t);s.forEach((s=>s.forEach((([s])=>{e.includes(t)||z(s,[...e,t]);}))));const n=(t=>"playbackRate"in t)(t)?[t.playbackRate]:A(t)?Array.from(t.parameters.values()):(t=>"frequency"in t&&"gain"in t)(t)?[t.Q,t.detune,t.frequency,t.gain]:(t=>"offset"in t)(t)?[t.offset]:(t=>!("frequency"in t)&&"gain"in t)(t)?[t.gain]:(t=>"detune"in t&&"frequency"in t)(t)?[t.detune,t.frequency]:(t=>"pan"in t)(t)?[t.pan]:[];for(const t of n){const s=L(t);void 0!==s&&s.activeInputs.forEach((([t])=>z(t,e)));}N(t)&&C(t);},W=t=>{z(t.destination,[]);},B=t=>"context"in t,U=t=>B(t[0]),G=(t,e,s,n)=>{for(const e of t)if(s(e)){if(n)return  false;throw Error("The set contains at least one similar element.")}return t.add(e),true},Q=(t,e,[s,n],i)=>{G(t,[e,s,n],(t=>t[0]===e&&t[1]===s),i);},Z=(t,[e,s,n],i)=>{const o=t.get(e);void 0===o?t.set(e,new Set([[s,n]])):G(o,[s,n],(t=>t[0]===s),i);},X=t=>"inputs"in t,Y=(t,e,s,n)=>{if(X(e)){const i=e.inputs[n];return t.connect(i,s,0),[i,s,0]}return t.connect(e,s,n),[e,s,n]},$=(t,e,s)=>{for(const n of t)if(n[0]===e&&n[1]===s)return t.delete(n),n;return null},H=(t,e)=>{if(!S(t).delete(e))throw new Error("Missing the expected event listener.")},J=(t,e,s)=>{const n=w(t,e),i=b(n,(t=>t[0]===s));return 0===n.size&&t.delete(e),i},K=(t,e,s,n)=>{X(e)?t.disconnect(e.inputs[n],s,0):t.disconnect(e,s,n);},tt=t=>w(c,t),et=t=>w(l,t),st=t=>d.has(t),nt=t=>!r.has(t),it=(t,e)=>new Promise((s=>{if(null!==e)s(true);else {const e=t.createScriptProcessor(256,1,1),n=t.createGain(),i=t.createBuffer(1,2,44100),o=i.getChannelData(0);o[0]=1,o[1]=1;const r=t.createBufferSource();r.buffer=i,r.loop=true,r.connect(e).connect(t.destination),r.connect(n),r.disconnect(n),e.onaudioprocess=n=>{const i=n.inputBuffer.getChannelData(0);Array.prototype.some.call(i,(t=>1===t))?s(true):s(false),r.stop(),e.onaudioprocess=null,r.disconnect(e),e.disconnect(t.destination);},r.start();}})),ot=(t,e)=>{const s=new Map;for(const e of t)for(const t of e){const e=s.get(t);s.set(t,void 0===e?1:e+1);}s.forEach(((t,s)=>e(s,t)));},rt=t=>"context"in t,at=t=>{const e=new Map;t.connect=(t=>(s,n=0,i=0)=>{const o=rt(s)?t(s,n,i):t(s,n),r=e.get(s);return void 0===r?e.set(s,[{input:i,output:n}]):r.every((t=>t.input!==i||t.output!==n))&&r.push({input:i,output:n}),o})(t.connect.bind(t)),t.disconnect=(s=>(n,i,o)=>{if(s.apply(t),void 0===n)e.clear();else if("number"==typeof n)for(const[t,s]of e){const i=s.filter((t=>t.output!==n));0===i.length?e.delete(t):e.set(t,i);}else if(e.has(n))if(void 0===i)e.delete(n);else {const t=e.get(n);if(void 0!==t){const s=t.filter((t=>t.output!==i&&(t.input!==o||void 0===o)));0===s.length?e.delete(n):e.set(n,s);}}for(const[s,n]of e)n.forEach((e=>{rt(s)?t.connect(s,e.output,e.input):t.connect(s,e.output);}));})(t.disconnect);},ct=(t,e,s,n,i)=>{const[o,r]=((t,e,s,n)=>{const{activeInputs:i,passiveInputs:o}=j(e),r=$(i[n],t,s);return null===r?[T(o,t,s,n)[2],false]:[r[2],true]})(t,s,n,i);if(null!==o&&(H(t,o),!r||e||st(t)||K(tt(t),tt(s),n,i)),N(s)){const{activeInputs:t}=j(s);D(s,t);}},ht=(t,e,s,n)=>{const[i,o]=((t,e,s)=>{const{activeInputs:n,passiveInputs:i}=L(e),o=$(n,t,s);return null===o?[J(i,t,s)[1],false]:[o[2],true]})(t,s,n);null!==i&&(H(t,i),!o||e||st(t)||tt(t).disconnect(et(s),n));};class lt{constructor(t){this._map=new Map(t);}get size(){return this._map.size}entries(){return this._map.entries()}forEach(t,e=null){return this._map.forEach(((s,n)=>t.call(e,s,n,this)))}get(t){return this._map.get(t)}has(t){return this._map.has(t)}keys(){return this._map.keys()}values(){return this._map.values()}}const ut={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:1,numberOfOutputs:1,parameterData:{},processorOptions:{}};function pt(t,e,s,n,i){if("function"==typeof t.copyFromChannel)0===e[s].byteLength&&(e[s]=new Float32Array(128)),t.copyFromChannel(e[s],n,i);else {const o=t.getChannelData(n);if(0===e[s].byteLength)e[s]=o.slice(i,i+128);else {const t=new Float32Array(o.buffer,i*Float32Array.BYTES_PER_ELEMENT,128);e[s].set(t);}}}const dt=(t,e,s,n,i)=>{"function"==typeof t.copyToChannel?0!==e[s].byteLength&&t.copyToChannel(e[s],n,i):0!==e[s].byteLength&&t.getChannelData(n).set(e[s],i);},ft=(t,e)=>{const s=[];for(let n=0;n<t;n+=1){const t=[],i="number"==typeof e?e:e[n];for(let e=0;e<i;e+=1)t.push(new Float32Array(128));s.push(t);}return s},_t=async(t,e,s,n,i,o,r)=>{const a=null===e?128*Math.ceil(t.context.length/128):e.length,c=n.channelCount*n.numberOfInputs,h=i.reduce(((t,e)=>t+e),0),l=0===h?null:s.createBuffer(h,a,s.sampleRate);if(void 0===o)throw new Error("Missing the processor constructor.");const u=j(t),p=await((t,e)=>{const s=w(_,t),n=tt(e);return w(s,n)})(s,t),d=ft(n.numberOfInputs,n.channelCount),f=ft(n.numberOfOutputs,i),m=Array.from(t.parameters.keys()).reduce(((t,e)=>({...t,[e]:new Float32Array(128)})),{});for(let h=0;h<a;h+=128){if(n.numberOfInputs>0&&null!==e)for(let t=0;t<n.numberOfInputs;t+=1)for(let s=0;s<n.channelCount;s+=1)pt(e,d[t],s,s,h);void 0!==o.parameterDescriptors&&null!==e&&o.parameterDescriptors.forEach((({name:t},s)=>{pt(e,m,t,c+s,h);}));for(let t=0;t<n.numberOfInputs;t+=1)for(let e=0;e<i[t];e+=1)0===f[t][e].byteLength&&(f[t][e]=new Float32Array(128));try{const t=d.map(((t,e)=>0===u.activeInputs[e].size?[]:t)),e=r(h/s.sampleRate,s.sampleRate,(()=>p.process(t,f,m)));if(null!==l)for(let t=0,e=0;t<n.numberOfOutputs;t+=1){for(let s=0;s<i[t];s+=1)dt(l,f[t],s,e+s,h);e+=i[t];}if(!e)break}catch(e){t.dispatchEvent(new ErrorEvent("processorerror",{colno:e.colno,filename:e.filename,lineno:e.lineno,message:e.message}));break}}return l},mt={Q:1,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",detune:0,frequency:350,gain:0,type:"lowpass"},gt={channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:6},vt={channelCount:6,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:6},yt={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",offset:1},xt={buffer:null,channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",disableNormalization:false},wt=t=>{const{port1:e,port2:s}=new MessageChannel;return new Promise((n=>{const i=()=>{s.onmessage=null,e.close(),s.close(),n();};s.onmessage=()=>i();try{e.postMessage(t,[t]);}catch{}finally{i();}}))},bt={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",delayTime:0,maxDelayTime:1},Tt=(t,e,s)=>{const n=e[s];if(void 0===n)throw t();return n},St={attack:.003,channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",knee:30,ratio:12,release:.25,threshold:-24},kt={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",gain:1},At=()=>new DOMException("","InvalidStateError"),Ct=()=>new DOMException("","InvalidAccessError"),Dt={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers"},Ot=(t,e,s,n,i,o,r,a,c,h,l)=>{const u=h.length;let p=a;for(let a=0;a<u;a+=1){let u=s[0]*h[a];for(let e=1;e<i;e+=1){const n=p-e&c-1;u+=s[e]*o[n],u-=t[e]*r[n];}for(let t=i;t<n;t+=1)u+=s[t]*o[p-t&c-1];for(let s=i;s<e;s+=1)u-=t[s]*r[p-s&c-1];o[p]=h[a],r[p]=u,p=p+1&c-1,l[a]=u;}return p},Mt={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"},Et=t=>{const e=new Uint32Array([1179011410,40,1163280727,544501094,16,131073,44100,176400,1048580,1635017060,4,0]);try{const s=t.decodeAudioData(e.buffer,(()=>{}));return void 0!==s&&(s.catch((()=>{})),!0)}catch{}return  false},Rt=(t,e,s)=>{const n=e[s];void 0!==n&&n!==t[s]&&(t[s]=n);},qt=(t,e)=>{Rt(t,e,"channelCount"),Rt(t,e,"channelCountMode"),Rt(t,e,"channelInterpretation");},Ft=t=>"function"==typeof t.getFloatTimeDomainData,It=(t,e,s)=>{const n=e[s];void 0!==n&&n!==t[s].value&&(t[s].value=n);},Vt=t=>{t.start=(e=>(s=0,n=0,i)=>{if("number"==typeof i&&i<0||n<0||s<0)throw new RangeError("The parameters can't be negative.");e.call(t,s,n,i);})(t.start);},Nt=t=>{var e;t.stop=(e=t.stop,(s=0)=>{if(s<0)throw new RangeError("The parameter can't be negative.");e.call(t,s);});},Pt=(t,e)=>null===t?512:Math.max(512,Math.min(16384,Math.pow(2,Math.round(Math.log2(t*e))))),jt=(t,e)=>{const s=t.createBiquadFilter();return qt(s,e),It(s,e,"Q"),It(s,e,"detune"),It(s,e,"frequency"),It(s,e,"gain"),Rt(s,e,"type"),s},Lt=(t,e)=>{const s=t.createChannelSplitter(e.numberOfOutputs);return qt(s,e),(t=>{const e=t.numberOfOutputs;Object.defineProperty(t,"channelCount",{get:()=>e,set:t=>{if(t!==e)throw At()}}),Object.defineProperty(t,"channelCountMode",{get:()=>"explicit",set:t=>{if("explicit"!==t)throw At()}}),Object.defineProperty(t,"channelInterpretation",{get:()=>"discrete",set:t=>{if("discrete"!==t)throw At()}});})(s),s},zt=(t,e)=>(t.connect=e.connect.bind(e),t.disconnect=e.disconnect.bind(e),t),Wt=(t,e)=>{const s=t.createDelay(e.maxDelayTime);return qt(s,e),It(s,e,"delayTime"),s},Bt=(t,e)=>{const s=t.createGain();return qt(s,e),It(s,e,"gain"),s};function Ut(t,e){const s=e[0]*e[0]+e[1]*e[1];return [(t[0]*e[0]+t[1]*e[1])/s,(t[1]*e[0]-t[0]*e[1])/s]}function Gt(t,e){let s=[0,0];for(let o=t.length-1;o>=0;o-=1)i=e,s=[(n=s)[0]*i[0]-n[1]*i[1],n[0]*i[1]+n[1]*i[0]],s[0]+=t[o];var n,i;return s}const Qt=(t,e,s,n)=>t.createScriptProcessor(e,s,n),Zt=()=>new DOMException("","NotSupportedError"),Xt={numberOfChannels:1},Yt={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",detune:0,frequency:440,periodicWave:void 0,type:"sine"},$t={channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",coneInnerAngle:360,coneOuterAngle:360,coneOuterGain:0,distanceModel:"inverse",maxDistance:1e4,orientationX:1,orientationY:0,orientationZ:0,panningModel:"equalpower",positionX:0,positionY:0,positionZ:0,refDistance:1,rolloffFactor:1},Ht={disableNormalization:false},Jt={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",pan:0},Kt=()=>new DOMException("","UnknownError"),te={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",curve:null,oversample:"none"},ee=(t,e,s)=>void 0===t.copyFromChannel?t.getChannelData(s)[0]:(t.copyFromChannel(e,s),e[0]),se=t=>{if(null===t)return  false;const e=t.length;return e%2!=0?0!==t[Math.floor(e/2)]:t[e/2-1]+t[e/2]!==0},ne=(t,e,s,n)=>{let i=t;for(;!i.hasOwnProperty(e);)i=Object.getPrototypeOf(i);const{get:o,set:r}=Object.getOwnPropertyDescriptor(i,e);Object.defineProperty(t,e,{get:s(o),set:n(r)});},ie=(t,e,s)=>{try{t.setValueAtTime(e,s);}catch(n){if(9!==n.code)throw n;ie(t,e,s+1e-7);}},oe=t=>{const e=t.createOscillator();try{e.start(-1);}catch(t){return t instanceof RangeError}return  false},re=t=>{const e=t.createBuffer(1,1,44100),s=t.createBufferSource();s.buffer=e,s.start(),s.stop();try{return s.stop(),!0}catch{return  false}},ae=t=>{const e=t.createOscillator();try{e.stop(-1);}catch(t){return t instanceof RangeError}return  false},ce=()=>{try{new DOMException;}catch{return  false}return  true},he=()=>new Promise((t=>{const e=new ArrayBuffer(0),{port1:s,port2:n}=new MessageChannel;s.onmessage=({data:e})=>t(null!==e),n.postMessage(e,[e]);})),le=(t,e)=>{const s=e.createGain();t.connect(s);const n=(e=>()=>{e.call(t,s),t.removeEventListener("ended",n);})(t.disconnect);t.addEventListener("ended",n),zt(t,s),t.stop=(e=>{let n=false;return (i=0)=>{if(n)try{e.call(t,i);}catch{s.gain.setValueAtTime(0,i);}else e.call(t,i),n=true;}})(t.stop);},ue=(t,e)=>s=>{const n={value:t};return Object.defineProperties(s,{currentTarget:n,target:n}),"function"==typeof e?e.call(t,s):e.handleEvent.call(t,s)},pe=(t=>(e,s,[n,i,o],r)=>{t(e[i],[s,n,o],(t=>t[0]===s&&t[1]===n),r);})(G),de=(t=>(e,s,[n,i,o],r)=>{const a=e.get(n);void 0===a?e.set(n,new Set([[i,s,o]])):t(a,[i,s,o],(t=>t[0]===i&&t[1]===s),r);})(G),fe=(t=>(e,s,n,i)=>t(e[i],(t=>t[0]===s&&t[1]===n)))(b),_e=new WeakMap,me=(t=>e=>{var s;return null!==(s=t.get(e))&&void 0!==s?s:0})(_e),ge=(ve=new Map,ye=new WeakMap,(t,e)=>{const s=ye.get(t);if(void 0!==s)return s;const n=ve.get(t);if(void 0!==n)return n;try{const s=e();return s instanceof Promise?(ve.set(t,s),s.catch((()=>!1)).then((e=>(ve.delete(t),ye.set(t,e),e)))):(ye.set(t,s),s)}catch{return ye.set(t,false),false}});var ve,ye;const xe="undefined"==typeof window?null:window,we=((t,e)=>(s,n)=>{const i=s.createAnalyser();if(qt(i,n),!(n.maxDecibels>n.minDecibels))throw e();return Rt(i,n,"fftSize"),Rt(i,n,"maxDecibels"),Rt(i,n,"minDecibels"),Rt(i,n,"smoothingTimeConstant"),t(Ft,(()=>Ft(i)))||(t=>{t.getFloatTimeDomainData=e=>{const s=new Uint8Array(e.length);t.getByteTimeDomainData(s);const n=Math.max(s.length,t.fftSize);for(let t=0;t<n;t+=1)e[t]=.0078125*(s[t]-128);return e};})(i),i})(ge,R),be=(t=>e=>{const s=t(e);if(null===s.renderer)throw new Error("Missing the renderer of the given AudioNode in the audio graph.");return s.renderer})(j),Te=((t,e,s)=>async(n,i,o)=>{const r=t(n);await Promise.all(r.activeInputs.map(((t,r)=>Array.from(t).map((async([t,a])=>{const c=e(t),h=await c.render(t,i),l=n.context.destination;s(t)||n===l&&s(n)||h.connect(o,a,r);})))).reduce(((t,e)=>[...t,...e]),[]));})(j,be,st),Se=((t,e,s)=>()=>{const n=new WeakMap;return {render(i,o){const r=n.get(o);return void 0!==r?Promise.resolve(r):(async(i,o)=>{let r=e(i);if(!M(r,o)){const e={channelCount:r.channelCount,channelCountMode:r.channelCountMode,channelInterpretation:r.channelInterpretation,fftSize:r.fftSize,maxDecibels:r.maxDecibels,minDecibels:r.minDecibels,smoothingTimeConstant:r.smoothingTimeConstant};r=t(o,e);}return n.set(o,r),await s(i,o,r),r})(i,o)}}})(we,tt,Te),ke=(Ae=u,t=>{const e=Ae.get(t);if(void 0===e)throw At();return e});var Ae;const Ce=(t=>null===t?null:t.hasOwnProperty("OfflineAudioContext")?t.OfflineAudioContext:t.hasOwnProperty("webkitOfflineAudioContext")?t.webkitOfflineAudioContext:null)(xe),De=(t=>e=>null!==t&&e instanceof t)(Ce),Oe=new WeakMap,Me=(t=>class{constructor(t){this._nativeEventTarget=t,this._listeners=new WeakMap;}addEventListener(e,s,n){if(null!==s){let i=this._listeners.get(s);void 0===i&&(i=t(this,s),"function"==typeof s&&this._listeners.set(s,i)),this._nativeEventTarget.addEventListener(e,i,n);}}dispatchEvent(t){return this._nativeEventTarget.dispatchEvent(t)}removeEventListener(t,e,s){const n=null===e?void 0:this._listeners.get(e);this._nativeEventTarget.removeEventListener(t,void 0===n?null:n,s);}})(ue),Ee=(t=>null===t?null:t.hasOwnProperty("AudioContext")?t.AudioContext:t.hasOwnProperty("webkitAudioContext")?t.webkitAudioContext:null)(xe),Re=(t=>e=>null!==t&&e instanceof t)(Ee),qe=(t=>e=>null!==t&&"function"==typeof t.AudioNode&&e instanceof t.AudioNode)(xe),Fe=(t=>e=>null!==t&&"function"==typeof t.AudioParam&&e instanceof t.AudioParam)(xe),Ie=(t=>null===t?null:t.hasOwnProperty("AudioWorkletNode")?t.AudioWorkletNode:null)(xe),Ve=((t,e,s,n,i,o,r,a,h,l,u,d,f,_,m,g)=>class extends l{constructor(e,n,i,o){super(i),this._context=e,this._nativeAudioNode=i;const r=u(e);d(r)&&true!==s(it,(()=>it(r,g)))&&at(i),c.set(this,i),p.set(this,new Set),"closed"!==e.state&&n&&k(this),t(this,o,i);}get channelCount(){return this._nativeAudioNode.channelCount}set channelCount(t){this._nativeAudioNode.channelCount=t;}get channelCountMode(){return this._nativeAudioNode.channelCountMode}set channelCountMode(t){this._nativeAudioNode.channelCountMode=t;}get channelInterpretation(){return this._nativeAudioNode.channelInterpretation}set channelInterpretation(t){this._nativeAudioNode.channelInterpretation=t;}get context(){return this._context}get numberOfInputs(){return this._nativeAudioNode.numberOfInputs}get numberOfOutputs(){return this._nativeAudioNode.numberOfOutputs}connect(t,s=0,a=0){if(s<0||s>=this._nativeAudioNode.numberOfOutputs)throw i();const c=u(this._context),l=m(c);if(f(t)||_(t))throw o();if(B(t)){const i=tt(t);try{const e=Y(this._nativeAudioNode,i,s,a),n=nt(this);(l||n)&&this._nativeAudioNode.disconnect(...e),"closed"!==this.context.state&&!n&&nt(t)&&k(t);}catch(t){if(12===t.code)throw o();throw t}if(e(this,t,s,a,l)){const e=h([this],t);ot(e,n(l));}return t}const p=et(t);if("playbackRate"===p.name&&1024===p.maxValue)throw r();try{this._nativeAudioNode.connect(p,s),(l||nt(this))&&this._nativeAudioNode.disconnect(p,s);}catch(t){if(12===t.code)throw o();throw t}if(((t,e,s,n)=>{const{activeInputs:i,passiveInputs:o}=L(e),{outputs:r}=j(t),a=S(t),c=r=>{const a=tt(t),c=et(e);if(r){const e=J(o,t,s);Q(i,t,e,false),n||st(t)||a.connect(c,s);}else {const e=((t,e,s)=>b(t,(t=>t[0]===e&&t[1]===s)))(i,t,s);Z(o,e,false),n||st(t)||a.disconnect(c,s);}};return !!G(r,[e,s],(t=>t[0]===e&&t[1]===s),true)&&(a.add(c),N(t)?Q(i,t,[s,c],true):Z(o,[t,s,c],true),true)})(this,t,s,l)){const e=h([this],t);ot(e,n(l));}}disconnect(t,e,s){let n;const r=u(this._context),c=m(r);if(void 0===t)n=((t,e)=>{const s=j(t),n=[];for(const i of s.outputs)U(i)?ct(t,e,...i):ht(t,e,...i),n.push(i[0]);return s.outputs.clear(),n})(this,c);else if("number"==typeof t){if(t<0||t>=this.numberOfOutputs)throw i();n=((t,e,s)=>{const n=j(t),i=[];for(const o of n.outputs)o[1]===s&&(U(o)?ct(t,e,...o):ht(t,e,...o),i.push(o[0]),n.outputs.delete(o));return i})(this,c,t);}else {if(void 0!==e&&(e<0||e>=this.numberOfOutputs))throw i();if(B(t)&&void 0!==s&&(s<0||s>=t.numberOfInputs))throw i();if(n=((t,e,s,n,i)=>{const o=j(t);return Array.from(o.outputs).filter((t=>!(t[0]!==s||void 0!==n&&t[1]!==n||void 0!==i&&t[2]!==i))).map((s=>(U(s)?ct(t,e,...s):ht(t,e,...s),o.outputs.delete(s),s[0])))})(this,c,t,e,s),0===n.length)throw o()}for(const t of n){const e=h([this],t);ot(e,a);}}})((Ne=a,(t,e,s)=>{const n=[];for(let t=0;t<s.numberOfInputs;t+=1)n.push(new Set);Ne.set(t,{activeInputs:n,outputs:new Set,passiveInputs:new WeakMap,renderer:e});}),((t,e,s,n,i,o,r,a,c,h,l,u,p)=>{const d=new WeakMap;return (f,_,m,g,v)=>{const{activeInputs:y,passiveInputs:x}=o(_),{outputs:w}=o(f),b=a(f),S=o=>{const a=c(_),h=c(f);if(o){const e=T(x,f,m,g);t(y,f,e,false),v||u(f)||s(h,a,m,g),p(_)&&k(_);}else {const t=n(y,f,m,g);e(x,g,t,false),v||u(f)||i(h,a,m,g);const s=r(_);if(0===s)l(_)&&D(_,y);else {const t=d.get(_);void 0!==t&&clearTimeout(t),d.set(_,setTimeout((()=>{l(_)&&D(_,y);}),1e3*s));}}};return !!h(w,[_,m,g],(t=>t[0]===_&&t[1]===m&&t[2]===g),true)&&(b.add(S),l(f)?t(y,f,[m,g,S],true):e(x,g,[f,m,S],true),true)}})(pe,de,Y,fe,K,j,me,S,tt,G,N,st,nt),ge,((t,e,s,n,i,o)=>r=>(a,c)=>{const h=t.get(a);if(void 0===h){if(!r&&o(a)){const t=n(a),{outputs:o}=s(a);for(const s of o)if(U(s)){const i=n(s[0]);e(t,i,s[1],s[2]);}else {const e=i(s[0]);t.disconnect(e,s[1]);}}t.set(a,c);}else t.set(a,h+c);})(d,K,j,tt,et,N),R,Ct,Zt,((t,e,s,n,i,o,r,a)=>(c,h)=>{const l=e.get(c);if(void 0===l)throw new Error("Missing the expected cycle count.");const u=o(c.context),p=a(u);if(l===h){if(e.delete(c),!p&&r(c)){const e=n(c),{outputs:o}=s(c);for(const s of o)if(U(s)){const i=n(s[0]);t(e,i,s[1],s[2]);}else {const t=i(s[0]);e.connect(t,s[1]);}}}else e.set(c,l-h);})(Y,d,j,tt,et,ke,N,De),((t,e,s)=>function n(i,o){const r=B(o)?o:s(t,o);if((t=>"delayTime"in t)(r))return [];if(i[0]===r)return [i];if(i.includes(r))return [];const{outputs:a}=e(r);return Array.from(a).map((t=>n([...i,r],t[0]))).reduce(((t,e)=>t.concat(e)),[])})(Oe,j,w),Me,ke,Re,qe,Fe,De,Ie);var Ne;const Pe=((t,e,s,n,i,o)=>class extends t{constructor(t,s){const r=i(t),a={...O,...s},c=n(r,a);super(t,false,c,o(r)?e():null),this._nativeAnalyserNode=c;}get fftSize(){return this._nativeAnalyserNode.fftSize}set fftSize(t){this._nativeAnalyserNode.fftSize=t;}get frequencyBinCount(){return this._nativeAnalyserNode.frequencyBinCount}get maxDecibels(){return this._nativeAnalyserNode.maxDecibels}set maxDecibels(t){const e=this._nativeAnalyserNode.maxDecibels;if(this._nativeAnalyserNode.maxDecibels=t,!(t>this._nativeAnalyserNode.minDecibels))throw this._nativeAnalyserNode.maxDecibels=e,s()}get minDecibels(){return this._nativeAnalyserNode.minDecibels}set minDecibels(t){const e=this._nativeAnalyserNode.minDecibels;if(this._nativeAnalyserNode.minDecibels=t,!(this._nativeAnalyserNode.maxDecibels>t))throw this._nativeAnalyserNode.minDecibels=e,s()}get smoothingTimeConstant(){return this._nativeAnalyserNode.smoothingTimeConstant}set smoothingTimeConstant(t){this._nativeAnalyserNode.smoothingTimeConstant=t;}getByteFrequencyData(t){this._nativeAnalyserNode.getByteFrequencyData(t);}getByteTimeDomainData(t){this._nativeAnalyserNode.getByteTimeDomainData(t);}getFloatFrequencyData(t){this._nativeAnalyserNode.getFloatFrequencyData(t);}getFloatTimeDomainData(t){this._nativeAnalyserNode.getFloatTimeDomainData(t);}})(Ve,Se,R,we,ke,De),je=new WeakSet,Le=(t=>null===t?null:t.hasOwnProperty("AudioBuffer")?t.AudioBuffer:null)(xe),ze=(We=new Uint32Array(1),t=>(We[0]=t,We[0]));var We;const Be=((t,e)=>s=>{s.copyFromChannel=(n,i,o=0)=>{const r=t(o),a=t(i);if(a>=s.numberOfChannels)throw e();const c=s.length,h=s.getChannelData(a),l=n.length;for(let t=r<0?-r:0;t+r<c&&t<l;t+=1)n[t]=h[t+r];},s.copyToChannel=(n,i,o=0)=>{const r=t(o),a=t(i);if(a>=s.numberOfChannels)throw e();const c=s.length,h=s.getChannelData(a),l=n.length;for(let t=r<0?-r:0;t+r<c&&t<l;t+=1)h[t+r]=n[t];};})(ze,R),Ue=(t=>e=>{e.copyFromChannel=(s=>(n,i,o=0)=>{const r=t(o),a=t(i);if(r<e.length)return s.call(e,n,a,r)})(e.copyFromChannel),e.copyToChannel=(s=>(n,i,o=0)=>{const r=t(o),a=t(i);if(r<e.length)return s.call(e,n,a,r)})(e.copyToChannel);})(ze),Ge=((t,e,s,n,i,o,r,a)=>{let c=null;return class h{constructor(h){if(null===i)throw new Error("Missing the native OfflineAudioContext constructor.");const{length:l,numberOfChannels:u,sampleRate:p}={...F,...h};null===c&&(c=new i(1,1,44100));const d=null!==n&&e(o,o)?new n({length:l,numberOfChannels:u,sampleRate:p}):c.createBuffer(u,l,p);if(0===d.numberOfChannels)throw s();return "function"!=typeof d.copyFromChannel?(r(d),q(d)):e(E,(()=>E(d)))||a(d),t.add(d),d}static[Symbol.hasInstance](e){return null!==e&&"object"==typeof e&&Object.getPrototypeOf(e)===h.prototype||t.has(e)}}})(je,ge,Zt,Le,Ce,(t=>()=>{if(null===t)return  false;try{new t({length:1,sampleRate:44100});}catch{return  false}return  true})(Le),Be,Ue),Qe=(t=>(e,s)=>{const n=t(e,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});s.connect(n).connect(e.destination);const i=()=>{s.removeEventListener("ended",i),s.disconnect(n),n.disconnect();};s.addEventListener("ended",i);})(Bt),Ze=((t,e,s)=>async(n,i,o)=>{const r=e(n);await Promise.all(Array.from(r.activeInputs).map((async([e,n])=>{const r=t(e),a=await r.render(e,i);s(e)||a.connect(o,n);})));})(be,L,st),Xe=(t=>(e,s,n)=>t(s,e,n))(Ze),Ye=((t,e,s,n,i,o,r,a,c,h,l)=>(c,u)=>{const p=c.createBufferSource();return qt(p,u),It(p,u,"playbackRate"),Rt(p,u,"buffer"),Rt(p,u,"loop"),Rt(p,u,"loopEnd"),Rt(p,u,"loopStart"),e(s,(()=>s(c)))||(t=>{t.start=(e=>{let s=false;return (n=0,i=0,o)=>{if(s)throw At();e.call(t,n,i,o),s=true;}})(t.start);})(p),e(n,(()=>n(c)))||(t=>{t.start=(e=>(s=0,n=0,i)=>{const o=t.buffer,r=null===o?n:Math.min(o.duration,n);null!==o&&r>o.duration-.5/t.context.sampleRate?e.call(t,s,0,0):e.call(t,s,r,i);})(t.start);})(p),e(i,(()=>i(c)))||h(p,c),e(o,(()=>o(c)))||Vt(p),e(r,(()=>r(c)))||l(p,c),e(a,(()=>a(c)))||Nt(p),t(c,p),p})(Qe,ge,(t=>{const e=t.createBufferSource();e.start();try{e.start();}catch{return  true}return  false}),(t=>{const e=t.createBufferSource(),s=t.createBuffer(1,1,44100);e.buffer=s;try{e.start(0,1);}catch{return  false}return  true}),(t=>{const e=t.createBufferSource();e.start();try{e.stop();}catch{return  false}return  true}),oe,re,ae,0,(t=>(e,s)=>{const n=s.createBuffer(1,1,44100);null===e.buffer&&(e.buffer=n),t(e,"buffer",(t=>()=>{const s=t.call(e);return s===n?null:s}),(t=>s=>t.call(e,null===s?n:s)));})(ne),le),$e=((t,e)=>(s,n,i)=>(t(n).replay(i),e(n,s,i)))((t=>e=>{const s=t(e);if(null===s.renderer)throw new Error("Missing the renderer of the given AudioParam in the audio graph.");return s.renderer})(L),Ze),He=((t,e,s,n,i)=>()=>{const o=new WeakMap;let r=null,a=null;return {set start(t){r=t;},set stop(t){a=t;},render(c,h){const l=o.get(h);return void 0!==l?Promise.resolve(l):(async(c,h)=>{let l=s(c);const u=M(l,h);if(!u){const t={buffer:l.buffer,channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,loop:l.loop,loopEnd:l.loopEnd,loopStart:l.loopStart,playbackRate:l.playbackRate.value};l=e(h,t),null!==r&&l.start(...r),null!==a&&l.stop(a);}return o.set(h,l),u?await t(h,c.playbackRate,l.playbackRate):await n(h,c.playbackRate,l.playbackRate),await i(c,h,l),l})(c,h)}}})(Xe,Ye,tt,$e,Te),Je=((t,e,s,n,i,r,a,c,h,l,u,p,d)=>(n,f,_,m=null,g=null)=>{const v=_.value,y=new o.AutomationEventList(v),x=f?(t=>({replay(e){for(const s of t)if("exponentialRampToValue"===s.type){const{endTime:t,value:n}=s;e.exponentialRampToValueAtTime(n,t);}else if("linearRampToValue"===s.type){const{endTime:t,value:n}=s;e.linearRampToValueAtTime(n,t);}else if("setTarget"===s.type){const{startTime:t,target:n,timeConstant:i}=s;e.setTargetAtTime(n,t,i);}else if("setValue"===s.type){const{startTime:t,value:n}=s;e.setValueAtTime(n,t);}else {if("setValueCurve"!==s.type)throw new Error("Can't apply an unknown automation.");{const{duration:t,startTime:n,values:i}=s;e.setValueCurveAtTime(i,n,t);}}}}))(y):null,w={get defaultValue(){return v},get maxValue(){return null===m?_.maxValue:m},get minValue(){return null===g?_.minValue:g},get value(){return _.value},set value(t){_.value=t,w.setValueAtTime(t,n.context.currentTime);},cancelAndHoldAtTime(t){if("function"==typeof _.cancelAndHoldAtTime)null===x&&y.flush(n.context.currentTime),y.add(i(t)),_.cancelAndHoldAtTime(t);else {const e=Array.from(y).pop();null===x&&y.flush(n.context.currentTime),y.add(i(t));const s=Array.from(y).pop();_.cancelScheduledValues(t),e!==s&&void 0!==s&&("exponentialRampToValue"===s.type?_.exponentialRampToValueAtTime(s.value,s.endTime):"linearRampToValue"===s.type?_.linearRampToValueAtTime(s.value,s.endTime):"setValue"===s.type?_.setValueAtTime(s.value,s.startTime):"setValueCurve"===s.type&&_.setValueCurveAtTime(s.values,s.startTime,s.duration));}return w},cancelScheduledValues:t=>(null===x&&y.flush(n.context.currentTime),y.add(r(t)),_.cancelScheduledValues(t),w),exponentialRampToValueAtTime(t,e){if(0===t)throw new RangeError;if(!Number.isFinite(e)||e<0)throw new RangeError;const s=n.context.currentTime;return null===x&&y.flush(s),0===Array.from(y).length&&(y.add(l(v,s)),_.setValueAtTime(v,s)),y.add(a(t,e)),_.exponentialRampToValueAtTime(t,e),w},linearRampToValueAtTime(t,e){const s=n.context.currentTime;return null===x&&y.flush(s),0===Array.from(y).length&&(y.add(l(v,s)),_.setValueAtTime(v,s)),y.add(c(t,e)),_.linearRampToValueAtTime(t,e),w},setTargetAtTime:(t,e,s)=>(null===x&&y.flush(n.context.currentTime),y.add(h(t,e,s)),_.setTargetAtTime(t,e,s),w),setValueAtTime:(t,e)=>(null===x&&y.flush(n.context.currentTime),y.add(l(t,e)),_.setValueAtTime(t,e),w),setValueCurveAtTime(t,e,s){const i=t instanceof Float32Array?t:new Float32Array(t);if(null!==p&&"webkitAudioContext"===p.name){const t=e+s,o=n.context.sampleRate,r=Math.ceil(e*o),a=Math.floor(t*o),c=a-r,h=new Float32Array(c);for(let t=0;t<c;t+=1){const n=(i.length-1)/s*((r+t)/o-e),a=Math.floor(n),c=Math.ceil(n);h[t]=a===c?i[a]:(1-(n-a))*i[a]+(1-(c-n))*i[c];}null===x&&y.flush(n.context.currentTime),y.add(u(h,e,s)),_.setValueCurveAtTime(h,e,s);const l=a/o;l<t&&d(w,h[h.length-1],l),d(w,i[i.length-1],t);}else null===x&&y.flush(n.context.currentTime),y.add(u(i,e,s)),_.setValueCurveAtTime(i,e,s);return w}};return s.set(w,_),e.set(w,n),t(w,x),w})((Ke=h,(t,e)=>{Ke.set(t,{activeInputs:new Set,passiveInputs:new WeakMap,renderer:e});}),Oe,l,0,o.createCancelAndHoldAutomationEvent,o.createCancelScheduledValuesAutomationEvent,o.createExponentialRampToValueAutomationEvent,o.createLinearRampToValueAutomationEvent,o.createSetTargetAutomationEvent,o.createSetValueAutomationEvent,o.createSetValueCurveAutomationEvent,Ee,ie);var Ke;const ts=((t,e,s,n,i,o,r,a)=>class extends t{constructor(t,n){const a=o(t),c={...P,...n},h=i(a,c),l=r(a),u=l?e():null;super(t,false,h,u),this._audioBufferSourceNodeRenderer=u,this._isBufferNullified=false,this._isBufferSet=null!==c.buffer,this._nativeAudioBufferSourceNode=h,this._onended=null,this._playbackRate=s(this,l,h.playbackRate,V,I);}get buffer(){return this._isBufferNullified?null:this._nativeAudioBufferSourceNode.buffer}set buffer(t){if(this._nativeAudioBufferSourceNode.buffer=t,null!==t){if(this._isBufferSet)throw n();this._isBufferSet=true;}}get loop(){return this._nativeAudioBufferSourceNode.loop}set loop(t){this._nativeAudioBufferSourceNode.loop=t;}get loopEnd(){return this._nativeAudioBufferSourceNode.loopEnd}set loopEnd(t){this._nativeAudioBufferSourceNode.loopEnd=t;}get loopStart(){return this._nativeAudioBufferSourceNode.loopStart}set loopStart(t){this._nativeAudioBufferSourceNode.loopStart=t;}get onended(){return this._onended}set onended(t){const e="function"==typeof t?a(this,t):null;this._nativeAudioBufferSourceNode.onended=e;const s=this._nativeAudioBufferSourceNode.onended;this._onended=null!==s&&s===e?t:s;}get playbackRate(){return this._playbackRate}start(t=0,e=0,s){if(this._nativeAudioBufferSourceNode.start(t,e,s),null!==this._audioBufferSourceNodeRenderer&&(this._audioBufferSourceNodeRenderer.start=void 0===s?[t,e]:[t,e,s]),"closed"!==this.context.state){k(this);const t=()=>{this._nativeAudioBufferSourceNode.removeEventListener("ended",t),N(this)&&C(this);};this._nativeAudioBufferSourceNode.addEventListener("ended",t);}}stop(t=0){this._nativeAudioBufferSourceNode.stop(t),null!==this._audioBufferSourceNodeRenderer&&(this._audioBufferSourceNodeRenderer.stop=t);}})(Ve,He,Je,At,Ye,ke,De,ue),es=((t,e,s,n,i,o,r,a)=>class extends t{constructor(t,e){const s=o(t),n=r(s),c=i(s,e,n);super(t,false,c,n?(t=>{const e=new WeakMap;return {render(s,n){const i=e.get(n);return void 0!==i?Promise.resolve(i):(async(s,n)=>{const i=n.destination;return e.set(n,i),await t(s,n,i),i})(s,n)}}})(a):null),this._isNodeOfNativeOfflineAudioContext=n,this._nativeAudioDestinationNode=c;}get channelCount(){return this._nativeAudioDestinationNode.channelCount}set channelCount(t){if(this._isNodeOfNativeOfflineAudioContext)throw n();if(t>this._nativeAudioDestinationNode.maxChannelCount)throw s();this._nativeAudioDestinationNode.channelCount=t;}get channelCountMode(){return this._nativeAudioDestinationNode.channelCountMode}set channelCountMode(t){if(this._isNodeOfNativeOfflineAudioContext)throw n();this._nativeAudioDestinationNode.channelCountMode=t;}get maxChannelCount(){return this._nativeAudioDestinationNode.maxChannelCount}})(Ve,0,R,At,((t,e)=>(s,n,i)=>{const o=s.destination;if(o.channelCount!==n)try{o.channelCount=n;}catch{}i&&"explicit"!==o.channelCountMode&&(o.channelCountMode="explicit"),0===o.maxChannelCount&&Object.defineProperty(o,"maxChannelCount",{value:n});const r=t(s,{channelCount:n,channelCountMode:o.channelCountMode,channelInterpretation:o.channelInterpretation,gain:1});return e(r,"channelCount",(t=>()=>t.call(r)),(t=>e=>{t.call(r,e);try{o.channelCount=e;}catch(t){if(e>o.maxChannelCount)throw t}})),e(r,"channelCountMode",(t=>()=>t.call(r)),(t=>e=>{t.call(r,e),o.channelCountMode=e;})),e(r,"channelInterpretation",(t=>()=>t.call(r)),(t=>e=>{t.call(r,e),o.channelInterpretation=e;})),Object.defineProperty(r,"maxChannelCount",{get:()=>o.maxChannelCount}),r.connect(o),r})(Bt,ne),ke,De,Te),ss=((t,e,s,n,i)=>()=>{const o=new WeakMap;return {render(r,a){const c=o.get(a);return void 0!==c?Promise.resolve(c):(async(r,a)=>{let c=s(r);const h=M(c,a);if(!h){const t={Q:c.Q.value,channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,detune:c.detune.value,frequency:c.frequency.value,gain:c.gain.value,type:c.type};c=e(a,t);}return o.set(a,c),h?(await t(a,r.Q,c.Q),await t(a,r.detune,c.detune),await t(a,r.frequency,c.frequency),await t(a,r.gain,c.gain)):(await n(a,r.Q,c.Q),await n(a,r.detune,c.detune),await n(a,r.frequency,c.frequency),await n(a,r.gain,c.gain)),await i(r,a,c),c})(r,a)}}})(Xe,jt,tt,$e,Te),ns=(t=>(e,s)=>t.set(e,s))(_e),is=((t,e,s,n,i,o,r,a)=>class extends t{constructor(t,n){const c=o(t),h={...mt,...n},l=i(c,h),u=r(c);super(t,false,l,u?s():null),this._Q=e(this,u,l.Q,V,I),this._detune=e(this,u,l.detune,1200*Math.log2(V),-1200*Math.log2(V)),this._frequency=e(this,u,l.frequency,t.sampleRate/2,0),this._gain=e(this,u,l.gain,40*Math.log10(V),I),this._nativeBiquadFilterNode=l,a(this,1);}get detune(){return this._detune}get frequency(){return this._frequency}get gain(){return this._gain}get Q(){return this._Q}get type(){return this._nativeBiquadFilterNode.type}set type(t){this._nativeBiquadFilterNode.type=t;}getFrequencyResponse(t,e,s){try{this._nativeBiquadFilterNode.getFrequencyResponse(t,e,s);}catch(t){if(11===t.code)throw n();throw t}if(t.length!==e.length||e.length!==s.length)throw n()}})(Ve,Je,ss,Ct,jt,ke,De,ns),os=((t,e)=>(s,n,i)=>{const o=new Set;return s.connect=(i=>(r,a=0,c=0)=>{const h=0===o.size;if(e(r))return i.call(s,r,a,c),t(o,[r,a,c],(t=>t[0]===r&&t[1]===a&&t[2]===c),true),h&&n(),r;i.call(s,r,a),t(o,[r,a],(t=>t[0]===r&&t[1]===a),true),h&&n();})(s.connect),s.disconnect=(t=>(n,r,a)=>{const c=o.size>0;if(void 0===n)t.apply(s),o.clear();else if("number"==typeof n){t.call(s,n);for(const t of o)t[1]===n&&o.delete(t);}else {e(n)?t.call(s,n,r,a):t.call(s,n,r);for(const t of o)t[0]!==n||void 0!==r&&t[1]!==r||void 0!==a&&t[2]!==a||o.delete(t);}const h=0===o.size;c&&h&&i();})(s.disconnect),s})(G,qe),rs=((t,e)=>(s,n)=>{n.channelCount=1,n.channelCountMode="explicit",Object.defineProperty(n,"channelCount",{get:()=>1,set:()=>{throw t()}}),Object.defineProperty(n,"channelCountMode",{get:()=>"explicit",set:()=>{throw t()}});const i=s.createBufferSource();e(n,(()=>{const t=n.numberOfInputs;for(let e=0;e<t;e+=1)i.connect(n,0,e);}),(()=>i.disconnect(n)));})(At,os),as=((t,e)=>(s,n)=>{const i=s.createChannelMerger(n.numberOfInputs);return null!==t&&"webkitAudioContext"===t.name&&e(s,i),qt(i,n),i})(Ee,rs),cs=((t,e,s)=>()=>{const n=new WeakMap;return {render(i,o){const r=n.get(o);return void 0!==r?Promise.resolve(r):(async(i,o)=>{let r=e(i);if(!M(r,o)){const e={channelCount:r.channelCount,channelCountMode:r.channelCountMode,channelInterpretation:r.channelInterpretation,numberOfInputs:r.numberOfInputs};r=t(o,e);}return n.set(o,r),await s(i,o,r),r})(i,o)}}})(as,tt,Te),hs=((t,e,s,n,i)=>class extends t{constructor(t,o){const r=n(t),a={...gt,...o};super(t,false,s(r,a),i(r)?e():null);}})(Ve,cs,as,ke,De),ls=((t,e,s)=>()=>{const n=new WeakMap;return {render(i,o){const r=n.get(o);return void 0!==r?Promise.resolve(r):(async(i,o)=>{let r=e(i);if(!M(r,o)){const e={channelCount:r.channelCount,channelCountMode:r.channelCountMode,channelInterpretation:r.channelInterpretation,numberOfOutputs:r.numberOfOutputs};r=t(o,e);}return n.set(o,r),await s(i,o,r),r})(i,o)}}})(Lt,tt,Te),us=((t,e,s,n,i,o)=>class extends t{constructor(t,o){const r=n(t),a=(t=>({...t,channelCount:t.numberOfOutputs}))({...vt,...o});super(t,false,s(r,a),i(r)?e():null);}})(Ve,ls,Lt,ke,De),ps=((t,e,s,n)=>(i,{offset:o,...r})=>{const a=i.createBuffer(1,2,44100),c=e(i,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:false,loopEnd:0,loopStart:0,playbackRate:1}),h=s(i,{...r,gain:o}),l=a.getChannelData(0);l[0]=1,l[1]=1,c.buffer=a,c.loop=true;const u={get bufferSize(){},get channelCount(){return h.channelCount},set channelCount(t){h.channelCount=t;},get channelCountMode(){return h.channelCountMode},set channelCountMode(t){h.channelCountMode=t;},get channelInterpretation(){return h.channelInterpretation},set channelInterpretation(t){h.channelInterpretation=t;},get context(){return h.context},get inputs(){return []},get numberOfInputs(){return c.numberOfInputs},get numberOfOutputs(){return h.numberOfOutputs},get offset(){return h.gain},get onended(){return c.onended},set onended(t){c.onended=t;},addEventListener:(...t)=>c.addEventListener(t[0],t[1],t[2]),dispatchEvent:(...t)=>c.dispatchEvent(t[0]),removeEventListener:(...t)=>c.removeEventListener(t[0],t[1],t[2]),start(t=0){c.start.call(c,t);},stop(t=0){c.stop.call(c,t);}};return t(i,c),n(zt(u,h),(()=>c.connect(h)),(()=>c.disconnect(h)))})(Qe,Ye,Bt,os),ds=((t,e,s,n,i)=>(o,r)=>{if(void 0===o.createConstantSource)return s(o,r);const a=o.createConstantSource();return qt(a,r),It(a,r,"offset"),e(n,(()=>n(o)))||Vt(a),e(i,(()=>i(o)))||Nt(a),t(o,a),a})(Qe,ge,ps,oe,ae),fs=((t,e,s,n,i)=>()=>{const o=new WeakMap;let r=null,a=null;return {set start(t){r=t;},set stop(t){a=t;},render(c,h){const l=o.get(h);return void 0!==l?Promise.resolve(l):(async(c,h)=>{let l=s(c);const u=M(l,h);if(!u){const t={channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,offset:l.offset.value};l=e(h,t),null!==r&&l.start(r),null!==a&&l.stop(a);}return o.set(h,l),u?await t(h,c.offset,l.offset):await n(h,c.offset,l.offset),await i(c,h,l),l})(c,h)}}})(Xe,ds,tt,$e,Te),_s=((t,e,s,n,i,o,r)=>class extends t{constructor(t,r){const a=i(t),c={...yt,...r},h=n(a,c),l=o(a),u=l?s():null;super(t,false,h,u),this._constantSourceNodeRenderer=u,this._nativeConstantSourceNode=h,this._offset=e(this,l,h.offset,V,I),this._onended=null;}get offset(){return this._offset}get onended(){return this._onended}set onended(t){const e="function"==typeof t?r(this,t):null;this._nativeConstantSourceNode.onended=e;const s=this._nativeConstantSourceNode.onended;this._onended=null!==s&&s===e?t:s;}start(t=0){if(this._nativeConstantSourceNode.start(t),null!==this._constantSourceNodeRenderer&&(this._constantSourceNodeRenderer.start=t),"closed"!==this.context.state){k(this);const t=()=>{this._nativeConstantSourceNode.removeEventListener("ended",t),N(this)&&C(this);};this._nativeConstantSourceNode.addEventListener("ended",t);}}stop(t=0){this._nativeConstantSourceNode.stop(t),null!==this._constantSourceNodeRenderer&&(this._constantSourceNodeRenderer.stop=t);}})(Ve,Je,fs,ds,ke,De,ue),ms=((t,e)=>(s,n)=>{const i=s.createConvolver();if(qt(i,n),n.disableNormalization===i.normalize&&(i.normalize=!n.disableNormalization),Rt(i,n,"buffer"),n.channelCount>2)throw t();if(e(i,"channelCount",(t=>()=>t.call(i)),(e=>s=>{if(s>2)throw t();return e.call(i,s)})),"max"===n.channelCountMode)throw t();return e(i,"channelCountMode",(t=>()=>t.call(i)),(e=>s=>{if("max"===s)throw t();return e.call(i,s)})),i})(Zt,ne),gs=((t,e,s)=>()=>{const n=new WeakMap;return {render(i,o){const r=n.get(o);return void 0!==r?Promise.resolve(r):(async(i,o)=>{let r=e(i);if(!M(r,o)){const e={buffer:r.buffer,channelCount:r.channelCount,channelCountMode:r.channelCountMode,channelInterpretation:r.channelInterpretation,disableNormalization:!r.normalize};r=t(o,e);}return n.set(o,r),X(r)?await s(i,o,r.inputs[0]):await s(i,o,r),r})(i,o)}}})(ms,tt,Te),vs=((t,e,s,n,i,o)=>class extends t{constructor(t,r){const a=n(t),c={...xt,...r},h=s(a,c);super(t,false,h,i(a)?e():null),this._isBufferNullified=false,this._nativeConvolverNode=h,null!==c.buffer&&o(this,c.buffer.duration);}get buffer(){return this._isBufferNullified?null:this._nativeConvolverNode.buffer}set buffer(t){if(this._nativeConvolverNode.buffer=t,null===t&&null!==this._nativeConvolverNode.buffer){const t=this._nativeConvolverNode.context;this._nativeConvolverNode.buffer=t.createBuffer(1,1,t.sampleRate),this._isBufferNullified=true,o(this,0);}else this._isBufferNullified=false,o(this,null===this._nativeConvolverNode.buffer?0:this._nativeConvolverNode.buffer.duration);}get normalize(){return this._nativeConvolverNode.normalize}set normalize(t){this._nativeConvolverNode.normalize=t;}})(Ve,gs,ms,ke,De,ns),ys=((t,e,s,n,i)=>o=>{const r=new WeakMap;return {render(a,c){const h=r.get(c);return void 0!==h?Promise.resolve(h):(async(a,c)=>{let h=s(a);const l=M(h,c);if(!l){const t={channelCount:h.channelCount,channelCountMode:h.channelCountMode,channelInterpretation:h.channelInterpretation,delayTime:h.delayTime.value,maxDelayTime:o};h=e(c,t);}return r.set(c,h),l?await t(c,a.delayTime,h.delayTime):await n(c,a.delayTime,h.delayTime),await i(a,c,h),h})(a,c)}}})(Xe,Wt,tt,$e,Te),xs=((t,e,s,n,i,o,r)=>class extends t{constructor(t,a){const c=i(t),h={...bt,...a},l=n(c,h),u=o(c);super(t,false,l,u?s(h.maxDelayTime):null),this._delayTime=e(this,u,l.delayTime),r(this,h.maxDelayTime);}get delayTime(){return this._delayTime}})(Ve,Je,ys,Wt,ke,De,ns),ws=(t=>(e,s)=>{const n=e.createDynamicsCompressor();if(qt(n,s),s.channelCount>2)throw t();if("max"===s.channelCountMode)throw t();return It(n,s,"attack"),It(n,s,"knee"),It(n,s,"ratio"),It(n,s,"release"),It(n,s,"threshold"),n})(Zt),bs=((t,e,s,n,i)=>()=>{const o=new WeakMap;return {render(r,a){const c=o.get(a);return void 0!==c?Promise.resolve(c):(async(r,a)=>{let c=s(r);const h=M(c,a);if(!h){const t={attack:c.attack.value,channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,knee:c.knee.value,ratio:c.ratio.value,release:c.release.value,threshold:c.threshold.value};c=e(a,t);}return o.set(a,c),h?(await t(a,r.attack,c.attack),await t(a,r.knee,c.knee),await t(a,r.ratio,c.ratio),await t(a,r.release,c.release),await t(a,r.threshold,c.threshold)):(await n(a,r.attack,c.attack),await n(a,r.knee,c.knee),await n(a,r.ratio,c.ratio),await n(a,r.release,c.release),await n(a,r.threshold,c.threshold)),await i(r,a,c),c})(r,a)}}})(Xe,ws,tt,$e,Te),Ts=((t,e,s,n,i,o,r,a)=>class extends t{constructor(t,i){const c=o(t),h={...St,...i},l=n(c,h),u=r(c);super(t,false,l,u?s():null),this._attack=e(this,u,l.attack),this._knee=e(this,u,l.knee),this._nativeDynamicsCompressorNode=l,this._ratio=e(this,u,l.ratio),this._release=e(this,u,l.release),this._threshold=e(this,u,l.threshold),a(this,.006);}get attack(){return this._attack}get channelCount(){return this._nativeDynamicsCompressorNode.channelCount}set channelCount(t){const e=this._nativeDynamicsCompressorNode.channelCount;if(this._nativeDynamicsCompressorNode.channelCount=t,t>2)throw this._nativeDynamicsCompressorNode.channelCount=e,i()}get channelCountMode(){return this._nativeDynamicsCompressorNode.channelCountMode}set channelCountMode(t){const e=this._nativeDynamicsCompressorNode.channelCountMode;if(this._nativeDynamicsCompressorNode.channelCountMode=t,"max"===t)throw this._nativeDynamicsCompressorNode.channelCountMode=e,i()}get knee(){return this._knee}get ratio(){return this._ratio}get reduction(){return "number"==typeof this._nativeDynamicsCompressorNode.reduction.value?this._nativeDynamicsCompressorNode.reduction.value:this._nativeDynamicsCompressorNode.reduction}get release(){return this._release}get threshold(){return this._threshold}})(Ve,Je,bs,ws,Zt,ke,De,ns),Ss=((t,e,s,n,i)=>()=>{const o=new WeakMap;return {render(r,a){const c=o.get(a);return void 0!==c?Promise.resolve(c):(async(r,a)=>{let c=s(r);const h=M(c,a);if(!h){const t={channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,gain:c.gain.value};c=e(a,t);}return o.set(a,c),h?await t(a,r.gain,c.gain):await n(a,r.gain,c.gain),await i(r,a,c),c})(r,a)}}})(Xe,Bt,tt,$e,Te),ks=((t,e,s,n,i,o)=>class extends t{constructor(t,r){const a=i(t),c={...kt,...r},h=n(a,c),l=o(a);super(t,false,h,l?s():null),this._gain=e(this,l,h.gain,V,I);}get gain(){return this._gain}})(Ve,Je,Ss,Bt,ke,De),As=((t,e,s,n)=>(i,o,{channelCount:r,channelCountMode:a,channelInterpretation:c,feedback:h,feedforward:l})=>{const u=Pt(o,i.sampleRate),p=h instanceof Float64Array?h:new Float64Array(h),d=l instanceof Float64Array?l:new Float64Array(l),f=p.length,_=d.length,m=Math.min(f,_);if(0===f||f>20)throw n();if(0===p[0])throw e();if(0===_||_>20)throw n();if(0===d[0])throw e();if(1!==p[0]){for(let t=0;t<_;t+=1)d[t]/=p[0];for(let t=1;t<f;t+=1)p[t]/=p[0];}const g=s(i,u,r,r);g.channelCount=r,g.channelCountMode=a,g.channelInterpretation=c;const v=[],y=[],x=[];for(let t=0;t<r;t+=1){v.push(0);const t=new Float32Array(32),e=new Float32Array(32);t.fill(0),e.fill(0),y.push(t),x.push(e);}g.onaudioprocess=t=>{const e=t.inputBuffer,s=t.outputBuffer,n=e.numberOfChannels;for(let t=0;t<n;t+=1){const n=e.getChannelData(t),i=s.getChannelData(t);v[t]=Ot(p,f,d,_,m,y[t],x[t],v[t],32,n,i);}};const w=i.sampleRate/2;return zt({get bufferSize(){return u},get channelCount(){return g.channelCount},set channelCount(t){g.channelCount=t;},get channelCountMode(){return g.channelCountMode},set channelCountMode(t){g.channelCountMode=t;},get channelInterpretation(){return g.channelInterpretation},set channelInterpretation(t){g.channelInterpretation=t;},get context(){return g.context},get inputs(){return [g]},get numberOfInputs(){return g.numberOfInputs},get numberOfOutputs(){return g.numberOfOutputs},addEventListener:(...t)=>g.addEventListener(t[0],t[1],t[2]),dispatchEvent:(...t)=>g.dispatchEvent(t[0]),getFrequencyResponse(e,s,n){if(e.length!==s.length||s.length!==n.length)throw t();const i=e.length;for(let t=0;t<i;t+=1){const i=-Math.PI*(e[t]/w),o=[Math.cos(i),Math.sin(i)],r=Ut(Gt(d,o),Gt(p,o));s[t]=Math.sqrt(r[0]*r[0]+r[1]*r[1]),n[t]=Math.atan2(r[1],r[0]);}},removeEventListener:(...t)=>g.removeEventListener(t[0],t[1],t[2])},g)})(Ct,At,Qt,Zt),Cs=((t,e,s,n)=>i=>t(Et,(()=>Et(i)))?Promise.resolve(t(n,n)).then((t=>{if(!t){const t=s(i,512,0,1);i.oncomplete=()=>{t.onaudioprocess=null,t.disconnect();},t.onaudioprocess=()=>i.currentTime,t.connect(i.destination);}return i.startRendering()})):new Promise((t=>{const s=e(i,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});i.oncomplete=e=>{s.disconnect(),t(e.renderedBuffer);},s.connect(i.destination),i.startRendering();})))(ge,Bt,Qt,((t,e)=>()=>{if(null===e)return Promise.resolve(false);const s=new e(1,1,44100),n=t(s,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});return new Promise((t=>{s.oncomplete=()=>{n.disconnect(),t(0!==s.currentTime);},s.startRendering();}))})(Bt,Ce)),Ds=((t,e,s,n,i)=>(o,r)=>{const a=new WeakMap;let c=null;return {render(h,l){const u=a.get(l);return void 0!==u?Promise.resolve(u):(async(h,l)=>{let u=null,p=e(h);const d=M(p,l);if(void 0===l.createIIRFilter?u=t(l,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:false,loopEnd:0,loopStart:0,playbackRate:1}):d||(p=l.createIIRFilter(r,o)),a.set(l,null===u?p:u),null!==u){if(null===c){if(null===s)throw new Error("Missing the native OfflineAudioContext constructor.");const t=new s(h.context.destination.channelCount,h.context.length,l.sampleRate);c=(async()=>(await n(h,t,t.destination),((t,e,s,n)=>{const i=s instanceof Float64Array?s:new Float64Array(s),o=n instanceof Float64Array?n:new Float64Array(n),r=i.length,a=o.length,c=Math.min(r,a);if(1!==i[0]){for(let t=0;t<r;t+=1)o[t]/=i[0];for(let t=1;t<a;t+=1)i[t]/=i[0];}const h=new Float32Array(32),l=new Float32Array(32),u=e.createBuffer(t.numberOfChannels,t.length,t.sampleRate),p=t.numberOfChannels;for(let e=0;e<p;e+=1){const s=t.getChannelData(e),n=u.getChannelData(e);h.fill(0),l.fill(0),Ot(i,r,o,a,c,h,l,0,32,s,n);}return u})(await i(t),l,o,r)))();}const t=await c;return u.buffer=t,u.start(0),u}return await n(h,l,p),p})(h,l)}}})(Ye,tt,Ce,Te,Cs),Os=(t=>(e,s,n)=>{if(void 0===e.createIIRFilter)return t(e,s,n);const i=e.createIIRFilter(n.feedforward,n.feedback);return qt(i,n),i})(As),Ms=((t,e,s,n,i,o)=>class extends t{constructor(t,r){const a=n(t),c=i(a),h={...Dt,...r},l=e(a,c?null:t.baseLatency,h);super(t,false,l,c?s(h.feedback,h.feedforward):null),(t=>{var e;t.getFrequencyResponse=(e=t.getFrequencyResponse,(s,n,i)=>{if(s.length!==n.length||n.length!==i.length)throw Ct();return e.call(t,s,n,i)});})(l),this._nativeIIRFilterNode=l,o(this,1);}getFrequencyResponse(t,e,s){return this._nativeIIRFilterNode.getFrequencyResponse(t,e,s)}})(Ve,Os,Ds,ke,De,ns),Es=((t,e,s,n,i,o,r,a)=>(c,h)=>{const l=h.listener,{forwardX:u,forwardY:p,forwardZ:d,positionX:f,positionY:_,positionZ:m,upX:g,upY:v,upZ:y}=void 0===l.forwardX?(()=>{const u=new Float32Array(1),p=e(h,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:9}),d=r(h);let f=false,_=[0,0,-1,0,1,0],m=[0,0,0];const g=()=>{if(f)return;f=true;const t=n(h,256,9,0);t.onaudioprocess=({inputBuffer:t})=>{const e=[o(t,u,0),o(t,u,1),o(t,u,2),o(t,u,3),o(t,u,4),o(t,u,5)];e.some(((t,e)=>t!==_[e]))&&(l.setOrientation(...e),_=e);const s=[o(t,u,6),o(t,u,7),o(t,u,8)];s.some(((t,e)=>t!==m[e]))&&(l.setPosition(...s),m=s);},p.connect(t);},v=t=>e=>{e!==_[t]&&(_[t]=e,l.setOrientation(..._));},y=t=>e=>{e!==m[t]&&(m[t]=e,l.setPosition(...m));},x=(e,n,o)=>{const r=s(h,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:n});r.connect(p,0,e),r.start(),Object.defineProperty(r.offset,"defaultValue",{get:()=>n});const l=t({context:c},d,r.offset,V,I);var u,f,_,m,v,y,x;return a(l,"value",(t=>()=>t.call(l)),(t=>e=>{try{t.call(l,e);}catch(t){if(9!==t.code)throw t}g(),d&&o(e);})),l.cancelAndHoldAtTime=(u=l.cancelAndHoldAtTime,d?()=>{throw i()}:(...t)=>{const e=u.apply(l,t);return g(),e}),l.cancelScheduledValues=(f=l.cancelScheduledValues,d?()=>{throw i()}:(...t)=>{const e=f.apply(l,t);return g(),e}),l.exponentialRampToValueAtTime=(_=l.exponentialRampToValueAtTime,d?()=>{throw i()}:(...t)=>{const e=_.apply(l,t);return g(),e}),l.linearRampToValueAtTime=(m=l.linearRampToValueAtTime,d?()=>{throw i()}:(...t)=>{const e=m.apply(l,t);return g(),e}),l.setTargetAtTime=(v=l.setTargetAtTime,d?()=>{throw i()}:(...t)=>{const e=v.apply(l,t);return g(),e}),l.setValueAtTime=(y=l.setValueAtTime,d?()=>{throw i()}:(...t)=>{const e=y.apply(l,t);return g(),e}),l.setValueCurveAtTime=(x=l.setValueCurveAtTime,d?()=>{throw i()}:(...t)=>{const e=x.apply(l,t);return g(),e}),l};return {forwardX:x(0,0,v(0)),forwardY:x(1,0,v(1)),forwardZ:x(2,-1,v(2)),positionX:x(6,0,y(0)),positionY:x(7,0,y(1)),positionZ:x(8,0,y(2)),upX:x(3,0,v(3)),upY:x(4,1,v(4)),upZ:x(5,0,v(5))}})():l;return {get forwardX(){return u},get forwardY(){return p},get forwardZ(){return d},get positionX(){return f},get positionY(){return _},get positionZ(){return m},get upX(){return g},get upY(){return v},get upZ(){return y}}})(Je,as,ds,Qt,Zt,ee,De,ne),Rs=new WeakMap,qs=((t,e,s,n,i,o)=>class extends s{constructor(s,o){super(s),this._nativeContext=s,u.set(this,s),n(s)&&i.set(s,new Set),this._destination=new t(this,o),this._listener=e(this,s),this._onstatechange=null;}get currentTime(){return this._nativeContext.currentTime}get destination(){return this._destination}get listener(){return this._listener}get onstatechange(){return this._onstatechange}set onstatechange(t){const e="function"==typeof t?o(this,t):null;this._nativeContext.onstatechange=e;const s=this._nativeContext.onstatechange;this._onstatechange=null!==s&&s===e?t:s;}get sampleRate(){return this._nativeContext.sampleRate}get state(){return this._nativeContext.state}})(es,Es,Me,De,Rs,ue),Fs=((t,e,s,n,i,o)=>(r,a)=>{const c=r.createOscillator();return qt(c,a),It(c,a,"detune"),It(c,a,"frequency"),void 0!==a.periodicWave?c.setPeriodicWave(a.periodicWave):Rt(c,a,"type"),e(s,(()=>s(r)))||Vt(c),e(n,(()=>n(r)))||o(c,r),e(i,(()=>i(r)))||Nt(c),t(r,c),c})(Qe,ge,oe,re,ae,le),Is=((t,e,s,n,i)=>()=>{const o=new WeakMap;let r=null,a=null,c=null;return {set periodicWave(t){r=t;},set start(t){a=t;},set stop(t){c=t;},render(h,l){const u=o.get(l);return void 0!==u?Promise.resolve(u):(async(h,l)=>{let u=s(h);const p=M(u,l);if(!p){const t={channelCount:u.channelCount,channelCountMode:u.channelCountMode,channelInterpretation:u.channelInterpretation,detune:u.detune.value,frequency:u.frequency.value,periodicWave:null===r?void 0:r,type:u.type};u=e(l,t),null!==a&&u.start(a),null!==c&&u.stop(c);}return o.set(l,u),p?(await t(l,h.detune,u.detune),await t(l,h.frequency,u.frequency)):(await n(l,h.detune,u.detune),await n(l,h.frequency,u.frequency)),await i(h,l,u),u})(h,l)}}})(Xe,Fs,tt,$e,Te),Vs=((t,e,s,n,i,o,r)=>class extends t{constructor(t,r){const a=i(t),c={...Yt,...r},h=s(a,c),l=o(a),u=l?n():null,p=t.sampleRate/2;super(t,false,h,u),this._detune=e(this,l,h.detune,153600,-153600),this._frequency=e(this,l,h.frequency,p,-p),this._nativeOscillatorNode=h,this._onended=null,this._oscillatorNodeRenderer=u,null!==this._oscillatorNodeRenderer&&void 0!==c.periodicWave&&(this._oscillatorNodeRenderer.periodicWave=c.periodicWave);}get detune(){return this._detune}get frequency(){return this._frequency}get onended(){return this._onended}set onended(t){const e="function"==typeof t?r(this,t):null;this._nativeOscillatorNode.onended=e;const s=this._nativeOscillatorNode.onended;this._onended=null!==s&&s===e?t:s;}get type(){return this._nativeOscillatorNode.type}set type(t){this._nativeOscillatorNode.type=t,null!==this._oscillatorNodeRenderer&&(this._oscillatorNodeRenderer.periodicWave=null);}setPeriodicWave(t){this._nativeOscillatorNode.setPeriodicWave(t),null!==this._oscillatorNodeRenderer&&(this._oscillatorNodeRenderer.periodicWave=t);}start(t=0){if(this._nativeOscillatorNode.start(t),null!==this._oscillatorNodeRenderer&&(this._oscillatorNodeRenderer.start=t),"closed"!==this.context.state){k(this);const t=()=>{this._nativeOscillatorNode.removeEventListener("ended",t),N(this)&&C(this);};this._nativeOscillatorNode.addEventListener("ended",t);}}stop(t=0){this._nativeOscillatorNode.stop(t),null!==this._oscillatorNodeRenderer&&(this._oscillatorNodeRenderer.stop=t);}})(Ve,Je,Fs,Is,ke,De,ue),Ns=(t=>(e,s)=>{const n=t(e,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:false,loopEnd:0,loopStart:0,playbackRate:1}),i=e.createBuffer(1,2,44100);return n.buffer=i,n.loop=true,n.connect(s),n.start(),()=>{n.stop(),n.disconnect(s);}})(Ye),Ps=((t,e,s,n,i)=>(o,{curve:r,oversample:a,...c})=>{const h=o.createWaveShaper(),l=o.createWaveShaper();qt(h,c),qt(l,c);const u=s(o,{...c,gain:1}),p=s(o,{...c,gain:-1}),d=s(o,{...c,gain:1}),f=s(o,{...c,gain:-1});let _=null,m=false,g=null;const v={get bufferSize(){},get channelCount(){return h.channelCount},set channelCount(t){u.channelCount=t,p.channelCount=t,h.channelCount=t,d.channelCount=t,l.channelCount=t,f.channelCount=t;},get channelCountMode(){return h.channelCountMode},set channelCountMode(t){u.channelCountMode=t,p.channelCountMode=t,h.channelCountMode=t,d.channelCountMode=t,l.channelCountMode=t,f.channelCountMode=t;},get channelInterpretation(){return h.channelInterpretation},set channelInterpretation(t){u.channelInterpretation=t,p.channelInterpretation=t,h.channelInterpretation=t,d.channelInterpretation=t,l.channelInterpretation=t,f.channelInterpretation=t;},get context(){return h.context},get curve(){return g},set curve(s){if(null!==s&&s.length<2)throw e();if(null===s)h.curve=s,l.curve=s;else {const t=s.length,e=new Float32Array(t+2-t%2),n=new Float32Array(t+2-t%2);e[0]=s[0],n[0]=-s[t-1];const i=Math.ceil((t+1)/2),o=(t+1)/2-1;for(let r=1;r<i;r+=1){const a=r/i*o,c=Math.floor(a),h=Math.ceil(a);e[r]=c===h?s[c]:(1-(a-c))*s[c]+(1-(h-a))*s[h],n[r]=c===h?-s[t-1-c]:-(1-(a-c))*s[t-1-c]-(1-(h-a))*s[t-1-h];}e[i]=t%2==1?s[i-1]:(s[i-2]+s[i-1])/2,h.curve=e,l.curve=n;}g=s,m&&(n(g)&&null===_?_=t(o,u):null!==_&&(_(),_=null));},get inputs(){return [u]},get numberOfInputs(){return h.numberOfInputs},get numberOfOutputs(){return h.numberOfOutputs},get oversample(){return h.oversample},set oversample(t){h.oversample=t,l.oversample=t;},addEventListener:(...t)=>u.addEventListener(t[0],t[1],t[2]),dispatchEvent:(...t)=>u.dispatchEvent(t[0]),removeEventListener:(...t)=>u.removeEventListener(t[0],t[1],t[2])};return null!==r&&(v.curve=r instanceof Float32Array?r:new Float32Array(r)),a!==v.oversample&&(v.oversample=a),i(zt(v,d),(()=>{u.connect(h).connect(d),u.connect(p).connect(l).connect(f).connect(d),m=true,n(g)&&(_=t(o,u));}),(()=>{u.disconnect(h),h.disconnect(d),u.disconnect(p),p.disconnect(l),l.disconnect(f),f.disconnect(d),m=false,null!==_&&(_(),_=null);}))})(Ns,At,Bt,se,os),js=((t,e,s,n,i,o,r)=>(a,c)=>{const h=a.createWaveShaper();if(null!==o&&"webkitAudioContext"===o.name&&void 0===a.createGain().gain.automationRate)return s(a,c);qt(h,c);const l=null===c.curve||c.curve instanceof Float32Array?c.curve:new Float32Array(c.curve);if(null!==l&&l.length<2)throw e();Rt(h,{curve:l},"curve"),Rt(h,c,"oversample");let u=null,p=false;return r(h,"curve",(t=>()=>t.call(h)),(e=>s=>(e.call(h,s),p&&(n(s)&&null===u?u=t(a,h):n(s)||null===u||(u(),u=null)),s))),i(h,(()=>{p=true,n(h.curve)&&(u=t(a,h));}),(()=>{p=false,null!==u&&(u(),u=null);}))})(Ns,At,Ps,se,os,Ee,ne),Ls=((t,e,s,n,i,o,r,a,c,h)=>(l,{coneInnerAngle:u,coneOuterAngle:p,coneOuterGain:d,distanceModel:f,maxDistance:_,orientationX:m,orientationY:g,orientationZ:v,panningModel:y,positionX:x,positionY:w,positionZ:b,refDistance:T,rolloffFactor:S,...k})=>{const A=l.createPanner();if(k.channelCount>2)throw r();if("max"===k.channelCountMode)throw r();qt(A,k);const C={channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"},D=s(l,{...C,channelInterpretation:"speakers",numberOfInputs:6}),O=n(l,{...k,gain:1}),M=n(l,{...C,gain:1}),E=n(l,{...C,gain:0}),R=n(l,{...C,gain:0}),q=n(l,{...C,gain:0}),F=n(l,{...C,gain:0}),I=n(l,{...C,gain:0}),V=i(l,256,6,1),N=o(l,{...C,curve:new Float32Array([1,1]),oversample:"none"});let P=[m,g,v],j=[x,w,b];const L=new Float32Array(1);V.onaudioprocess=({inputBuffer:t})=>{const e=[c(t,L,0),c(t,L,1),c(t,L,2)];e.some(((t,e)=>t!==P[e]))&&(A.setOrientation(...e),P=e);const s=[c(t,L,3),c(t,L,4),c(t,L,5)];s.some(((t,e)=>t!==j[e]))&&(A.setPosition(...s),j=s);},Object.defineProperty(E.gain,"defaultValue",{get:()=>0}),Object.defineProperty(R.gain,"defaultValue",{get:()=>0}),Object.defineProperty(q.gain,"defaultValue",{get:()=>0}),Object.defineProperty(F.gain,"defaultValue",{get:()=>0}),Object.defineProperty(I.gain,"defaultValue",{get:()=>0});const z={get bufferSize(){},get channelCount(){return A.channelCount},set channelCount(t){if(t>2)throw r();O.channelCount=t,A.channelCount=t;},get channelCountMode(){return A.channelCountMode},set channelCountMode(t){if("max"===t)throw r();O.channelCountMode=t,A.channelCountMode=t;},get channelInterpretation(){return A.channelInterpretation},set channelInterpretation(t){O.channelInterpretation=t,A.channelInterpretation=t;},get coneInnerAngle(){return A.coneInnerAngle},set coneInnerAngle(t){A.coneInnerAngle=t;},get coneOuterAngle(){return A.coneOuterAngle},set coneOuterAngle(t){A.coneOuterAngle=t;},get coneOuterGain(){return A.coneOuterGain},set coneOuterGain(t){if(t<0||t>1)throw e();A.coneOuterGain=t;},get context(){return A.context},get distanceModel(){return A.distanceModel},set distanceModel(t){A.distanceModel=t;},get inputs(){return [O]},get maxDistance(){return A.maxDistance},set maxDistance(t){if(t<0)throw new RangeError;A.maxDistance=t;},get numberOfInputs(){return A.numberOfInputs},get numberOfOutputs(){return A.numberOfOutputs},get orientationX(){return M.gain},get orientationY(){return E.gain},get orientationZ(){return R.gain},get panningModel(){return A.panningModel},set panningModel(t){A.panningModel=t;},get positionX(){return q.gain},get positionY(){return F.gain},get positionZ(){return I.gain},get refDistance(){return A.refDistance},set refDistance(t){if(t<0)throw new RangeError;A.refDistance=t;},get rolloffFactor(){return A.rolloffFactor},set rolloffFactor(t){if(t<0)throw new RangeError;A.rolloffFactor=t;},addEventListener:(...t)=>O.addEventListener(t[0],t[1],t[2]),dispatchEvent:(...t)=>O.dispatchEvent(t[0]),removeEventListener:(...t)=>O.removeEventListener(t[0],t[1],t[2])};return u!==z.coneInnerAngle&&(z.coneInnerAngle=u),p!==z.coneOuterAngle&&(z.coneOuterAngle=p),d!==z.coneOuterGain&&(z.coneOuterGain=d),f!==z.distanceModel&&(z.distanceModel=f),_!==z.maxDistance&&(z.maxDistance=_),m!==z.orientationX.value&&(z.orientationX.value=m),g!==z.orientationY.value&&(z.orientationY.value=g),v!==z.orientationZ.value&&(z.orientationZ.value=v),y!==z.panningModel&&(z.panningModel=y),x!==z.positionX.value&&(z.positionX.value=x),w!==z.positionY.value&&(z.positionY.value=w),b!==z.positionZ.value&&(z.positionZ.value=b),T!==z.refDistance&&(z.refDistance=T),S!==z.rolloffFactor&&(z.rolloffFactor=S),1===P[0]&&0===P[1]&&0===P[2]||A.setOrientation(...P),0===j[0]&&0===j[1]&&0===j[2]||A.setPosition(...j),h(zt(z,A),(()=>{O.connect(A),t(O,N,0,0),N.connect(M).connect(D,0,0),N.connect(E).connect(D,0,1),N.connect(R).connect(D,0,2),N.connect(q).connect(D,0,3),N.connect(F).connect(D,0,4),N.connect(I).connect(D,0,5),D.connect(V).connect(l.destination);}),(()=>{O.disconnect(A),a(O,N,0,0),N.disconnect(M),M.disconnect(D),N.disconnect(E),E.disconnect(D),N.disconnect(R),R.disconnect(D),N.disconnect(q),q.disconnect(D),N.disconnect(F),F.disconnect(D),N.disconnect(I),I.disconnect(D),D.disconnect(V),V.disconnect(l.destination);}))})(Y,At,as,Bt,Qt,js,Zt,K,ee,os),zs=(t=>(e,s)=>{const n=e.createPanner();return void 0===n.orientationX?t(e,s):(qt(n,s),It(n,s,"orientationX"),It(n,s,"orientationY"),It(n,s,"orientationZ"),It(n,s,"positionX"),It(n,s,"positionY"),It(n,s,"positionZ"),Rt(n,s,"coneInnerAngle"),Rt(n,s,"coneOuterAngle"),Rt(n,s,"coneOuterGain"),Rt(n,s,"distanceModel"),Rt(n,s,"maxDistance"),Rt(n,s,"panningModel"),Rt(n,s,"refDistance"),Rt(n,s,"rolloffFactor"),n)})(Ls),Ws=((t,e,s,n,i,o,r,a,c,h)=>()=>{const l=new WeakMap;let u=null;return {render(p,d){const f=l.get(d);return void 0!==f?Promise.resolve(f):(async(p,d)=>{let f=null,_=o(p);const m={channelCount:_.channelCount,channelCountMode:_.channelCountMode,channelInterpretation:_.channelInterpretation},g={...m,coneInnerAngle:_.coneInnerAngle,coneOuterAngle:_.coneOuterAngle,coneOuterGain:_.coneOuterGain,distanceModel:_.distanceModel,maxDistance:_.maxDistance,panningModel:_.panningModel,refDistance:_.refDistance,rolloffFactor:_.rolloffFactor},v=M(_,d);if("bufferSize"in _)f=n(d,{...m,gain:1});else if(!v){const t={...g,orientationX:_.orientationX.value,orientationY:_.orientationY.value,orientationZ:_.orientationZ.value,positionX:_.positionX.value,positionY:_.positionY.value,positionZ:_.positionZ.value};_=i(d,t);}if(l.set(d,null===f?_:f),null!==f){if(null===u){if(null===r)throw new Error("Missing the native OfflineAudioContext constructor.");const t=new r(6,p.context.length,d.sampleRate),n=e(t,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:6});n.connect(t.destination),u=(async()=>{const e=await Promise.all([p.orientationX,p.orientationY,p.orientationZ,p.positionX,p.positionY,p.positionZ].map((async(e,n)=>{const i=s(t,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:0===n?1:0});return await a(t,e,i.offset),i})));for(let t=0;t<6;t+=1)e[t].connect(n,0,t),e[t].start(0);return h(t)})();}const t=await u,o=n(d,{...m,gain:1});await c(p,d,o);const l=[];for(let e=0;e<t.numberOfChannels;e+=1)l.push(t.getChannelData(e));let _=[l[0][0],l[1][0],l[2][0]],v=[l[3][0],l[4][0],l[5][0]],y=n(d,{...m,gain:1}),x=i(d,{...g,orientationX:_[0],orientationY:_[1],orientationZ:_[2],positionX:v[0],positionY:v[1],positionZ:v[2]});o.connect(y).connect(x.inputs[0]),x.connect(f);for(let e=128;e<t.length;e+=128){const t=[l[0][e],l[1][e],l[2][e]],s=[l[3][e],l[4][e],l[5][e]];if(t.some(((t,e)=>t!==_[e]))||s.some(((t,e)=>t!==v[e]))){_=t,v=s;const r=e/d.sampleRate;y.gain.setValueAtTime(0,r),y=n(d,{...m,gain:0}),x=i(d,{...g,orientationX:_[0],orientationY:_[1],orientationZ:_[2],positionX:v[0],positionY:v[1],positionZ:v[2]}),y.gain.setValueAtTime(1,r),o.connect(y).connect(x.inputs[0]),x.connect(f);}}return f}return v?(await t(d,p.orientationX,_.orientationX),await t(d,p.orientationY,_.orientationY),await t(d,p.orientationZ,_.orientationZ),await t(d,p.positionX,_.positionX),await t(d,p.positionY,_.positionY),await t(d,p.positionZ,_.positionZ)):(await a(d,p.orientationX,_.orientationX),await a(d,p.orientationY,_.orientationY),await a(d,p.orientationZ,_.orientationZ),await a(d,p.positionX,_.positionX),await a(d,p.positionY,_.positionY),await a(d,p.positionZ,_.positionZ)),X(_)?await c(p,d,_.inputs[0]):await c(p,d,_),_})(p,d)}}})(Xe,as,ds,Bt,zs,tt,Ce,$e,Te,Cs),Bs=((t,e,s,n,i,o,r)=>class extends t{constructor(t,a){const c=i(t),h={...$t,...a},l=s(c,h),u=o(c);super(t,false,l,u?n():null),this._nativePannerNode=l,this._orientationX=e(this,u,l.orientationX,V,I),this._orientationY=e(this,u,l.orientationY,V,I),this._orientationZ=e(this,u,l.orientationZ,V,I),this._positionX=e(this,u,l.positionX,V,I),this._positionY=e(this,u,l.positionY,V,I),this._positionZ=e(this,u,l.positionZ,V,I),r(this,1);}get coneInnerAngle(){return this._nativePannerNode.coneInnerAngle}set coneInnerAngle(t){this._nativePannerNode.coneInnerAngle=t;}get coneOuterAngle(){return this._nativePannerNode.coneOuterAngle}set coneOuterAngle(t){this._nativePannerNode.coneOuterAngle=t;}get coneOuterGain(){return this._nativePannerNode.coneOuterGain}set coneOuterGain(t){this._nativePannerNode.coneOuterGain=t;}get distanceModel(){return this._nativePannerNode.distanceModel}set distanceModel(t){this._nativePannerNode.distanceModel=t;}get maxDistance(){return this._nativePannerNode.maxDistance}set maxDistance(t){this._nativePannerNode.maxDistance=t;}get orientationX(){return this._orientationX}get orientationY(){return this._orientationY}get orientationZ(){return this._orientationZ}get panningModel(){return this._nativePannerNode.panningModel}set panningModel(t){this._nativePannerNode.panningModel=t;}get positionX(){return this._positionX}get positionY(){return this._positionY}get positionZ(){return this._positionZ}get refDistance(){return this._nativePannerNode.refDistance}set refDistance(t){this._nativePannerNode.refDistance=t;}get rolloffFactor(){return this._nativePannerNode.rolloffFactor}set rolloffFactor(t){this._nativePannerNode.rolloffFactor=t;}})(Ve,Je,zs,Ws,ke,De,ns),Us=(t=>(e,{disableNormalization:s,imag:n,real:i})=>{const o=n instanceof Float32Array?n:new Float32Array(n),r=i instanceof Float32Array?i:new Float32Array(i),a=e.createPeriodicWave(r,o,{disableNormalization:s});if(Array.from(n).length<2)throw t();return a})(R),Gs=((t,e,s,n)=>class n{constructor(n,i){const o=e(n),r=(t=>{const{imag:e,real:s}=t;return void 0===e?void 0===s?{...t,imag:[0,0],real:[0,0]}:{...t,imag:Array.from(s,(()=>0)),real:s}:void 0===s?{...t,imag:e,real:Array.from(e,(()=>0))}:{...t,imag:e,real:s}})({...Ht,...i}),a=t(o,r);return s.add(a),a}static[Symbol.hasInstance](t){return null!==t&&"object"==typeof t&&Object.getPrototypeOf(t)===n.prototype||s.has(t)}})(Us,ke,new WeakSet),Qs=((t,e,s,n,i,o)=>{const r=16385,a=new Float32Array([1,1]),c=Math.PI/2,h={channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"},l={...h,oversample:"none"},u=(t,o,u,p,d)=>{if(1===o)return ((t,e,i,o)=>{const u=new Float32Array(r),p=new Float32Array(r);for(let t=0;t<r;t+=1){const e=t/16384*c;u[t]=Math.cos(e),p[t]=Math.sin(e);}const d=s(t,{...h,gain:0}),f=n(t,{...l,curve:u}),_=n(t,{...l,curve:a}),m=s(t,{...h,gain:0}),g=n(t,{...l,curve:p});return {connectGraph(){e.connect(d),e.connect(void 0===_.inputs?_:_.inputs[0]),e.connect(m),_.connect(i),i.connect(void 0===f.inputs?f:f.inputs[0]),i.connect(void 0===g.inputs?g:g.inputs[0]),f.connect(d.gain),g.connect(m.gain),d.connect(o,0,0),m.connect(o,0,1);},disconnectGraph(){e.disconnect(d),e.disconnect(void 0===_.inputs?_:_.inputs[0]),e.disconnect(m),_.disconnect(i),i.disconnect(void 0===f.inputs?f:f.inputs[0]),i.disconnect(void 0===g.inputs?g:g.inputs[0]),f.disconnect(d.gain),g.disconnect(m.gain),d.disconnect(o,0,0),m.disconnect(o,0,1);}}})(t,u,p,d);if(2===o)return ((t,i,o,u)=>{const p=new Float32Array(r),d=new Float32Array(r),f=new Float32Array(r),_=new Float32Array(r),m=Math.floor(8192.5);for(let t=0;t<r;t+=1)if(t>m){const e=(t-m)/(16384-m)*c;p[t]=Math.cos(e),d[t]=Math.sin(e),f[t]=0,_[t]=1;}else {const e=t/(16384-m)*c;p[t]=1,d[t]=0,f[t]=Math.cos(e),_[t]=Math.sin(e);}const g=e(t,{channelCount:2,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:2}),v=s(t,{...h,gain:0}),y=n(t,{...l,curve:p}),x=s(t,{...h,gain:0}),w=n(t,{...l,curve:d}),b=n(t,{...l,curve:a}),T=s(t,{...h,gain:0}),S=n(t,{...l,curve:f}),k=s(t,{...h,gain:0}),A=n(t,{...l,curve:_});return {connectGraph(){i.connect(g),i.connect(void 0===b.inputs?b:b.inputs[0]),g.connect(v,0),g.connect(x,0),g.connect(T,1),g.connect(k,1),b.connect(o),o.connect(void 0===y.inputs?y:y.inputs[0]),o.connect(void 0===w.inputs?w:w.inputs[0]),o.connect(void 0===S.inputs?S:S.inputs[0]),o.connect(void 0===A.inputs?A:A.inputs[0]),y.connect(v.gain),w.connect(x.gain),S.connect(T.gain),A.connect(k.gain),v.connect(u,0,0),T.connect(u,0,0),x.connect(u,0,1),k.connect(u,0,1);},disconnectGraph(){i.disconnect(g),i.disconnect(void 0===b.inputs?b:b.inputs[0]),g.disconnect(v,0),g.disconnect(x,0),g.disconnect(T,1),g.disconnect(k,1),b.disconnect(o),o.disconnect(void 0===y.inputs?y:y.inputs[0]),o.disconnect(void 0===w.inputs?w:w.inputs[0]),o.disconnect(void 0===S.inputs?S:S.inputs[0]),o.disconnect(void 0===A.inputs?A:A.inputs[0]),y.disconnect(v.gain),w.disconnect(x.gain),S.disconnect(T.gain),A.disconnect(k.gain),v.disconnect(u,0,0),T.disconnect(u,0,0),x.disconnect(u,0,1),k.disconnect(u,0,1);}}})(t,u,p,d);throw i()};return (e,{channelCount:n,channelCountMode:r,pan:a,...c})=>{if("max"===r)throw i();const h=t(e,{...c,channelCount:1,channelCountMode:r,numberOfInputs:2}),l=s(e,{...c,channelCount:n,channelCountMode:r,gain:1}),p=s(e,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:a});let{connectGraph:d,disconnectGraph:f}=u(e,n,l,p,h);Object.defineProperty(p.gain,"defaultValue",{get:()=>0}),Object.defineProperty(p.gain,"maxValue",{get:()=>1}),Object.defineProperty(p.gain,"minValue",{get:()=>-1});const _={get bufferSize(){},get channelCount(){return l.channelCount},set channelCount(t){l.channelCount!==t&&(m&&f(),({connectGraph:d,disconnectGraph:f}=u(e,t,l,p,h)),m&&d()),l.channelCount=t;},get channelCountMode(){return l.channelCountMode},set channelCountMode(t){if("clamped-max"===t||"max"===t)throw i();l.channelCountMode=t;},get channelInterpretation(){return l.channelInterpretation},set channelInterpretation(t){l.channelInterpretation=t;},get context(){return l.context},get inputs(){return [l]},get numberOfInputs(){return l.numberOfInputs},get numberOfOutputs(){return l.numberOfOutputs},get pan(){return p.gain},addEventListener:(...t)=>l.addEventListener(t[0],t[1],t[2]),dispatchEvent:(...t)=>l.dispatchEvent(t[0]),removeEventListener:(...t)=>l.removeEventListener(t[0],t[1],t[2])};let m=false;return o(zt(_,h),(()=>{d(),m=true;}),(()=>{f(),m=false;}))}})(as,Lt,Bt,js,Zt,os),Zs=((t,e)=>(s,n)=>{const i=n.channelCountMode;if("clamped-max"===i)throw e();if(void 0===s.createStereoPanner)return t(s,n);const o=s.createStereoPanner();return qt(o,n),It(o,n,"pan"),Object.defineProperty(o,"channelCountMode",{get:()=>i,set:t=>{if(t!==i)throw e()}}),o})(Qs,Zt),Xs=((t,e,s,n,i)=>()=>{const o=new WeakMap;return {render(r,a){const c=o.get(a);return void 0!==c?Promise.resolve(c):(async(r,a)=>{let c=s(r);const h=M(c,a);if(!h){const t={channelCount:c.channelCount,channelCountMode:c.channelCountMode,channelInterpretation:c.channelInterpretation,pan:c.pan.value};c=e(a,t);}return o.set(a,c),h?await t(a,r.pan,c.pan):await n(a,r.pan,c.pan),X(c)?await i(r,a,c.inputs[0]):await i(r,a,c),c})(r,a)}}})(Xe,Zs,tt,$e,Te),Ys=((t,e,s,n,i,o)=>class extends t{constructor(t,r){const a=i(t),c={...Jt,...r},h=s(a,c),l=o(a);super(t,false,h,l?n():null),this._pan=e(this,l,h.pan);}get pan(){return this._pan}})(Ve,Je,Zs,Xs,ke,De),$s=((t,e,s)=>()=>{const n=new WeakMap;return {render(i,o){const r=n.get(o);return void 0!==r?Promise.resolve(r):(async(i,o)=>{let r=e(i);if(!M(r,o)){const e={channelCount:r.channelCount,channelCountMode:r.channelCountMode,channelInterpretation:r.channelInterpretation,curve:r.curve,oversample:r.oversample};r=t(o,e);}return n.set(o,r),X(r)?await s(i,o,r.inputs[0]):await s(i,o,r),r})(i,o)}}})(js,tt,Te),Hs=((t,e,s,n,i,o,r)=>class extends t{constructor(t,e){const a=i(t),c={...te,...e},h=s(a,c);super(t,true,h,o(a)?n():null),this._isCurveNullified=false,this._nativeWaveShaperNode=h,r(this,1);}get curve(){return this._isCurveNullified?null:this._nativeWaveShaperNode.curve}set curve(t){if(null===t)this._isCurveNullified=true,this._nativeWaveShaperNode.curve=new Float32Array([0,0]);else {if(t.length<2)throw e();this._isCurveNullified=false,this._nativeWaveShaperNode.curve=t;}}get oversample(){return this._nativeWaveShaperNode.oversample}set oversample(t){this._nativeWaveShaperNode.oversample=t;}})(Ve,At,js,$s,ke,De,ns),Js=(t=>null!==t&&t.isSecureContext)(xe),Ks=(t=>(e,s,n)=>{Object.defineProperties(t,{currentFrame:{configurable:true,get:()=>Math.round(e*s)},currentTime:{configurable:true,get:()=>e}});try{return n()}finally{null!==t&&(delete t.currentFrame,delete t.currentTime);}})(xe),tn=new WeakMap,en=((t,e)=>s=>{let n=t.get(s);if(void 0!==n)return n;if(null===e)throw new Error("Missing the native OfflineAudioContext constructor.");return n=new e(1,1,44100),t.set(s,n),n})(tn,Ce),sn=Js?((t,e,s,n,i,o,r,a,c,h,l,u,p)=>{let d=0;return (_,m,g={credentials:"omit"})=>{const w=l.get(_);if(void 0!==w&&w.has(m))return Promise.resolve();const b=h.get(_);if(void 0!==b){const t=b.get(m);if(void 0!==t)return t}const T=o(_),S=void 0===T.audioWorklet?i(m).then((([t,e])=>{const[n,i]=v(t,e);return s(`${n};((a,b)=>{(a[b]=a[b]||[]).push((AudioWorkletProcessor,global,registerProcessor,sampleRate,self,window)=>{${i}\n})})(window,'_AWGS')`)})).then((()=>{const t=p._AWGS.pop();if(void 0===t)throw new SyntaxError;n(T.currentTime,T.sampleRate,(()=>t(class{},void 0,((t,s)=>{if(""===t.trim())throw e();const n=f.get(T);if(void 0!==n){if(n.has(t))throw e();x(s),y(s.parameterDescriptors),n.set(t,s);}else x(s),y(s.parameterDescriptors),f.set(T,new Map([[t,s]]));}),T.sampleRate,void 0,void 0)));})):Promise.all([i(m),Promise.resolve(t(u,u))]).then((([[t,e],s])=>{const n=d+1;d=n;const[i,o]=v(t,e),h=new Blob([`${i};((AudioWorkletProcessor,registerProcessor)=>{${o}\n})(${s?"AudioWorkletProcessor":"class extends AudioWorkletProcessor {__b=new WeakSet();constructor(){super();(p=>p.postMessage=(q=>(m,t)=>q.call(p,m,t?t.filter(u=>!this.__b.has(u)):t))(p.postMessage))(this.port)}}"},(n,p)=>registerProcessor(n,class extends p{${s?"":"__c = (a) => a.forEach(e=>this.__b.add(e.buffer));"}process(i,o,p){${s?"":"i.forEach(this.__c);o.forEach(this.__c);this.__c(Object.values(p));"}return super.process(i.map(j=>j.some(k=>k.length===0)?[]:j),o,p)}}));registerProcessor('__sac${n}',class extends AudioWorkletProcessor{process(){return !1}})`],{type:"application/javascript; charset=utf-8"}),l=URL.createObjectURL(h);return T.audioWorklet.addModule(l,g).then((()=>{if(a(T))return T;const t=r(T);return t.audioWorklet.addModule(l,g).then((()=>t))})).then((t=>{if(null===c)throw new SyntaxError;try{new c(t,`__sac${n}`);}catch{throw new SyntaxError}})).finally((()=>URL.revokeObjectURL(l)))}));return void 0===b?h.set(_,new Map([[m,S]])):b.set(m,S),S.then((()=>{const t=l.get(_);void 0===t?l.set(_,new Set([m])):t.add(m);})).finally((()=>{const t=h.get(_);void 0!==t&&t.delete(m);})),S}})(ge,Zt,(t=>e=>new Promise(((s,n)=>{if(null===t)return void n(new SyntaxError);const i=t.document.head;if(null===i)n(new SyntaxError);else {const o=t.document.createElement("script"),r=new Blob([e],{type:"application/javascript"}),a=URL.createObjectURL(r),c=t.onerror,h=()=>{t.onerror=c,URL.revokeObjectURL(a);};t.onerror=(e,s,i,o,r)=>s===a||s===t.location.href&&1===i&&1===o?(h(),n(r),false):null!==c?c(e,s,i,o,r):void 0,o.onerror=()=>{h(),n(new SyntaxError);},o.onload=()=>{h(),s();},o.src=a,o.type="module",i.appendChild(o);}})))(xe),Ks,(async t=>{try{const e=await fetch(t);if(e.ok)return [await e.text(),e.url]}catch{}throw new DOMException("","AbortError")}),ke,en,De,Ie,new WeakMap,new WeakMap,((t,e)=>async()=>{if(null===t)return  true;if(null===e)return  false;const s=new Blob(['class A extends AudioWorkletProcessor{process(i){this.port.postMessage(i,[i[0][0].buffer])}}registerProcessor("a",A)'],{type:"application/javascript; charset=utf-8"}),n=new e(1,128,44100),i=URL.createObjectURL(s);let o=false,r=false;try{await n.audioWorklet.addModule(i);const e=new t(n,"a",{numberOfOutputs:0}),s=n.createOscillator();e.port.onmessage=()=>o=!0,e.onprocessorerror=()=>r=!0,s.connect(e),s.start(0),await n.startRendering(),await new Promise((t=>setTimeout(t)));}catch{}finally{URL.revokeObjectURL(i);}return o&&!r})(Ie,Ce),xe):void 0,nn=((t,e)=>s=>t(s)||e(s))(Re,De),on=((t,e,s,n,i,o,r,a,c,h,l)=>(s,n)=>{const u=r(s)?s:o(s);if(i.has(n)){const t=new DOMException("","DataCloneError");return Promise.reject(t)}try{i.add(n);}catch{}return e(c,(()=>c(u)))?u.decodeAudioData(n).then((s=>(wt(n).catch((()=>{})),e(a,(()=>a(s)))||l(s),t.add(s),s))):new Promise(((e,s)=>{const i=async()=>{try{await wt(n);}catch{}},o=t=>{s(t),i();};try{u.decodeAudioData(n,(s=>{"function"!=typeof s.copyFromChannel&&(h(s),q(s)),t.add(s),i().then((()=>e(s)));}),(t=>{o(null===t?new DOMException("","EncodingError"):t);}));}catch(t){o(t);}}))})(je,ge,0,0,new WeakSet,ke,nn,E,Et,Be,Ue),rn=((t,e,s,n,i,o,r,a,c,h,l,u,p,d,f,_,m,g,v,y)=>class extends f{constructor(e,s){super(e,s),this._nativeContext=e,this._audioWorklet=void 0===t?void 0:{addModule:(e,s)=>t(this,e,s)};}get audioWorklet(){return this._audioWorklet}createAnalyser(){return new e(this)}createBiquadFilter(){return new i(this)}createBuffer(t,e,n){return new s({length:e,numberOfChannels:t,sampleRate:n})}createBufferSource(){return new n(this)}createChannelMerger(t=6){return new o(this,{numberOfInputs:t})}createChannelSplitter(t=6){return new r(this,{numberOfOutputs:t})}createConstantSource(){return new a(this)}createConvolver(){return new c(this)}createDelay(t=1){return new l(this,{maxDelayTime:t})}createDynamicsCompressor(){return new u(this)}createGain(){return new p(this)}createIIRFilter(t,e){return new d(this,{feedback:e,feedforward:t})}createOscillator(){return new _(this)}createPanner(){return new m(this)}createPeriodicWave(t,e,s={disableNormalization:false}){return new g(this,{...s,imag:e,real:t})}createStereoPanner(){return new v(this)}createWaveShaper(){return new y(this)}decodeAudioData(t,e,s){return h(this._nativeContext,t).then((t=>("function"==typeof e&&e(t),t)),(t=>{throw "function"==typeof s&&s(t),t}))}})(sn,Pe,Ge,ts,is,hs,us,_s,vs,on,xs,Ts,ks,Ms,qs,Vs,Bs,Gs,Ys,Hs),an=((t,e,s,n)=>class extends t{constructor(t,e){const i=s(t),o=((t,e)=>t.createMediaElementSource(e.mediaElement))(i,e);if(n(i))throw TypeError();super(t,true,o,null),this._nativeMediaElementAudioSourceNode=o;}get mediaElement(){return this._nativeMediaElementAudioSourceNode.mediaElement}})(Ve,0,ke,De),cn=((t,e,s,n)=>class extends t{constructor(t,e){const i=s(t);if(n(i))throw new TypeError;const o=((t,e)=>{const s=t.createMediaStreamDestination();return qt(s,e),1===s.numberOfOutputs&&Object.defineProperty(s,"numberOfOutputs",{get:()=>0}),s})(i,{...Mt,...e});super(t,false,o,null),this._nativeMediaStreamAudioDestinationNode=o;}get stream(){return this._nativeMediaStreamAudioDestinationNode.stream}})(Ve,0,ke,De),hn=((t,e,s,n)=>class extends t{constructor(t,e){const i=s(t),o=((t,{mediaStream:e})=>{const s=e.getAudioTracks();s.sort(((t,e)=>t.id<e.id?-1:t.id>e.id?1:0));const n=s.slice(0,1),i=t.createMediaStreamSource(new MediaStream(n));return Object.defineProperty(i,"mediaStream",{value:e}),i})(i,e);if(n(i))throw new TypeError;super(t,true,o,null),this._nativeMediaStreamAudioSourceNode=o;}get mediaStream(){return this._nativeMediaStreamAudioSourceNode.mediaStream}})(Ve,0,ke,De),ln=((t,e)=>(s,{mediaStreamTrack:n})=>{if("function"==typeof s.createMediaStreamTrackSource)return s.createMediaStreamTrackSource(n);const i=new MediaStream([n]),o=s.createMediaStreamSource(i);if("audio"!==n.kind)throw t();if(e(s))throw new TypeError;return o})(At,De),un=((t,e,s)=>class extends t{constructor(t,n){const i=s(t);super(t,true,e(i,n),null);}})(Ve,ln,ke),pn=((t,e,s,n,i,o,r,a,c)=>class extends t{constructor(t={}){if(null===c)throw new Error("Missing the native AudioContext constructor.");let e;try{e=new c(t);}catch(t){if(12===t.code&&"sampleRate is not in range"===t.message)throw s();throw t}if(null===e)throw n();if(!(t=>void 0===t||"number"==typeof t||"string"==typeof t&&("balanced"===t||"interactive"===t||"playback"===t))(t.latencyHint))throw new TypeError(`The provided value '${t.latencyHint}' is not a valid enum value of type AudioContextLatencyCategory.`);if(void 0!==t.sampleRate&&e.sampleRate!==t.sampleRate)throw s();super(e,2);const{latencyHint:i}=t,{sampleRate:o}=e;if(this._baseLatency="number"==typeof e.baseLatency?e.baseLatency:"balanced"===i?512/o:"interactive"===i||void 0===i?256/o:"playback"===i?1024/o:128*Math.max(2,Math.min(128,Math.round(i*o/128)))/o,this._nativeAudioContext=e,"webkitAudioContext"===c.name?(this._nativeGainNode=e.createGain(),this._nativeOscillatorNode=e.createOscillator(),this._nativeGainNode.gain.value=1e-37,this._nativeOscillatorNode.connect(this._nativeGainNode).connect(e.destination),this._nativeOscillatorNode.start()):(this._nativeGainNode=null,this._nativeOscillatorNode=null),this._state=null,"running"===e.state){this._state="suspended";const t=()=>{"suspended"===this._state&&(this._state=null),e.removeEventListener("statechange",t);};e.addEventListener("statechange",t);}}get baseLatency(){return this._baseLatency}get state(){return null!==this._state?this._state:this._nativeAudioContext.state}close(){return "closed"===this.state?this._nativeAudioContext.close().then((()=>{throw e()})):("suspended"===this._state&&(this._state=null),this._nativeAudioContext.close().then((()=>{null!==this._nativeGainNode&&null!==this._nativeOscillatorNode&&(this._nativeOscillatorNode.stop(),this._nativeGainNode.disconnect(),this._nativeOscillatorNode.disconnect()),W(this);})))}createMediaElementSource(t){return new i(this,{mediaElement:t})}createMediaStreamDestination(){return new o(this)}createMediaStreamSource(t){return new r(this,{mediaStream:t})}createMediaStreamTrackSource(t){return new a(this,{mediaStreamTrack:t})}resume(){return "suspended"===this._state?new Promise(((t,e)=>{const s=()=>{this._nativeAudioContext.removeEventListener("statechange",s),"running"===this._nativeAudioContext.state?t():this.resume().then(t,e);};this._nativeAudioContext.addEventListener("statechange",s);})):this._nativeAudioContext.resume().catch((t=>{if(void 0===t||15===t.code)throw e();throw t}))}suspend(){return this._nativeAudioContext.suspend().catch((t=>{if(void 0===t)throw e();throw t}))}})(rn,At,Zt,Kt,an,cn,hn,un,Ee),dn=(t=>e=>{const s=t.get(e);if(void 0===s)throw new Error("The context has no set of AudioWorkletNodes.");return s})(Rs),fn=(t=>(e,s)=>{t(e).add(s);})(dn),_n=(t=>(e,s,n=0,i=0)=>{const o=e[n];if(void 0===o)throw t();return rt(s)?o.connect(s,0,i):o.connect(s,0)})(R),mn=(t=>(e,s)=>{t(e).delete(s);})(dn),gn=(t=>(e,s,n,i=0)=>void 0===s?e.forEach((t=>t.disconnect())):"number"==typeof s?Tt(t,e,s).disconnect():rt(s)?void 0===n?e.forEach((t=>t.disconnect(s))):void 0===i?Tt(t,e,n).disconnect(s,0):Tt(t,e,n).disconnect(s,0,i):void 0===n?e.forEach((t=>t.disconnect(s))):Tt(t,e,n).disconnect(s,0))(R),vn=new WeakMap,yn=((t,e)=>s=>e(t,s))(vn,w),xn=((t,e,s,n,i,o,r,a,c,h,l,u,p)=>(d,f,m,g)=>{if(0===g.numberOfInputs&&0===g.numberOfOutputs)throw c();const v=Array.isArray(g.outputChannelCount)?g.outputChannelCount:Array.from(g.outputChannelCount);if(v.some((t=>t<1)))throw c();if(v.length!==g.numberOfOutputs)throw e();if("explicit"!==g.channelCountMode)throw c();const y=g.channelCount*g.numberOfInputs,x=v.reduce(((t,e)=>t+e),0),w=void 0===m.parameterDescriptors?0:m.parameterDescriptors.length;if(y+w>6||x>6)throw c();const b=new MessageChannel,T=[],S=[];for(let t=0;t<g.numberOfInputs;t+=1)T.push(r(d,{channelCount:g.channelCount,channelCountMode:g.channelCountMode,channelInterpretation:g.channelInterpretation,gain:1})),S.push(i(d,{channelCount:g.channelCount,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:g.channelCount}));const k=[];if(void 0!==m.parameterDescriptors)for(const{defaultValue:t,maxValue:e,minValue:s,name:n}of m.parameterDescriptors){const i=o(d,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:void 0!==g.parameterData[n]?g.parameterData[n]:void 0===t?0:t});Object.defineProperties(i.offset,{defaultValue:{get:()=>void 0===t?0:t},maxValue:{get:()=>void 0===e?V:e},minValue:{get:()=>void 0===s?I:s}}),k.push(i);}const A=n(d,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:Math.max(1,y+w)}),C=Pt(f,d.sampleRate),D=a(d,C,y+w,Math.max(1,x)),O=i(d,{channelCount:Math.max(1,x),channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:Math.max(1,x)}),M=[];for(let t=0;t<g.numberOfOutputs;t+=1)M.push(n(d,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:v[t]}));for(let t=0;t<g.numberOfInputs;t+=1){T[t].connect(S[t]);for(let e=0;e<g.channelCount;e+=1)S[t].connect(A,e,t*g.channelCount+e);}const E=new lt(void 0===m.parameterDescriptors?[]:m.parameterDescriptors.map((({name:t},e)=>{const s=k[e];return s.connect(A,0,y+e),s.start(0),[t,s.offset]})));A.connect(D);let R=g.channelInterpretation,q=null;const F=0===g.numberOfOutputs?[D]:M,N={get bufferSize(){return C},get channelCount(){return g.channelCount},set channelCount(t){throw s()},get channelCountMode(){return g.channelCountMode},set channelCountMode(t){throw s()},get channelInterpretation(){return R},set channelInterpretation(t){for(const e of T)e.channelInterpretation=t;R=t;},get context(){return D.context},get inputs(){return T},get numberOfInputs(){return g.numberOfInputs},get numberOfOutputs(){return g.numberOfOutputs},get onprocessorerror(){return q},set onprocessorerror(t){"function"==typeof q&&N.removeEventListener("processorerror",q),q="function"==typeof t?t:null,"function"==typeof q&&N.addEventListener("processorerror",q);},get parameters(){return E},get port(){return b.port2},addEventListener:(...t)=>D.addEventListener(t[0],t[1],t[2]),connect:t.bind(null,F),disconnect:h.bind(null,F),dispatchEvent:(...t)=>D.dispatchEvent(t[0]),removeEventListener:(...t)=>D.removeEventListener(t[0],t[1],t[2])},P=new Map;var j,L;b.port1.addEventListener=(j=b.port1.addEventListener,(...t)=>{if("message"===t[0]){const e="function"==typeof t[1]?t[1]:"object"==typeof t[1]&&null!==t[1]&&"function"==typeof t[1].handleEvent?t[1].handleEvent:null;if(null!==e){const s=P.get(t[1]);void 0!==s?t[1]=s:(t[1]=t=>{l(d.currentTime,d.sampleRate,(()=>e(t)));},P.set(e,t[1]));}}return j.call(b.port1,t[0],t[1],t[2])}),b.port1.removeEventListener=(L=b.port1.removeEventListener,(...t)=>{if("message"===t[0]){const e=P.get(t[1]);void 0!==e&&(P.delete(t[1]),t[1]=e);}return L.call(b.port1,t[0],t[1],t[2])});let z=null;Object.defineProperty(b.port1,"onmessage",{get:()=>z,set:t=>{"function"==typeof z&&b.port1.removeEventListener("message",z),z="function"==typeof t?t:null,"function"==typeof z&&(b.port1.addEventListener("message",z),b.port1.start());}}),m.prototype.port=b.port1;let W=null;const B=((t,e,s,n)=>{let i=_.get(t);void 0===i&&(i=new WeakMap,_.set(t,i));const o=(async(t,e)=>{const s=await(t=>new Promise(((e,s)=>{const{port1:n,port2:i}=new MessageChannel;n.onmessage=({data:t})=>{n.close(),i.close(),e(t);},n.onmessageerror=({data:t})=>{n.close(),i.close(),s(t);},i.postMessage(t);})))(e);return new t(s)})(s,n);return i.set(e,o),o})(d,N,m,g);B.then((t=>W=t));const U=ft(g.numberOfInputs,g.channelCount),G=ft(g.numberOfOutputs,v),Q=void 0===m.parameterDescriptors?[]:m.parameterDescriptors.reduce(((t,{name:e})=>({...t,[e]:new Float32Array(128)})),{});let Z=true;const X=()=>{g.numberOfOutputs>0&&D.disconnect(O);for(let t=0,e=0;t<g.numberOfOutputs;t+=1){const s=M[t];for(let n=0;n<v[t];n+=1)O.disconnect(s,e+n,n);e+=v[t];}},Y=new Map;D.onaudioprocess=({inputBuffer:t,outputBuffer:e})=>{if(null!==W){const s=u(N);for(let n=0;n<C;n+=128){for(let e=0;e<g.numberOfInputs;e+=1)for(let s=0;s<g.channelCount;s+=1)pt(t,U[e],s,s,n);void 0!==m.parameterDescriptors&&m.parameterDescriptors.forEach((({name:e},s)=>{pt(t,Q,e,y+s,n);}));for(let t=0;t<g.numberOfInputs;t+=1)for(let e=0;e<v[t];e+=1)0===G[t][e].byteLength&&(G[t][e]=new Float32Array(128));try{const t=U.map(((t,e)=>{if(s[e].size>0)return Y.set(e,C/128),t;const n=Y.get(e);return void 0===n?[]:(t.every((t=>t.every((t=>0===t))))&&(1===n?Y.delete(e):Y.set(e,n-1)),t)})),i=l(d.currentTime+n/d.sampleRate,d.sampleRate,(()=>W.process(t,G,Q)));Z=i;for(let t=0,s=0;t<g.numberOfOutputs;t+=1){for(let i=0;i<v[t];i+=1)dt(e,G[t],i,s+i,n);s+=v[t];}}catch(t){Z=false,N.dispatchEvent(new ErrorEvent("processorerror",{colno:t.colno,filename:t.filename,lineno:t.lineno,message:t.message}));}if(!Z){for(let t=0;t<g.numberOfInputs;t+=1){T[t].disconnect(S[t]);for(let e=0;e<g.channelCount;e+=1)S[n].disconnect(A,e,t*g.channelCount+e);}if(void 0!==m.parameterDescriptors){const t=m.parameterDescriptors.length;for(let e=0;e<t;e+=1){const t=k[e];t.disconnect(A,0,y+e),t.stop();}}A.disconnect(D),D.onaudioprocess=null,$?X():K();break}}}};let $=false;const H=r(d,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0}),J=()=>D.connect(H).connect(d.destination),K=()=>{D.disconnect(H),H.disconnect();};return J(),p(N,(()=>{if(Z){K(),g.numberOfOutputs>0&&D.connect(O);for(let t=0,e=0;t<g.numberOfOutputs;t+=1){const s=M[t];for(let n=0;n<v[t];n+=1)O.connect(s,e+n,n);e+=v[t];}}$=true;}),(()=>{Z&&(J(),X()),$=false;}))})(_n,R,At,as,Lt,ds,Bt,Qt,Zt,gn,Ks,yn,os),wn=((t,e,s,n,i)=>(o,r,a,c,h,l)=>{if(null!==a)try{const e=new a(o,c,l),n=new Map;let r=null;if(Object.defineProperties(e,{channelCount:{get:()=>l.channelCount,set:()=>{throw t()}},channelCountMode:{get:()=>"explicit",set:()=>{throw t()}},onprocessorerror:{get:()=>r,set:t=>{"function"==typeof r&&e.removeEventListener("processorerror",r),r="function"==typeof t?t:null,"function"==typeof r&&e.addEventListener("processorerror",r);}}}),e.addEventListener=(p=e.addEventListener,(...t)=>{if("processorerror"===t[0]){const e="function"==typeof t[1]?t[1]:"object"==typeof t[1]&&null!==t[1]&&"function"==typeof t[1].handleEvent?t[1].handleEvent:null;if(null!==e){const s=n.get(t[1]);void 0!==s?t[1]=s:(t[1]=s=>{"error"===s.type?(Object.defineProperties(s,{type:{value:"processorerror"}}),e(s)):e(new ErrorEvent(t[0],{...s}));},n.set(e,t[1]));}}return p.call(e,"error",t[1],t[2]),p.call(e,...t)}),e.removeEventListener=(u=e.removeEventListener,(...t)=>{if("processorerror"===t[0]){const e=n.get(t[1]);void 0!==e&&(n.delete(t[1]),t[1]=e);}return u.call(e,"error",t[1],t[2]),u.call(e,t[0],t[1],t[2])}),0!==l.numberOfOutputs){const t=s(o,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});return e.connect(t).connect(o.destination),i(e,(()=>t.disconnect()),(()=>t.connect(o.destination)))}return e}catch(t){if(11===t.code)throw n();throw t}var u,p;if(void 0===h)throw n();return (t=>{const{port1:e}=new MessageChannel;try{e.postMessage(t);}finally{e.close();}})(l),e(o,r,h,l)})(At,xn,Bt,Zt,os),bn=((t,e,s,n,i,o,r,a,c,h,l,u,p,d,f,_)=>(m,g,v)=>{const y=new WeakMap;let x=null;return {render(w,b){a(b,w);const T=y.get(b);return void 0!==T?Promise.resolve(T):(async(a,w)=>{let b=l(a),T=null;const S=M(b,w),k=Array.isArray(g.outputChannelCount)?g.outputChannelCount:Array.from(g.outputChannelCount);if(null===u){const t=k.reduce(((t,e)=>t+e),0),s=i(w,{channelCount:Math.max(1,t),channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:Math.max(1,t)}),o=[];for(let t=0;t<a.numberOfOutputs;t+=1)o.push(n(w,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:k[t]}));const h=r(w,{channelCount:g.channelCount,channelCountMode:g.channelCountMode,channelInterpretation:g.channelInterpretation,gain:1});h.connect=e.bind(null,o),h.disconnect=c.bind(null,o),T=[s,o,h];}else S||(b=new u(w,m));if(y.set(w,null===T?b:T[2]),null!==T){if(null===x){if(void 0===v)throw new Error("Missing the processor constructor.");if(null===p)throw new Error("Missing the native OfflineAudioContext constructor.");const t=a.channelCount*a.numberOfInputs,e=void 0===v.parameterDescriptors?0:v.parameterDescriptors.length,s=t+e,c=async()=>{const c=new p(s,128*Math.ceil(a.context.length/128),w.sampleRate),h=[],l=[];for(let t=0;t<g.numberOfInputs;t+=1)h.push(r(c,{channelCount:g.channelCount,channelCountMode:g.channelCountMode,channelInterpretation:g.channelInterpretation,gain:1})),l.push(i(c,{channelCount:g.channelCount,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:g.channelCount}));const u=await Promise.all(Array.from(a.parameters.values()).map((async t=>{const e=o(c,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:t.value});return await d(c,t,e.offset),e}))),m=n(c,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:Math.max(1,t+e)});for(let t=0;t<g.numberOfInputs;t+=1){h[t].connect(l[t]);for(let e=0;e<g.channelCount;e+=1)l[t].connect(m,e,t*g.channelCount+e);}for(const[e,s]of u.entries())s.connect(m,0,t+e),s.start(0);return m.connect(c.destination),await Promise.all(h.map((t=>f(a,c,t)))),_(c)};x=_t(a,0===s?null:await c(),w,g,k,v,h);}const t=await x,e=s(w,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:false,loopEnd:0,loopStart:0,playbackRate:1}),[c,l,u]=T;null!==t&&(e.buffer=t,e.start(0)),e.connect(c);for(let t=0,e=0;t<a.numberOfOutputs;t+=1){const s=l[t];for(let n=0;n<k[t];n+=1)c.connect(s,e+n,n);e+=k[t];}return u}if(S)for(const[e,s]of a.parameters.entries())await t(w,s,b.parameters.get(e));else for(const[t,e]of a.parameters.entries())await d(w,e,b.parameters.get(t));return await f(a,w,b),b})(w,b)}}})(Xe,_n,Ye,as,Lt,ds,Bt,mn,gn,Ks,tt,Ie,Ce,$e,Te,Cs),Tn=(t=>e=>t.get(e))(tn),Sn=(t=>(e,s)=>{t.set(e,s);})(vn),kn=Js?((t,e,s,n,i,o,r,a,c,h,l,u,p,d)=>class extends e{constructor(e,l,p){var d;const _=a(e),m=c(_),g=(t=>({...t,outputChannelCount:void 0!==t.outputChannelCount?t.outputChannelCount:1===t.numberOfInputs&&1===t.numberOfOutputs?[t.channelCount]:Array.from({length:t.numberOfOutputs},(()=>1))}))({...ut,...p});(t=>{const{port1:e,port2:s}=new MessageChannel;try{e.postMessage(t);}finally{e.close(),s.close();}})(g);const v=f.get(_),y=null==v?void 0:v.get(l),x=m||"closed"!==_.state?_:null!==(d=r(_))&&void 0!==d?d:_,w=i(x,m?null:e.baseLatency,h,l,y,g);super(e,true,w,m?n(l,g,y):null);const b=[];w.parameters.forEach(((t,e)=>{const n=s(this,m,t);b.push([e,n]);})),this._nativeAudioWorkletNode=w,this._onprocessorerror=null,this._parameters=new lt(b),m&&t(_,this);const{activeInputs:T}=o(this);u(w,T);}get onprocessorerror(){return this._onprocessorerror}set onprocessorerror(t){const e="function"==typeof t?d(this,t):null;this._nativeAudioWorkletNode.onprocessorerror=e;const s=this._nativeAudioWorkletNode.onprocessorerror;this._onprocessorerror=null!==s&&s===e?t:s;}get parameters(){return null===this._parameters?this._nativeAudioWorkletNode.parameters:this._parameters}get port(){return this._nativeAudioWorkletNode.port}})(fn,Ve,Je,bn,wn,j,Tn,ke,De,Ie,0,Sn,0,ue):void 0,An=((t,e)=>(s,n,i)=>{if(null===e)throw new Error("Missing the native OfflineAudioContext constructor.");try{return new e(s,n,i)}catch(e){if("SyntaxError"===e.name)throw t();throw e}})(Zt,Ce),Cn=((t,e,s,n,i,o,r,a)=>(c,h)=>s(c).render(c,h).then((()=>Promise.all(Array.from(n(h)).map((t=>s(t).render(t,h)))))).then((()=>i(h))).then((s=>("function"!=typeof s.copyFromChannel?(r(s),q(s)):e(o,(()=>o(s)))||a(s),t.add(s),s))))(je,ge,be,dn,Cs,E,Be,Ue),Dn=((t,e,s,n,i)=>class extends t{constructor(t,s,i){let o;if("number"==typeof t&&void 0!==s&&void 0!==i)o={length:s,numberOfChannels:t,sampleRate:i};else {if("object"!=typeof t)throw new Error("The given parameters are not valid.");o=t;}const{length:r,numberOfChannels:a,sampleRate:c}={...Xt,...o},h=n(a,r,c);e(Et,(()=>Et(h)))||h.addEventListener("statechange",(()=>{let t=0;const e=s=>{"running"===this._state&&(t>0?(h.removeEventListener("statechange",e),s.stopImmediatePropagation(),this._waitForThePromiseToSettle(s)):t+=1);};return e})()),super(h,a),this._length=r,this._nativeOfflineAudioContext=h,this._state=null;}get length(){return void 0===this._nativeOfflineAudioContext.length?this._length:this._nativeOfflineAudioContext.length}get state(){return null===this._state?this._nativeOfflineAudioContext.state:this._state}startRendering(){return "running"===this._state?Promise.reject(s()):(this._state="running",i(this.destination,this._nativeOfflineAudioContext).finally((()=>{this._state=null,W(this);})))}_waitForThePromiseToSettle(t){null===this._state?this._nativeOfflineAudioContext.dispatchEvent(t):setTimeout((()=>this._waitForThePromiseToSettle(t)));}})(rn,ge,At,An,Cn),On=((t,e)=>s=>{const n=t.get(s);return e(n)||e(s)})(u,Re),Mn=((t,e)=>s=>t.has(s)||e(s))(c,qe),En=((t,e)=>s=>t.has(s)||e(s))(l,Fe),Rn=((t,e)=>s=>{const n=t.get(s);return e(n)||e(s)})(u,De),qn=()=>(async(t,e,s,n,i,o,r,a,c,h,l,u,p,d,f,_)=>!!(t(e,e)&&t(s,s)&&t(i,i)&&t(o,o)&&t(a,a)&&t(c,c)&&t(h,h)&&t(l,l)&&t(u,u)&&t(p,p)&&t(d,d))&&(await Promise.all([t(n,n),t(r,r),t(f,f),t(_,_)])).every((t=>t)))(ge,(t=>()=>{if(null===t)return  false;const e=new t(1,1,44100).createBuffer(1,1,44100);if(void 0===e.copyToChannel)return  true;const s=new Float32Array(2);try{e.copyFromChannel(s,0,0);}catch{return  false}return  true})(Ce),(t=>()=>{if(null===t)return  false;if(void 0!==t.prototype&&void 0!==t.prototype.close)return  true;const e=new t,s=void 0!==e.close;try{e.close();}catch{}return s})(Ee),(t=>()=>{if(null===t)return Promise.resolve(false);const e=new t(1,1,44100);return new Promise((t=>{let s=true;const n=n=>{s&&(s=false,e.startRendering(),t(n instanceof TypeError));};let i;try{i=e.decodeAudioData(null,(()=>{}),n);}catch(t){n(t);} void 0!==i&&i.catch(n);}))})(Ce),(t=>()=>{if(null===t)return  false;let e;try{e=new t({latencyHint:"balanced"});}catch{return  false}return e.close(),true})(Ee),(t=>()=>{if(null===t)return  false;const e=new t(1,1,44100).createGain(),s=e.connect(e)===e;return e.disconnect(e),s})(Ce),((t,e)=>async()=>{if(null===t)return  true;if(null===e)return  false;const s=new Blob(['let c,p;class A extends AudioWorkletProcessor{constructor(){super();this.port.onmessage=(e)=>{p=e.data;p.onmessage=()=>{p.postMessage(c);p.close()};this.port.postMessage(0)}}process(){c=1}}registerProcessor("a",A)'],{type:"application/javascript; charset=utf-8"}),n=new MessageChannel,i=new e(1,128,44100),o=URL.createObjectURL(s);let r=false;try{await i.audioWorklet.addModule(o);const e=new t(i,"a",{numberOfOutputs:0}),s=i.createOscillator();await new Promise((t=>{e.port.onmessage=()=>t(),e.port.postMessage(n.port2,[n.port2]);})),e.port.onmessage=()=>r=!0,s.connect(e),s.start(0),await i.startRendering(),r=await new Promise((t=>{n.port1.onmessage=({data:e})=>t(1===e),n.port1.postMessage(0);}));}catch{}finally{n.port1.close(),URL.revokeObjectURL(o);}return r})(Ie,Ce),(t=>()=>{if(null===t)return  false;const e=new t(1,1,44100).createChannelMerger();if("max"===e.channelCountMode)return  true;try{e.channelCount=2;}catch{return  true}return  false})(Ce),(t=>()=>{if(null===t)return  false;const e=new t(1,1,44100);return void 0===e.createConstantSource||e.createConstantSource().offset.maxValue!==Number.POSITIVE_INFINITY})(Ce),(t=>()=>{if(null===t)return  false;const e=new t(1,1,44100),s=e.createConvolver();s.buffer=e.createBuffer(1,1,e.sampleRate);try{s.buffer=e.createBuffer(1,1,e.sampleRate);}catch{return  false}return  true})(Ce),(t=>()=>{if(null===t)return  false;const e=new t(1,1,44100).createConvolver();try{e.channelCount=1;}catch{return  false}return  true})(Ce),ce,(t=>()=>null!==t&&t.hasOwnProperty("isSecureContext"))(xe),(t=>()=>{if(null===t)return  false;const e=new t;try{return e.createMediaStreamSource(new MediaStream),!1}catch(t){return  true}finally{e.close();}})(Ee),(t=>()=>{if(null===t)return Promise.resolve(false);const e=new t(1,1,44100);if(void 0===e.createStereoPanner)return Promise.resolve(true);if(void 0===e.createConstantSource)return Promise.resolve(true);const s=e.createConstantSource(),n=e.createStereoPanner();return s.channelCount=1,s.offset.value=1,n.channelCount=1,s.start(),s.connect(n).connect(e.destination),e.startRendering().then((t=>1!==t.getChannelData(0)[0]))})(Ce),he);function Fn(t){return void 0===t}function In(t){return void 0!==t}function Vn(t){return "function"==typeof t}function Nn(t){return "number"==typeof t}function Pn(t){return "[object Object]"===Object.prototype.toString.call(t)&&t.constructor===Object}function jn(t){return "boolean"==typeof t}function Ln(t){return Array.isArray(t)}function zn(t){return "string"==typeof t}function Wn(t){return zn(t)&&/^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i.test(t)}function Bn(t,e){if(!t)throw new Error(e)}function Un(t,e,s=1/0){if(!(e<=t&&t<=s))throw new RangeError(`Value must be within [${e}, ${s}], got: ${t}`)}function Gn(t){t.isOffline||"running"===t.state||Kn('The AudioContext is "suspended". Invoke Tone.start() from a user action to start the audio.');}let Qn=false,Zn=false;function Xn(t){Qn=t;}function Yn(t){Fn(t)&&Qn&&!Zn&&(Zn=true,Kn("Events scheduled inside of scheduled callbacks should use the passed in scheduling time. See https://github.com/Tonejs/Tone.js/wiki/Accurate-Timing"));}let $n=console;function Hn(t){$n=t;}function Jn(...t){$n.log(...t);}function Kn(...t){$n.warn(...t);}const ti="object"==typeof self?self:null,ei=ti&&(ti.hasOwnProperty("AudioContext")||ti.hasOwnProperty("webkitAudioContext"));function si(t,e,s,n){var i,o=arguments.length,r=o<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,s,n);else for(var a=t.length-1;a>=0;a--)(i=t[a])&&(r=(o<3?i(r):o>3?i(e,s,r):i(e,s))||r);return o>3&&r&&Object.defineProperty(e,s,r),r}function ni(t,e,s,n){return new(s||(s=Promise))((function(i,o){function r(t){try{c(n.next(t));}catch(t){o(t);}}function a(t){try{c(n.throw(t));}catch(t){o(t);}}function c(t){var e;t.done?i(t.value):(e=t.value,e instanceof s?e:new s((function(t){t(e);}))).then(r,a);}c((n=n.apply(t,[])).next());}))}"function"==typeof SuppressedError&&SuppressedError;class ii{constructor(t,e,s,n){this._callback=t,this._type=e,this._minimumUpdateInterval=Math.max(128/(n||44100),.001),this.updateInterval=s,this._createClock();}_createWorker(){const t=new Blob([`\n\t\t\t// the initial timeout time\n\t\t\tlet timeoutTime =  ${(1e3*this._updateInterval).toFixed(1)};\n\t\t\t// onmessage callback\n\t\t\tself.onmessage = function(msg){\n\t\t\t\ttimeoutTime = parseInt(msg.data);\n\t\t\t};\n\t\t\t// the tick function which posts a message\n\t\t\t// and schedules a new tick\n\t\t\tfunction tick(){\n\t\t\t\tsetTimeout(tick, timeoutTime);\n\t\t\t\tself.postMessage('tick');\n\t\t\t}\n\t\t\t// call tick initially\n\t\t\ttick();\n\t\t\t`],{type:"text/javascript"}),e=URL.createObjectURL(t),s=new Worker(e);s.onmessage=this._callback.bind(this),this._worker=s;}_createTimeout(){this._timeout=setTimeout((()=>{this._createTimeout(),this._callback();}),1e3*this._updateInterval);}_createClock(){if("worker"===this._type)try{this._createWorker();}catch(t){this._type="timeout",this._createClock();}else "timeout"===this._type&&this._createTimeout();}_disposeClock(){this._timeout&&clearTimeout(this._timeout),this._worker&&(this._worker.terminate(),this._worker.onmessage=null);}get updateInterval(){return this._updateInterval}set updateInterval(t){var e;this._updateInterval=Math.max(t,this._minimumUpdateInterval),"worker"===this._type&&(null===(e=this._worker)||void 0===e||e.postMessage(1e3*this._updateInterval));}get type(){return this._type}set type(t){this._disposeClock(),this._type=t,this._createClock();}dispose(){this._disposeClock();}}function oi(t){return En(t)}function ri(t){return Mn(t)}function ai(t){return Rn(t)}function ci(t){return On(t)}function hi(t,e){return "value"===t||oi(e)||ri(e)||function(t){return t instanceof Ge}(e)}function li(t,...e){if(!e.length)return t;const s=e.shift();if(Pn(t)&&Pn(s))for(const e in s)hi(e,s[e])?t[e]=s[e]:Pn(s[e])?(t[e]||Object.assign(t,{[e]:{}}),li(t[e],s[e])):Object.assign(t,{[e]:s[e]});return li(t,...e)}function ui(t,e,s=[],n){const i={},o=Array.from(e);if(Pn(o[0])&&n&&!Reflect.has(o[0],n)&&(Object.keys(o[0]).some((e=>Reflect.has(t,e)))||(li(i,{[n]:o[0]}),s.splice(s.indexOf(n),1),o.shift())),1===o.length&&Pn(o[0]))li(i,o[0]);else for(let t=0;t<s.length;t++)In(o[t])&&(i[s[t]]=o[t]);return li(t,i)}function pi(t,e){return Fn(t)?e:t}function di(t,e){return e.forEach((e=>{Reflect.has(t,e)&&delete t[e];})),t}class fi{constructor(){this.debug=false,this._wasDisposed=false;}static getDefaults(){return {}}log(...t){(this.debug||ti&&this.toString()===ti.TONE_DEBUG_CLASS)&&Jn(this,...t);}dispose(){return this._wasDisposed=true,this}get disposed(){return this._wasDisposed}toString(){return this.name}}fi.version=i;const _i=1e-6;function mi(t,e){return t>e+_i}function gi(t,e){return mi(t,e)||yi(t,e)}function vi(t,e){return t+_i<e}function yi(t,e){return Math.abs(t-e)<_i}function xi(t,e,s){return Math.max(Math.min(t,s),e)}class wi extends fi{constructor(){super(),this.name="Timeline",this._timeline=[];const t=ui(wi.getDefaults(),arguments,["memory"]);this.memory=t.memory,this.increasing=t.increasing;}static getDefaults(){return {memory:1/0,increasing:false}}get length(){return this._timeline.length}add(t){if(Bn(Reflect.has(t,"time"),"Timeline: events must have a time attribute"),t.time=t.time.valueOf(),this.increasing&&this.length){const e=this._timeline[this.length-1];Bn(gi(t.time,e.time),"The time must be greater than or equal to the last scheduled time"),this._timeline.push(t);}else {const e=this._search(t.time);this._timeline.splice(e+1,0,t);}if(this.length>this.memory){const t=this.length-this.memory;this._timeline.splice(0,t);}return this}remove(t){const e=this._timeline.indexOf(t);return  -1!==e&&this._timeline.splice(e,1),this}get(t,e="time"){const s=this._search(t,e);return  -1!==s?this._timeline[s]:null}peek(){return this._timeline[0]}shift(){return this._timeline.shift()}getAfter(t,e="time"){const s=this._search(t,e);return s+1<this._timeline.length?this._timeline[s+1]:null}getBefore(t){const e=this._timeline.length;if(e>0&&this._timeline[e-1].time<t)return this._timeline[e-1];const s=this._search(t);return s-1>=0?this._timeline[s-1]:null}cancel(t){if(this._timeline.length>1){let e=this._search(t);if(e>=0)if(yi(this._timeline[e].time,t)){for(let s=e;s>=0&&yi(this._timeline[s].time,t);s--)e=s;this._timeline=this._timeline.slice(0,e);}else this._timeline=this._timeline.slice(0,e+1);else this._timeline=[];}else 1===this._timeline.length&&gi(this._timeline[0].time,t)&&(this._timeline=[]);return this}cancelBefore(t){const e=this._search(t);return e>=0&&(this._timeline=this._timeline.slice(e+1)),this}previousEvent(t){const e=this._timeline.indexOf(t);return e>0?this._timeline[e-1]:null}_search(t,e="time"){if(0===this._timeline.length)return  -1;let s=0;const n=this._timeline.length;let i=n;if(n>0&&this._timeline[n-1][e]<=t)return n-1;for(;s<i;){let n=Math.floor(s+(i-s)/2);const o=this._timeline[n],r=this._timeline[n+1];if(yi(o[e],t)){for(let s=n;s<this._timeline.length&&yi(this._timeline[s][e],t);s++)n=s;return n}if(vi(o[e],t)&&mi(r[e],t))return n;mi(o[e],t)?i=n:s=n+1;}return  -1}_iterate(t,e=0,s=this._timeline.length-1){this._timeline.slice(e,s+1).forEach(t);}forEach(t){return this._iterate(t),this}forEachBefore(t,e){const s=this._search(t);return  -1!==s&&this._iterate(e,0,s),this}forEachAfter(t,e){const s=this._search(t);return this._iterate(e,s+1),this}forEachBetween(t,e,s){let n=this._search(t),i=this._search(e);return  -1!==n&&-1!==i?(this._timeline[n].time!==t&&(n+=1),this._timeline[i].time===e&&(i-=1),this._iterate(s,n,i)):-1===n&&this._iterate(s,0,i),this}forEachFrom(t,e){let s=this._search(t);for(;s>=0&&this._timeline[s].time>=t;)s--;return this._iterate(e,s+1),this}forEachAtTime(t,e){const s=this._search(t);if(-1!==s&&yi(this._timeline[s].time,t)){let n=s;for(let e=s;e>=0&&yi(this._timeline[e].time,t);e--)n=e;this._iterate((t=>{e(t);}),n,s);}return this}dispose(){return super.dispose(),this._timeline=[],this}}const bi=[];function Ti(t){bi.push(t);}const Si=[];function ki(t){Si.push(t);}class Ai extends fi{constructor(){super(...arguments),this.name="Emitter";}on(t,e){return t.split(/\W+/).forEach((t=>{Fn(this._events)&&(this._events={}),this._events.hasOwnProperty(t)||(this._events[t]=[]),this._events[t].push(e);})),this}once(t,e){const s=(...n)=>{e(...n),this.off(t,s);};return this.on(t,s),this}off(t,e){return t.split(/\W+/).forEach((t=>{if(Fn(this._events)&&(this._events={}),this._events.hasOwnProperty(t))if(Fn(e))this._events[t]=[];else {const s=this._events[t];for(let t=s.length-1;t>=0;t--)s[t]===e&&s.splice(t,1);}})),this}emit(t,...e){if(this._events&&this._events.hasOwnProperty(t)){const s=this._events[t].slice(0);for(let t=0,n=s.length;t<n;t++)s[t].apply(this,e);}return this}static mixin(t){["on","once","off","emit"].forEach((e=>{const s=Object.getOwnPropertyDescriptor(Ai.prototype,e);Object.defineProperty(t.prototype,e,s);}));}dispose(){return super.dispose(),this._events=void 0,this}}class Ci extends Ai{constructor(){super(...arguments),this.isOffline=false;}toJSON(){return {}}}class Di extends Ci{constructor(){var t,e;super(),this.name="Context",this._constants=new Map,this._timeouts=new wi,this._timeoutIds=0,this._initialized=false,this._closeStarted=false,this.isOffline=false,this._workletPromise=null;const s=ui(Di.getDefaults(),arguments,["context"]);s.context?(this._context=s.context,this._latencyHint=(null===(t=arguments[0])||void 0===t?void 0:t.latencyHint)||""):(this._context=function(t){return new pn(t)}({latencyHint:s.latencyHint}),this._latencyHint=s.latencyHint),this._ticker=new ii(this.emit.bind(this,"tick"),s.clockSource,s.updateInterval,this._context.sampleRate),this.on("tick",this._timeoutLoop.bind(this)),this._context.onstatechange=()=>{this.emit("statechange",this.state);},this[(null===(e=arguments[0])||void 0===e?void 0:e.hasOwnProperty("updateInterval"))?"_lookAhead":"lookAhead"]=s.lookAhead;}static getDefaults(){return {clockSource:"worker",latencyHint:"interactive",lookAhead:.1,updateInterval:.05}}initialize(){var t;return this._initialized||(t=this,bi.forEach((e=>e(t))),this._initialized=true),this}createAnalyser(){return this._context.createAnalyser()}createOscillator(){return this._context.createOscillator()}createBufferSource(){return this._context.createBufferSource()}createBiquadFilter(){return this._context.createBiquadFilter()}createBuffer(t,e,s){return this._context.createBuffer(t,e,s)}createChannelMerger(t){return this._context.createChannelMerger(t)}createChannelSplitter(t){return this._context.createChannelSplitter(t)}createConstantSource(){return this._context.createConstantSource()}createConvolver(){return this._context.createConvolver()}createDelay(t){return this._context.createDelay(t)}createDynamicsCompressor(){return this._context.createDynamicsCompressor()}createGain(){return this._context.createGain()}createIIRFilter(t,e){return this._context.createIIRFilter(t,e)}createPanner(){return this._context.createPanner()}createPeriodicWave(t,e,s){return this._context.createPeriodicWave(t,e,s)}createStereoPanner(){return this._context.createStereoPanner()}createWaveShaper(){return this._context.createWaveShaper()}createMediaStreamSource(t){return Bn(ci(this._context),"Not available if OfflineAudioContext"),this._context.createMediaStreamSource(t)}createMediaElementSource(t){return Bn(ci(this._context),"Not available if OfflineAudioContext"),this._context.createMediaElementSource(t)}createMediaStreamDestination(){return Bn(ci(this._context),"Not available if OfflineAudioContext"),this._context.createMediaStreamDestination()}decodeAudioData(t){return this._context.decodeAudioData(t)}get currentTime(){return this._context.currentTime}get state(){return this._context.state}get sampleRate(){return this._context.sampleRate}get listener(){return this.initialize(),this._listener}set listener(t){Bn(!this._initialized,"The listener cannot be set after initialization."),this._listener=t;}get transport(){return this.initialize(),this._transport}set transport(t){Bn(!this._initialized,"The transport cannot be set after initialization."),this._transport=t;}get draw(){return this.initialize(),this._draw}set draw(t){Bn(!this._initialized,"Draw cannot be set after initialization."),this._draw=t;}get destination(){return this.initialize(),this._destination}set destination(t){Bn(!this._initialized,"The destination cannot be set after initialization."),this._destination=t;}createAudioWorkletNode(t,e){return function(t,e,s){return Bn(In(kn),"This node only works in a secure context (https or localhost)"),new kn(t,e,s)}(this.rawContext,t,e)}addAudioWorkletModule(t){return ni(this,void 0,void 0,(function*(){Bn(In(this.rawContext.audioWorklet),"AudioWorkletNode is only available in a secure context (https or localhost)"),this._workletPromise||(this._workletPromise=this.rawContext.audioWorklet.addModule(t)),yield this._workletPromise;}))}workletsAreReady(){return ni(this,void 0,void 0,(function*(){(yield this._workletPromise)?this._workletPromise:Promise.resolve();}))}get updateInterval(){return this._ticker.updateInterval}set updateInterval(t){this._ticker.updateInterval=t;}get clockSource(){return this._ticker.type}set clockSource(t){this._ticker.type=t;}get lookAhead(){return this._lookAhead}set lookAhead(t){this._lookAhead=t,this.updateInterval=t?t/2:.01;}get latencyHint(){return this._latencyHint}get rawContext(){return this._context}now(){return this._context.currentTime+this._lookAhead}immediate(){return this._context.currentTime}resume(){return ci(this._context)?this._context.resume():Promise.resolve()}close(){return ni(this,void 0,void 0,(function*(){var t;ci(this._context)&&"closed"!==this.state&&!this._closeStarted&&(this._closeStarted=true,yield this._context.close()),this._initialized&&(t=this,Si.forEach((e=>e(t))));}))}getConstant(t){if(this._constants.has(t))return this._constants.get(t);{const e=this._context.createBuffer(1,128,this._context.sampleRate),s=e.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=t;const n=this._context.createBufferSource();return n.channelCount=1,n.channelCountMode="explicit",n.buffer=e,n.loop=true,n.start(0),this._constants.set(t,n),n}}dispose(){return super.dispose(),this._ticker.dispose(),this._timeouts.dispose(),Object.keys(this._constants).map((t=>this._constants[t].disconnect())),this.close(),this}_timeoutLoop(){const t=this.now();let e=this._timeouts.peek();for(;this._timeouts.length&&e&&e.time<=t;)e.callback(),this._timeouts.shift(),e=this._timeouts.peek();}setTimeout(t,e){this._timeoutIds++;const s=this.now();return this._timeouts.add({callback:t,id:this._timeoutIds,time:s+e}),this._timeoutIds}clearTimeout(t){return this._timeouts.forEach((e=>{e.id===t&&this._timeouts.remove(e);})),this}clearInterval(t){return this.clearTimeout(t)}setInterval(t,e){const s=++this._timeoutIds,n=()=>{const i=this.now();this._timeouts.add({callback:()=>{t(),n();},id:s,time:i+e});};return n(),s}}function Oi(t,e){Ln(e)?e.forEach((e=>Oi(t,e))):Object.defineProperty(t,e,{enumerable:true,writable:false});}function Mi(t,e){Ln(e)?e.forEach((e=>Mi(t,e))):Object.defineProperty(t,e,{writable:true});}const Ei=()=>{};class Ri extends fi{constructor(){super(),this.name="ToneAudioBuffer",this.onload=Ei;const t=ui(Ri.getDefaults(),arguments,["url","onload","onerror"]);this.reverse=t.reverse,this.onload=t.onload,zn(t.url)?this.load(t.url).catch(t.onerror):t.url&&this.set(t.url);}static getDefaults(){return {onerror:Ei,onload:Ei,reverse:false}}get sampleRate(){return this._buffer?this._buffer.sampleRate:Vi().sampleRate}set(t){return t instanceof Ri?t.loaded?this._buffer=t.get():t.onload=()=>{this.set(t),this.onload(this);}:this._buffer=t,this._reversed&&this._reverse(),this}get(){return this._buffer}load(t){return ni(this,void 0,void 0,(function*(){const e=Ri.load(t).then((t=>{this.set(t),this.onload(this);}));Ri.downloads.push(e);try{yield e;}finally{const t=Ri.downloads.indexOf(e);Ri.downloads.splice(t,1);}return this}))}dispose(){return super.dispose(),this._buffer=void 0,this}fromArray(t){const e=Ln(t)&&t[0].length>0,s=e?t.length:1,n=e?t[0].length:t.length,i=Vi(),o=i.createBuffer(s,n,i.sampleRate),r=e||1!==s?t:[t];for(let t=0;t<s;t++)o.copyToChannel(r[t],t);return this._buffer=o,this}toMono(t){if(Nn(t))this.fromArray(this.toArray(t));else {let t=new Float32Array(this.length);const e=this.numberOfChannels;for(let s=0;s<e;s++){const e=this.toArray(s);for(let s=0;s<e.length;s++)t[s]+=e[s];}t=t.map((t=>t/e)),this.fromArray(t);}return this}toArray(t){if(Nn(t))return this.getChannelData(t);if(1===this.numberOfChannels)return this.toArray(0);{const t=[];for(let e=0;e<this.numberOfChannels;e++)t[e]=this.getChannelData(e);return t}}getChannelData(t){return this._buffer?this._buffer.getChannelData(t):new Float32Array(0)}slice(t,e=this.duration){Bn(this.loaded,"Buffer is not loaded");const s=Math.floor(t*this.sampleRate),n=Math.floor(e*this.sampleRate);Bn(s<n,"The start time must be less than the end time");const i=n-s,o=Vi().createBuffer(this.numberOfChannels,i,this.sampleRate);for(let t=0;t<this.numberOfChannels;t++)o.copyToChannel(this.getChannelData(t).subarray(s,n),t);return new Ri(o)}_reverse(){if(this.loaded)for(let t=0;t<this.numberOfChannels;t++)this.getChannelData(t).reverse();return this}get loaded(){return this.length>0}get duration(){return this._buffer?this._buffer.duration:0}get length(){return this._buffer?this._buffer.length:0}get numberOfChannels(){return this._buffer?this._buffer.numberOfChannels:0}get reverse(){return this._reversed}set reverse(t){this._reversed!==t&&(this._reversed=t,this._reverse());}static fromArray(t){return (new Ri).fromArray(t)}static fromUrl(t){return ni(this,void 0,void 0,(function*(){const e=new Ri;return yield e.load(t)}))}static load(t){return ni(this,void 0,void 0,(function*(){const e=t.match(/\[([^\]\[]+\|.+)\]$/);if(e){const s=e[1].split("|");let n=s[0];for(const t of s)if(Ri.supportsType(t)){n=t;break}t=t.replace(e[0],n);}const s=""===Ri.baseUrl||Ri.baseUrl.endsWith("/")?Ri.baseUrl:Ri.baseUrl+"/",n=document.createElement("a");n.href=s+t,n.pathname=(n.pathname+n.hash).split("/").map(encodeURIComponent).join("/");const i=yield fetch(n.href);if(!i.ok)throw new Error(`could not load url: ${t}`);const o=yield i.arrayBuffer();return yield Vi().decodeAudioData(o)}))}static supportsType(t){const e=t.split("."),s=e[e.length-1];return ""!==document.createElement("audio").canPlayType("audio/"+s)}static loaded(){return ni(this,void 0,void 0,(function*(){for(yield Promise.resolve();Ri.downloads.length;)yield Ri.downloads[0];}))}}Ri.baseUrl="",Ri.downloads=[];class qi extends Di{constructor(){var t,e,s;super({clockSource:"offline",context:ai(arguments[0])?arguments[0]:(t=arguments[0],e=arguments[1]*arguments[2],s=arguments[2],new Dn(t,e,s)),lookAhead:0,updateInterval:ai(arguments[0])?128/arguments[0].sampleRate:128/arguments[2]}),this.name="OfflineContext",this._currentTime=0,this.isOffline=true,this._duration=ai(arguments[0])?arguments[0].length/arguments[0].sampleRate:arguments[1];}now(){return this._currentTime}get currentTime(){return this._currentTime}_renderClock(t){return ni(this,void 0,void 0,(function*(){let e=0;for(;this._duration-this._currentTime>=0;){this.emit("tick"),this._currentTime+=128/this.sampleRate,e++;const s=Math.floor(this.sampleRate/128);t&&e%s==0&&(yield new Promise((t=>setTimeout(t,1))));}}))}render(t=true){return ni(this,void 0,void 0,(function*(){yield this.workletsAreReady(),yield this._renderClock(t);const e=yield this._context.startRendering();return new Ri(e)}))}close(){return Promise.resolve()}}const Fi=new class extends Ci{constructor(){super(...arguments),this.lookAhead=0,this.latencyHint=0,this.isOffline=false;}createAnalyser(){return {}}createOscillator(){return {}}createBufferSource(){return {}}createBiquadFilter(){return {}}createBuffer(t,e,s){return {}}createChannelMerger(t){return {}}createChannelSplitter(t){return {}}createConstantSource(){return {}}createConvolver(){return {}}createDelay(t){return {}}createDynamicsCompressor(){return {}}createGain(){return {}}createIIRFilter(t,e){return {}}createPanner(){return {}}createPeriodicWave(t,e,s){return {}}createStereoPanner(){return {}}createWaveShaper(){return {}}createMediaStreamSource(t){return {}}createMediaElementSource(t){return {}}createMediaStreamDestination(){return {}}decodeAudioData(t){return Promise.resolve({})}createAudioWorkletNode(t,e){return {}}get rawContext(){return {}}addAudioWorkletModule(t){return ni(this,void 0,void 0,(function*(){return Promise.resolve()}))}resume(){return Promise.resolve()}setTimeout(t,e){return 0}clearTimeout(t){return this}setInterval(t,e){return 0}clearInterval(t){return this}getConstant(t){return {}}get currentTime(){return 0}get state(){return {}}get sampleRate(){return 0}get listener(){return {}}get transport(){return {}}get draw(){return {}}set draw(t){}get destination(){return {}}set destination(t){}now(){return 0}immediate(){return 0}};let Ii=Fi;function Vi(){return Ii===Fi&&ei&&Ni(new Di),Ii}function Ni(t,e=false){e&&Ii.dispose(),Ii=ci(t)?new Di(t):ai(t)?new qi(t):t;}function Pi(){return Ii.resume()}if(ti&&!ti.TONE_SILENCE_LOGGING){let t="v";const e=` * Tone.js ${t}${i} * `;console.log(`%c${e}`,"background: #000; color: #fff");}function ji(t){return Math.pow(10,t/20)}function Li(t){return Math.log(t)/Math.LN10*20}function zi(t){return Math.pow(2,t/12)}let Wi=440;function Bi(t){return Math.round(Ui(t))}function Ui(t){return 69+12*Math.log2(t/Wi)}function Gi(t){return Wi*Math.pow(2,(t-69)/12)}class Qi extends fi{constructor(t,e,s){super(),this.defaultUnits="s",this._val=e,this._units=s,this.context=t,this._expressions=this._getExpressions();}_getExpressions(){return {hz:{method:t=>this._frequencyToUnits(parseFloat(t)),regexp:/^(\d+(?:\.\d+)?)hz$/i},i:{method:t=>this._ticksToUnits(parseInt(t,10)),regexp:/^(\d+)i$/i},m:{method:t=>this._beatsToUnits(parseInt(t,10)*this._getTimeSignature()),regexp:/^(\d+)m$/i},n:{method:(t,e)=>{const s=parseInt(t,10),n="."===e?1.5:1;return 1===s?this._beatsToUnits(this._getTimeSignature())*n:this._beatsToUnits(4/s)*n},regexp:/^(\d+)n(\.?)$/i},number:{method:t=>this._expressions[this.defaultUnits].method.call(this,t),regexp:/^(\d+(?:\.\d+)?)$/},s:{method:t=>this._secondsToUnits(parseFloat(t)),regexp:/^(\d+(?:\.\d+)?)s$/},samples:{method:t=>parseInt(t,10)/this.context.sampleRate,regexp:/^(\d+)samples$/},t:{method:t=>{const e=parseInt(t,10);return this._beatsToUnits(8/(3*Math.floor(e)))},regexp:/^(\d+)t$/i},tr:{method:(t,e,s)=>{let n=0;return t&&"0"!==t&&(n+=this._beatsToUnits(this._getTimeSignature()*parseFloat(t))),e&&"0"!==e&&(n+=this._beatsToUnits(parseFloat(e))),s&&"0"!==s&&(n+=this._beatsToUnits(parseFloat(s)/4)),n},regexp:/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?$/}}}valueOf(){if(this._val instanceof Qi&&this.fromType(this._val),Fn(this._val))return this._noArg();if(zn(this._val)&&Fn(this._units)){for(const t in this._expressions)if(this._expressions[t].regexp.test(this._val.trim())){this._units=t;break}}else if(Pn(this._val)){let t=0;for(const e in this._val)if(In(this._val[e])){const s=this._val[e];t+=new this.constructor(this.context,e).valueOf()*s;}return t}if(In(this._units)){const t=this._expressions[this._units],e=this._val.toString().trim().match(t.regexp);return e?t.method.apply(this,e.slice(1)):t.method.call(this,this._val)}return zn(this._val)?parseFloat(this._val):this._val}_frequencyToUnits(t){return 1/t}_beatsToUnits(t){return 60/this._getBpm()*t}_secondsToUnits(t){return t}_ticksToUnits(t){return t*this._beatsToUnits(1)/this._getPPQ()}_noArg(){return this._now()}_getBpm(){return this.context.transport.bpm.value}_getTimeSignature(){return this.context.transport.timeSignature}_getPPQ(){return this.context.transport.PPQ}fromType(t){switch(this._units=void 0,this.defaultUnits){case "s":this._val=t.toSeconds();break;case "i":this._val=t.toTicks();break;case "hz":this._val=t.toFrequency();break;case "midi":this._val=t.toMidi();}return this}toFrequency(){return 1/this.toSeconds()}toSamples(){return this.toSeconds()*this.context.sampleRate}toMilliseconds(){return 1e3*this.toSeconds()}}class Zi extends Qi{constructor(){super(...arguments),this.name="TimeClass";}_getExpressions(){return Object.assign(super._getExpressions(),{now:{method:t=>this._now()+new this.constructor(this.context,t).valueOf(),regexp:/^\+(.+)/},quantize:{method:t=>{const e=new Zi(this.context,t).valueOf();return this._secondsToUnits(this.context.transport.nextSubdivision(e))},regexp:/^@(.+)/}})}quantize(t,e=1){const s=new this.constructor(this.context,t).valueOf(),n=this.valueOf();return n+(Math.round(n/s)*s-n)*e}toNotation(){const t=this.toSeconds(),e=["1m"];for(let t=1;t<9;t++){const s=Math.pow(2,t);e.push(s+"n."),e.push(s+"n"),e.push(s+"t");}e.push("0");let s=e[0],n=new Zi(this.context,e[0]).toSeconds();return e.forEach((e=>{const i=new Zi(this.context,e).toSeconds();Math.abs(i-t)<Math.abs(n-t)&&(s=e,n=i);})),s}toBarsBeatsSixteenths(){const t=this._beatsToUnits(1);let e=this.valueOf()/t;e=parseFloat(e.toFixed(4));const s=Math.floor(e/this._getTimeSignature());let n=e%1*4;e=Math.floor(e)%this._getTimeSignature();const i=n.toString();return i.length>3&&(n=parseFloat(parseFloat(i).toFixed(3))),[s,e,n].join(":")}toTicks(){const t=this._beatsToUnits(1);return this.valueOf()/t*this._getPPQ()}toSeconds(){return this.valueOf()}toMidi(){return Bi(this.toFrequency())}_now(){return this.context.now()}}function Xi(t,e){return new Zi(Vi(),t,e)}class Yi extends Zi{constructor(){super(...arguments),this.name="Frequency",this.defaultUnits="hz";}static get A4(){return Wi}static set A4(t){!function(t){Wi=t;}(t);}_getExpressions(){return Object.assign({},super._getExpressions(),{midi:{regexp:/^(\d+(?:\.\d+)?midi)/,method(t){return "midi"===this.defaultUnits?t:Yi.mtof(t)}},note:{regexp:/^([a-g]{1}(?:b|#|##|x|bb|###|#x|x#|bbb)?)(-?[0-9]+)/i,method(t,e){const s=$i[t.toLowerCase()]+12*(parseInt(e,10)+1);return "midi"===this.defaultUnits?s:Yi.mtof(s)}},tr:{regexp:/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?/,method(t,e,s){let n=1;return t&&"0"!==t&&(n*=this._beatsToUnits(this._getTimeSignature()*parseFloat(t))),e&&"0"!==e&&(n*=this._beatsToUnits(parseFloat(e))),s&&"0"!==s&&(n*=this._beatsToUnits(parseFloat(s)/4)),n}}})}transpose(t){return new Yi(this.context,this.valueOf()*zi(t))}harmonize(t){return t.map((t=>this.transpose(t)))}toMidi(){return Bi(this.valueOf())}toNote(){const t=this.toFrequency(),e=Math.log2(t/Yi.A4);let s=Math.round(12*e)+57;const n=Math.floor(s/12);return n<0&&(s+=-12*n),Hi[s%12]+n.toString()}toSeconds(){return 1/super.toSeconds()}toTicks(){const t=this._beatsToUnits(1),e=this.valueOf()/t;return Math.floor(e*this._getPPQ())}_noArg(){return 0}_frequencyToUnits(t){return t}_ticksToUnits(t){return 1/(60*t/(this._getBpm()*this._getPPQ()))}_beatsToUnits(t){return 1/super._beatsToUnits(t)}_secondsToUnits(t){return 1/t}static mtof(t){return Gi(t)}static ftom(t){return Bi(t)}}const $i={cbbb:-3,cbb:-2,cb:-1,c:0,"c#":1,cx:2,"c##":2,"c###":3,"cx#":3,"c#x":3,dbbb:-1,dbb:0,db:1,d:2,"d#":3,dx:4,"d##":4,"d###":5,"dx#":5,"d#x":5,ebbb:1,ebb:2,eb:3,e:4,"e#":5,ex:6,"e##":6,"e###":7,"ex#":7,"e#x":7,fbbb:2,fbb:3,fb:4,f:5,"f#":6,fx:7,"f##":7,"f###":8,"fx#":8,"f#x":8,gbbb:4,gbb:5,gb:6,g:7,"g#":8,gx:9,"g##":9,"g###":10,"gx#":10,"g#x":10,abbb:6,abb:7,ab:8,a:9,"a#":10,ax:11,"a##":11,"a###":12,"ax#":12,"a#x":12,bbbb:8,bbb:9,bb:10,b:11,"b#":12,bx:13,"b##":13,"b###":14,"bx#":14,"b#x":14},Hi=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];function Ji(t,e){return new Yi(Vi(),t,e)}class Ki extends Zi{constructor(){super(...arguments),this.name="TransportTime";}_now(){return this.context.transport.seconds}}function to(t,e){return new Ki(Vi(),t,e)}class eo extends fi{constructor(){super();const t=ui(eo.getDefaults(),arguments,["context"]);this.defaultContext?this.context=this.defaultContext:this.context=t.context;}static getDefaults(){return {context:Vi()}}now(){return this.context.currentTime+this.context.lookAhead}immediate(){return this.context.currentTime}get sampleTime(){return 1/this.context.sampleRate}get blockTime(){return 128/this.context.sampleRate}toSeconds(t){return Yn(t),new Zi(this.context,t).toSeconds()}toFrequency(t){return new Yi(this.context,t).toFrequency()}toTicks(t){return new Ki(this.context,t).toTicks()}_getPartialProperties(t){const e=this.get();return Object.keys(e).forEach((s=>{Fn(t[s])&&delete e[s];})),e}get(){const t=this.constructor.getDefaults();return Object.keys(t).forEach((e=>{if(Reflect.has(this,e)){const s=this[e];In(s)&&In(s.value)&&In(s.setValueAtTime)?t[e]=s.value:s instanceof eo?t[e]=s._getPartialProperties(t[e]):Ln(s)||Nn(s)||zn(s)||jn(s)?t[e]=s:delete t[e];}})),t}set(t){return Object.keys(t).forEach((e=>{Reflect.has(this,e)&&In(this[e])&&(this[e]&&In(this[e].value)&&In(this[e].setValueAtTime)?this[e].value!==t[e]&&(this[e].value=t[e]):this[e]instanceof eo?this[e].set(t[e]):this[e]=t[e]);})),this}}class so extends wi{constructor(t="stopped"){super(),this.name="StateTimeline",this._initial=t,this.setStateAtTime(this._initial,0);}getValueAtTime(t){const e=this.get(t);return null!==e?e.state:this._initial}setStateAtTime(t,e,s){return Un(e,0),this.add(Object.assign({},s,{state:t,time:e})),this}getLastState(t,e){for(let s=this._search(e);s>=0;s--){const e=this._timeline[s];if(e.state===t)return e}}getNextState(t,e){const s=this._search(e);if(-1!==s)for(let e=s;e<this._timeline.length;e++){const s=this._timeline[e];if(s.state===t)return s}}}class no extends eo{constructor(){super(ui(no.getDefaults(),arguments,["param","units","convert"])),this.name="Param",this.overridden=false,this._minOutput=1e-7;const t=ui(no.getDefaults(),arguments,["param","units","convert"]);for(Bn(In(t.param)&&(oi(t.param)||t.param instanceof no),"param must be an AudioParam");!oi(t.param);)t.param=t.param._param;this._swappable=!!In(t.swappable)&&t.swappable,this._swappable?(this.input=this.context.createGain(),this._param=t.param,this.input.connect(this._param)):this._param=this.input=t.param,this._events=new wi(1e3),this._initialValue=this._param.defaultValue,this.units=t.units,this.convert=t.convert,this._minValue=t.minValue,this._maxValue=t.maxValue,In(t.value)&&t.value!==this._toType(this._initialValue)&&this.setValueAtTime(t.value,0);}static getDefaults(){return Object.assign(eo.getDefaults(),{convert:true,units:"number"})}get value(){const t=this.now();return this.getValueAtTime(t)}set value(t){this.cancelScheduledValues(this.now()),this.setValueAtTime(t,this.now());}get minValue(){return In(this._minValue)?this._minValue:"time"===this.units||"frequency"===this.units||"normalRange"===this.units||"positive"===this.units||"transportTime"===this.units||"ticks"===this.units||"bpm"===this.units||"hertz"===this.units||"samples"===this.units?0:"audioRange"===this.units?-1:"decibels"===this.units?-1/0:this._param.minValue}get maxValue(){return In(this._maxValue)?this._maxValue:"normalRange"===this.units||"audioRange"===this.units?1:this._param.maxValue}_is(t,e){return this.units===e}_assertRange(t){return In(this.maxValue)&&In(this.minValue)&&Un(t,this._fromType(this.minValue),this._fromType(this.maxValue)),t}_fromType(t){return this.convert&&!this.overridden?this._is(t,"time")?this.toSeconds(t):this._is(t,"decibels")?ji(t):this._is(t,"frequency")?this.toFrequency(t):t:this.overridden?0:t}_toType(t){return this.convert&&"decibels"===this.units?Li(t):t}setValueAtTime(t,e){const s=this.toSeconds(e),n=this._fromType(t);return Bn(isFinite(n)&&isFinite(s),`Invalid argument(s) to setValueAtTime: ${JSON.stringify(t)}, ${JSON.stringify(e)}`),this._assertRange(n),this.log(this.units,"setValueAtTime",t,s),this._events.add({time:s,type:"setValueAtTime",value:n}),this._param.setValueAtTime(n,s),this}getValueAtTime(t){const e=Math.max(this.toSeconds(t),0),s=this._events.getAfter(e),n=this._events.get(e);let i=this._initialValue;if(null===n)i=this._initialValue;else if("setTargetAtTime"!==n.type||null!==s&&"setValueAtTime"!==s.type)if(null===s)i=n.value;else if("linearRampToValueAtTime"===s.type||"exponentialRampToValueAtTime"===s.type){let t=n.value;if("setTargetAtTime"===n.type){const e=this._events.getBefore(n.time);t=null===e?this._initialValue:e.value;}i="linearRampToValueAtTime"===s.type?this._linearInterpolate(n.time,t,s.time,s.value,e):this._exponentialInterpolate(n.time,t,s.time,s.value,e);}else i=n.value;else {const t=this._events.getBefore(n.time);let s;s=null===t?this._initialValue:t.value,"setTargetAtTime"===n.type&&(i=this._exponentialApproach(n.time,s,n.value,n.constant,e));}return this._toType(i)}setRampPoint(t){t=this.toSeconds(t);let e=this.getValueAtTime(t);return this.cancelAndHoldAtTime(t),0===this._fromType(e)&&(e=this._toType(this._minOutput)),this.setValueAtTime(e,t),this}linearRampToValueAtTime(t,e){const s=this._fromType(t),n=this.toSeconds(e);return Bn(isFinite(s)&&isFinite(n),`Invalid argument(s) to linearRampToValueAtTime: ${JSON.stringify(t)}, ${JSON.stringify(e)}`),this._assertRange(s),this._events.add({time:n,type:"linearRampToValueAtTime",value:s}),this.log(this.units,"linearRampToValueAtTime",t,n),this._param.linearRampToValueAtTime(s,n),this}exponentialRampToValueAtTime(t,e){let s=this._fromType(t);s=yi(s,0)?this._minOutput:s,this._assertRange(s);const n=this.toSeconds(e);return Bn(isFinite(s)&&isFinite(n),`Invalid argument(s) to exponentialRampToValueAtTime: ${JSON.stringify(t)}, ${JSON.stringify(e)}`),this._events.add({time:n,type:"exponentialRampToValueAtTime",value:s}),this.log(this.units,"exponentialRampToValueAtTime",t,n),this._param.exponentialRampToValueAtTime(s,n),this}exponentialRampTo(t,e,s){return s=this.toSeconds(s),this.setRampPoint(s),this.exponentialRampToValueAtTime(t,s+this.toSeconds(e)),this}linearRampTo(t,e,s){return s=this.toSeconds(s),this.setRampPoint(s),this.linearRampToValueAtTime(t,s+this.toSeconds(e)),this}targetRampTo(t,e,s){return s=this.toSeconds(s),this.setRampPoint(s),this.exponentialApproachValueAtTime(t,s,e),this}exponentialApproachValueAtTime(t,e,s){e=this.toSeconds(e),s=this.toSeconds(s);const n=Math.log(s+1)/Math.log(200);return this.setTargetAtTime(t,e,n),this.cancelAndHoldAtTime(e+.9*s),this.linearRampToValueAtTime(t,e+s),this}setTargetAtTime(t,e,s){const n=this._fromType(t);Bn(isFinite(s)&&s>0,"timeConstant must be a number greater than 0");const i=this.toSeconds(e);return this._assertRange(n),Bn(isFinite(n)&&isFinite(i),`Invalid argument(s) to setTargetAtTime: ${JSON.stringify(t)}, ${JSON.stringify(e)}`),this._events.add({constant:s,time:i,type:"setTargetAtTime",value:n}),this.log(this.units,"setTargetAtTime",t,i,s),this._param.setTargetAtTime(n,i,s),this}setValueCurveAtTime(t,e,s,n=1){s=this.toSeconds(s),e=this.toSeconds(e);const i=this._fromType(t[0])*n;this.setValueAtTime(this._toType(i),e);const o=s/(t.length-1);for(let s=1;s<t.length;s++){const i=this._fromType(t[s])*n;this.linearRampToValueAtTime(this._toType(i),e+s*o);}return this}cancelScheduledValues(t){const e=this.toSeconds(t);return Bn(isFinite(e),`Invalid argument to cancelScheduledValues: ${JSON.stringify(t)}`),this._events.cancel(e),this._param.cancelScheduledValues(e),this.log(this.units,"cancelScheduledValues",e),this}cancelAndHoldAtTime(t){const e=this.toSeconds(t),s=this._fromType(this.getValueAtTime(e));Bn(isFinite(e),`Invalid argument to cancelAndHoldAtTime: ${JSON.stringify(t)}`),this.log(this.units,"cancelAndHoldAtTime",e,"value="+s);const n=this._events.get(e),i=this._events.getAfter(e);return n&&yi(n.time,e)?i?(this._param.cancelScheduledValues(i.time),this._events.cancel(i.time)):(this._param.cancelAndHoldAtTime(e),this._events.cancel(e+this.sampleTime)):i&&(this._param.cancelScheduledValues(i.time),this._events.cancel(i.time),"linearRampToValueAtTime"===i.type?this.linearRampToValueAtTime(this._toType(s),e):"exponentialRampToValueAtTime"===i.type&&this.exponentialRampToValueAtTime(this._toType(s),e)),this._events.add({time:e,type:"setValueAtTime",value:s}),this._param.setValueAtTime(s,e),this}rampTo(t,e=.1,s){return "frequency"===this.units||"bpm"===this.units||"decibels"===this.units?this.exponentialRampTo(t,e,s):this.linearRampTo(t,e,s),this}apply(t){const e=this.context.currentTime;t.setValueAtTime(this.getValueAtTime(e),e);const s=this._events.get(e);if(s&&"setTargetAtTime"===s.type){const n=this._events.getAfter(s.time),i=n?n.time:e+2,o=(i-e)/10;for(let s=e;s<i;s+=o)t.linearRampToValueAtTime(this.getValueAtTime(s),s);}return this._events.forEachAfter(this.context.currentTime,(e=>{"cancelScheduledValues"===e.type?t.cancelScheduledValues(e.time):"setTargetAtTime"===e.type?t.setTargetAtTime(e.value,e.time,e.constant):t[e.type](e.value,e.time);})),this}setParam(t){Bn(this._swappable,"The Param must be assigned as 'swappable' in the constructor");const e=this.input;return e.disconnect(this._param),this.apply(t),this._param=t,e.connect(this._param),this}dispose(){return super.dispose(),this._events.dispose(),this}get defaultValue(){return this._toType(this._param.defaultValue)}_exponentialApproach(t,e,s,n,i){return s+(e-s)*Math.exp(-(i-t)/n)}_linearInterpolate(t,e,s,n,i){return e+(i-t)/(s-t)*(n-e)}_exponentialInterpolate(t,e,s,n,i){return e*Math.pow(n/e,(i-t)/(s-t))}}class io extends eo{constructor(){super(...arguments),this._internalChannels=[];}get numberOfInputs(){return In(this.input)?oi(this.input)||this.input instanceof no?1:this.input.numberOfInputs:0}get numberOfOutputs(){return In(this.output)?this.output.numberOfOutputs:0}_isAudioNode(t){return In(t)&&(t instanceof io||ri(t))}_getInternalNodes(){const t=this._internalChannels.slice(0);return this._isAudioNode(this.input)&&t.push(this.input),this._isAudioNode(this.output)&&this.input!==this.output&&t.push(this.output),t}_setChannelProperties(t){this._getInternalNodes().forEach((e=>{e.channelCount=t.channelCount,e.channelCountMode=t.channelCountMode,e.channelInterpretation=t.channelInterpretation;}));}_getChannelProperties(){const t=this._getInternalNodes();Bn(t.length>0,"ToneAudioNode does not have any internal nodes");const e=t[0];return {channelCount:e.channelCount,channelCountMode:e.channelCountMode,channelInterpretation:e.channelInterpretation}}get channelCount(){return this._getChannelProperties().channelCount}set channelCount(t){const e=this._getChannelProperties();this._setChannelProperties(Object.assign(e,{channelCount:t}));}get channelCountMode(){return this._getChannelProperties().channelCountMode}set channelCountMode(t){const e=this._getChannelProperties();this._setChannelProperties(Object.assign(e,{channelCountMode:t}));}get channelInterpretation(){return this._getChannelProperties().channelInterpretation}set channelInterpretation(t){const e=this._getChannelProperties();this._setChannelProperties(Object.assign(e,{channelInterpretation:t}));}connect(t,e=0,s=0){return ro(this,t,e,s),this}toDestination(){return this.connect(this.context.destination),this}toMaster(){return Kn("toMaster() has been renamed toDestination()"),this.toDestination()}disconnect(t,e=0,s=0){return ao(this,t,e,s),this}chain(...t){return oo(this,...t),this}fan(...t){return t.forEach((t=>this.connect(t))),this}dispose(){return super.dispose(),In(this.input)&&(this.input instanceof io?this.input.dispose():ri(this.input)&&this.input.disconnect()),In(this.output)&&(this.output instanceof io?this.output.dispose():ri(this.output)&&this.output.disconnect()),this._internalChannels=[],this}}function oo(...t){const e=t.shift();t.reduce(((t,e)=>(t instanceof io?t.connect(e):ri(t)&&ro(t,e),e)),e);}function ro(t,e,s=0,n=0){for(Bn(In(t),"Cannot connect from undefined node"),Bn(In(e),"Cannot connect to undefined node"),(e instanceof io||ri(e))&&Bn(e.numberOfInputs>0,"Cannot connect to node with no inputs"),Bn(t.numberOfOutputs>0,"Cannot connect from node with no outputs");e instanceof io||e instanceof no;)In(e.input)&&(e=e.input);for(;t instanceof io;)In(t.output)&&(t=t.output);oi(e)?t.connect(e,s):t.connect(e,s,n);}function ao(t,e,s=0,n=0){if(In(e))for(;e instanceof io;)e=e.input;for(;!ri(t);)In(t.output)&&(t=t.output);oi(e)?t.disconnect(e,s):ri(e)?t.disconnect(e,s,n):t.disconnect();}function co(...t){const e=t.pop();In(e)&&t.forEach((t=>ro(t,e)));}class ho extends io{constructor(){super(ui(ho.getDefaults(),arguments,["gain","units"])),this.name="Gain",this._gainNode=this.context.createGain(),this.input=this._gainNode,this.output=this._gainNode;const t=ui(ho.getDefaults(),arguments,["gain","units"]);this.gain=new no({context:this.context,convert:t.convert,param:this._gainNode.gain,units:t.units,value:t.gain,minValue:t.minValue,maxValue:t.maxValue}),Oi(this,"gain");}static getDefaults(){return Object.assign(io.getDefaults(),{convert:true,gain:1,units:"gain"})}dispose(){return super.dispose(),this._gainNode.disconnect(),this.gain.dispose(),this}}class lo extends io{constructor(t){super(t),this.onended=Ei,this._startTime=-1,this._stopTime=-1,this._timeout=-1,this.output=new ho({context:this.context,gain:0}),this._gainNode=this.output,this.getStateAtTime=function(t){const e=this.toSeconds(t);return  -1!==this._startTime&&e>=this._startTime&&(-1===this._stopTime||e<=this._stopTime)?"started":"stopped"},this._fadeIn=t.fadeIn,this._fadeOut=t.fadeOut,this._curve=t.curve,this.onended=t.onended;}static getDefaults(){return Object.assign(io.getDefaults(),{curve:"linear",fadeIn:0,fadeOut:0,onended:Ei})}_startGain(t,e=1){Bn(-1===this._startTime,"Source cannot be started more than once");const s=this.toSeconds(this._fadeIn);return this._startTime=t+s,this._startTime=Math.max(this._startTime,this.context.currentTime),s>0?(this._gainNode.gain.setValueAtTime(0,t),"linear"===this._curve?this._gainNode.gain.linearRampToValueAtTime(e,t+s):this._gainNode.gain.exponentialApproachValueAtTime(e,t,s)):this._gainNode.gain.setValueAtTime(e,t),this}stop(t){return this.log("stop",t),this._stopGain(this.toSeconds(t)),this}_stopGain(t){Bn(-1!==this._startTime,"'start' must be called before 'stop'"),this.cancelStop();const e=this.toSeconds(this._fadeOut);return this._stopTime=this.toSeconds(t)+e,this._stopTime=Math.max(this._stopTime,this.now()),e>0?"linear"===this._curve?this._gainNode.gain.linearRampTo(0,e,t):this._gainNode.gain.targetRampTo(0,e,t):(this._gainNode.gain.cancelAndHoldAtTime(t),this._gainNode.gain.setValueAtTime(0,t)),this.context.clearTimeout(this._timeout),this._timeout=this.context.setTimeout((()=>{const t="exponential"===this._curve?2*e:0;this._stopSource(this.now()+t),this._onended();}),this._stopTime-this.context.currentTime),this}_onended(){if(this.onended!==Ei&&(this.onended(this),this.onended=Ei,!this.context.isOffline)){const t=()=>this.dispose();void 0!==window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,1e3);}}get state(){return this.getStateAtTime(this.now())}cancelStop(){return this.log("cancelStop"),Bn(-1!==this._startTime,"Source is not started"),this._gainNode.gain.cancelScheduledValues(this._startTime+this.sampleTime),this.context.clearTimeout(this._timeout),this._stopTime=-1,this}dispose(){return super.dispose(),this._gainNode.dispose(),this.onended=Ei,this}}class uo extends lo{constructor(){super(ui(uo.getDefaults(),arguments,["offset"])),this.name="ToneConstantSource",this._source=this.context.createConstantSource();const t=ui(uo.getDefaults(),arguments,["offset"]);ro(this._source,this._gainNode),this.offset=new no({context:this.context,convert:t.convert,param:this._source.offset,units:t.units,value:t.offset,minValue:t.minValue,maxValue:t.maxValue});}static getDefaults(){return Object.assign(lo.getDefaults(),{convert:true,offset:1,units:"number"})}start(t){const e=this.toSeconds(t);return this.log("start",e),this._startGain(e),this._source.start(e),this}_stopSource(t){this._source.stop(t);}dispose(){return super.dispose(),"started"===this.state&&this.stop(),this._source.disconnect(),this.offset.dispose(),this}}class po extends io{constructor(){super(ui(po.getDefaults(),arguments,["value","units"])),this.name="Signal",this.override=true;const t=ui(po.getDefaults(),arguments,["value","units"]);this.output=this._constantSource=new uo({context:this.context,convert:t.convert,offset:t.value,units:t.units,minValue:t.minValue,maxValue:t.maxValue}),this._constantSource.start(0),this.input=this._param=this._constantSource.offset;}static getDefaults(){return Object.assign(io.getDefaults(),{convert:true,units:"number",value:0})}connect(t,e=0,s=0){return fo(this,t,e,s),this}dispose(){return super.dispose(),this._param.dispose(),this._constantSource.dispose(),this}setValueAtTime(t,e){return this._param.setValueAtTime(t,e),this}getValueAtTime(t){return this._param.getValueAtTime(t)}setRampPoint(t){return this._param.setRampPoint(t),this}linearRampToValueAtTime(t,e){return this._param.linearRampToValueAtTime(t,e),this}exponentialRampToValueAtTime(t,e){return this._param.exponentialRampToValueAtTime(t,e),this}exponentialRampTo(t,e,s){return this._param.exponentialRampTo(t,e,s),this}linearRampTo(t,e,s){return this._param.linearRampTo(t,e,s),this}targetRampTo(t,e,s){return this._param.targetRampTo(t,e,s),this}exponentialApproachValueAtTime(t,e,s){return this._param.exponentialApproachValueAtTime(t,e,s),this}setTargetAtTime(t,e,s){return this._param.setTargetAtTime(t,e,s),this}setValueCurveAtTime(t,e,s,n){return this._param.setValueCurveAtTime(t,e,s,n),this}cancelScheduledValues(t){return this._param.cancelScheduledValues(t),this}cancelAndHoldAtTime(t){return this._param.cancelAndHoldAtTime(t),this}rampTo(t,e,s){return this._param.rampTo(t,e,s),this}get value(){return this._param.value}set value(t){this._param.value=t;}get convert(){return this._param.convert}set convert(t){this._param.convert=t;}get units(){return this._param.units}get overridden(){return this._param.overridden}set overridden(t){this._param.overridden=t;}get maxValue(){return this._param.maxValue}get minValue(){return this._param.minValue}apply(t){return this._param.apply(t),this}}function fo(t,e,s,n){(e instanceof no||oi(e)||e instanceof po&&e.override)&&(e.cancelScheduledValues(0),e.setValueAtTime(0,0),e instanceof po&&(e.overridden=true)),ro(t,e,s,n);}class _o extends no{constructor(){super(ui(_o.getDefaults(),arguments,["value"])),this.name="TickParam",this._events=new wi(1/0),this._multiplier=1;const t=ui(_o.getDefaults(),arguments,["value"]);this._multiplier=t.multiplier,this._events.cancel(0),this._events.add({ticks:0,time:0,type:"setValueAtTime",value:this._fromType(t.value)}),this.setValueAtTime(t.value,0);}static getDefaults(){return Object.assign(no.getDefaults(),{multiplier:1,units:"hertz",value:1})}setTargetAtTime(t,e,s){e=this.toSeconds(e),this.setRampPoint(e);const n=this._fromType(t),i=this._events.get(e),o=Math.round(Math.max(1/s,1));for(let t=0;t<=o;t++){const o=s*t+e,r=this._exponentialApproach(i.time,i.value,n,s,o);this.linearRampToValueAtTime(this._toType(r),o);}return this}setValueAtTime(t,e){const s=this.toSeconds(e);super.setValueAtTime(t,e);const n=this._events.get(s),i=this._events.previousEvent(n),o=this._getTicksUntilEvent(i,s);return n.ticks=Math.max(o,0),this}linearRampToValueAtTime(t,e){const s=this.toSeconds(e);super.linearRampToValueAtTime(t,e);const n=this._events.get(s),i=this._events.previousEvent(n),o=this._getTicksUntilEvent(i,s);return n.ticks=Math.max(o,0),this}exponentialRampToValueAtTime(t,e){e=this.toSeconds(e);const s=this._fromType(t),n=this._events.get(e),i=Math.round(Math.max(10*(e-n.time),1)),o=(e-n.time)/i;for(let t=0;t<=i;t++){const i=o*t+n.time,r=this._exponentialInterpolate(n.time,n.value,e,s,i);this.linearRampToValueAtTime(this._toType(r),i);}return this}_getTicksUntilEvent(t,e){if(null===t)t={ticks:0,time:0,type:"setValueAtTime",value:0};else if(Fn(t.ticks)){const e=this._events.previousEvent(t);t.ticks=this._getTicksUntilEvent(e,t.time);}const s=this._fromType(this.getValueAtTime(t.time));let n=this._fromType(this.getValueAtTime(e));const i=this._events.get(e);return i&&i.time===e&&"setValueAtTime"===i.type&&(n=this._fromType(this.getValueAtTime(e-this.sampleTime))),.5*(e-t.time)*(s+n)+t.ticks}getTicksAtTime(t){const e=this.toSeconds(t),s=this._events.get(e);return Math.max(this._getTicksUntilEvent(s,e),0)}getDurationOfTicks(t,e){const s=this.toSeconds(e),n=this.getTicksAtTime(e);return this.getTimeOfTick(n+t)-s}getTimeOfTick(t){const e=this._events.get(t,"ticks"),s=this._events.getAfter(t,"ticks");if(e&&e.ticks===t)return e.time;if(e&&s&&"linearRampToValueAtTime"===s.type&&e.value!==s.value){const n=this._fromType(this.getValueAtTime(e.time)),i=(this._fromType(this.getValueAtTime(s.time))-n)/(s.time-e.time),o=Math.sqrt(Math.pow(n,2)-2*i*(e.ticks-t)),r=(-n+o)/i,a=(-n-o)/i;return (r>0?r:a)+e.time}return e?0===e.value?1/0:e.time+(t-e.ticks)/e.value:t/this._initialValue}ticksToTime(t,e){return this.getDurationOfTicks(t,e)}timeToTicks(t,e){const s=this.toSeconds(e),n=this.toSeconds(t),i=this.getTicksAtTime(s);return this.getTicksAtTime(s+n)-i}_fromType(t){return "bpm"===this.units&&this.multiplier?1/(60/t/this.multiplier):super._fromType(t)}_toType(t){return "bpm"===this.units&&this.multiplier?t/this.multiplier*60:super._toType(t)}get multiplier(){return this._multiplier}set multiplier(t){const e=this.value;this._multiplier=t,this.cancelScheduledValues(0),this.setValueAtTime(e,0);}}class mo extends po{constructor(){super(ui(mo.getDefaults(),arguments,["value"])),this.name="TickSignal";const t=ui(mo.getDefaults(),arguments,["value"]);this.input=this._param=new _o({context:this.context,convert:t.convert,multiplier:t.multiplier,param:this._constantSource.offset,units:t.units,value:t.value});}static getDefaults(){return Object.assign(po.getDefaults(),{multiplier:1,units:"hertz",value:1})}ticksToTime(t,e){return this._param.ticksToTime(t,e)}timeToTicks(t,e){return this._param.timeToTicks(t,e)}getTimeOfTick(t){return this._param.getTimeOfTick(t)}getDurationOfTicks(t,e){return this._param.getDurationOfTicks(t,e)}getTicksAtTime(t){return this._param.getTicksAtTime(t)}get multiplier(){return this._param.multiplier}set multiplier(t){this._param.multiplier=t;}dispose(){return super.dispose(),this._param.dispose(),this}}class go extends eo{constructor(){super(ui(go.getDefaults(),arguments,["frequency"])),this.name="TickSource",this._state=new so,this._tickOffset=new wi,this._ticksAtTime=new wi,this._secondsAtTime=new wi;const t=ui(go.getDefaults(),arguments,["frequency"]);this.frequency=new mo({context:this.context,units:t.units,value:t.frequency}),Oi(this,"frequency"),this._state.setStateAtTime("stopped",0),this.setTicksAtTime(0,0);}static getDefaults(){return Object.assign({frequency:1,units:"hertz"},eo.getDefaults())}get state(){return this.getStateAtTime(this.now())}start(t,e){const s=this.toSeconds(t);return "started"!==this._state.getValueAtTime(s)&&(this._state.setStateAtTime("started",s),In(e)&&this.setTicksAtTime(e,s),this._ticksAtTime.cancel(s),this._secondsAtTime.cancel(s)),this}stop(t){const e=this.toSeconds(t);if("stopped"===this._state.getValueAtTime(e)){const t=this._state.get(e);t&&t.time>0&&(this._tickOffset.cancel(t.time),this._state.cancel(t.time));}return this._state.cancel(e),this._state.setStateAtTime("stopped",e),this.setTicksAtTime(0,e),this._ticksAtTime.cancel(e),this._secondsAtTime.cancel(e),this}pause(t){const e=this.toSeconds(t);return "started"===this._state.getValueAtTime(e)&&(this._state.setStateAtTime("paused",e),this._ticksAtTime.cancel(e),this._secondsAtTime.cancel(e)),this}cancel(t){return t=this.toSeconds(t),this._state.cancel(t),this._tickOffset.cancel(t),this._ticksAtTime.cancel(t),this._secondsAtTime.cancel(t),this}getTicksAtTime(t){const e=this.toSeconds(t),s=this._state.getLastState("stopped",e),n=this._ticksAtTime.get(e),i={state:"paused",time:e};this._state.add(i);let o=n||s,r=n?n.ticks:0,a=null;return this._state.forEachBetween(o.time,e+this.sampleTime,(t=>{let e=o.time;const s=this._tickOffset.get(t.time);s&&s.time>=o.time&&(r=s.ticks,e=s.time),"started"===o.state&&"started"!==t.state&&(r+=this.frequency.getTicksAtTime(t.time)-this.frequency.getTicksAtTime(e),t.time!==i.time&&(a={state:t.state,time:t.time,ticks:r})),o=t;})),this._state.remove(i),a&&this._ticksAtTime.add(a),r}get ticks(){return this.getTicksAtTime(this.now())}set ticks(t){this.setTicksAtTime(t,this.now());}get seconds(){return this.getSecondsAtTime(this.now())}set seconds(t){const e=this.now(),s=this.frequency.timeToTicks(t,e);this.setTicksAtTime(s,e);}getSecondsAtTime(t){t=this.toSeconds(t);const e=this._state.getLastState("stopped",t),s={state:"paused",time:t};this._state.add(s);const n=this._secondsAtTime.get(t);let i=n||e,o=n?n.seconds:0,r=null;return this._state.forEachBetween(i.time,t+this.sampleTime,(t=>{let e=i.time;const n=this._tickOffset.get(t.time);n&&n.time>=i.time&&(o=n.seconds,e=n.time),"started"===i.state&&"started"!==t.state&&(o+=t.time-e,t.time!==s.time&&(r={state:t.state,time:t.time,seconds:o})),i=t;})),this._state.remove(s),r&&this._secondsAtTime.add(r),o}setTicksAtTime(t,e){return e=this.toSeconds(e),this._tickOffset.cancel(e),this._tickOffset.add({seconds:this.frequency.getDurationOfTicks(t,e),ticks:t,time:e}),this._ticksAtTime.cancel(e),this._secondsAtTime.cancel(e),this}getStateAtTime(t){return t=this.toSeconds(t),this._state.getValueAtTime(t)}getTimeOfTick(t,e=this.now()){const s=this._tickOffset.get(e),n=this._state.get(e),i=Math.max(s.time,n.time),o=this.frequency.getTicksAtTime(i)+t-s.ticks;return this.frequency.getTimeOfTick(o)}forEachTickBetween(t,e,s){let n=this._state.get(t);this._state.forEachBetween(t,e,(e=>{n&&"started"===n.state&&"started"!==e.state&&this.forEachTickBetween(Math.max(n.time,t),e.time-this.sampleTime,s),n=e;}));let i=null;if(n&&"started"===n.state){const o=Math.max(n.time,t),r=this.frequency.getTicksAtTime(o),a=r-this.frequency.getTicksAtTime(n.time);let c=Math.ceil(a)-a;c=yi(c,1)?0:c;let h=this.frequency.getTimeOfTick(r+c);for(;h<e;){try{s(h,Math.round(this.getTicksAtTime(h)));}catch(t){i=t;break}h+=this.frequency.getDurationOfTicks(1,h);}}if(i)throw i;return this}dispose(){return super.dispose(),this._state.dispose(),this._tickOffset.dispose(),this._ticksAtTime.dispose(),this._secondsAtTime.dispose(),this.frequency.dispose(),this}}class vo extends eo{constructor(){super(ui(vo.getDefaults(),arguments,["callback","frequency"])),this.name="Clock",this.callback=Ei,this._lastUpdate=0,this._state=new so("stopped"),this._boundLoop=this._loop.bind(this);const t=ui(vo.getDefaults(),arguments,["callback","frequency"]);this.callback=t.callback,this._tickSource=new go({context:this.context,frequency:t.frequency,units:t.units}),this._lastUpdate=0,this.frequency=this._tickSource.frequency,Oi(this,"frequency"),this._state.setStateAtTime("stopped",0),this.context.on("tick",this._boundLoop);}static getDefaults(){return Object.assign(eo.getDefaults(),{callback:Ei,frequency:1,units:"hertz"})}get state(){return this._state.getValueAtTime(this.now())}start(t,e){Gn(this.context);const s=this.toSeconds(t);return this.log("start",s),"started"!==this._state.getValueAtTime(s)&&(this._state.setStateAtTime("started",s),this._tickSource.start(s,e),s<this._lastUpdate&&this.emit("start",s,e)),this}stop(t){const e=this.toSeconds(t);return this.log("stop",e),this._state.cancel(e),this._state.setStateAtTime("stopped",e),this._tickSource.stop(e),e<this._lastUpdate&&this.emit("stop",e),this}pause(t){const e=this.toSeconds(t);return "started"===this._state.getValueAtTime(e)&&(this._state.setStateAtTime("paused",e),this._tickSource.pause(e),e<this._lastUpdate&&this.emit("pause",e)),this}get ticks(){return Math.ceil(this.getTicksAtTime(this.now()))}set ticks(t){this._tickSource.ticks=t;}get seconds(){return this._tickSource.seconds}set seconds(t){this._tickSource.seconds=t;}getSecondsAtTime(t){return this._tickSource.getSecondsAtTime(t)}setTicksAtTime(t,e){return this._tickSource.setTicksAtTime(t,e),this}getTimeOfTick(t,e=this.now()){return this._tickSource.getTimeOfTick(t,e)}getTicksAtTime(t){return this._tickSource.getTicksAtTime(t)}nextTickTime(t,e){const s=this.toSeconds(e),n=this.getTicksAtTime(s);return this._tickSource.getTimeOfTick(n+t,s)}_loop(){const t=this._lastUpdate,e=this.now();this._lastUpdate=e,this.log("loop",t,e),t!==e&&(this._state.forEachBetween(t,e,(t=>{switch(t.state){case "started":const e=this._tickSource.getTicksAtTime(t.time);this.emit("start",t.time,e);break;case "stopped":0!==t.time&&this.emit("stop",t.time);break;case "paused":this.emit("pause",t.time);}})),this._tickSource.forEachTickBetween(t,e,((t,e)=>{this.callback(t,e);})));}getStateAtTime(t){const e=this.toSeconds(t);return this._state.getValueAtTime(e)}dispose(){return super.dispose(),this.context.off("tick",this._boundLoop),this._tickSource.dispose(),this._state.dispose(),this}}Ai.mixin(vo);class yo extends io{constructor(){super(ui(yo.getDefaults(),arguments,["delayTime","maxDelay"])),this.name="Delay";const t=ui(yo.getDefaults(),arguments,["delayTime","maxDelay"]),e=this.toSeconds(t.maxDelay);this._maxDelay=Math.max(e,this.toSeconds(t.delayTime)),this._delayNode=this.input=this.output=this.context.createDelay(e),this.delayTime=new no({context:this.context,param:this._delayNode.delayTime,units:"time",value:t.delayTime,minValue:0,maxValue:this.maxDelay}),Oi(this,"delayTime");}static getDefaults(){return Object.assign(io.getDefaults(),{delayTime:0,maxDelay:1})}get maxDelay(){return this._maxDelay}dispose(){return super.dispose(),this._delayNode.disconnect(),this.delayTime.dispose(),this}}function xo(t,e,s=2,n=Vi().sampleRate){return ni(this,void 0,void 0,(function*(){const i=Vi(),o=new qi(s,e,n);Ni(o),yield t(o);const r=o.render();Ni(i);const a=yield r;return new Ri(a)}))}class wo extends fi{constructor(){super(),this.name="ToneAudioBuffers",this._buffers=new Map,this._loadingCount=0;const t=ui(wo.getDefaults(),arguments,["urls","onload","baseUrl"],"urls");this.baseUrl=t.baseUrl,Object.keys(t.urls).forEach((e=>{this._loadingCount++;const s=t.urls[e];this.add(e,s,this._bufferLoaded.bind(this,t.onload),t.onerror);}));}static getDefaults(){return {baseUrl:"",onerror:Ei,onload:Ei,urls:{}}}has(t){return this._buffers.has(t.toString())}get(t){return Bn(this.has(t),`ToneAudioBuffers has no buffer named: ${t}`),this._buffers.get(t.toString())}_bufferLoaded(t){this._loadingCount--,0===this._loadingCount&&t&&t();}get loaded(){return Array.from(this._buffers).every((([t,e])=>e.loaded))}add(t,e,s=Ei,n=Ei){return zn(e)?(this.baseUrl&&"data:audio/"===e.trim().substring(0,11).toLowerCase()&&(this.baseUrl=""),this._buffers.set(t.toString(),new Ri(this.baseUrl+e,s,n))):this._buffers.set(t.toString(),new Ri(e,s,n)),this}dispose(){return super.dispose(),this._buffers.forEach((t=>t.dispose())),this._buffers.clear(),this}}class bo extends Yi{constructor(){super(...arguments),this.name="MidiClass",this.defaultUnits="midi";}_frequencyToUnits(t){return Bi(super._frequencyToUnits(t))}_ticksToUnits(t){return Bi(super._ticksToUnits(t))}_beatsToUnits(t){return Bi(super._beatsToUnits(t))}_secondsToUnits(t){return Bi(super._secondsToUnits(t))}toMidi(){return this.valueOf()}toFrequency(){return Gi(this.toMidi())}transpose(t){return new bo(this.context,this.toMidi()+t)}}function To(t,e){return new bo(Vi(),t,e)}class So extends Ki{constructor(){super(...arguments),this.name="Ticks",this.defaultUnits="i";}_now(){return this.context.transport.ticks}_beatsToUnits(t){return this._getPPQ()*t}_secondsToUnits(t){return Math.floor(t/(60/this._getBpm())*this._getPPQ())}_ticksToUnits(t){return t}toTicks(){return this.valueOf()}toSeconds(){return this.valueOf()/this._getPPQ()*(60/this._getBpm())}}function ko(t,e){return new So(Vi(),t,e)}class Ao extends eo{constructor(){super(...arguments),this.name="Draw",this.expiration=.25,this.anticipation=.008,this._events=new wi,this._boundDrawLoop=this._drawLoop.bind(this),this._animationFrame=-1;}schedule(t,e){return this._events.add({callback:t,time:this.toSeconds(e)}),1===this._events.length&&(this._animationFrame=requestAnimationFrame(this._boundDrawLoop)),this}cancel(t){return this._events.cancel(this.toSeconds(t)),this}_drawLoop(){const t=this.context.currentTime;for(;this._events.length&&this._events.peek().time-this.anticipation<=t;){const e=this._events.shift();e&&t-e.time<=this.expiration&&e.callback();}this._events.length>0&&(this._animationFrame=requestAnimationFrame(this._boundDrawLoop));}dispose(){return super.dispose(),this._events.dispose(),cancelAnimationFrame(this._animationFrame),this}}Ti((t=>{t.draw=new Ao({context:t});})),ki((t=>{t.draw.dispose();}));class Co extends fi{constructor(){super(...arguments),this.name="IntervalTimeline",this._root=null,this._length=0;}add(t){Bn(In(t.time),"Events must have a time property"),Bn(In(t.duration),"Events must have a duration parameter"),t.time=t.time.valueOf();let e=new Do(t.time,t.time+t.duration,t);for(null===this._root?this._root=e:this._root.insert(e),this._length++;null!==e;)e.updateHeight(),e.updateMax(),this._rebalance(e),e=e.parent;return this}remove(t){if(null!==this._root){const e=[];this._root.search(t.time,e);for(const s of e)if(s.event===t){this._removeNode(s),this._length--;break}}return this}get length(){return this._length}cancel(t){return this.forEachFrom(t,(t=>this.remove(t))),this}_setRoot(t){this._root=t,null!==this._root&&(this._root.parent=null);}_replaceNodeInParent(t,e){null!==t.parent?(t.isLeftChild()?t.parent.left=e:t.parent.right=e,this._rebalance(t.parent)):this._setRoot(e);}_removeNode(t){if(null===t.left&&null===t.right)this._replaceNodeInParent(t,null);else if(null===t.right)this._replaceNodeInParent(t,t.left);else if(null===t.left)this._replaceNodeInParent(t,t.right);else {let e,s=null;if(t.getBalance()>0)if(null===t.left.right)e=t.left,e.right=t.right,s=e;else {for(e=t.left.right;null!==e.right;)e=e.right;e.parent&&(e.parent.right=e.left,s=e.parent,e.left=t.left,e.right=t.right);}else if(null===t.right.left)e=t.right,e.left=t.left,s=e;else {for(e=t.right.left;null!==e.left;)e=e.left;e.parent&&(e.parent.left=e.right,s=e.parent,e.left=t.left,e.right=t.right);}null!==t.parent?t.isLeftChild()?t.parent.left=e:t.parent.right=e:this._setRoot(e),s&&this._rebalance(s);}t.dispose();}_rotateLeft(t){const e=t.parent,s=t.isLeftChild(),n=t.right;n&&(t.right=n.left,n.left=t),null!==e?s?e.left=n:e.right=n:this._setRoot(n);}_rotateRight(t){const e=t.parent,s=t.isLeftChild(),n=t.left;n&&(t.left=n.right,n.right=t),null!==e?s?e.left=n:e.right=n:this._setRoot(n);}_rebalance(t){const e=t.getBalance();e>1&&t.left?t.left.getBalance()<0?this._rotateLeft(t.left):this._rotateRight(t):e<-1&&t.right&&(t.right.getBalance()>0?this._rotateRight(t.right):this._rotateLeft(t));}get(t){if(null!==this._root){const e=[];if(this._root.search(t,e),e.length>0){let t=e[0];for(let s=1;s<e.length;s++)e[s].low>t.low&&(t=e[s]);return t.event}}return null}forEach(t){if(null!==this._root){const e=[];this._root.traverse((t=>e.push(t))),e.forEach((e=>{e.event&&t(e.event);}));}return this}forEachAtTime(t,e){if(null!==this._root){const s=[];this._root.search(t,s),s.forEach((t=>{t.event&&e(t.event);}));}return this}forEachFrom(t,e){if(null!==this._root){const s=[];this._root.searchAfter(t,s),s.forEach((t=>{t.event&&e(t.event);}));}return this}dispose(){return super.dispose(),null!==this._root&&this._root.traverse((t=>t.dispose())),this._root=null,this}}class Do{constructor(t,e,s){this._left=null,this._right=null,this.parent=null,this.height=0,this.event=s,this.low=t,this.high=e,this.max=this.high;}insert(t){t.low<=this.low?null===this.left?this.left=t:this.left.insert(t):null===this.right?this.right=t:this.right.insert(t);}search(t,e){t>this.max||(null!==this.left&&this.left.search(t,e),this.low<=t&&this.high>t&&e.push(this),this.low>t||null!==this.right&&this.right.search(t,e));}searchAfter(t,e){this.low>=t&&(e.push(this),null!==this.left&&this.left.searchAfter(t,e)),null!==this.right&&this.right.searchAfter(t,e);}traverse(t){t(this),null!==this.left&&this.left.traverse(t),null!==this.right&&this.right.traverse(t);}updateHeight(){null!==this.left&&null!==this.right?this.height=Math.max(this.left.height,this.right.height)+1:null!==this.right?this.height=this.right.height+1:null!==this.left?this.height=this.left.height+1:this.height=0;}updateMax(){this.max=this.high,null!==this.left&&(this.max=Math.max(this.max,this.left.max)),null!==this.right&&(this.max=Math.max(this.max,this.right.max));}getBalance(){let t=0;return null!==this.left&&null!==this.right?t=this.left.height-this.right.height:null!==this.left?t=this.left.height+1:null!==this.right&&(t=-(this.right.height+1)),t}isLeftChild(){return null!==this.parent&&this.parent.left===this}get left(){return this._left}set left(t){this._left=t,null!==t&&(t.parent=this),this.updateHeight(),this.updateMax();}get right(){return this._right}set right(t){this._right=t,null!==t&&(t.parent=this),this.updateHeight(),this.updateMax();}dispose(){this.parent=null,this._left=null,this._right=null,this.event=null;}}class Oo extends io{constructor(){super(ui(Oo.getDefaults(),arguments,["volume"])),this.name="Volume";const t=ui(Oo.getDefaults(),arguments,["volume"]);this.input=this.output=new ho({context:this.context,gain:t.volume,units:"decibels"}),this.volume=this.output.gain,Oi(this,"volume"),this._unmutedVolume=t.volume,this.mute=t.mute;}static getDefaults(){return Object.assign(io.getDefaults(),{mute:false,volume:0})}get mute(){return this.volume.value===-1/0}set mute(t){!this.mute&&t?(this._unmutedVolume=this.volume.value,this.volume.value=-1/0):this.mute&&!t&&(this.volume.value=this._unmutedVolume);}dispose(){return super.dispose(),this.input.dispose(),this.volume.dispose(),this}}class Mo extends io{constructor(){super(ui(Mo.getDefaults(),arguments)),this.name="Destination",this.input=new Oo({context:this.context}),this.output=new ho({context:this.context}),this.volume=this.input.volume;const t=ui(Mo.getDefaults(),arguments);oo(this.input,this.output,this.context.rawContext.destination),this.mute=t.mute,this._internalChannels=[this.input,this.context.rawContext.destination,this.output];}static getDefaults(){return Object.assign(io.getDefaults(),{mute:false,volume:0})}get mute(){return this.input.mute}set mute(t){this.input.mute=t;}chain(...t){return this.input.disconnect(),t.unshift(this.input),t.push(this.output),oo(...t),this}get maxChannelCount(){return this.context.rawContext.destination.maxChannelCount}dispose(){return super.dispose(),this.volume.dispose(),this}}Ti((t=>{t.destination=new Mo({context:t});})),ki((t=>{t.destination.dispose();}));class Eo extends fi{constructor(t){super(),this.name="TimelineValue",this._timeline=new wi({memory:10}),this._initialValue=t;}set(t,e){return this._timeline.add({value:t,time:e}),this}get(t){const e=this._timeline.get(t);return e?e.value:this._initialValue}}class Ro extends io{constructor(){super(Object.assign(ui(Ro.getDefaults(),arguments,["context"])));}connect(t,e=0,s=0){return fo(this,t,e,s),this}}class qo extends Ro{constructor(){super(Object.assign(ui(qo.getDefaults(),arguments,["mapping","length"]))),this.name="WaveShaper",this._shaper=this.context.createWaveShaper(),this.input=this._shaper,this.output=this._shaper;const t=ui(qo.getDefaults(),arguments,["mapping","length"]);Ln(t.mapping)||t.mapping instanceof Float32Array?this.curve=Float32Array.from(t.mapping):Vn(t.mapping)&&this.setMap(t.mapping,t.length);}static getDefaults(){return Object.assign(po.getDefaults(),{length:1024})}setMap(t,e=1024){const s=new Float32Array(e);for(let n=0,i=e;n<i;n++){const e=n/(i-1)*2-1;s[n]=t(e,n);}return this.curve=s,this}get curve(){return this._shaper.curve}set curve(t){this._shaper.curve=t;}get oversample(){return this._shaper.oversample}set oversample(t){Bn(["none","2x","4x"].some((e=>e.includes(t))),"oversampling must be either 'none', '2x', or '4x'"),this._shaper.oversample=t;}dispose(){return super.dispose(),this._shaper.disconnect(),this}}class Fo extends Ro{constructor(){super(Object.assign(ui(Fo.getDefaults(),arguments,["value"]))),this.name="Pow";const t=ui(Fo.getDefaults(),arguments,["value"]);this._exponentScaler=this.input=this.output=new qo({context:this.context,mapping:this._expFunc(t.value),length:8192}),this._exponent=t.value;}static getDefaults(){return Object.assign(Ro.getDefaults(),{value:1})}_expFunc(t){return e=>Math.pow(Math.abs(e),t)}get value(){return this._exponent}set value(t){this._exponent=t,this._exponentScaler.setMap(this._expFunc(this._exponent));}dispose(){return super.dispose(),this._exponentScaler.dispose(),this}}class Io{constructor(t,e){this.id=Io._eventId++,this._remainderTime=0;const s=Object.assign(Io.getDefaults(),e);this.transport=t,this.callback=s.callback,this._once=s.once,this.time=Math.floor(s.time),this._remainderTime=s.time-this.time;}static getDefaults(){return {callback:Ei,once:false,time:0}}get floatTime(){return this.time+this._remainderTime}invoke(t){if(this.callback){const e=this.transport.bpm.getDurationOfTicks(1,t);this.callback(t+this._remainderTime*e),this._once&&this.transport.clear(this.id);}}dispose(){return this.callback=void 0,this}}Io._eventId=0;class Vo extends Io{constructor(t,e){super(t,e),this._currentId=-1,this._nextId=-1,this._nextTick=this.time,this._boundRestart=this._restart.bind(this);const s=Object.assign(Vo.getDefaults(),e);this.duration=s.duration,this._interval=s.interval,this._nextTick=s.time,this.transport.on("start",this._boundRestart),this.transport.on("loopStart",this._boundRestart),this.transport.on("ticks",this._boundRestart),this.context=this.transport.context,this._restart();}static getDefaults(){return Object.assign({},Io.getDefaults(),{duration:1/0,interval:1,once:false})}invoke(t){this._createEvents(t),super.invoke(t);}_createEvent(){return vi(this._nextTick,this.floatTime+this.duration)?this.transport.scheduleOnce(this.invoke.bind(this),new So(this.context,this._nextTick).toSeconds()):-1}_createEvents(t){vi(this._nextTick+this._interval,this.floatTime+this.duration)&&(this._nextTick+=this._interval,this._currentId=this._nextId,this._nextId=this.transport.scheduleOnce(this.invoke.bind(this),new So(this.context,this._nextTick).toSeconds()));}_restart(t){this.transport.clear(this._currentId),this.transport.clear(this._nextId),this._nextTick=this.floatTime;const e=this.transport.getTicksAtTime(t);mi(e,this.time)&&(this._nextTick=this.floatTime+Math.ceil((e-this.floatTime)/this._interval)*this._interval),this._currentId=this._createEvent(),this._nextTick+=this._interval,this._nextId=this._createEvent();}dispose(){return super.dispose(),this.transport.clear(this._currentId),this.transport.clear(this._nextId),this.transport.off("start",this._boundRestart),this.transport.off("loopStart",this._boundRestart),this.transport.off("ticks",this._boundRestart),this}}class No extends eo{constructor(){super(ui(No.getDefaults(),arguments)),this.name="Transport",this._loop=new Eo(false),this._loopStart=0,this._loopEnd=0,this._scheduledEvents={},this._timeline=new wi,this._repeatedEvents=new Co,this._syncedSignals=[],this._swingAmount=0;const t=ui(No.getDefaults(),arguments);this._ppq=t.ppq,this._clock=new vo({callback:this._processTick.bind(this),context:this.context,frequency:0,units:"bpm"}),this._bindClockEvents(),this.bpm=this._clock.frequency,this._clock.frequency.multiplier=t.ppq,this.bpm.setValueAtTime(t.bpm,0),Oi(this,"bpm"),this._timeSignature=t.timeSignature,this._swingTicks=t.ppq/2;}static getDefaults(){return Object.assign(eo.getDefaults(),{bpm:120,loopEnd:"4m",loopStart:0,ppq:192,swing:0,swingSubdivision:"8n",timeSignature:4})}_processTick(t,e){if(this._loop.get(t)&&e>=this._loopEnd&&(this.emit("loopEnd",t),this._clock.setTicksAtTime(this._loopStart,t),e=this._loopStart,this.emit("loopStart",t,this._clock.getSecondsAtTime(t)),this.emit("loop",t)),this._swingAmount>0&&e%this._ppq!=0&&e%(2*this._swingTicks)!=0){const s=e%(2*this._swingTicks)/(2*this._swingTicks),n=Math.sin(s*Math.PI)*this._swingAmount;t+=new So(this.context,2*this._swingTicks/3).toSeconds()*n;}Xn(true),this._timeline.forEachAtTime(e,(e=>e.invoke(t))),Xn(false);}schedule(t,e){const s=new Io(this,{callback:t,time:new Ki(this.context,e).toTicks()});return this._addEvent(s,this._timeline)}scheduleRepeat(t,e,s,n=1/0){const i=new Vo(this,{callback:t,duration:new Zi(this.context,n).toTicks(),interval:new Zi(this.context,e).toTicks(),time:new Ki(this.context,s).toTicks()});return this._addEvent(i,this._repeatedEvents)}scheduleOnce(t,e){const s=new Io(this,{callback:t,once:true,time:new Ki(this.context,e).toTicks()});return this._addEvent(s,this._timeline)}clear(t){if(this._scheduledEvents.hasOwnProperty(t)){const e=this._scheduledEvents[t.toString()];e.timeline.remove(e.event),e.event.dispose(),delete this._scheduledEvents[t.toString()];}return this}_addEvent(t,e){return this._scheduledEvents[t.id.toString()]={event:t,timeline:e},e.add(t),t.id}cancel(t=0){const e=this.toTicks(t);return this._timeline.forEachFrom(e,(t=>this.clear(t.id))),this._repeatedEvents.forEachFrom(e,(t=>this.clear(t.id))),this}_bindClockEvents(){this._clock.on("start",((t,e)=>{e=new So(this.context,e).toSeconds(),this.emit("start",t,e);})),this._clock.on("stop",(t=>{this.emit("stop",t);})),this._clock.on("pause",(t=>{this.emit("pause",t);}));}get state(){return this._clock.getStateAtTime(this.now())}start(t,e){let s;return this.context.resume(),In(e)&&(s=this.toTicks(e)),this._clock.start(t,s),this}stop(t){return this._clock.stop(t),this}pause(t){return this._clock.pause(t),this}toggle(t){return t=this.toSeconds(t),"started"!==this._clock.getStateAtTime(t)?this.start(t):this.stop(t),this}get timeSignature(){return this._timeSignature}set timeSignature(t){Ln(t)&&(t=t[0]/t[1]*4),this._timeSignature=t;}get loopStart(){return new Zi(this.context,this._loopStart,"i").toSeconds()}set loopStart(t){this._loopStart=this.toTicks(t);}get loopEnd(){return new Zi(this.context,this._loopEnd,"i").toSeconds()}set loopEnd(t){this._loopEnd=this.toTicks(t);}get loop(){return this._loop.get(this.now())}set loop(t){this._loop.set(t,this.now());}setLoopPoints(t,e){return this.loopStart=t,this.loopEnd=e,this}get swing(){return this._swingAmount}set swing(t){this._swingAmount=t;}get swingSubdivision(){return new So(this.context,this._swingTicks).toNotation()}set swingSubdivision(t){this._swingTicks=this.toTicks(t);}get position(){const t=this.now(),e=this._clock.getTicksAtTime(t);return new So(this.context,e).toBarsBeatsSixteenths()}set position(t){const e=this.toTicks(t);this.ticks=e;}get seconds(){return this._clock.seconds}set seconds(t){const e=this.now(),s=this._clock.frequency.timeToTicks(t,e);this.ticks=s;}get progress(){if(this.loop){const t=this.now();return (this._clock.getTicksAtTime(t)-this._loopStart)/(this._loopEnd-this._loopStart)}return 0}get ticks(){return this._clock.ticks}set ticks(t){if(this._clock.ticks!==t){const e=this.now();if("started"===this.state){const s=this._clock.getTicksAtTime(e),n=e+this._clock.frequency.getDurationOfTicks(Math.ceil(s)-s,e);this.emit("stop",n),this._clock.setTicksAtTime(t,n),this.emit("start",n,this._clock.getSecondsAtTime(n));}else this.emit("ticks",e),this._clock.setTicksAtTime(t,e);}}getTicksAtTime(t){return this._clock.getTicksAtTime(t)}getSecondsAtTime(t){return this._clock.getSecondsAtTime(t)}get PPQ(){return this._clock.frequency.multiplier}set PPQ(t){this._clock.frequency.multiplier=t;}nextSubdivision(t){if(t=this.toTicks(t),"started"!==this.state)return 0;{const e=this.now(),s=t-this.getTicksAtTime(e)%t;return this._clock.nextTickTime(s,e)}}syncSignal(t,e){const s=this.now();let n=this.bpm,i=1/(60/n.getValueAtTime(s)/this.PPQ),o=[];if("time"===t.units){const t=1/64/i,e=new ho(t),s=new Fo(-1),r=new ho(t);n.chain(e,s,r),n=r,i=1/i,o=[e,s,r];}e||(e=0!==t.getValueAtTime(s)?t.getValueAtTime(s)/i:0);const r=new ho(e);return n.connect(r),r.connect(t._param),o.push(r),this._syncedSignals.push({initial:t.value,nodes:o,signal:t}),t.value=0,this}unsyncSignal(t){for(let e=this._syncedSignals.length-1;e>=0;e--){const s=this._syncedSignals[e];s.signal===t&&(s.nodes.forEach((t=>t.dispose())),s.signal.value=s.initial,this._syncedSignals.splice(e,1));}return this}dispose(){return super.dispose(),this._clock.dispose(),Mi(this,"bpm"),this._timeline.dispose(),this._repeatedEvents.dispose(),this}}Ai.mixin(No),Ti((t=>{t.transport=new No({context:t});})),ki((t=>{t.transport.dispose();}));class Po extends io{constructor(t){super(t),this.input=void 0,this._state=new so("stopped"),this._synced=false,this._scheduled=[],this._syncedStart=Ei,this._syncedStop=Ei,this._state.memory=100,this._state.increasing=true,this._volume=this.output=new Oo({context:this.context,mute:t.mute,volume:t.volume}),this.volume=this._volume.volume,Oi(this,"volume"),this.onstop=t.onstop;}static getDefaults(){return Object.assign(io.getDefaults(),{mute:false,onstop:Ei,volume:0})}get state(){return this._synced?"started"===this.context.transport.state?this._state.getValueAtTime(this.context.transport.seconds):"stopped":this._state.getValueAtTime(this.now())}get mute(){return this._volume.mute}set mute(t){this._volume.mute=t;}_clampToCurrentTime(t){return this._synced?t:Math.max(t,this.context.currentTime)}start(t,e,s){let n=Fn(t)&&this._synced?this.context.transport.seconds:this.toSeconds(t);if(n=this._clampToCurrentTime(n),this._synced||"started"!==this._state.getValueAtTime(n))if(this.log("start",n),this._state.setStateAtTime("started",n),this._synced){const t=this._state.get(n);t&&(t.offset=this.toSeconds(pi(e,0)),t.duration=s?this.toSeconds(s):void 0);const i=this.context.transport.schedule((t=>{this._start(t,e,s);}),n);this._scheduled.push(i),"started"===this.context.transport.state&&this.context.transport.getSecondsAtTime(this.immediate())>n&&this._syncedStart(this.now(),this.context.transport.seconds);}else Gn(this.context),this._start(n,e,s);else Bn(mi(n,this._state.get(n).time),"Start time must be strictly greater than previous start time"),this._state.cancel(n),this._state.setStateAtTime("started",n),this.log("restart",n),this.restart(n,e,s);return this}stop(t){let e=Fn(t)&&this._synced?this.context.transport.seconds:this.toSeconds(t);if(e=this._clampToCurrentTime(e),"started"===this._state.getValueAtTime(e)||In(this._state.getNextState("started",e))){if(this.log("stop",e),this._synced){const t=this.context.transport.schedule(this._stop.bind(this),e);this._scheduled.push(t);}else this._stop(e);this._state.cancel(e),this._state.setStateAtTime("stopped",e);}return this}restart(t,e,s){return t=this.toSeconds(t),"started"===this._state.getValueAtTime(t)&&(this._state.cancel(t),this._restart(t,e,s)),this}sync(){return this._synced||(this._synced=true,this._syncedStart=(t,e)=>{if(mi(e,0)){const s=this._state.get(e);if(s&&"started"===s.state&&s.time!==e){const n=e-this.toSeconds(s.time);let i;s.duration&&(i=this.toSeconds(s.duration)-n),this._start(t,this.toSeconds(s.offset)+n,i);}}},this._syncedStop=t=>{const e=this.context.transport.getSecondsAtTime(Math.max(t-this.sampleTime,0));"started"===this._state.getValueAtTime(e)&&this._stop(t);},this.context.transport.on("start",this._syncedStart),this.context.transport.on("loopStart",this._syncedStart),this.context.transport.on("stop",this._syncedStop),this.context.transport.on("pause",this._syncedStop),this.context.transport.on("loopEnd",this._syncedStop)),this}unsync(){return this._synced&&(this.context.transport.off("stop",this._syncedStop),this.context.transport.off("pause",this._syncedStop),this.context.transport.off("loopEnd",this._syncedStop),this.context.transport.off("start",this._syncedStart),this.context.transport.off("loopStart",this._syncedStart)),this._synced=false,this._scheduled.forEach((t=>this.context.transport.clear(t))),this._scheduled=[],this._state.cancel(0),this._stop(0),this}dispose(){return super.dispose(),this.onstop=Ei,this.unsync(),this._volume.dispose(),this._state.dispose(),this}}class jo extends lo{constructor(){super(ui(jo.getDefaults(),arguments,["url","onload"])),this.name="ToneBufferSource",this._source=this.context.createBufferSource(),this._internalChannels=[this._source],this._sourceStarted=false,this._sourceStopped=false;const t=ui(jo.getDefaults(),arguments,["url","onload"]);ro(this._source,this._gainNode),this._source.onended=()=>this._stopSource(),this.playbackRate=new no({context:this.context,param:this._source.playbackRate,units:"positive",value:t.playbackRate}),this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this._buffer=new Ri(t.url,t.onload,t.onerror),this._internalChannels.push(this._source);}static getDefaults(){return Object.assign(lo.getDefaults(),{url:new Ri,loop:false,loopEnd:0,loopStart:0,onload:Ei,onerror:Ei,playbackRate:1})}get fadeIn(){return this._fadeIn}set fadeIn(t){this._fadeIn=t;}get fadeOut(){return this._fadeOut}set fadeOut(t){this._fadeOut=t;}get curve(){return this._curve}set curve(t){this._curve=t;}start(t,e,s,n=1){Bn(this.buffer.loaded,"buffer is either not set or not loaded");const i=this.toSeconds(t);this._startGain(i,n),e=this.loop?pi(e,this.loopStart):pi(e,0);let o=Math.max(this.toSeconds(e),0);if(this.loop){const t=this.toSeconds(this.loopEnd)||this.buffer.duration,e=this.toSeconds(this.loopStart),s=t-e;gi(o,t)&&(o=(o-e)%s+e),yi(o,this.buffer.duration)&&(o=0);}if(this._source.buffer=this.buffer.get(),this._source.loopEnd=this.toSeconds(this.loopEnd)||this.buffer.duration,vi(o,this.buffer.duration)&&(this._sourceStarted=true,this._source.start(i,o)),In(s)){let t=this.toSeconds(s);t=Math.max(t,0),this.stop(i+t);}return this}_stopSource(t){!this._sourceStopped&&this._sourceStarted&&(this._sourceStopped=true,this._source.stop(this.toSeconds(t)),this._onended());}get loopStart(){return this._source.loopStart}set loopStart(t){this._source.loopStart=this.toSeconds(t);}get loopEnd(){return this._source.loopEnd}set loopEnd(t){this._source.loopEnd=this.toSeconds(t);}get buffer(){return this._buffer}set buffer(t){this._buffer.set(t);}get loop(){return this._source.loop}set loop(t){this._source.loop=t,this._sourceStarted&&this.cancelStop();}dispose(){return super.dispose(),this._source.onended=null,this._source.disconnect(),this._buffer.dispose(),this.playbackRate.dispose(),this}}class Lo extends Po{constructor(){super(ui(Lo.getDefaults(),arguments,["type"])),this.name="Noise",this._source=null;const t=ui(Lo.getDefaults(),arguments,["type"]);this._playbackRate=t.playbackRate,this.type=t.type,this._fadeIn=t.fadeIn,this._fadeOut=t.fadeOut;}static getDefaults(){return Object.assign(Po.getDefaults(),{fadeIn:0,fadeOut:0,playbackRate:1,type:"white"})}get type(){return this._type}set type(t){if(Bn(t in Bo,"Noise: invalid type: "+t),this._type!==t&&(this._type=t,"started"===this.state)){const t=this.now();this._stop(t),this._start(t);}}get playbackRate(){return this._playbackRate}set playbackRate(t){this._playbackRate=t,this._source&&(this._source.playbackRate.value=t);}_start(t){const e=Bo[this._type];this._source=new jo({url:e,context:this.context,fadeIn:this._fadeIn,fadeOut:this._fadeOut,loop:true,onended:()=>this.onstop(this),playbackRate:this._playbackRate}).connect(this.output),this._source.start(this.toSeconds(t),Math.random()*(e.duration-.001));}_stop(t){this._source&&(this._source.stop(this.toSeconds(t)),this._source=null);}get fadeIn(){return this._fadeIn}set fadeIn(t){this._fadeIn=t,this._source&&(this._source.fadeIn=this._fadeIn);}get fadeOut(){return this._fadeOut}set fadeOut(t){this._fadeOut=t,this._source&&(this._source.fadeOut=this._fadeOut);}_restart(t){this._stop(t),this._start(t);}dispose(){return super.dispose(),this._source&&this._source.disconnect(),this}}const zo=220500,Wo={brown:null,pink:null,white:null},Bo={get brown(){if(!Wo.brown){const t=[];for(let e=0;e<2;e++){const s=new Float32Array(zo);t[e]=s;let n=0;for(let t=0;t<zo;t++){const e=2*Math.random()-1;s[t]=(n+.02*e)/1.02,n=s[t],s[t]*=3.5;}}Wo.brown=(new Ri).fromArray(t);}return Wo.brown},get pink(){if(!Wo.pink){const t=[];for(let e=0;e<2;e++){const s=new Float32Array(zo);let n,i,o,r,a,c,h;t[e]=s,n=i=o=r=a=c=h=0;for(let t=0;t<zo;t++){const e=2*Math.random()-1;n=.99886*n+.0555179*e,i=.99332*i+.0750759*e,o=.969*o+.153852*e,r=.8665*r+.3104856*e,a=.55*a+.5329522*e,c=-0.7616*c-.016898*e,s[t]=n+i+o+r+a+c+h+.5362*e,s[t]*=.11,h=.115926*e;}}Wo.pink=(new Ri).fromArray(t);}return Wo.pink},get white(){if(!Wo.white){const t=[];for(let e=0;e<2;e++){const s=new Float32Array(zo);t[e]=s;for(let t=0;t<zo;t++)s[t]=2*Math.random()-1;}Wo.white=(new Ri).fromArray(t);}return Wo.white}};class Uo extends io{constructor(){super(ui(Uo.getDefaults(),arguments,["volume"])),this.name="UserMedia";const t=ui(Uo.getDefaults(),arguments,["volume"]);this._volume=this.output=new Oo({context:this.context,volume:t.volume}),this.volume=this._volume.volume,Oi(this,"volume"),this.mute=t.mute;}static getDefaults(){return Object.assign(io.getDefaults(),{mute:false,volume:0})}open(t){return ni(this,void 0,void 0,(function*(){Bn(Uo.supported,"UserMedia is not supported"),"started"===this.state&&this.close();const e=yield Uo.enumerateDevices();Nn(t)?this._device=e[t]:(this._device=e.find((e=>e.label===t||e.deviceId===t)),!this._device&&e.length>0&&(this._device=e[0]),Bn(In(this._device),`No matching device ${t}`));const s={audio:{echoCancellation:false,sampleRate:this.context.sampleRate,noiseSuppression:false,mozNoiseSuppression:false}};this._device&&(s.audio.deviceId=this._device.deviceId);const n=yield navigator.mediaDevices.getUserMedia(s);if(!this._stream){this._stream=n;const t=this.context.createMediaStreamSource(n);ro(t,this.output),this._mediaStream=t;}return this}))}close(){return this._stream&&this._mediaStream&&(this._stream.getAudioTracks().forEach((t=>{t.stop();})),this._stream=void 0,this._mediaStream.disconnect(),this._mediaStream=void 0),this._device=void 0,this}static enumerateDevices(){return ni(this,void 0,void 0,(function*(){return (yield navigator.mediaDevices.enumerateDevices()).filter((t=>"audioinput"===t.kind))}))}get state(){return this._stream&&this._stream.active?"started":"stopped"}get deviceId(){return this._device?this._device.deviceId:void 0}get groupId(){return this._device?this._device.groupId:void 0}get label(){return this._device?this._device.label:void 0}get mute(){return this._volume.mute}set mute(t){this._volume.mute=t;}dispose(){return super.dispose(),this.close(),this._volume.dispose(),this.volume.dispose(),this}static get supported(){return In(navigator.mediaDevices)&&In(navigator.mediaDevices.getUserMedia)}}function Go(t,e){return ni(this,void 0,void 0,(function*(){const s=e/t.context.sampleRate,n=new qi(1,s,t.context.sampleRate);return new t.constructor(Object.assign(t.get(),{frequency:2/s,detune:0,context:n})).toDestination().start(0),(yield n.render()).getChannelData(0)}))}class Qo extends lo{constructor(){super(ui(Qo.getDefaults(),arguments,["frequency","type"])),this.name="ToneOscillatorNode",this._oscillator=this.context.createOscillator(),this._internalChannels=[this._oscillator];const t=ui(Qo.getDefaults(),arguments,["frequency","type"]);ro(this._oscillator,this._gainNode),this.type=t.type,this.frequency=new no({context:this.context,param:this._oscillator.frequency,units:"frequency",value:t.frequency}),this.detune=new no({context:this.context,param:this._oscillator.detune,units:"cents",value:t.detune}),Oi(this,["frequency","detune"]);}static getDefaults(){return Object.assign(lo.getDefaults(),{detune:0,frequency:440,type:"sine"})}start(t){const e=this.toSeconds(t);return this.log("start",e),this._startGain(e),this._oscillator.start(e),this}_stopSource(t){this._oscillator.stop(t);}setPeriodicWave(t){return this._oscillator.setPeriodicWave(t),this}get type(){return this._oscillator.type}set type(t){this._oscillator.type=t;}dispose(){return super.dispose(),"started"===this.state&&this.stop(),this._oscillator.disconnect(),this.frequency.dispose(),this.detune.dispose(),this}}class Zo extends Po{constructor(){super(ui(Zo.getDefaults(),arguments,["frequency","type"])),this.name="Oscillator",this._oscillator=null;const t=ui(Zo.getDefaults(),arguments,["frequency","type"]);this.frequency=new po({context:this.context,units:"frequency",value:t.frequency}),Oi(this,"frequency"),this.detune=new po({context:this.context,units:"cents",value:t.detune}),Oi(this,"detune"),this._partials=t.partials,this._partialCount=t.partialCount,this._type=t.type,t.partialCount&&"custom"!==t.type&&(this._type=this.baseType+t.partialCount.toString()),this.phase=t.phase;}static getDefaults(){return Object.assign(Po.getDefaults(),{detune:0,frequency:440,partialCount:0,partials:[],phase:0,type:"sine"})}_start(t){const e=this.toSeconds(t),s=new Qo({context:this.context,onended:()=>this.onstop(this)});this._oscillator=s,this._wave?this._oscillator.setPeriodicWave(this._wave):this._oscillator.type=this._type,this._oscillator.connect(this.output),this.frequency.connect(this._oscillator.frequency),this.detune.connect(this._oscillator.detune),this._oscillator.start(e);}_stop(t){const e=this.toSeconds(t);this._oscillator&&this._oscillator.stop(e);}_restart(t){const e=this.toSeconds(t);return this.log("restart",e),this._oscillator&&this._oscillator.cancelStop(),this._state.cancel(e),this}syncFrequency(){return this.context.transport.syncSignal(this.frequency),this}unsyncFrequency(){return this.context.transport.unsyncSignal(this.frequency),this}_getCachedPeriodicWave(){if("custom"===this._type)return Zo._periodicWaveCache.find((t=>{return t.phase===this._phase&&(e=t.partials,s=this._partials,e.length===s.length&&e.every(((t,e)=>s[e]===t)));var e,s;}));{const t=Zo._periodicWaveCache.find((t=>t.type===this._type&&t.phase===this._phase));return this._partialCount=t?t.partialCount:this._partialCount,t}}get type(){return this._type}set type(t){this._type=t;const e=-1!==["sine","square","sawtooth","triangle"].indexOf(t);if(0===this._phase&&e)this._wave=void 0,this._partialCount=0,null!==this._oscillator&&(this._oscillator.type=t);else {const e=this._getCachedPeriodicWave();if(In(e)){const{partials:t,wave:s}=e;this._wave=s,this._partials=t,null!==this._oscillator&&this._oscillator.setPeriodicWave(this._wave);}else {const[e,s]=this._getRealImaginary(t,this._phase),n=this.context.createPeriodicWave(e,s);this._wave=n,null!==this._oscillator&&this._oscillator.setPeriodicWave(this._wave),Zo._periodicWaveCache.push({imag:s,partialCount:this._partialCount,partials:this._partials,phase:this._phase,real:e,type:this._type,wave:this._wave}),Zo._periodicWaveCache.length>100&&Zo._periodicWaveCache.shift();}}}get baseType(){return this._type.replace(this.partialCount.toString(),"")}set baseType(t){this.partialCount&&"custom"!==this._type&&"custom"!==t?this.type=t+this.partialCount:this.type=t;}get partialCount(){return this._partialCount}set partialCount(t){Un(t,0);let e=this._type;const s=/^(sine|triangle|square|sawtooth)(\d+)$/.exec(this._type);if(s&&(e=s[1]),"custom"!==this._type)this.type=0===t?e:e+t.toString();else {const e=new Float32Array(t);this._partials.forEach(((t,s)=>e[s]=t)),this._partials=Array.from(e),this.type=this._type;}}_getRealImaginary(t,e){let s=2048;const n=new Float32Array(s),i=new Float32Array(s);let o=1;if("custom"===t){if(o=this._partials.length+1,this._partialCount=this._partials.length,s=o,0===this._partials.length)return [n,i]}else {const e=/^(sine|triangle|square|sawtooth)(\d+)$/.exec(t);e?(o=parseInt(e[2],10)+1,this._partialCount=parseInt(e[2],10),t=e[1],o=Math.max(o,2),s=o):this._partialCount=0,this._partials=[];}for(let r=1;r<s;++r){const s=2/(r*Math.PI);let a;switch(t){case "sine":a=r<=o?1:0,this._partials[r-1]=a;break;case "square":a=1&r?2*s:0,this._partials[r-1]=a;break;case "sawtooth":a=s*(1&r?1:-1),this._partials[r-1]=a;break;case "triangle":a=1&r?s*s*2*(r-1>>1&1?-1:1):0,this._partials[r-1]=a;break;case "custom":a=this._partials[r-1];break;default:throw new TypeError("Oscillator: invalid type: "+t)}0!==a?(n[r]=-a*Math.sin(e*r),i[r]=a*Math.cos(e*r)):(n[r]=0,i[r]=0);}return [n,i]}_inverseFFT(t,e,s){let n=0;const i=t.length;for(let o=0;o<i;o++)n+=t[o]*Math.cos(o*s)+e[o]*Math.sin(o*s);return n}getInitialValue(){const[t,e]=this._getRealImaginary(this._type,0);let s=0;const n=2*Math.PI;for(let i=0;i<32;i++)s=Math.max(this._inverseFFT(t,e,i/32*n),s);return xi(-this._inverseFFT(t,e,this._phase)/s,-1,1)}get partials(){return this._partials.slice(0,this.partialCount)}set partials(t){this._partials=t,this._partialCount=this._partials.length,t.length&&(this.type="custom");}get phase(){return this._phase*(180/Math.PI)}set phase(t){this._phase=t*Math.PI/180,this.type=this._type;}asArray(t=1024){return ni(this,void 0,void 0,(function*(){return Go(this,t)}))}dispose(){return super.dispose(),null!==this._oscillator&&this._oscillator.dispose(),this._wave=void 0,this.frequency.dispose(),this.detune.dispose(),this}}Zo._periodicWaveCache=[];class Xo extends Ro{constructor(){super(...arguments),this.name="AudioToGain",this._norm=new qo({context:this.context,mapping:t=>(t+1)/2}),this.input=this._norm,this.output=this._norm;}dispose(){return super.dispose(),this._norm.dispose(),this}}class Yo extends po{constructor(){super(Object.assign(ui(Yo.getDefaults(),arguments,["value"]))),this.name="Multiply",this.override=false;const t=ui(Yo.getDefaults(),arguments,["value"]);this._mult=this.input=this.output=new ho({context:this.context,minValue:t.minValue,maxValue:t.maxValue}),this.factor=this._param=this._mult.gain,this.factor.setValueAtTime(t.value,0);}static getDefaults(){return Object.assign(po.getDefaults(),{value:0})}dispose(){return super.dispose(),this._mult.dispose(),this}}class $o extends Po{constructor(){super(ui($o.getDefaults(),arguments,["frequency","type","modulationType"])),this.name="AMOscillator",this._modulationScale=new Xo({context:this.context}),this._modulationNode=new ho({context:this.context});const t=ui($o.getDefaults(),arguments,["frequency","type","modulationType"]);this._carrier=new Zo({context:this.context,detune:t.detune,frequency:t.frequency,onstop:()=>this.onstop(this),phase:t.phase,type:t.type}),this.frequency=this._carrier.frequency,this.detune=this._carrier.detune,this._modulator=new Zo({context:this.context,phase:t.phase,type:t.modulationType}),this.harmonicity=new Yo({context:this.context,units:"positive",value:t.harmonicity}),this.frequency.chain(this.harmonicity,this._modulator.frequency),this._modulator.chain(this._modulationScale,this._modulationNode.gain),this._carrier.chain(this._modulationNode,this.output),Oi(this,["frequency","detune","harmonicity"]);}static getDefaults(){return Object.assign(Zo.getDefaults(),{harmonicity:1,modulationType:"square"})}_start(t){this._modulator.start(t),this._carrier.start(t);}_stop(t){this._modulator.stop(t),this._carrier.stop(t);}_restart(t){this._modulator.restart(t),this._carrier.restart(t);}get type(){return this._carrier.type}set type(t){this._carrier.type=t;}get baseType(){return this._carrier.baseType}set baseType(t){this._carrier.baseType=t;}get partialCount(){return this._carrier.partialCount}set partialCount(t){this._carrier.partialCount=t;}get modulationType(){return this._modulator.type}set modulationType(t){this._modulator.type=t;}get phase(){return this._carrier.phase}set phase(t){this._carrier.phase=t,this._modulator.phase=t;}get partials(){return this._carrier.partials}set partials(t){this._carrier.partials=t;}asArray(t=1024){return ni(this,void 0,void 0,(function*(){return Go(this,t)}))}dispose(){return super.dispose(),this.frequency.dispose(),this.detune.dispose(),this.harmonicity.dispose(),this._carrier.dispose(),this._modulator.dispose(),this._modulationNode.dispose(),this._modulationScale.dispose(),this}}class Ho extends Po{constructor(){super(ui(Ho.getDefaults(),arguments,["frequency","type","modulationType"])),this.name="FMOscillator",this._modulationNode=new ho({context:this.context,gain:0});const t=ui(Ho.getDefaults(),arguments,["frequency","type","modulationType"]);this._carrier=new Zo({context:this.context,detune:t.detune,frequency:0,onstop:()=>this.onstop(this),phase:t.phase,type:t.type}),this.detune=this._carrier.detune,this.frequency=new po({context:this.context,units:"frequency",value:t.frequency}),this._modulator=new Zo({context:this.context,phase:t.phase,type:t.modulationType}),this.harmonicity=new Yo({context:this.context,units:"positive",value:t.harmonicity}),this.modulationIndex=new Yo({context:this.context,units:"positive",value:t.modulationIndex}),this.frequency.connect(this._carrier.frequency),this.frequency.chain(this.harmonicity,this._modulator.frequency),this.frequency.chain(this.modulationIndex,this._modulationNode),this._modulator.connect(this._modulationNode.gain),this._modulationNode.connect(this._carrier.frequency),this._carrier.connect(this.output),this.detune.connect(this._modulator.detune),Oi(this,["modulationIndex","frequency","detune","harmonicity"]);}static getDefaults(){return Object.assign(Zo.getDefaults(),{harmonicity:1,modulationIndex:2,modulationType:"square"})}_start(t){this._modulator.start(t),this._carrier.start(t);}_stop(t){this._modulator.stop(t),this._carrier.stop(t);}_restart(t){return this._modulator.restart(t),this._carrier.restart(t),this}get type(){return this._carrier.type}set type(t){this._carrier.type=t;}get baseType(){return this._carrier.baseType}set baseType(t){this._carrier.baseType=t;}get partialCount(){return this._carrier.partialCount}set partialCount(t){this._carrier.partialCount=t;}get modulationType(){return this._modulator.type}set modulationType(t){this._modulator.type=t;}get phase(){return this._carrier.phase}set phase(t){this._carrier.phase=t,this._modulator.phase=t;}get partials(){return this._carrier.partials}set partials(t){this._carrier.partials=t;}asArray(t=1024){return ni(this,void 0,void 0,(function*(){return Go(this,t)}))}dispose(){return super.dispose(),this.frequency.dispose(),this.harmonicity.dispose(),this._carrier.dispose(),this._modulator.dispose(),this._modulationNode.dispose(),this.modulationIndex.dispose(),this}}class Jo extends Po{constructor(){super(ui(Jo.getDefaults(),arguments,["frequency","width"])),this.name="PulseOscillator",this._widthGate=new ho({context:this.context,gain:0}),this._thresh=new qo({context:this.context,mapping:t=>t<=0?-1:1});const t=ui(Jo.getDefaults(),arguments,["frequency","width"]);this.width=new po({context:this.context,units:"audioRange",value:t.width}),this._triangle=new Zo({context:this.context,detune:t.detune,frequency:t.frequency,onstop:()=>this.onstop(this),phase:t.phase,type:"triangle"}),this.frequency=this._triangle.frequency,this.detune=this._triangle.detune,this._triangle.chain(this._thresh,this.output),this.width.chain(this._widthGate,this._thresh),Oi(this,["width","frequency","detune"]);}static getDefaults(){return Object.assign(Po.getDefaults(),{detune:0,frequency:440,phase:0,type:"pulse",width:.2})}_start(t){t=this.toSeconds(t),this._triangle.start(t),this._widthGate.gain.setValueAtTime(1,t);}_stop(t){t=this.toSeconds(t),this._triangle.stop(t),this._widthGate.gain.cancelScheduledValues(t),this._widthGate.gain.setValueAtTime(0,t);}_restart(t){this._triangle.restart(t),this._widthGate.gain.cancelScheduledValues(t),this._widthGate.gain.setValueAtTime(1,t);}get phase(){return this._triangle.phase}set phase(t){this._triangle.phase=t;}get type(){return "pulse"}get baseType(){return "pulse"}get partials(){return []}get partialCount(){return 0}set carrierType(t){this._triangle.type=t;}asArray(t=1024){return ni(this,void 0,void 0,(function*(){return Go(this,t)}))}dispose(){return super.dispose(),this._triangle.dispose(),this.width.dispose(),this._widthGate.dispose(),this._thresh.dispose(),this}}class Ko extends Po{constructor(){super(ui(Ko.getDefaults(),arguments,["frequency","type","spread"])),this.name="FatOscillator",this._oscillators=[];const t=ui(Ko.getDefaults(),arguments,["frequency","type","spread"]);this.frequency=new po({context:this.context,units:"frequency",value:t.frequency}),this.detune=new po({context:this.context,units:"cents",value:t.detune}),this._spread=t.spread,this._type=t.type,this._phase=t.phase,this._partials=t.partials,this._partialCount=t.partialCount,this.count=t.count,Oi(this,["frequency","detune"]);}static getDefaults(){return Object.assign(Zo.getDefaults(),{count:3,spread:20,type:"sawtooth"})}_start(t){t=this.toSeconds(t),this._forEach((e=>e.start(t)));}_stop(t){t=this.toSeconds(t),this._forEach((e=>e.stop(t)));}_restart(t){this._forEach((e=>e.restart(t)));}_forEach(t){for(let e=0;e<this._oscillators.length;e++)t(this._oscillators[e],e);}get type(){return this._type}set type(t){this._type=t,this._forEach((e=>e.type=t));}get spread(){return this._spread}set spread(t){if(this._spread=t,this._oscillators.length>1){const e=-t/2,s=t/(this._oscillators.length-1);this._forEach(((t,n)=>t.detune.value=e+s*n));}}get count(){return this._oscillators.length}set count(t){if(Un(t,1),this._oscillators.length!==t){this._forEach((t=>t.dispose())),this._oscillators=[];for(let e=0;e<t;e++){const s=new Zo({context:this.context,volume:-6-1.1*t,type:this._type,phase:this._phase+e/t*360,partialCount:this._partialCount,onstop:0===e?()=>this.onstop(this):Ei});"custom"===this.type&&(s.partials=this._partials),this.frequency.connect(s.frequency),this.detune.connect(s.detune),s.detune.overridden=false,s.connect(this.output),this._oscillators[e]=s;}this.spread=this._spread,"started"===this.state&&this._forEach((t=>t.start()));}}get phase(){return this._phase}set phase(t){this._phase=t,this._forEach(((t,e)=>t.phase=this._phase+e/this.count*360));}get baseType(){return this._oscillators[0].baseType}set baseType(t){this._forEach((e=>e.baseType=t)),this._type=this._oscillators[0].type;}get partials(){return this._oscillators[0].partials}set partials(t){this._partials=t,this._partialCount=this._partials.length,t.length&&(this._type="custom",this._forEach((e=>e.partials=t)));}get partialCount(){return this._oscillators[0].partialCount}set partialCount(t){this._partialCount=t,this._forEach((e=>e.partialCount=t)),this._type=this._oscillators[0].type;}asArray(t=1024){return ni(this,void 0,void 0,(function*(){return Go(this,t)}))}dispose(){return super.dispose(),this.frequency.dispose(),this.detune.dispose(),this._forEach((t=>t.dispose())),this}}class tr extends Po{constructor(){super(ui(tr.getDefaults(),arguments,["frequency","modulationFrequency"])),this.name="PWMOscillator",this.sourceType="pwm",this._scale=new Yo({context:this.context,value:2});const t=ui(tr.getDefaults(),arguments,["frequency","modulationFrequency"]);this._pulse=new Jo({context:this.context,frequency:t.modulationFrequency}),this._pulse.carrierType="sine",this.modulationFrequency=this._pulse.frequency,this._modulator=new Zo({context:this.context,detune:t.detune,frequency:t.frequency,onstop:()=>this.onstop(this),phase:t.phase}),this.frequency=this._modulator.frequency,this.detune=this._modulator.detune,this._modulator.chain(this._scale,this._pulse.width),this._pulse.connect(this.output),Oi(this,["modulationFrequency","frequency","detune"]);}static getDefaults(){return Object.assign(Po.getDefaults(),{detune:0,frequency:440,modulationFrequency:.4,phase:0,type:"pwm"})}_start(t){t=this.toSeconds(t),this._modulator.start(t),this._pulse.start(t);}_stop(t){t=this.toSeconds(t),this._modulator.stop(t),this._pulse.stop(t);}_restart(t){this._modulator.restart(t),this._pulse.restart(t);}get type(){return "pwm"}get baseType(){return "pwm"}get partials(){return []}get partialCount(){return 0}get phase(){return this._modulator.phase}set phase(t){this._modulator.phase=t;}asArray(t=1024){return ni(this,void 0,void 0,(function*(){return Go(this,t)}))}dispose(){return super.dispose(),this._pulse.dispose(),this._scale.dispose(),this._modulator.dispose(),this}}const er={am:$o,fat:Ko,fm:Ho,oscillator:Zo,pulse:Jo,pwm:tr};class sr extends Po{constructor(){super(ui(sr.getDefaults(),arguments,["frequency","type"])),this.name="OmniOscillator";const t=ui(sr.getDefaults(),arguments,["frequency","type"]);this.frequency=new po({context:this.context,units:"frequency",value:t.frequency}),this.detune=new po({context:this.context,units:"cents",value:t.detune}),Oi(this,["frequency","detune"]),this.set(t);}static getDefaults(){return Object.assign(Zo.getDefaults(),Ho.getDefaults(),$o.getDefaults(),Ko.getDefaults(),Jo.getDefaults(),tr.getDefaults())}_start(t){this._oscillator.start(t);}_stop(t){this._oscillator.stop(t);}_restart(t){return this._oscillator.restart(t),this}get type(){let t="";return ["am","fm","fat"].some((t=>this._sourceType===t))&&(t=this._sourceType),t+this._oscillator.type}set type(t){"fm"===t.substr(0,2)?(this._createNewOscillator("fm"),this._oscillator=this._oscillator,this._oscillator.type=t.substr(2)):"am"===t.substr(0,2)?(this._createNewOscillator("am"),this._oscillator=this._oscillator,this._oscillator.type=t.substr(2)):"fat"===t.substr(0,3)?(this._createNewOscillator("fat"),this._oscillator=this._oscillator,this._oscillator.type=t.substr(3)):"pwm"===t?(this._createNewOscillator("pwm"),this._oscillator=this._oscillator):"pulse"===t?this._createNewOscillator("pulse"):(this._createNewOscillator("oscillator"),this._oscillator=this._oscillator,this._oscillator.type=t);}get partials(){return this._oscillator.partials}set partials(t){this._getOscType(this._oscillator,"pulse")||this._getOscType(this._oscillator,"pwm")||(this._oscillator.partials=t);}get partialCount(){return this._oscillator.partialCount}set partialCount(t){this._getOscType(this._oscillator,"pulse")||this._getOscType(this._oscillator,"pwm")||(this._oscillator.partialCount=t);}set(t){return Reflect.has(t,"type")&&t.type&&(this.type=t.type),super.set(t),this}_createNewOscillator(t){if(t!==this._sourceType){this._sourceType=t;const e=er[t],s=this.now();if(this._oscillator){const t=this._oscillator;t.stop(s),this.context.setTimeout((()=>t.dispose()),this.blockTime);}this._oscillator=new e({context:this.context}),this.frequency.connect(this._oscillator.frequency),this.detune.connect(this._oscillator.detune),this._oscillator.connect(this.output),this._oscillator.onstop=()=>this.onstop(this),"started"===this.state&&this._oscillator.start(s);}}get phase(){return this._oscillator.phase}set phase(t){this._oscillator.phase=t;}get sourceType(){return this._sourceType}set sourceType(t){let e="sine";"pwm"!==this._oscillator.type&&"pulse"!==this._oscillator.type&&(e=this._oscillator.type),"fm"===t?this.type="fm"+e:"am"===t?this.type="am"+e:"fat"===t?this.type="fat"+e:"oscillator"===t?this.type=e:"pulse"===t?this.type="pulse":"pwm"===t&&(this.type="pwm");}_getOscType(t,e){return t instanceof er[e]}get baseType(){return this._oscillator.baseType}set baseType(t){this._getOscType(this._oscillator,"pulse")||this._getOscType(this._oscillator,"pwm")||"pulse"===t||"pwm"===t||(this._oscillator.baseType=t);}get width(){return this._getOscType(this._oscillator,"pulse")?this._oscillator.width:void 0}get count(){return this._getOscType(this._oscillator,"fat")?this._oscillator.count:void 0}set count(t){this._getOscType(this._oscillator,"fat")&&Nn(t)&&(this._oscillator.count=t);}get spread(){return this._getOscType(this._oscillator,"fat")?this._oscillator.spread:void 0}set spread(t){this._getOscType(this._oscillator,"fat")&&Nn(t)&&(this._oscillator.spread=t);}get modulationType(){return this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am")?this._oscillator.modulationType:void 0}set modulationType(t){(this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am"))&&zn(t)&&(this._oscillator.modulationType=t);}get modulationIndex(){return this._getOscType(this._oscillator,"fm")?this._oscillator.modulationIndex:void 0}get harmonicity(){return this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am")?this._oscillator.harmonicity:void 0}get modulationFrequency(){return this._getOscType(this._oscillator,"pwm")?this._oscillator.modulationFrequency:void 0}asArray(t=1024){return ni(this,void 0,void 0,(function*(){return Go(this,t)}))}dispose(){return super.dispose(),this.detune.dispose(),this.frequency.dispose(),this._oscillator.dispose(),this}}class nr extends po{constructor(){super(Object.assign(ui(nr.getDefaults(),arguments,["value"]))),this.override=false,this.name="Add",this._sum=new ho({context:this.context}),this.input=this._sum,this.output=this._sum,this.addend=this._param,oo(this._constantSource,this._sum);}static getDefaults(){return Object.assign(po.getDefaults(),{value:0})}dispose(){return super.dispose(),this._sum.dispose(),this}}class ir extends Ro{constructor(){super(Object.assign(ui(ir.getDefaults(),arguments,["min","max"]))),this.name="Scale";const t=ui(ir.getDefaults(),arguments,["min","max"]);this._mult=this.input=new Yo({context:this.context,value:t.max-t.min}),this._add=this.output=new nr({context:this.context,value:t.min}),this._min=t.min,this._max=t.max,this.input.connect(this.output);}static getDefaults(){return Object.assign(Ro.getDefaults(),{max:1,min:0})}get min(){return this._min}set min(t){this._min=t,this._setRange();}get max(){return this._max}set max(t){this._max=t,this._setRange();}_setRange(){this._add.value=this._min,this._mult.value=this._max-this._min;}dispose(){return super.dispose(),this._add.dispose(),this._mult.dispose(),this}}class or extends Ro{constructor(){super(Object.assign(ui(or.getDefaults(),arguments))),this.name="Zero",this._gain=new ho({context:this.context}),this.output=this._gain,this.input=void 0,ro(this.context.getConstant(0),this._gain);}dispose(){return super.dispose(),ao(this.context.getConstant(0),this._gain),this}}class rr extends io{constructor(){super(ui(rr.getDefaults(),arguments,["frequency","min","max"])),this.name="LFO",this._stoppedValue=0,this._units="number",this.convert=true,this._fromType=no.prototype._fromType,this._toType=no.prototype._toType,this._is=no.prototype._is,this._clampValue=no.prototype._clampValue;const t=ui(rr.getDefaults(),arguments,["frequency","min","max"]);this._oscillator=new Zo(t),this.frequency=this._oscillator.frequency,this._amplitudeGain=new ho({context:this.context,gain:t.amplitude,units:"normalRange"}),this.amplitude=this._amplitudeGain.gain,this._stoppedSignal=new po({context:this.context,units:"audioRange",value:0}),this._zeros=new or({context:this.context}),this._a2g=new Xo({context:this.context}),this._scaler=this.output=new ir({context:this.context,max:t.max,min:t.min}),this.units=t.units,this.min=t.min,this.max=t.max,this._oscillator.chain(this._amplitudeGain,this._a2g,this._scaler),this._zeros.connect(this._a2g),this._stoppedSignal.connect(this._a2g),Oi(this,["amplitude","frequency"]),this.phase=t.phase;}static getDefaults(){return Object.assign(Zo.getDefaults(),{amplitude:1,frequency:"4n",max:1,min:0,type:"sine",units:"number"})}start(t){return t=this.toSeconds(t),this._stoppedSignal.setValueAtTime(0,t),this._oscillator.start(t),this}stop(t){return t=this.toSeconds(t),this._stoppedSignal.setValueAtTime(this._stoppedValue,t),this._oscillator.stop(t),this}sync(){return this._oscillator.sync(),this._oscillator.syncFrequency(),this}unsync(){return this._oscillator.unsync(),this._oscillator.unsyncFrequency(),this}_setStoppedValue(){this._stoppedValue=this._oscillator.getInitialValue(),this._stoppedSignal.value=this._stoppedValue;}get min(){return this._toType(this._scaler.min)}set min(t){t=this._fromType(t),this._scaler.min=t;}get max(){return this._toType(this._scaler.max)}set max(t){t=this._fromType(t),this._scaler.max=t;}get type(){return this._oscillator.type}set type(t){this._oscillator.type=t,this._setStoppedValue();}get partials(){return this._oscillator.partials}set partials(t){this._oscillator.partials=t,this._setStoppedValue();}get phase(){return this._oscillator.phase}set phase(t){this._oscillator.phase=t,this._setStoppedValue();}get units(){return this._units}set units(t){const e=this.min,s=this.max;this._units=t,this.min=e,this.max=s;}get state(){return this._oscillator.state}connect(t,e,s){return (t instanceof no||t instanceof po)&&(this.convert=t.convert,this.units=t.units),fo(this,t,e,s),this}dispose(){return super.dispose(),this._oscillator.dispose(),this._stoppedSignal.dispose(),this._zeros.dispose(),this._scaler.dispose(),this._a2g.dispose(),this._amplitudeGain.dispose(),this.amplitude.dispose(),this}}function ar(t,e=1/0){const s=new WeakMap;return function(n,i){Reflect.defineProperty(n,i,{configurable:true,enumerable:true,get:function(){return s.get(this)},set:function(n){Un(n,t,e),s.set(this,n);}});}}function cr(t,e=1/0){const s=new WeakMap;return function(n,i){Reflect.defineProperty(n,i,{configurable:true,enumerable:true,get:function(){return s.get(this)},set:function(n){Un(this.toSeconds(n),t,e),s.set(this,n);}});}}class hr extends Po{constructor(){super(ui(hr.getDefaults(),arguments,["url","onload"])),this.name="Player",this._activeSources=new Set;const t=ui(hr.getDefaults(),arguments,["url","onload"]);this._buffer=new Ri({onload:this._onload.bind(this,t.onload),onerror:t.onerror,reverse:t.reverse,url:t.url}),this.autostart=t.autostart,this._loop=t.loop,this._loopStart=t.loopStart,this._loopEnd=t.loopEnd,this._playbackRate=t.playbackRate,this.fadeIn=t.fadeIn,this.fadeOut=t.fadeOut;}static getDefaults(){return Object.assign(Po.getDefaults(),{autostart:false,fadeIn:0,fadeOut:0,loop:false,loopEnd:0,loopStart:0,onload:Ei,onerror:Ei,playbackRate:1,reverse:false})}load(t){return ni(this,void 0,void 0,(function*(){return yield this._buffer.load(t),this._onload(),this}))}_onload(t=Ei){t(),this.autostart&&this.start();}_onSourceEnd(t){this.onstop(this),this._activeSources.delete(t),0!==this._activeSources.size||this._synced||"started"!==this._state.getValueAtTime(this.now())||(this._state.cancel(this.now()),this._state.setStateAtTime("stopped",this.now()));}start(t,e,s){return super.start(t,e,s),this}_start(t,e,s){e=this._loop?pi(e,this._loopStart):pi(e,0);const n=this.toSeconds(e),i=s;s=pi(s,Math.max(this._buffer.duration-n,0));let o=this.toSeconds(s);o/=this._playbackRate,t=this.toSeconds(t);const r=new jo({url:this._buffer,context:this.context,fadeIn:this.fadeIn,fadeOut:this.fadeOut,loop:this._loop,loopEnd:this._loopEnd,loopStart:this._loopStart,onended:this._onSourceEnd.bind(this),playbackRate:this._playbackRate}).connect(this.output);this._loop||this._synced||(this._state.cancel(t+o),this._state.setStateAtTime("stopped",t+o,{implicitEnd:true})),this._activeSources.add(r),this._loop&&Fn(i)?r.start(t,n):r.start(t,n,o-this.toSeconds(this.fadeOut));}_stop(t){const e=this.toSeconds(t);this._activeSources.forEach((t=>t.stop(e)));}restart(t,e,s){return super.restart(t,e,s),this}_restart(t,e,s){var n;null===(n=[...this._activeSources].pop())||void 0===n||n.stop(t),this._start(t,e,s);}seek(t,e){const s=this.toSeconds(e);if("started"===this._state.getValueAtTime(s)){const e=this.toSeconds(t);this._stop(s),this._start(s,e);}return this}setLoopPoints(t,e){return this.loopStart=t,this.loopEnd=e,this}get loopStart(){return this._loopStart}set loopStart(t){this._loopStart=t,this.buffer.loaded&&Un(this.toSeconds(t),0,this.buffer.duration),this._activeSources.forEach((e=>{e.loopStart=t;}));}get loopEnd(){return this._loopEnd}set loopEnd(t){this._loopEnd=t,this.buffer.loaded&&Un(this.toSeconds(t),0,this.buffer.duration),this._activeSources.forEach((e=>{e.loopEnd=t;}));}get buffer(){return this._buffer}set buffer(t){this._buffer.set(t);}get loop(){return this._loop}set loop(t){if(this._loop!==t&&(this._loop=t,this._activeSources.forEach((e=>{e.loop=t;})),t)){const t=this._state.getNextState("stopped",this.now());t&&this._state.cancel(t.time);}}get playbackRate(){return this._playbackRate}set playbackRate(t){this._playbackRate=t;const e=this.now(),s=this._state.getNextState("stopped",e);s&&s.implicitEnd&&(this._state.cancel(s.time),this._activeSources.forEach((t=>t.cancelStop()))),this._activeSources.forEach((s=>{s.playbackRate.setValueAtTime(t,e);}));}get reverse(){return this._buffer.reverse}set reverse(t){this._buffer.reverse=t;}get loaded(){return this._buffer.loaded}dispose(){return super.dispose(),this._activeSources.forEach((t=>t.dispose())),this._activeSources.clear(),this._buffer.dispose(),this}}si([cr(0)],hr.prototype,"fadeIn",void 0),si([cr(0)],hr.prototype,"fadeOut",void 0);class lr extends io{constructor(){super(ui(lr.getDefaults(),arguments,["urls","onload"],"urls")),this.name="Players",this.input=void 0,this._players=new Map;const t=ui(lr.getDefaults(),arguments,["urls","onload"],"urls");this._volume=this.output=new Oo({context:this.context,volume:t.volume}),this.volume=this._volume.volume,Oi(this,"volume"),this._buffers=new wo({urls:t.urls,onload:t.onload,baseUrl:t.baseUrl,onerror:t.onerror}),this.mute=t.mute,this._fadeIn=t.fadeIn,this._fadeOut=t.fadeOut;}static getDefaults(){return Object.assign(Po.getDefaults(),{baseUrl:"",fadeIn:0,fadeOut:0,mute:false,onload:Ei,onerror:Ei,urls:{},volume:0})}get mute(){return this._volume.mute}set mute(t){this._volume.mute=t;}get fadeIn(){return this._fadeIn}set fadeIn(t){this._fadeIn=t,this._players.forEach((e=>{e.fadeIn=t;}));}get fadeOut(){return this._fadeOut}set fadeOut(t){this._fadeOut=t,this._players.forEach((e=>{e.fadeOut=t;}));}get state(){return Array.from(this._players).some((([t,e])=>"started"===e.state))?"started":"stopped"}has(t){return this._buffers.has(t)}player(t){if(Bn(this.has(t),`No Player with the name ${t} exists on this object`),!this._players.has(t)){const e=new hr({context:this.context,fadeIn:this._fadeIn,fadeOut:this._fadeOut,url:this._buffers.get(t)}).connect(this.output);this._players.set(t,e);}return this._players.get(t)}get loaded(){return this._buffers.loaded}add(t,e,s){return Bn(!this._buffers.has(t),"A buffer with that name already exists on this object"),this._buffers.add(t,e,s),this}stopAll(t){return this._players.forEach((e=>e.stop(t))),this}dispose(){return super.dispose(),this._volume.dispose(),this.volume.dispose(),this._players.forEach((t=>t.dispose())),this._buffers.dispose(),this}}class ur extends Po{constructor(){super(ui(ur.getDefaults(),arguments,["url","onload"])),this.name="GrainPlayer",this._loopStart=0,this._loopEnd=0,this._activeSources=[];const t=ui(ur.getDefaults(),arguments,["url","onload"]);this.buffer=new Ri({onload:t.onload,onerror:t.onerror,reverse:t.reverse,url:t.url}),this._clock=new vo({context:this.context,callback:this._tick.bind(this),frequency:1/t.grainSize}),this._playbackRate=t.playbackRate,this._grainSize=t.grainSize,this._overlap=t.overlap,this.detune=t.detune,this.overlap=t.overlap,this.loop=t.loop,this.playbackRate=t.playbackRate,this.grainSize=t.grainSize,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.reverse=t.reverse,this._clock.on("stop",this._onstop.bind(this));}static getDefaults(){return Object.assign(Po.getDefaults(),{onload:Ei,onerror:Ei,overlap:.1,grainSize:.2,playbackRate:1,detune:0,loop:false,loopStart:0,loopEnd:0,reverse:false})}_start(t,e,s){e=pi(e,0),e=this.toSeconds(e),t=this.toSeconds(t);const n=1/this._clock.frequency.getValueAtTime(t);this._clock.start(t,e/n),s&&this.stop(t+this.toSeconds(s));}restart(t,e,s){return super.restart(t,e,s),this}_restart(t,e,s){this._stop(t),this._start(t,e,s);}_stop(t){this._clock.stop(t);}_onstop(t){this._activeSources.forEach((e=>{e.fadeOut=0,e.stop(t);})),this.onstop(this);}_tick(t){const e=this._clock.getTicksAtTime(t),s=e*this._grainSize;if(this.log("offset",s),!this.loop&&s>this.buffer.duration)return void this.stop(t);const n=s<this._overlap?0:this._overlap,i=new jo({context:this.context,url:this.buffer,fadeIn:n,fadeOut:this._overlap,loop:this.loop,loopStart:this._loopStart,loopEnd:this._loopEnd,playbackRate:zi(this.detune/100)}).connect(this.output);i.start(t,this._grainSize*e),i.stop(t+this._grainSize/this.playbackRate),this._activeSources.push(i),i.onended=()=>{const t=this._activeSources.indexOf(i);-1!==t&&this._activeSources.splice(t,1);};}get playbackRate(){return this._playbackRate}set playbackRate(t){Un(t,.001),this._playbackRate=t,this.grainSize=this._grainSize;}get loopStart(){return this._loopStart}set loopStart(t){this.buffer.loaded&&Un(this.toSeconds(t),0,this.buffer.duration),this._loopStart=this.toSeconds(t);}get loopEnd(){return this._loopEnd}set loopEnd(t){this.buffer.loaded&&Un(this.toSeconds(t),0,this.buffer.duration),this._loopEnd=this.toSeconds(t);}get reverse(){return this.buffer.reverse}set reverse(t){this.buffer.reverse=t;}get grainSize(){return this._grainSize}set grainSize(t){this._grainSize=this.toSeconds(t),this._clock.frequency.setValueAtTime(this._playbackRate/this._grainSize,this.now());}get overlap(){return this._overlap}set overlap(t){const e=this.toSeconds(t);Un(e,0),this._overlap=e;}get loaded(){return this.buffer.loaded}dispose(){return super.dispose(),this.buffer.dispose(),this._clock.dispose(),this._activeSources.forEach((t=>t.dispose())),this}}class pr extends Ro{constructor(){super(...arguments),this.name="Abs",this._abs=new qo({context:this.context,mapping:t=>Math.abs(t)<.001?0:Math.abs(t)}),this.input=this._abs,this.output=this._abs;}dispose(){return super.dispose(),this._abs.dispose(),this}}class dr extends Ro{constructor(){super(...arguments),this.name="GainToAudio",this._norm=new qo({context:this.context,mapping:t=>2*Math.abs(t)-1}),this.input=this._norm,this.output=this._norm;}dispose(){return super.dispose(),this._norm.dispose(),this}}class fr extends Ro{constructor(){super(...arguments),this.name="Negate",this._multiply=new Yo({context:this.context,value:-1}),this.input=this._multiply,this.output=this._multiply;}dispose(){return super.dispose(),this._multiply.dispose(),this}}class _r extends po{constructor(){super(Object.assign(ui(_r.getDefaults(),arguments,["value"]))),this.override=false,this.name="Subtract",this._sum=new ho({context:this.context}),this.input=this._sum,this.output=this._sum,this._neg=new fr({context:this.context}),this.subtrahend=this._param,oo(this._constantSource,this._neg,this._sum);}static getDefaults(){return Object.assign(po.getDefaults(),{value:0})}dispose(){return super.dispose(),this._neg.dispose(),this._sum.dispose(),this}}class mr extends Ro{constructor(){super(Object.assign(ui(mr.getDefaults(),arguments))),this.name="GreaterThanZero",this._thresh=this.output=new qo({context:this.context,length:127,mapping:t=>t<=0?0:1}),this._scale=this.input=new Yo({context:this.context,value:1e4}),this._scale.connect(this._thresh);}dispose(){return super.dispose(),this._scale.dispose(),this._thresh.dispose(),this}}class gr extends po{constructor(){super(Object.assign(ui(gr.getDefaults(),arguments,["value"]))),this.name="GreaterThan",this.override=false;const t=ui(gr.getDefaults(),arguments,["value"]);this._subtract=this.input=new _r({context:this.context,value:t.value}),this._gtz=this.output=new mr({context:this.context}),this.comparator=this._param=this._subtract.subtrahend,Oi(this,"comparator"),this._subtract.connect(this._gtz);}static getDefaults(){return Object.assign(po.getDefaults(),{value:0})}dispose(){return super.dispose(),this._gtz.dispose(),this._subtract.dispose(),this.comparator.dispose(),this}}class vr extends ir{constructor(){super(Object.assign(ui(vr.getDefaults(),arguments,["min","max","exponent"]))),this.name="ScaleExp";const t=ui(vr.getDefaults(),arguments,["min","max","exponent"]);this.input=this._exp=new Fo({context:this.context,value:t.exponent}),this._exp.connect(this._mult);}static getDefaults(){return Object.assign(ir.getDefaults(),{exponent:1})}get exponent(){return this._exp.value}set exponent(t){this._exp.value=t;}dispose(){return super.dispose(),this._exp.dispose(),this}}class yr extends po{constructor(){super(ui(po.getDefaults(),arguments,["value","units"])),this.name="SyncedSignal",this.override=false;const t=ui(po.getDefaults(),arguments,["value","units"]);this._lastVal=t.value,this._synced=this.context.transport.scheduleRepeat(this._onTick.bind(this),"1i"),this._syncedCallback=this._anchorValue.bind(this),this.context.transport.on("start",this._syncedCallback),this.context.transport.on("pause",this._syncedCallback),this.context.transport.on("stop",this._syncedCallback),this._constantSource.disconnect(),this._constantSource.stop(0),this._constantSource=this.output=new uo({context:this.context,offset:t.value,units:t.units}).start(0),this.setValueAtTime(t.value,0);}_onTick(t){const e=super.getValueAtTime(this.context.transport.seconds);this._lastVal!==e&&(this._lastVal=e,this._constantSource.offset.setValueAtTime(e,t));}_anchorValue(t){const e=super.getValueAtTime(this.context.transport.seconds);this._lastVal=e,this._constantSource.offset.cancelAndHoldAtTime(t),this._constantSource.offset.setValueAtTime(e,t);}getValueAtTime(t){const e=new Ki(this.context,t).toSeconds();return super.getValueAtTime(e)}setValueAtTime(t,e){const s=new Ki(this.context,e).toSeconds();return super.setValueAtTime(t,s),this}linearRampToValueAtTime(t,e){const s=new Ki(this.context,e).toSeconds();return super.linearRampToValueAtTime(t,s),this}exponentialRampToValueAtTime(t,e){const s=new Ki(this.context,e).toSeconds();return super.exponentialRampToValueAtTime(t,s),this}setTargetAtTime(t,e,s){const n=new Ki(this.context,e).toSeconds();return super.setTargetAtTime(t,n,s),this}cancelScheduledValues(t){const e=new Ki(this.context,t).toSeconds();return super.cancelScheduledValues(e),this}setValueCurveAtTime(t,e,s,n){const i=new Ki(this.context,e).toSeconds();return s=this.toSeconds(s),super.setValueCurveAtTime(t,i,s,n),this}cancelAndHoldAtTime(t){const e=new Ki(this.context,t).toSeconds();return super.cancelAndHoldAtTime(e),this}setRampPoint(t){const e=new Ki(this.context,t).toSeconds();return super.setRampPoint(e),this}exponentialRampTo(t,e,s){const n=new Ki(this.context,s).toSeconds();return super.exponentialRampTo(t,e,n),this}linearRampTo(t,e,s){const n=new Ki(this.context,s).toSeconds();return super.linearRampTo(t,e,n),this}targetRampTo(t,e,s){const n=new Ki(this.context,s).toSeconds();return super.targetRampTo(t,e,n),this}dispose(){return super.dispose(),this.context.transport.clear(this._synced),this.context.transport.off("start",this._syncedCallback),this.context.transport.off("pause",this._syncedCallback),this.context.transport.off("stop",this._syncedCallback),this._constantSource.dispose(),this}}class xr extends io{constructor(){super(ui(xr.getDefaults(),arguments,["attack","decay","sustain","release"])),this.name="Envelope",this._sig=new po({context:this.context,value:0}),this.output=this._sig,this.input=void 0;const t=ui(xr.getDefaults(),arguments,["attack","decay","sustain","release"]);this.attack=t.attack,this.decay=t.decay,this.sustain=t.sustain,this.release=t.release,this.attackCurve=t.attackCurve,this.releaseCurve=t.releaseCurve,this.decayCurve=t.decayCurve;}static getDefaults(){return Object.assign(io.getDefaults(),{attack:.01,attackCurve:"linear",decay:.1,decayCurve:"exponential",release:1,releaseCurve:"exponential",sustain:.5})}get value(){return this.getValueAtTime(this.now())}_getCurve(t,e){if(zn(t))return t;{let s;for(s in wr)if(wr[s][e]===t)return s;return t}}_setCurve(t,e,s){if(zn(s)&&Reflect.has(wr,s)){const n=wr[s];Pn(n)?"_decayCurve"!==t&&(this[t]=n[e]):this[t]=n;}else {if(!Ln(s)||"_decayCurve"===t)throw new Error("Envelope: invalid curve: "+s);this[t]=s;}}get attackCurve(){return this._getCurve(this._attackCurve,"In")}set attackCurve(t){this._setCurve("_attackCurve","In",t);}get releaseCurve(){return this._getCurve(this._releaseCurve,"Out")}set releaseCurve(t){this._setCurve("_releaseCurve","Out",t);}get decayCurve(){return this._getCurve(this._decayCurve,"Out")}set decayCurve(t){this._setCurve("_decayCurve","Out",t);}triggerAttack(t,e=1){this.log("triggerAttack",t,e),t=this.toSeconds(t);let s=this.toSeconds(this.attack);const n=this.toSeconds(this.decay),i=this.getValueAtTime(t);if(i>0&&(s=(1-i)/(1/s)),s<this.sampleTime)this._sig.cancelScheduledValues(t),this._sig.setValueAtTime(e,t);else if("linear"===this._attackCurve)this._sig.linearRampTo(e,s,t);else if("exponential"===this._attackCurve)this._sig.targetRampTo(e,s,t);else {this._sig.cancelAndHoldAtTime(t);let n=this._attackCurve;for(let t=1;t<n.length;t++)if(n[t-1]<=i&&i<=n[t]){n=this._attackCurve.slice(t),n[0]=i;break}this._sig.setValueCurveAtTime(n,t,s,e);}if(n&&this.sustain<1){const i=e*this.sustain,o=t+s;this.log("decay",o),"linear"===this._decayCurve?this._sig.linearRampToValueAtTime(i,n+o):this._sig.exponentialApproachValueAtTime(i,o,n);}return this}triggerRelease(t){this.log("triggerRelease",t),t=this.toSeconds(t);const e=this.getValueAtTime(t);if(e>0){const s=this.toSeconds(this.release);s<this.sampleTime?this._sig.setValueAtTime(0,t):"linear"===this._releaseCurve?this._sig.linearRampTo(0,s,t):"exponential"===this._releaseCurve?this._sig.targetRampTo(0,s,t):(Bn(Ln(this._releaseCurve),"releaseCurve must be either 'linear', 'exponential' or an array"),this._sig.cancelAndHoldAtTime(t),this._sig.setValueCurveAtTime(this._releaseCurve,t,s,e));}return this}getValueAtTime(t){return this._sig.getValueAtTime(t)}triggerAttackRelease(t,e,s=1){return e=this.toSeconds(e),this.triggerAttack(e,s),this.triggerRelease(e+this.toSeconds(t)),this}cancel(t){return this._sig.cancelScheduledValues(this.toSeconds(t)),this}connect(t,e=0,s=0){return fo(this,t,e,s),this}asArray(t=1024){return ni(this,void 0,void 0,(function*(){const e=t/this.context.sampleRate,s=new qi(1,e,this.context.sampleRate),n=this.toSeconds(this.attack)+this.toSeconds(this.decay),i=n+this.toSeconds(this.release),o=.1*i,r=i+o,a=new this.constructor(Object.assign(this.get(),{attack:e*this.toSeconds(this.attack)/r,decay:e*this.toSeconds(this.decay)/r,release:e*this.toSeconds(this.release)/r,context:s}));return a._sig.toDestination(),a.triggerAttackRelease(e*(n+o)/r,0),(yield s.render()).getChannelData(0)}))}dispose(){return super.dispose(),this._sig.dispose(),this}}si([cr(0)],xr.prototype,"attack",void 0),si([cr(0)],xr.prototype,"decay",void 0),si([ar(0,1)],xr.prototype,"sustain",void 0),si([cr(0)],xr.prototype,"release",void 0);const wr=(()=>{const t=128;let e,s;const n=[];for(e=0;e<t;e++)n[e]=Math.sin(e/127*(Math.PI/2));const i=[];for(e=0;e<127;e++){s=e/127;const t=Math.sin(s*(2*Math.PI)*6.4-Math.PI/2)+1;i[e]=t/10+.83*s;}i[127]=1;const o=[];for(e=0;e<t;e++)o[e]=Math.ceil(e/127*5)/5;const r=[];for(e=0;e<t;e++)s=e/127,r[e]=.5*(1-Math.cos(Math.PI*s));const a=[];for(e=0;e<t;e++){s=e/127;const t=4*Math.pow(s,3)+.2,n=Math.cos(t*Math.PI*2*s);a[e]=Math.abs(n*(1-s));}function c(t){const e=new Array(t.length);for(let s=0;s<t.length;s++)e[s]=1-t[s];return e}return {bounce:{In:c(a),Out:a},cosine:{In:n,Out:(h=n,h.slice(0).reverse())},exponential:"exponential",linear:"linear",ripple:{In:i,Out:c(i)},sine:{In:r,Out:c(r)},step:{In:o,Out:c(o)}};var h;})();class br extends io{constructor(){super(ui(br.getDefaults(),arguments)),this._scheduledEvents=[],this._synced=false,this._original_triggerAttack=this.triggerAttack,this._original_triggerRelease=this.triggerRelease,this._syncedRelease=t=>this._original_triggerRelease(t);const t=ui(br.getDefaults(),arguments);this._volume=this.output=new Oo({context:this.context,volume:t.volume}),this.volume=this._volume.volume,Oi(this,"volume");}static getDefaults(){return Object.assign(io.getDefaults(),{volume:0})}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",1),this._syncMethod("triggerRelease",0),this.context.transport.on("stop",this._syncedRelease),this.context.transport.on("pause",this._syncedRelease),this.context.transport.on("loopEnd",this._syncedRelease)),this}_syncState(){let t=false;return this._synced||(this._synced=true,t=true),t}_syncMethod(t,e){const s=this["_original_"+t]=this[t];this[t]=(...t)=>{const n=t[e],i=this.context.transport.schedule((n=>{t[e]=n,s.apply(this,t);}),n);this._scheduledEvents.push(i);};}unsync(){return this._scheduledEvents.forEach((t=>this.context.transport.clear(t))),this._scheduledEvents=[],this._synced&&(this._synced=false,this.triggerAttack=this._original_triggerAttack,this.triggerRelease=this._original_triggerRelease,this.context.transport.off("stop",this._syncedRelease),this.context.transport.off("pause",this._syncedRelease),this.context.transport.off("loopEnd",this._syncedRelease)),this}triggerAttackRelease(t,e,s,n){const i=this.toSeconds(s),o=this.toSeconds(e);return this.triggerAttack(t,i,n),this.triggerRelease(i+o),this}dispose(){return super.dispose(),this._volume.dispose(),this.unsync(),this._scheduledEvents=[],this}}class Tr extends br{constructor(){super(ui(Tr.getDefaults(),arguments));const t=ui(Tr.getDefaults(),arguments);this.portamento=t.portamento,this.onsilence=t.onsilence;}static getDefaults(){return Object.assign(br.getDefaults(),{detune:0,onsilence:Ei,portamento:0})}triggerAttack(t,e,s=1){this.log("triggerAttack",t,e,s);const n=this.toSeconds(e);return this._triggerEnvelopeAttack(n,s),this.setNote(t,n),this}triggerRelease(t){this.log("triggerRelease",t);const e=this.toSeconds(t);return this._triggerEnvelopeRelease(e),this}setNote(t,e){const s=this.toSeconds(e),n=t instanceof Yi?t.toFrequency():t;if(this.portamento>0&&this.getLevelAtTime(s)>.05){const t=this.toSeconds(this.portamento);this.frequency.exponentialRampTo(n,t,s);}else this.frequency.setValueAtTime(n,s);return this}}si([cr(0)],Tr.prototype,"portamento",void 0);class Sr extends xr{constructor(){super(ui(Sr.getDefaults(),arguments,["attack","decay","sustain","release"])),this.name="AmplitudeEnvelope",this._gainNode=new ho({context:this.context,gain:0}),this.output=this._gainNode,this.input=this._gainNode,this._sig.connect(this._gainNode.gain),this.output=this._gainNode,this.input=this._gainNode;}dispose(){return super.dispose(),this._gainNode.dispose(),this}}class kr extends Tr{constructor(){super(ui(kr.getDefaults(),arguments)),this.name="Synth";const t=ui(kr.getDefaults(),arguments);this.oscillator=new sr(Object.assign({context:this.context,detune:t.detune,onstop:()=>this.onsilence(this)},t.oscillator)),this.frequency=this.oscillator.frequency,this.detune=this.oscillator.detune,this.envelope=new Sr(Object.assign({context:this.context},t.envelope)),this.oscillator.chain(this.envelope,this.output),Oi(this,["oscillator","frequency","detune","envelope"]);}static getDefaults(){return Object.assign(Tr.getDefaults(),{envelope:Object.assign(di(xr.getDefaults(),Object.keys(io.getDefaults())),{attack:.005,decay:.1,release:1,sustain:.3}),oscillator:Object.assign(di(sr.getDefaults(),[...Object.keys(Po.getDefaults()),"frequency","detune"]),{type:"triangle"})})}_triggerEnvelopeAttack(t,e){if(this.envelope.triggerAttack(t,e),this.oscillator.start(t),0===this.envelope.sustain){const e=this.toSeconds(this.envelope.attack),s=this.toSeconds(this.envelope.decay);this.oscillator.stop(t+e+s);}}_triggerEnvelopeRelease(t){this.envelope.triggerRelease(t),this.oscillator.stop(t+this.toSeconds(this.envelope.release));}getLevelAtTime(t){return t=this.toSeconds(t),this.envelope.getValueAtTime(t)}dispose(){return super.dispose(),this.oscillator.dispose(),this.envelope.dispose(),this}}class Ar extends Tr{constructor(){super(ui(Ar.getDefaults(),arguments)),this.name="ModulationSynth";const t=ui(Ar.getDefaults(),arguments);this._carrier=new kr({context:this.context,oscillator:t.oscillator,envelope:t.envelope,onsilence:()=>this.onsilence(this),volume:-10}),this._modulator=new kr({context:this.context,oscillator:t.modulation,envelope:t.modulationEnvelope,volume:-10}),this.oscillator=this._carrier.oscillator,this.envelope=this._carrier.envelope,this.modulation=this._modulator.oscillator,this.modulationEnvelope=this._modulator.envelope,this.frequency=new po({context:this.context,units:"frequency"}),this.detune=new po({context:this.context,value:t.detune,units:"cents"}),this.harmonicity=new Yo({context:this.context,value:t.harmonicity,minValue:0}),this._modulationNode=new ho({context:this.context,gain:0}),Oi(this,["frequency","harmonicity","oscillator","envelope","modulation","modulationEnvelope","detune"]);}static getDefaults(){return Object.assign(Tr.getDefaults(),{harmonicity:3,oscillator:Object.assign(di(sr.getDefaults(),[...Object.keys(Po.getDefaults()),"frequency","detune"]),{type:"sine"}),envelope:Object.assign(di(xr.getDefaults(),Object.keys(io.getDefaults())),{attack:.01,decay:.01,sustain:1,release:.5}),modulation:Object.assign(di(sr.getDefaults(),[...Object.keys(Po.getDefaults()),"frequency","detune"]),{type:"square"}),modulationEnvelope:Object.assign(di(xr.getDefaults(),Object.keys(io.getDefaults())),{attack:.5,decay:0,sustain:1,release:.5})})}_triggerEnvelopeAttack(t,e){this._carrier._triggerEnvelopeAttack(t,e),this._modulator._triggerEnvelopeAttack(t,e);}_triggerEnvelopeRelease(t){return this._carrier._triggerEnvelopeRelease(t),this._modulator._triggerEnvelopeRelease(t),this}getLevelAtTime(t){return t=this.toSeconds(t),this.envelope.getValueAtTime(t)}dispose(){return super.dispose(),this._carrier.dispose(),this._modulator.dispose(),this.frequency.dispose(),this.detune.dispose(),this.harmonicity.dispose(),this._modulationNode.dispose(),this}}class Cr extends Ar{constructor(){super(ui(Cr.getDefaults(),arguments)),this.name="AMSynth",this._modulationScale=new Xo({context:this.context}),this.frequency.connect(this._carrier.frequency),this.frequency.chain(this.harmonicity,this._modulator.frequency),this.detune.fan(this._carrier.detune,this._modulator.detune),this._modulator.chain(this._modulationScale,this._modulationNode.gain),this._carrier.chain(this._modulationNode,this.output);}dispose(){return super.dispose(),this._modulationScale.dispose(),this}}class Dr extends io{constructor(){super(ui(Dr.getDefaults(),arguments,["frequency","type"])),this.name="BiquadFilter";const t=ui(Dr.getDefaults(),arguments,["frequency","type"]);this._filter=this.context.createBiquadFilter(),this.input=this.output=this._filter,this.Q=new no({context:this.context,units:"number",value:t.Q,param:this._filter.Q}),this.frequency=new no({context:this.context,units:"frequency",value:t.frequency,param:this._filter.frequency}),this.detune=new no({context:this.context,units:"cents",value:t.detune,param:this._filter.detune}),this.gain=new no({context:this.context,units:"decibels",convert:false,value:t.gain,param:this._filter.gain}),this.type=t.type;}static getDefaults(){return Object.assign(io.getDefaults(),{Q:1,type:"lowpass",frequency:350,detune:0,gain:0})}get type(){return this._filter.type}set type(t){Bn(-1!==["lowpass","highpass","bandpass","lowshelf","highshelf","notch","allpass","peaking"].indexOf(t),`Invalid filter type: ${t}`),this._filter.type=t;}getFrequencyResponse(t=128){const e=new Float32Array(t);for(let s=0;s<t;s++){const n=19980*Math.pow(s/t,2)+20;e[s]=n;}const s=new Float32Array(t),n=new Float32Array(t),i=this.context.createBiquadFilter();return i.type=this.type,i.Q.value=this.Q.value,i.frequency.value=this.frequency.value,i.gain.value=this.gain.value,i.getFrequencyResponse(e,s,n),s}dispose(){return super.dispose(),this._filter.disconnect(),this.Q.dispose(),this.frequency.dispose(),this.gain.dispose(),this.detune.dispose(),this}}class Or extends io{constructor(){super(ui(Or.getDefaults(),arguments,["frequency","type","rolloff"])),this.name="Filter",this.input=new ho({context:this.context}),this.output=new ho({context:this.context}),this._filters=[];const t=ui(Or.getDefaults(),arguments,["frequency","type","rolloff"]);this._filters=[],this.Q=new po({context:this.context,units:"positive",value:t.Q}),this.frequency=new po({context:this.context,units:"frequency",value:t.frequency}),this.detune=new po({context:this.context,units:"cents",value:t.detune}),this.gain=new po({context:this.context,units:"decibels",convert:false,value:t.gain}),this._type=t.type,this.rolloff=t.rolloff,Oi(this,["detune","frequency","gain","Q"]);}static getDefaults(){return Object.assign(io.getDefaults(),{Q:1,detune:0,frequency:350,gain:0,rolloff:-12,type:"lowpass"})}get type(){return this._type}set type(t){Bn(-1!==["lowpass","highpass","bandpass","lowshelf","highshelf","notch","allpass","peaking"].indexOf(t),`Invalid filter type: ${t}`),this._type=t,this._filters.forEach((e=>e.type=t));}get rolloff(){return this._rolloff}set rolloff(t){const e=Nn(t)?t:parseInt(t,10),s=[-12,-24,-48,-96];let n=s.indexOf(e);Bn(-1!==n,`rolloff can only be ${s.join(", ")}`),n+=1,this._rolloff=e,this.input.disconnect(),this._filters.forEach((t=>t.disconnect())),this._filters=new Array(n);for(let t=0;t<n;t++){const e=new Dr({context:this.context});e.type=this._type,this.frequency.connect(e.frequency),this.detune.connect(e.detune),this.Q.connect(e.Q),this.gain.connect(e.gain),this._filters[t]=e;}this._internalChannels=this._filters,oo(this.input,...this._internalChannels,this.output);}getFrequencyResponse(t=128){const e=new Dr({frequency:this.frequency.value,gain:this.gain.value,Q:this.Q.value,type:this._type,detune:this.detune.value}),s=new Float32Array(t).map((()=>1));return this._filters.forEach((()=>{e.getFrequencyResponse(t).forEach(((t,e)=>s[e]*=t));})),e.dispose(),s}dispose(){return super.dispose(),this._filters.forEach((t=>{t.dispose();})),Mi(this,["detune","frequency","gain","Q"]),this.frequency.dispose(),this.Q.dispose(),this.detune.dispose(),this.gain.dispose(),this}}class Mr extends xr{constructor(){super(ui(Mr.getDefaults(),arguments,["attack","decay","sustain","release"])),this.name="FrequencyEnvelope";const t=ui(Mr.getDefaults(),arguments,["attack","decay","sustain","release"]);this._octaves=t.octaves,this._baseFrequency=this.toFrequency(t.baseFrequency),this._exponent=this.input=new Fo({context:this.context,value:t.exponent}),this._scale=this.output=new ir({context:this.context,min:this._baseFrequency,max:this._baseFrequency*Math.pow(2,this._octaves)}),this._sig.chain(this._exponent,this._scale);}static getDefaults(){return Object.assign(xr.getDefaults(),{baseFrequency:200,exponent:1,octaves:4})}get baseFrequency(){return this._baseFrequency}set baseFrequency(t){const e=this.toFrequency(t);Un(e,0),this._baseFrequency=e,this._scale.min=this._baseFrequency,this.octaves=this._octaves;}get octaves(){return this._octaves}set octaves(t){this._octaves=t,this._scale.max=this._baseFrequency*Math.pow(2,t);}get exponent(){return this._exponent.value}set exponent(t){this._exponent.value=t;}dispose(){return super.dispose(),this._exponent.dispose(),this._scale.dispose(),this}}class Er extends Tr{constructor(){super(ui(Er.getDefaults(),arguments)),this.name="MonoSynth";const t=ui(Er.getDefaults(),arguments);this.oscillator=new sr(Object.assign(t.oscillator,{context:this.context,detune:t.detune,onstop:()=>this.onsilence(this)})),this.frequency=this.oscillator.frequency,this.detune=this.oscillator.detune,this.filter=new Or(Object.assign(t.filter,{context:this.context})),this.filterEnvelope=new Mr(Object.assign(t.filterEnvelope,{context:this.context})),this.envelope=new Sr(Object.assign(t.envelope,{context:this.context})),this.oscillator.chain(this.filter,this.envelope,this.output),this.filterEnvelope.connect(this.filter.frequency),Oi(this,["oscillator","frequency","detune","filter","filterEnvelope","envelope"]);}static getDefaults(){return Object.assign(Tr.getDefaults(),{envelope:Object.assign(di(xr.getDefaults(),Object.keys(io.getDefaults())),{attack:.005,decay:.1,release:1,sustain:.9}),filter:Object.assign(di(Or.getDefaults(),Object.keys(io.getDefaults())),{Q:1,rolloff:-12,type:"lowpass"}),filterEnvelope:Object.assign(di(Mr.getDefaults(),Object.keys(io.getDefaults())),{attack:.6,baseFrequency:200,decay:.2,exponent:2,octaves:3,release:2,sustain:.5}),oscillator:Object.assign(di(sr.getDefaults(),Object.keys(Po.getDefaults())),{type:"sawtooth"})})}_triggerEnvelopeAttack(t,e=1){if(this.envelope.triggerAttack(t,e),this.filterEnvelope.triggerAttack(t),this.oscillator.start(t),0===this.envelope.sustain){const e=this.toSeconds(this.envelope.attack),s=this.toSeconds(this.envelope.decay);this.oscillator.stop(t+e+s);}}_triggerEnvelopeRelease(t){this.envelope.triggerRelease(t),this.filterEnvelope.triggerRelease(t),this.oscillator.stop(t+this.toSeconds(this.envelope.release));}getLevelAtTime(t){return t=this.toSeconds(t),this.envelope.getValueAtTime(t)}dispose(){return super.dispose(),this.oscillator.dispose(),this.envelope.dispose(),this.filterEnvelope.dispose(),this.filter.dispose(),this}}class Rr extends Tr{constructor(){super(ui(Rr.getDefaults(),arguments)),this.name="DuoSynth";const t=ui(Rr.getDefaults(),arguments);this.voice0=new Er(Object.assign(t.voice0,{context:this.context,onsilence:()=>this.onsilence(this)})),this.voice1=new Er(Object.assign(t.voice1,{context:this.context})),this.harmonicity=new Yo({context:this.context,units:"positive",value:t.harmonicity}),this._vibrato=new rr({frequency:t.vibratoRate,context:this.context,min:-50,max:50}),this._vibrato.start(),this.vibratoRate=this._vibrato.frequency,this._vibratoGain=new ho({context:this.context,units:"normalRange",gain:t.vibratoAmount}),this.vibratoAmount=this._vibratoGain.gain,this.frequency=new po({context:this.context,units:"frequency",value:440}),this.detune=new po({context:this.context,units:"cents",value:t.detune}),this.frequency.connect(this.voice0.frequency),this.frequency.chain(this.harmonicity,this.voice1.frequency),this._vibrato.connect(this._vibratoGain),this._vibratoGain.fan(this.voice0.detune,this.voice1.detune),this.detune.fan(this.voice0.detune,this.voice1.detune),this.voice0.connect(this.output),this.voice1.connect(this.output),Oi(this,["voice0","voice1","frequency","vibratoAmount","vibratoRate"]);}getLevelAtTime(t){return t=this.toSeconds(t),this.voice0.envelope.getValueAtTime(t)+this.voice1.envelope.getValueAtTime(t)}static getDefaults(){return li(Tr.getDefaults(),{vibratoAmount:.5,vibratoRate:5,harmonicity:1.5,voice0:li(di(Er.getDefaults(),Object.keys(Tr.getDefaults())),{filterEnvelope:{attack:.01,decay:0,sustain:1,release:.5},envelope:{attack:.01,decay:0,sustain:1,release:.5}}),voice1:li(di(Er.getDefaults(),Object.keys(Tr.getDefaults())),{filterEnvelope:{attack:.01,decay:0,sustain:1,release:.5},envelope:{attack:.01,decay:0,sustain:1,release:.5}})})}_triggerEnvelopeAttack(t,e){this.voice0._triggerEnvelopeAttack(t,e),this.voice1._triggerEnvelopeAttack(t,e);}_triggerEnvelopeRelease(t){return this.voice0._triggerEnvelopeRelease(t),this.voice1._triggerEnvelopeRelease(t),this}dispose(){return super.dispose(),this.voice0.dispose(),this.voice1.dispose(),this.frequency.dispose(),this.detune.dispose(),this._vibrato.dispose(),this.vibratoRate.dispose(),this._vibratoGain.dispose(),this.harmonicity.dispose(),this}}class qr extends Ar{constructor(){super(ui(qr.getDefaults(),arguments)),this.name="FMSynth";const t=ui(qr.getDefaults(),arguments);this.modulationIndex=new Yo({context:this.context,value:t.modulationIndex}),this.frequency.connect(this._carrier.frequency),this.frequency.chain(this.harmonicity,this._modulator.frequency),this.frequency.chain(this.modulationIndex,this._modulationNode),this.detune.fan(this._carrier.detune,this._modulator.detune),this._modulator.connect(this._modulationNode.gain),this._modulationNode.connect(this._carrier.frequency),this._carrier.connect(this.output);}static getDefaults(){return Object.assign(Ar.getDefaults(),{modulationIndex:10})}dispose(){return super.dispose(),this.modulationIndex.dispose(),this}}const Fr=[1,1.483,1.932,2.546,2.63,3.897];class Ir extends Tr{constructor(){super(ui(Ir.getDefaults(),arguments)),this.name="MetalSynth",this._oscillators=[],this._freqMultipliers=[];const t=ui(Ir.getDefaults(),arguments);this.detune=new po({context:this.context,units:"cents",value:t.detune}),this.frequency=new po({context:this.context,units:"frequency"}),this._amplitude=new ho({context:this.context,gain:0}).connect(this.output),this._highpass=new Or({Q:0,context:this.context,type:"highpass"}).connect(this._amplitude);for(let e=0;e<Fr.length;e++){const s=new Ho({context:this.context,harmonicity:t.harmonicity,modulationIndex:t.modulationIndex,modulationType:"square",onstop:0===e?()=>this.onsilence(this):Ei,type:"square"});s.connect(this._highpass),this._oscillators[e]=s;const n=new Yo({context:this.context,value:Fr[e]});this._freqMultipliers[e]=n,this.frequency.chain(n,s.frequency),this.detune.connect(s.detune);}this._filterFreqScaler=new ir({context:this.context,max:7e3,min:this.toFrequency(t.resonance)}),this.envelope=new xr({attack:t.envelope.attack,attackCurve:"linear",context:this.context,decay:t.envelope.decay,release:t.envelope.release,sustain:0}),this.envelope.chain(this._filterFreqScaler,this._highpass.frequency),this.envelope.connect(this._amplitude.gain),this._octaves=t.octaves,this.octaves=t.octaves;}static getDefaults(){return li(Tr.getDefaults(),{envelope:Object.assign(di(xr.getDefaults(),Object.keys(io.getDefaults())),{attack:.001,decay:1.4,release:.2}),harmonicity:5.1,modulationIndex:32,octaves:1.5,resonance:4e3})}_triggerEnvelopeAttack(t,e=1){return this.envelope.triggerAttack(t,e),this._oscillators.forEach((e=>e.start(t))),0===this.envelope.sustain&&this._oscillators.forEach((e=>{e.stop(t+this.toSeconds(this.envelope.attack)+this.toSeconds(this.envelope.decay));})),this}_triggerEnvelopeRelease(t){return this.envelope.triggerRelease(t),this._oscillators.forEach((e=>e.stop(t+this.toSeconds(this.envelope.release)))),this}getLevelAtTime(t){return t=this.toSeconds(t),this.envelope.getValueAtTime(t)}get modulationIndex(){return this._oscillators[0].modulationIndex.value}set modulationIndex(t){this._oscillators.forEach((e=>e.modulationIndex.value=t));}get harmonicity(){return this._oscillators[0].harmonicity.value}set harmonicity(t){this._oscillators.forEach((e=>e.harmonicity.value=t));}get resonance(){return this._filterFreqScaler.min}set resonance(t){this._filterFreqScaler.min=this.toFrequency(t),this.octaves=this._octaves;}get octaves(){return this._octaves}set octaves(t){this._octaves=t,this._filterFreqScaler.max=this._filterFreqScaler.min*Math.pow(2,t);}dispose(){return super.dispose(),this._oscillators.forEach((t=>t.dispose())),this._freqMultipliers.forEach((t=>t.dispose())),this.frequency.dispose(),this.detune.dispose(),this._filterFreqScaler.dispose(),this._amplitude.dispose(),this.envelope.dispose(),this._highpass.dispose(),this}}class Vr extends kr{constructor(){super(ui(Vr.getDefaults(),arguments)),this.name="MembraneSynth",this.portamento=0;const t=ui(Vr.getDefaults(),arguments);this.pitchDecay=t.pitchDecay,this.octaves=t.octaves,Oi(this,["oscillator","envelope"]);}static getDefaults(){return li(Tr.getDefaults(),kr.getDefaults(),{envelope:{attack:.001,attackCurve:"exponential",decay:.4,release:1.4,sustain:.01},octaves:10,oscillator:{type:"sine"},pitchDecay:.05})}setNote(t,e){const s=this.toSeconds(e),n=this.toFrequency(t instanceof Yi?t.toFrequency():t),i=n*this.octaves;return this.oscillator.frequency.setValueAtTime(i,s),this.oscillator.frequency.exponentialRampToValueAtTime(n,s+this.toSeconds(this.pitchDecay)),this}dispose(){return super.dispose(),this}}si([ar(0)],Vr.prototype,"octaves",void 0),si([cr(0)],Vr.prototype,"pitchDecay",void 0);class Nr extends br{constructor(){super(ui(Nr.getDefaults(),arguments)),this.name="NoiseSynth";const t=ui(Nr.getDefaults(),arguments);this.noise=new Lo(Object.assign({context:this.context},t.noise)),this.envelope=new Sr(Object.assign({context:this.context},t.envelope)),this.noise.chain(this.envelope,this.output);}static getDefaults(){return Object.assign(br.getDefaults(),{envelope:Object.assign(di(xr.getDefaults(),Object.keys(io.getDefaults())),{decay:.1,sustain:0}),noise:Object.assign(di(Lo.getDefaults(),Object.keys(Po.getDefaults())),{type:"white"})})}triggerAttack(t,e=1){return t=this.toSeconds(t),this.envelope.triggerAttack(t,e),this.noise.start(t),0===this.envelope.sustain&&this.noise.stop(t+this.toSeconds(this.envelope.attack)+this.toSeconds(this.envelope.decay)),this}triggerRelease(t){return t=this.toSeconds(t),this.envelope.triggerRelease(t),this.noise.stop(t+this.toSeconds(this.envelope.release)),this}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",0),this._syncMethod("triggerRelease",0)),this}triggerAttackRelease(t,e,s=1){return e=this.toSeconds(e),t=this.toSeconds(t),this.triggerAttack(e,s),this.triggerRelease(e+t),this}dispose(){return super.dispose(),this.noise.dispose(),this.envelope.dispose(),this}}const Pr=new Set;function jr(t){Pr.add(t);}function Lr(t,e){const s=`registerProcessor("${t}", ${e})`;Pr.add(s);}class zr extends io{constructor(t){super(t),this.name="ToneAudioWorklet",this.workletOptions={},this.onprocessorerror=Ei;const e=URL.createObjectURL(new Blob([Array.from(Pr).join("\n")],{type:"text/javascript"})),s=this._audioWorkletName();this._dummyGain=this.context.createGain(),this._dummyParam=this._dummyGain.gain,this.context.addAudioWorkletModule(e).then((()=>{this.disposed||(this._worklet=this.context.createAudioWorkletNode(s,this.workletOptions),this._worklet.onprocessorerror=this.onprocessorerror.bind(this),this.onReady(this._worklet));}));}dispose(){return super.dispose(),this._dummyGain.disconnect(),this._worklet&&(this._worklet.port.postMessage("dispose"),this._worklet.disconnect()),this}}jr('\n\t/**\n\t * The base AudioWorkletProcessor for use in Tone.js. Works with the {@link ToneAudioWorklet}. \n\t */\n\tclass ToneAudioWorkletProcessor extends AudioWorkletProcessor {\n\n\t\tconstructor(options) {\n\t\t\t\n\t\t\tsuper(options);\n\t\t\t/**\n\t\t\t * If the processor was disposed or not. Keep alive until it\'s disposed.\n\t\t\t */\n\t\t\tthis.disposed = false;\n\t\t   \t/** \n\t\t\t * The number of samples in the processing block\n\t\t\t */\n\t\t\tthis.blockSize = 128;\n\t\t\t/**\n\t\t\t * the sample rate\n\t\t\t */\n\t\t\tthis.sampleRate = sampleRate;\n\n\t\t\tthis.port.onmessage = (event) => {\n\t\t\t\t// when it receives a dispose \n\t\t\t\tif (event.data === "dispose") {\n\t\t\t\t\tthis.disposed = true;\n\t\t\t\t}\n\t\t\t};\n\t\t}\n\t}\n'),jr("\n\t/**\n\t * Abstract class for a single input/output processor. \n\t * has a 'generate' function which processes one sample at a time\n\t */\n\tclass SingleIOProcessor extends ToneAudioWorkletProcessor {\n\n\t\tconstructor(options) {\n\t\t\tsuper(Object.assign(options, {\n\t\t\t\tnumberOfInputs: 1,\n\t\t\t\tnumberOfOutputs: 1\n\t\t\t}));\n\t\t\t/**\n\t\t\t * Holds the name of the parameter and a single value of that\n\t\t\t * parameter at the current sample\n\t\t\t * @type { [name: string]: number }\n\t\t\t */\n\t\t\tthis.params = {}\n\t\t}\n\n\t\t/**\n\t\t * Generate an output sample from the input sample and parameters\n\t\t * @abstract\n\t\t * @param input number\n\t\t * @param channel number\n\t\t * @param parameters { [name: string]: number }\n\t\t * @returns number\n\t\t */\n\t\tgenerate(){}\n\n\t\t/**\n\t\t * Update the private params object with the \n\t\t * values of the parameters at the given index\n\t\t * @param parameters { [name: string]: Float32Array },\n\t\t * @param index number\n\t\t */\n\t\tupdateParams(parameters, index) {\n\t\t\tfor (const paramName in parameters) {\n\t\t\t\tconst param = parameters[paramName];\n\t\t\t\tif (param.length > 1) {\n\t\t\t\t\tthis.params[paramName] = parameters[paramName][index];\n\t\t\t\t} else {\n\t\t\t\t\tthis.params[paramName] = parameters[paramName][0];\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\t/**\n\t\t * Process a single frame of the audio\n\t\t * @param inputs Float32Array[][]\n\t\t * @param outputs Float32Array[][]\n\t\t */\n\t\tprocess(inputs, outputs, parameters) {\n\t\t\tconst input = inputs[0];\n\t\t\tconst output = outputs[0];\n\t\t\t// get the parameter values\n\t\t\tconst channelCount = Math.max(input && input.length || 0, output.length);\n\t\t\tfor (let sample = 0; sample < this.blockSize; sample++) {\n\t\t\t\tthis.updateParams(parameters, sample);\n\t\t\t\tfor (let channel = 0; channel < channelCount; channel++) {\n\t\t\t\t\tconst inputSample = input && input.length ? input[channel][sample] : 0;\n\t\t\t\t\toutput[channel][sample] = this.generate(inputSample, channel, this.params);\n\t\t\t\t}\n\t\t\t}\n\t\t\treturn !this.disposed;\n\t\t}\n\t};\n"),jr("\n\t/**\n\t * A multichannel buffer for use within an AudioWorkletProcessor as a delay line\n\t */\n\tclass DelayLine {\n\t\t\n\t\tconstructor(size, channels) {\n\t\t\tthis.buffer = [];\n\t\t\tthis.writeHead = []\n\t\t\tthis.size = size;\n\n\t\t\t// create the empty channels\n\t\t\tfor (let i = 0; i < channels; i++) {\n\t\t\t\tthis.buffer[i] = new Float32Array(this.size);\n\t\t\t\tthis.writeHead[i] = 0;\n\t\t\t}\n\t\t}\n\n\t\t/**\n\t\t * Push a value onto the end\n\t\t * @param channel number\n\t\t * @param value number\n\t\t */\n\t\tpush(channel, value) {\n\t\t\tthis.writeHead[channel] += 1;\n\t\t\tif (this.writeHead[channel] > this.size) {\n\t\t\t\tthis.writeHead[channel] = 0;\n\t\t\t}\n\t\t\tthis.buffer[channel][this.writeHead[channel]] = value;\n\t\t}\n\n\t\t/**\n\t\t * Get the recorded value of the channel given the delay\n\t\t * @param channel number\n\t\t * @param delay number delay samples\n\t\t */\n\t\tget(channel, delay) {\n\t\t\tlet readHead = this.writeHead[channel] - Math.floor(delay);\n\t\t\tif (readHead < 0) {\n\t\t\t\treadHead += this.size;\n\t\t\t}\n\t\t\treturn this.buffer[channel][readHead];\n\t\t}\n\t}\n");const Wr="feedback-comb-filter";Lr(Wr,'\n\tclass FeedbackCombFilterWorklet extends SingleIOProcessor {\n\n\t\tconstructor(options) {\n\t\t\tsuper(options);\n\t\t\tthis.delayLine = new DelayLine(this.sampleRate, options.channelCount || 2);\n\t\t}\n\n\t\tstatic get parameterDescriptors() {\n\t\t\treturn [{\n\t\t\t\tname: "delayTime",\n\t\t\t\tdefaultValue: 0.1,\n\t\t\t\tminValue: 0,\n\t\t\t\tmaxValue: 1,\n\t\t\t\tautomationRate: "k-rate"\n\t\t\t}, {\n\t\t\t\tname: "feedback",\n\t\t\t\tdefaultValue: 0.5,\n\t\t\t\tminValue: 0,\n\t\t\t\tmaxValue: 0.9999,\n\t\t\t\tautomationRate: "k-rate"\n\t\t\t}];\n\t\t}\n\n\t\tgenerate(input, channel, parameters) {\n\t\t\tconst delayedSample = this.delayLine.get(channel, parameters.delayTime * this.sampleRate);\n\t\t\tthis.delayLine.push(channel, input + delayedSample * parameters.feedback);\n\t\t\treturn delayedSample;\n\t\t}\n\t}\n');class Br extends zr{constructor(){super(ui(Br.getDefaults(),arguments,["delayTime","resonance"])),this.name="FeedbackCombFilter";const t=ui(Br.getDefaults(),arguments,["delayTime","resonance"]);this.input=new ho({context:this.context}),this.output=new ho({context:this.context}),this.delayTime=new no({context:this.context,value:t.delayTime,units:"time",minValue:0,maxValue:1,param:this._dummyParam,swappable:true}),this.resonance=new no({context:this.context,value:t.resonance,units:"normalRange",param:this._dummyParam,swappable:true}),Oi(this,["resonance","delayTime"]);}_audioWorkletName(){return Wr}static getDefaults(){return Object.assign(io.getDefaults(),{delayTime:.1,resonance:.5})}onReady(t){oo(this.input,t,this.output);const e=t.parameters.get("delayTime");this.delayTime.setParam(e);const s=t.parameters.get("feedback");this.resonance.setParam(s);}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this.delayTime.dispose(),this.resonance.dispose(),this}}class Ur extends io{constructor(){super(ui(Ur.getDefaults(),arguments,["frequency","type"])),this.name="OnePoleFilter";const t=ui(Ur.getDefaults(),arguments,["frequency","type"]);this._frequency=t.frequency,this._type=t.type,this.input=new ho({context:this.context}),this.output=new ho({context:this.context}),this._createFilter();}static getDefaults(){return Object.assign(io.getDefaults(),{frequency:880,type:"lowpass"})}_createFilter(){const t=this._filter,e=this.toFrequency(this._frequency),s=1/(2*Math.PI*e);if("lowpass"===this._type){const t=1/(s*this.context.sampleRate),e=t-1;this._filter=this.context.createIIRFilter([t,0],[1,e]);}else {const t=1/(s*this.context.sampleRate)-1;this._filter=this.context.createIIRFilter([1,-1],[1,t]);}this.input.chain(this._filter,this.output),t&&this.context.setTimeout((()=>{this.disposed||(this.input.disconnect(t),t.disconnect());}),this.blockTime);}get frequency(){return this._frequency}set frequency(t){this._frequency=t,this._createFilter();}get type(){return this._type}set type(t){this._type=t,this._createFilter();}getFrequencyResponse(t=128){const e=new Float32Array(t);for(let s=0;s<t;s++){const n=19980*Math.pow(s/t,2)+20;e[s]=n;}const s=new Float32Array(t),n=new Float32Array(t);return this._filter.getFrequencyResponse(e,s,n),s}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this._filter.disconnect(),this}}class Gr extends io{constructor(){super(ui(Gr.getDefaults(),arguments,["delayTime","resonance","dampening"])),this.name="LowpassCombFilter";const t=ui(Gr.getDefaults(),arguments,["delayTime","resonance","dampening"]);this._combFilter=this.output=new Br({context:this.context,delayTime:t.delayTime,resonance:t.resonance}),this.delayTime=this._combFilter.delayTime,this.resonance=this._combFilter.resonance,this._lowpass=this.input=new Ur({context:this.context,frequency:t.dampening,type:"lowpass"}),this._lowpass.connect(this._combFilter);}static getDefaults(){return Object.assign(io.getDefaults(),{dampening:3e3,delayTime:.1,resonance:.5})}get dampening(){return this._lowpass.frequency}set dampening(t){this._lowpass.frequency=t;}dispose(){return super.dispose(),this._combFilter.dispose(),this._lowpass.dispose(),this}}class Qr extends br{constructor(){super(ui(Qr.getDefaults(),arguments)),this.name="PluckSynth";const t=ui(Qr.getDefaults(),arguments);this._noise=new Lo({context:this.context,type:"pink"}),this.attackNoise=t.attackNoise,this._lfcf=new Gr({context:this.context,dampening:t.dampening,resonance:t.resonance}),this.resonance=t.resonance,this.release=t.release,this._noise.connect(this._lfcf),this._lfcf.connect(this.output);}static getDefaults(){return li(br.getDefaults(),{attackNoise:1,dampening:4e3,resonance:.7,release:1})}get dampening(){return this._lfcf.dampening}set dampening(t){this._lfcf.dampening=t;}triggerAttack(t,e){const s=this.toFrequency(t);e=this.toSeconds(e);const n=1/s;return this._lfcf.delayTime.setValueAtTime(n,e),this._noise.start(e),this._noise.stop(e+n*this.attackNoise),this._lfcf.resonance.cancelScheduledValues(e),this._lfcf.resonance.setValueAtTime(this.resonance,e),this}triggerRelease(t){return this._lfcf.resonance.linearRampTo(0,this.release,t),this}dispose(){return super.dispose(),this._noise.dispose(),this._lfcf.dispose(),this}}class Zr extends br{constructor(){super(ui(Zr.getDefaults(),arguments,["voice","options"])),this.name="PolySynth",this._availableVoices=[],this._activeVoices=[],this._voices=[],this._gcTimeout=-1,this._averageActiveVoices=0,this._syncedRelease=t=>this.releaseAll(t);const t=ui(Zr.getDefaults(),arguments,["voice","options"]);Bn(!Nn(t.voice),"DEPRECATED: The polyphony count is no longer the first argument.");const e=t.voice.getDefaults();this.options=Object.assign(e,t.options),this.voice=t.voice,this.maxPolyphony=t.maxPolyphony,this._dummyVoice=this._getNextAvailableVoice();const s=this._voices.indexOf(this._dummyVoice);this._voices.splice(s,1),this._gcTimeout=this.context.setInterval(this._collectGarbage.bind(this),1);}static getDefaults(){return Object.assign(br.getDefaults(),{maxPolyphony:32,options:{},voice:kr})}get activeVoices(){return this._activeVoices.length}_makeVoiceAvailable(t){this._availableVoices.push(t);const e=this._activeVoices.findIndex((e=>e.voice===t));this._activeVoices.splice(e,1);}_getNextAvailableVoice(){if(this._availableVoices.length)return this._availableVoices.shift();if(this._voices.length<this.maxPolyphony){const t=new this.voice(Object.assign(this.options,{context:this.context,onsilence:this._makeVoiceAvailable.bind(this)}));return Bn(t instanceof Tr,"Voice must extend Monophonic class"),t.connect(this.output),this._voices.push(t),t}Kn("Max polyphony exceeded. Note dropped.");}_collectGarbage(){if(this._averageActiveVoices=Math.max(.95*this._averageActiveVoices,this.activeVoices),this._availableVoices.length&&this._voices.length>Math.ceil(this._averageActiveVoices+1)){const t=this._availableVoices.shift(),e=this._voices.indexOf(t);this._voices.splice(e,1),this.context.isOffline||t.dispose();}}_triggerAttack(t,e,s){t.forEach((t=>{const n=new bo(this.context,t).toMidi(),i=this._getNextAvailableVoice();i&&(i.triggerAttack(t,e,s),this._activeVoices.push({midi:n,voice:i,released:false}),this.log("triggerAttack",t,e));}));}_triggerRelease(t,e){t.forEach((t=>{const s=new bo(this.context,t).toMidi(),n=this._activeVoices.find((({midi:t,released:e})=>t===s&&!e));n&&(n.voice.triggerRelease(e),n.released=true,this.log("triggerRelease",t,e));}));}_scheduleEvent(t,e,s,n){Bn(!this.disposed,"Synth was already disposed"),s<=this.now()?"attack"===t?this._triggerAttack(e,s,n):this._triggerRelease(e,s):this.context.setTimeout((()=>{this.disposed||this._scheduleEvent(t,e,s,n);}),s-this.now());}triggerAttack(t,e,s){Array.isArray(t)||(t=[t]);const n=this.toSeconds(e);return this._scheduleEvent("attack",t,n,s),this}triggerRelease(t,e){Array.isArray(t)||(t=[t]);const s=this.toSeconds(e);return this._scheduleEvent("release",t,s),this}triggerAttackRelease(t,e,s,n){const i=this.toSeconds(s);if(this.triggerAttack(t,i,n),Ln(e)){Bn(Ln(t),"If the duration is an array, the notes must also be an array");for(let s=0;s<t.length;s++){const n=e[Math.min(s,e.length-1)],o=this.toSeconds(n);Bn(o>0,"The duration must be greater than 0"),this.triggerRelease(t[s],i+o);}}else {const s=this.toSeconds(e);Bn(s>0,"The duration must be greater than 0"),this.triggerRelease(t,i+s);}return this}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",1),this._syncMethod("triggerRelease",1),this.context.transport.on("stop",this._syncedRelease),this.context.transport.on("pause",this._syncedRelease),this.context.transport.on("loopEnd",this._syncedRelease)),this}set(t){const e=di(t,["onsilence","context"]);return this.options=li(this.options,e),this._voices.forEach((t=>t.set(e))),this._dummyVoice.set(e),this}get(){return this._dummyVoice.get()}releaseAll(t){const e=this.toSeconds(t);return this._activeVoices.forEach((({voice:t})=>{t.triggerRelease(e);})),this}dispose(){return super.dispose(),this._dummyVoice.dispose(),this._voices.forEach((t=>t.dispose())),this._activeVoices=[],this._availableVoices=[],this.context.clearInterval(this._gcTimeout),this}}class Xr extends br{constructor(){super(ui(Xr.getDefaults(),arguments,["urls","onload","baseUrl"],"urls")),this.name="Sampler",this._activeSources=new Map;const t=ui(Xr.getDefaults(),arguments,["urls","onload","baseUrl"],"urls"),e={};Object.keys(t.urls).forEach((s=>{const n=parseInt(s,10);if(Bn(Wn(s)||Nn(n)&&isFinite(n),`url key is neither a note or midi pitch: ${s}`),Wn(s)){const n=new Yi(this.context,s).toMidi();e[n]=t.urls[s];}else Nn(n)&&isFinite(n)&&(e[n]=t.urls[n]);})),this._buffers=new wo({urls:e,onload:t.onload,baseUrl:t.baseUrl,onerror:t.onerror}),this.attack=t.attack,this.release=t.release,this.curve=t.curve,this._buffers.loaded&&Promise.resolve().then(t.onload);}static getDefaults(){return Object.assign(br.getDefaults(),{attack:0,baseUrl:"",curve:"exponential",onload:Ei,onerror:Ei,release:.1,urls:{}})}_findClosest(t){let e=0;for(;e<96;){if(this._buffers.has(t+e))return -e;if(this._buffers.has(t-e))return e;e++;}throw new Error(`No available buffers for note: ${t}`)}triggerAttack(t,e,s=1){return this.log("triggerAttack",t,e,s),Array.isArray(t)||(t=[t]),t.forEach((t=>{const n=Ui(new Yi(this.context,t).toFrequency()),i=Math.round(n),o=n-i,r=this._findClosest(i),a=i-r,c=this._buffers.get(a),h=zi(r+o),l=new jo({url:c,context:this.context,curve:this.curve,fadeIn:this.attack,fadeOut:this.release,playbackRate:h}).connect(this.output);l.start(e,0,c.duration/h,s),Ln(this._activeSources.get(i))||this._activeSources.set(i,[]),this._activeSources.get(i).push(l),l.onended=()=>{if(this._activeSources&&this._activeSources.has(i)){const t=this._activeSources.get(i),e=t.indexOf(l);-1!==e&&t.splice(e,1);}};})),this}triggerRelease(t,e){return this.log("triggerRelease",t,e),Array.isArray(t)||(t=[t]),t.forEach((t=>{const s=new Yi(this.context,t).toMidi();if(this._activeSources.has(s)&&this._activeSources.get(s).length){const t=this._activeSources.get(s);e=this.toSeconds(e),t.forEach((t=>{t.stop(e);})),this._activeSources.set(s,[]);}})),this}releaseAll(t){const e=this.toSeconds(t);return this._activeSources.forEach((t=>{for(;t.length;)t.shift().stop(e);})),this}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",1),this._syncMethod("triggerRelease",1)),this}triggerAttackRelease(t,e,s,n=1){const i=this.toSeconds(s);return this.triggerAttack(t,i,n),Ln(e)?(Bn(Ln(t),"notes must be an array when duration is array"),t.forEach(((t,s)=>{const n=e[Math.min(s,e.length-1)];this.triggerRelease(t,i+this.toSeconds(n));}))):this.triggerRelease(t,i+this.toSeconds(e)),this}add(t,e,s){if(Bn(Wn(t)||isFinite(t),`note must be a pitch or midi: ${t}`),Wn(t)){const n=new Yi(this.context,t).toMidi();this._buffers.add(n,e,s);}else this._buffers.add(t,e,s);return this}get loaded(){return this._buffers.loaded}dispose(){return super.dispose(),this._buffers.dispose(),this._activeSources.forEach((t=>{t.forEach((t=>t.dispose()));})),this._activeSources.clear(),this}}si([cr(0)],Xr.prototype,"attack",void 0),si([cr(0)],Xr.prototype,"release",void 0);class Yr extends eo{constructor(){super(ui(Yr.getDefaults(),arguments,["callback","value"])),this.name="ToneEvent",this._state=new so("stopped"),this._startOffset=0;const t=ui(Yr.getDefaults(),arguments,["callback","value"]);this._loop=t.loop,this.callback=t.callback,this.value=t.value,this._loopStart=this.toTicks(t.loopStart),this._loopEnd=this.toTicks(t.loopEnd),this._playbackRate=t.playbackRate,this._probability=t.probability,this._humanize=t.humanize,this.mute=t.mute,this._playbackRate=t.playbackRate,this._state.increasing=true,this._rescheduleEvents();}static getDefaults(){return Object.assign(eo.getDefaults(),{callback:Ei,humanize:false,loop:false,loopEnd:"1m",loopStart:0,mute:false,playbackRate:1,probability:1,value:null})}_rescheduleEvents(t=-1){this._state.forEachFrom(t,(t=>{let e;if("started"===t.state){ -1!==t.id&&this.context.transport.clear(t.id);const s=t.time+Math.round(this.startOffset/this._playbackRate);if(true===this._loop||Nn(this._loop)&&this._loop>1){e=1/0,Nn(this._loop)&&(e=this._loop*this._getLoopDuration());const n=this._state.getAfter(s);null!==n&&(e=Math.min(e,n.time-s)),e!==1/0&&(e=new So(this.context,e));const i=new So(this.context,this._getLoopDuration());t.id=this.context.transport.scheduleRepeat(this._tick.bind(this),i,new So(this.context,s),e);}else t.id=this.context.transport.schedule(this._tick.bind(this),new So(this.context,s));}}));}get state(){return this._state.getValueAtTime(this.context.transport.ticks)}get startOffset(){return this._startOffset}set startOffset(t){this._startOffset=t;}get probability(){return this._probability}set probability(t){this._probability=t;}get humanize(){return this._humanize}set humanize(t){this._humanize=t;}start(t){const e=this.toTicks(t);return "stopped"===this._state.getValueAtTime(e)&&(this._state.add({id:-1,state:"started",time:e}),this._rescheduleEvents(e)),this}stop(t){this.cancel(t);const e=this.toTicks(t);if("started"===this._state.getValueAtTime(e)){this._state.setStateAtTime("stopped",e,{id:-1});const t=this._state.getBefore(e);let s=e;null!==t&&(s=t.time),this._rescheduleEvents(s);}return this}cancel(t){t=pi(t,-1/0);const e=this.toTicks(t);return this._state.forEachFrom(e,(t=>{this.context.transport.clear(t.id);})),this._state.cancel(e),this}_tick(t){const e=this.context.transport.getTicksAtTime(t);if(!this.mute&&"started"===this._state.getValueAtTime(e)){if(this.probability<1&&Math.random()>this.probability)return;if(this.humanize){let e=.02;jn(this.humanize)||(e=this.toSeconds(this.humanize)),t+=(2*Math.random()-1)*e;}this.callback(t,this.value);}}_getLoopDuration(){return (this._loopEnd-this._loopStart)/this._playbackRate}get loop(){return this._loop}set loop(t){this._loop=t,this._rescheduleEvents();}get playbackRate(){return this._playbackRate}set playbackRate(t){this._playbackRate=t,this._rescheduleEvents();}get loopEnd(){return new So(this.context,this._loopEnd).toSeconds()}set loopEnd(t){this._loopEnd=this.toTicks(t),this._loop&&this._rescheduleEvents();}get loopStart(){return new So(this.context,this._loopStart).toSeconds()}set loopStart(t){this._loopStart=this.toTicks(t),this._loop&&this._rescheduleEvents();}get progress(){if(this._loop){const t=this.context.transport.ticks,e=this._state.get(t);if(null!==e&&"started"===e.state){const s=this._getLoopDuration();return (t-e.time)%s/s}return 0}return 0}dispose(){return super.dispose(),this.cancel(),this._state.dispose(),this}}class $r extends eo{constructor(){super(ui($r.getDefaults(),arguments,["callback","interval"])),this.name="Loop";const t=ui($r.getDefaults(),arguments,["callback","interval"]);this._event=new Yr({context:this.context,callback:this._tick.bind(this),loop:true,loopEnd:t.interval,playbackRate:t.playbackRate,probability:t.probability,humanize:t.humanize}),this.callback=t.callback,this.iterations=t.iterations;}static getDefaults(){return Object.assign(eo.getDefaults(),{interval:"4n",callback:Ei,playbackRate:1,iterations:1/0,probability:1,mute:false,humanize:false})}start(t){return this._event.start(t),this}stop(t){return this._event.stop(t),this}cancel(t){return this._event.cancel(t),this}_tick(t){this.callback(t);}get state(){return this._event.state}get progress(){return this._event.progress}get interval(){return this._event.loopEnd}set interval(t){this._event.loopEnd=t;}get playbackRate(){return this._event.playbackRate}set playbackRate(t){this._event.playbackRate=t;}get humanize(){return this._event.humanize}set humanize(t){this._event.humanize=t;}get probability(){return this._event.probability}set probability(t){this._event.probability=t;}get mute(){return this._event.mute}set mute(t){this._event.mute=t;}get iterations(){return  true===this._event.loop?1/0:this._event.loop}set iterations(t){this._event.loop=t===1/0||t;}dispose(){return super.dispose(),this._event.dispose(),this}}class Hr extends Yr{constructor(){super(ui(Hr.getDefaults(),arguments,["callback","events"])),this.name="Part",this._state=new so("stopped"),this._events=new Set;const t=ui(Hr.getDefaults(),arguments,["callback","events"]);this._state.increasing=true,t.events.forEach((t=>{Ln(t)?this.add(t[0],t[1]):this.add(t);}));}static getDefaults(){return Object.assign(Yr.getDefaults(),{events:[]})}start(t,e){const s=this.toTicks(t);if("started"!==this._state.getValueAtTime(s)){e=pi(e,this._loop?this._loopStart:0),e=this._loop?pi(e,this._loopStart):pi(e,0);const t=this.toTicks(e);this._state.add({id:-1,offset:t,state:"started",time:s}),this._forEach((e=>{this._startNote(e,s,t);}));}return this}_startNote(t,e,s){e-=s,this._loop?t.startOffset>=this._loopStart&&t.startOffset<this._loopEnd?(t.startOffset<s&&(e+=this._getLoopDuration()),t.start(new So(this.context,e))):t.startOffset<this._loopStart&&t.startOffset>=s&&(t.loop=false,t.start(new So(this.context,e))):t.startOffset>=s&&t.start(new So(this.context,e));}get startOffset(){return this._startOffset}set startOffset(t){this._startOffset=t,this._forEach((t=>{t.startOffset+=this._startOffset;}));}stop(t){const e=this.toTicks(t);return this._state.cancel(e),this._state.setStateAtTime("stopped",e),this._forEach((e=>{e.stop(t);})),this}at(t,e){const s=new Ki(this.context,t).toTicks(),n=new So(this.context,1).toSeconds(),i=this._events.values();let o=i.next();for(;!o.done;){const t=o.value;if(Math.abs(s-t.startOffset)<n)return In(e)&&(t.value=e),t;o=i.next();}return In(e)?(this.add(t,e),this.at(t)):null}add(t,e){t instanceof Object&&Reflect.has(t,"time")&&(t=(e=t).time);const s=this.toTicks(t);let n;return e instanceof Yr?(n=e,n.callback=this._tick.bind(this)):n=new Yr({callback:this._tick.bind(this),context:this.context,value:e}),n.startOffset=s,n.set({humanize:this.humanize,loop:this.loop,loopEnd:this.loopEnd,loopStart:this.loopStart,playbackRate:this.playbackRate,probability:this.probability}),this._events.add(n),this._restartEvent(n),this}_restartEvent(t){this._state.forEach((e=>{"started"===e.state?this._startNote(t,e.time,e.offset):t.stop(new So(this.context,e.time));}));}remove(t,e){return Pn(t)&&t.hasOwnProperty("time")&&(t=(e=t).time),t=this.toTicks(t),this._events.forEach((s=>{s.startOffset===t&&(Fn(e)||In(e)&&s.value===e)&&(this._events.delete(s),s.dispose());})),this}clear(){return this._forEach((t=>t.dispose())),this._events.clear(),this}cancel(t){return this._forEach((e=>e.cancel(t))),this._state.cancel(this.toTicks(t)),this}_forEach(t){return this._events&&this._events.forEach((e=>{e instanceof Hr?e._forEach(t):t(e);})),this}_setAll(t,e){this._forEach((s=>{s[t]=e;}));}_tick(t,e){this.mute||this.callback(t,e);}_testLoopBoundries(t){this._loop&&(t.startOffset<this._loopStart||t.startOffset>=this._loopEnd)?t.cancel(0):"stopped"===t.state&&this._restartEvent(t);}get probability(){return this._probability}set probability(t){this._probability=t,this._setAll("probability",t);}get humanize(){return this._humanize}set humanize(t){this._humanize=t,this._setAll("humanize",t);}get loop(){return this._loop}set loop(t){this._loop=t,this._forEach((e=>{e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.loop=t,this._testLoopBoundries(e);}));}get loopEnd(){return new So(this.context,this._loopEnd).toSeconds()}set loopEnd(t){this._loopEnd=this.toTicks(t),this._loop&&this._forEach((e=>{e.loopEnd=t,this._testLoopBoundries(e);}));}get loopStart(){return new So(this.context,this._loopStart).toSeconds()}set loopStart(t){this._loopStart=this.toTicks(t),this._loop&&this._forEach((t=>{t.loopStart=this.loopStart,this._testLoopBoundries(t);}));}get playbackRate(){return this._playbackRate}set playbackRate(t){this._playbackRate=t,this._setAll("playbackRate",t);}get length(){return this._events.size}dispose(){return super.dispose(),this.clear(),this}}function*Jr(t){let e=0;for(;e<t;)e=xi(e,0,t-1),yield e,e++;}function*Kr(t){let e=t-1;for(;e>=0;)e=xi(e,0,t-1),yield e,e--;}function*ta(t,e){for(;;)yield*e(t);}function*ea(t,e){let s=e?0:t-1;for(;;)s=xi(s,0,t-1),yield s,e?(s++,s>=t-1&&(e=false)):(s--,s<=0&&(e=true));}function*sa(t){let e=0,s=0;for(;e<t;)e=xi(e,0,t-1),yield e,s++,e+=s%2?2:-1;}function*na(t){let e=t-1,s=0;for(;e>=0;)e=xi(e,0,t-1),yield e,s++,e+=s%2?-2:1;}function*ia(t){const e=[];for(let s=0;s<t;s++)e.push(s);for(;e.length>0;){const s=xi(e.splice(Math.floor(e.length*Math.random()),1)[0],0,t-1);yield s;}}function*oa(t,e="up",s=0){switch(Bn(t>=1,"The number of values must be at least one"),e){case "up":yield*ta(t,Jr);case "down":yield*ta(t,Kr);case "upDown":yield*ea(t,true);case "downUp":yield*ea(t,false);case "alternateUp":yield*ta(t,sa);case "alternateDown":yield*ta(t,na);case "random":yield*function*(t){for(;;){const e=Math.floor(Math.random()*t);yield e;}}(t);case "randomOnce":yield*ta(t,ia);case "randomWalk":yield*function*(t){let e=Math.floor(Math.random()*t);for(;;)0===e?e++:e===t-1||Math.random()<.5?e--:e++,yield e;}(t);}}class ra extends $r{constructor(){super(ui(ra.getDefaults(),arguments,["callback","values","pattern"])),this.name="Pattern";const t=ui(ra.getDefaults(),arguments,["callback","values","pattern"]);this.callback=t.callback,this._values=t.values,this._pattern=oa(t.values.length,t.pattern),this._type=t.pattern;}static getDefaults(){return Object.assign($r.getDefaults(),{pattern:"up",values:[],callback:Ei})}_tick(t){const e=this._pattern.next();this._index=e.value,this._value=this._values[e.value],this.callback(t,this._value);}get values(){return this._values}set values(t){this._values=t,this.pattern=this._type;}get value(){return this._value}get index(){return this._index}get pattern(){return this._type}set pattern(t){this._type=t,this._pattern=oa(this._values.length,this._type);}}class aa extends Yr{constructor(){super(ui(aa.getDefaults(),arguments,["callback","events","subdivision"])),this.name="Sequence",this._part=new Hr({callback:this._seqCallback.bind(this),context:this.context}),this._events=[],this._eventsArray=[];const t=ui(aa.getDefaults(),arguments,["callback","events","subdivision"]);this._subdivision=this.toTicks(t.subdivision),this.events=t.events,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.playbackRate=t.playbackRate,this.probability=t.probability,this.humanize=t.humanize,this.mute=t.mute,this.playbackRate=t.playbackRate;}static getDefaults(){return Object.assign(di(Yr.getDefaults(),["value"]),{events:[],loop:true,loopEnd:0,loopStart:0,subdivision:"8n"})}_seqCallback(t,e){null===e||this.mute||this.callback(t,e);}get events(){return this._events}set events(t){this.clear(),this._eventsArray=t,this._events=this._createSequence(this._eventsArray),this._eventsUpdated();}start(t,e){return this._part.start(t,e?this._indexTime(e):e),this}stop(t){return this._part.stop(t),this}get subdivision(){return new So(this.context,this._subdivision).toSeconds()}_createSequence(t){return new Proxy(t,{get:(t,e)=>t[e],set:(t,e,s)=>(zn(e)&&isFinite(parseInt(e,10))&&Ln(s)?t[e]=this._createSequence(s):t[e]=s,this._eventsUpdated(),true)})}_eventsUpdated(){this._part.clear(),this._rescheduleSequence(this._eventsArray,this._subdivision,this.startOffset),this.loopEnd=this.loopEnd;}_rescheduleSequence(t,e,s){t.forEach(((t,n)=>{const i=n*e+s;if(Ln(t))this._rescheduleSequence(t,e/t.length,i);else {const e=new So(this.context,i,"i").toSeconds();this._part.add(e,t);}}));}_indexTime(t){return new So(this.context,t*this._subdivision+this.startOffset).toSeconds()}clear(){return this._part.clear(),this}dispose(){return super.dispose(),this._part.dispose(),this}get loop(){return this._part.loop}set loop(t){this._part.loop=t;}get loopStart(){return this._loopStart}set loopStart(t){this._loopStart=t,this._part.loopStart=this._indexTime(t);}get loopEnd(){return this._loopEnd}set loopEnd(t){this._loopEnd=t,this._part.loopEnd=0===t?this._indexTime(this._eventsArray.length):this._indexTime(t);}get startOffset(){return this._part.startOffset}set startOffset(t){this._part.startOffset=t;}get playbackRate(){return this._part.playbackRate}set playbackRate(t){this._part.playbackRate=t;}get probability(){return this._part.probability}set probability(t){this._part.probability=t;}get progress(){return this._part.progress}get humanize(){return this._part.humanize}set humanize(t){this._part.humanize=t;}get length(){return this._part.length}}class ca extends io{constructor(){super(Object.assign(ui(ca.getDefaults(),arguments,["fade"]))),this.name="CrossFade",this._panner=this.context.createStereoPanner(),this._split=this.context.createChannelSplitter(2),this._g2a=new dr({context:this.context}),this.a=new ho({context:this.context,gain:0}),this.b=new ho({context:this.context,gain:0}),this.output=new ho({context:this.context}),this._internalChannels=[this.a,this.b];const t=ui(ca.getDefaults(),arguments,["fade"]);this.fade=new po({context:this.context,units:"normalRange",value:t.fade}),Oi(this,"fade"),this.context.getConstant(1).connect(this._panner),this._panner.connect(this._split),this._panner.channelCount=1,this._panner.channelCountMode="explicit",ro(this._split,this.a.gain,0),ro(this._split,this.b.gain,1),this.fade.chain(this._g2a,this._panner.pan),this.a.connect(this.output),this.b.connect(this.output);}static getDefaults(){return Object.assign(io.getDefaults(),{fade:.5})}dispose(){return super.dispose(),this.a.dispose(),this.b.dispose(),this.output.dispose(),this.fade.dispose(),this._g2a.dispose(),this._panner.disconnect(),this._split.disconnect(),this}}class ha extends io{constructor(t){super(t),this.name="Effect",this._dryWet=new ca({context:this.context}),this.wet=this._dryWet.fade,this.effectSend=new ho({context:this.context}),this.effectReturn=new ho({context:this.context}),this.input=new ho({context:this.context}),this.output=this._dryWet,this.input.fan(this._dryWet.a,this.effectSend),this.effectReturn.connect(this._dryWet.b),this.wet.setValueAtTime(t.wet,0),this._internalChannels=[this.effectReturn,this.effectSend],Oi(this,"wet");}static getDefaults(){return Object.assign(io.getDefaults(),{wet:1})}connectEffect(t){return this._internalChannels.push(t),this.effectSend.chain(t,this.effectReturn),this}dispose(){return super.dispose(),this._dryWet.dispose(),this.effectSend.dispose(),this.effectReturn.dispose(),this.wet.dispose(),this}}class la extends ha{constructor(t){super(t),this.name="LFOEffect",this._lfo=new rr({context:this.context,frequency:t.frequency,amplitude:t.depth}),this.depth=this._lfo.amplitude,this.frequency=this._lfo.frequency,this.type=t.type,Oi(this,["frequency","depth"]);}static getDefaults(){return Object.assign(ha.getDefaults(),{frequency:1,type:"sine",depth:1})}start(t){return this._lfo.start(t),this}stop(t){return this._lfo.stop(t),this}sync(){return this._lfo.sync(),this}unsync(){return this._lfo.unsync(),this}get type(){return this._lfo.type}set type(t){this._lfo.type=t;}dispose(){return super.dispose(),this._lfo.dispose(),this.frequency.dispose(),this.depth.dispose(),this}}class ua extends la{constructor(){super(ui(ua.getDefaults(),arguments,["frequency","baseFrequency","octaves"])),this.name="AutoFilter";const t=ui(ua.getDefaults(),arguments,["frequency","baseFrequency","octaves"]);this.filter=new Or(Object.assign(t.filter,{context:this.context})),this.connectEffect(this.filter),this._lfo.connect(this.filter.frequency),this.octaves=t.octaves,this.baseFrequency=t.baseFrequency;}static getDefaults(){return Object.assign(la.getDefaults(),{baseFrequency:200,octaves:2.6,filter:{type:"lowpass",rolloff:-12,Q:1}})}get baseFrequency(){return this._lfo.min}set baseFrequency(t){this._lfo.min=this.toFrequency(t),this.octaves=this._octaves;}get octaves(){return this._octaves}set octaves(t){this._octaves=t,this._lfo.max=this._lfo.min*Math.pow(2,t);}dispose(){return super.dispose(),this.filter.dispose(),this}}class pa extends io{constructor(){super(Object.assign(ui(pa.getDefaults(),arguments,["pan"]))),this.name="Panner",this._panner=this.context.createStereoPanner(),this.input=this._panner,this.output=this._panner;const t=ui(pa.getDefaults(),arguments,["pan"]);this.pan=new no({context:this.context,param:this._panner.pan,value:t.pan,minValue:-1,maxValue:1}),this._panner.channelCount=t.channelCount,this._panner.channelCountMode="explicit",Oi(this,"pan");}static getDefaults(){return Object.assign(io.getDefaults(),{pan:0,channelCount:1})}dispose(){return super.dispose(),this._panner.disconnect(),this.pan.dispose(),this}}class da extends la{constructor(){super(ui(da.getDefaults(),arguments,["frequency"])),this.name="AutoPanner";const t=ui(da.getDefaults(),arguments,["frequency"]);this._panner=new pa({context:this.context,channelCount:t.channelCount}),this.connectEffect(this._panner),this._lfo.connect(this._panner.pan),this._lfo.min=-1,this._lfo.max=1;}static getDefaults(){return Object.assign(la.getDefaults(),{channelCount:1})}dispose(){return super.dispose(),this._panner.dispose(),this}}class fa extends io{constructor(){super(ui(fa.getDefaults(),arguments,["smoothing"])),this.name="Follower";const t=ui(fa.getDefaults(),arguments,["smoothing"]);this._abs=this.input=new pr({context:this.context}),this._lowpass=this.output=new Ur({context:this.context,frequency:1/this.toSeconds(t.smoothing),type:"lowpass"}),this._abs.connect(this._lowpass),this._smoothing=t.smoothing;}static getDefaults(){return Object.assign(io.getDefaults(),{smoothing:.05})}get smoothing(){return this._smoothing}set smoothing(t){this._smoothing=t,this._lowpass.frequency=1/this.toSeconds(this.smoothing);}dispose(){return super.dispose(),this._abs.dispose(),this._lowpass.dispose(),this}}class _a extends ha{constructor(){super(ui(_a.getDefaults(),arguments,["baseFrequency","octaves","sensitivity"])),this.name="AutoWah";const t=ui(_a.getDefaults(),arguments,["baseFrequency","octaves","sensitivity"]);this._follower=new fa({context:this.context,smoothing:t.follower}),this._sweepRange=new vr({context:this.context,min:0,max:1,exponent:.5}),this._baseFrequency=this.toFrequency(t.baseFrequency),this._octaves=t.octaves,this._inputBoost=new ho({context:this.context}),this._bandpass=new Or({context:this.context,rolloff:-48,frequency:0,Q:t.Q}),this._peaking=new Or({context:this.context,type:"peaking"}),this._peaking.gain.value=t.gain,this.gain=this._peaking.gain,this.Q=this._bandpass.Q,this.effectSend.chain(this._inputBoost,this._follower,this._sweepRange),this._sweepRange.connect(this._bandpass.frequency),this._sweepRange.connect(this._peaking.frequency),this.effectSend.chain(this._bandpass,this._peaking,this.effectReturn),this._setSweepRange(),this.sensitivity=t.sensitivity,Oi(this,["gain","Q"]);}static getDefaults(){return Object.assign(ha.getDefaults(),{baseFrequency:100,octaves:6,sensitivity:0,Q:2,gain:2,follower:.2})}get octaves(){return this._octaves}set octaves(t){this._octaves=t,this._setSweepRange();}get follower(){return this._follower.smoothing}set follower(t){this._follower.smoothing=t;}get baseFrequency(){return this._baseFrequency}set baseFrequency(t){this._baseFrequency=this.toFrequency(t),this._setSweepRange();}get sensitivity(){return Li(1/this._inputBoost.gain.value)}set sensitivity(t){this._inputBoost.gain.value=1/ji(t);}_setSweepRange(){this._sweepRange.min=this._baseFrequency,this._sweepRange.max=Math.min(this._baseFrequency*Math.pow(2,this._octaves),this.context.sampleRate/2);}dispose(){return super.dispose(),this._follower.dispose(),this._sweepRange.dispose(),this._bandpass.dispose(),this._peaking.dispose(),this._inputBoost.dispose(),this}}const ma="bit-crusher";Lr(ma,"\n\tclass BitCrusherWorklet extends SingleIOProcessor {\n\n\t\tstatic get parameterDescriptors() {\n\t\t\treturn [{\n\t\t\t\tname: \"bits\",\n\t\t\t\tdefaultValue: 12,\n\t\t\t\tminValue: 1,\n\t\t\t\tmaxValue: 16,\n\t\t\t\tautomationRate: 'k-rate'\n\t\t\t}];\n\t\t}\n\n\t\tgenerate(input, _channel, parameters) {\n\t\t\tconst step = Math.pow(0.5, parameters.bits - 1);\n\t\t\tconst val = step * Math.floor(input / step + 0.5);\n\t\t\treturn val;\n\t\t}\n\t}\n");class ga extends ha{constructor(){super(ui(ga.getDefaults(),arguments,["bits"])),this.name="BitCrusher";const t=ui(ga.getDefaults(),arguments,["bits"]);this._bitCrusherWorklet=new va({context:this.context,bits:t.bits}),this.connectEffect(this._bitCrusherWorklet),this.bits=this._bitCrusherWorklet.bits;}static getDefaults(){return Object.assign(ha.getDefaults(),{bits:4})}dispose(){return super.dispose(),this._bitCrusherWorklet.dispose(),this}}class va extends zr{constructor(){super(ui(va.getDefaults(),arguments)),this.name="BitCrusherWorklet";const t=ui(va.getDefaults(),arguments);this.input=new ho({context:this.context}),this.output=new ho({context:this.context}),this.bits=new no({context:this.context,value:t.bits,units:"positive",minValue:1,maxValue:16,param:this._dummyParam,swappable:true});}static getDefaults(){return Object.assign(zr.getDefaults(),{bits:12})}_audioWorkletName(){return ma}onReady(t){oo(this.input,t,this.output);const e=t.parameters.get("bits");this.bits.setParam(e);}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this.bits.dispose(),this}}class ya extends ha{constructor(){super(ui(ya.getDefaults(),arguments,["order"])),this.name="Chebyshev";const t=ui(ya.getDefaults(),arguments,["order"]);this._shaper=new qo({context:this.context,length:4096}),this._order=t.order,this.connectEffect(this._shaper),this.order=t.order,this.oversample=t.oversample;}static getDefaults(){return Object.assign(ha.getDefaults(),{order:1,oversample:"none"})}_getCoefficient(t,e,s){return s.has(e)||(0===e?s.set(e,0):1===e?s.set(e,t):s.set(e,2*t*this._getCoefficient(t,e-1,s)-this._getCoefficient(t,e-2,s))),s.get(e)}get order(){return this._order}set order(t){Bn(Number.isInteger(t),"'order' must be an integer"),this._order=t,this._shaper.setMap((e=>this._getCoefficient(e,t,new Map)));}get oversample(){return this._shaper.oversample}set oversample(t){this._shaper.oversample=t;}dispose(){return super.dispose(),this._shaper.dispose(),this}}class xa extends io{constructor(){super(ui(xa.getDefaults(),arguments,["channels"])),this.name="Split";const t=ui(xa.getDefaults(),arguments,["channels"]);this._splitter=this.input=this.output=this.context.createChannelSplitter(t.channels),this._internalChannels=[this._splitter];}static getDefaults(){return Object.assign(io.getDefaults(),{channels:2})}dispose(){return super.dispose(),this._splitter.disconnect(),this}}class wa extends io{constructor(){super(ui(wa.getDefaults(),arguments,["channels"])),this.name="Merge";const t=ui(wa.getDefaults(),arguments,["channels"]);this._merger=this.output=this.input=this.context.createChannelMerger(t.channels);}static getDefaults(){return Object.assign(io.getDefaults(),{channels:2})}dispose(){return super.dispose(),this._merger.disconnect(),this}}class ba extends io{constructor(t){super(t),this.name="StereoEffect",this.input=new ho({context:this.context}),this.input.channelCount=2,this.input.channelCountMode="explicit",this._dryWet=this.output=new ca({context:this.context,fade:t.wet}),this.wet=this._dryWet.fade,this._split=new xa({context:this.context,channels:2}),this._merge=new wa({context:this.context,channels:2}),this.input.connect(this._split),this.input.connect(this._dryWet.a),this._merge.connect(this._dryWet.b),Oi(this,["wet"]);}connectEffectLeft(...t){this._split.connect(t[0],0,0),oo(...t),ro(t[t.length-1],this._merge,0,0);}connectEffectRight(...t){this._split.connect(t[0],1,0),oo(...t),ro(t[t.length-1],this._merge,0,1);}static getDefaults(){return Object.assign(io.getDefaults(),{wet:1})}dispose(){return super.dispose(),this._dryWet.dispose(),this._split.dispose(),this._merge.dispose(),this}}class Ta extends ba{constructor(t){super(t),this.feedback=new po({context:this.context,value:t.feedback,units:"normalRange"}),this._feedbackL=new ho({context:this.context}),this._feedbackR=new ho({context:this.context}),this._feedbackSplit=new xa({context:this.context,channels:2}),this._feedbackMerge=new wa({context:this.context,channels:2}),this._merge.connect(this._feedbackSplit),this._feedbackMerge.connect(this._split),this._feedbackSplit.connect(this._feedbackL,0,0),this._feedbackL.connect(this._feedbackMerge,0,0),this._feedbackSplit.connect(this._feedbackR,1,0),this._feedbackR.connect(this._feedbackMerge,0,1),this.feedback.fan(this._feedbackL.gain,this._feedbackR.gain),Oi(this,["feedback"]);}static getDefaults(){return Object.assign(ba.getDefaults(),{feedback:.5})}dispose(){return super.dispose(),this.feedback.dispose(),this._feedbackL.dispose(),this._feedbackR.dispose(),this._feedbackSplit.dispose(),this._feedbackMerge.dispose(),this}}class Sa extends Ta{constructor(){super(ui(Sa.getDefaults(),arguments,["frequency","delayTime","depth"])),this.name="Chorus";const t=ui(Sa.getDefaults(),arguments,["frequency","delayTime","depth"]);this._depth=t.depth,this._delayTime=t.delayTime/1e3,this._lfoL=new rr({context:this.context,frequency:t.frequency,min:0,max:1}),this._lfoR=new rr({context:this.context,frequency:t.frequency,min:0,max:1,phase:180}),this._delayNodeL=new yo({context:this.context}),this._delayNodeR=new yo({context:this.context}),this.frequency=this._lfoL.frequency,Oi(this,["frequency"]),this._lfoL.frequency.connect(this._lfoR.frequency),this.connectEffectLeft(this._delayNodeL),this.connectEffectRight(this._delayNodeR),this._lfoL.connect(this._delayNodeL.delayTime),this._lfoR.connect(this._delayNodeR.delayTime),this.depth=this._depth,this.type=t.type,this.spread=t.spread;}static getDefaults(){return Object.assign(Ta.getDefaults(),{frequency:1.5,delayTime:3.5,depth:.7,type:"sine",spread:180,feedback:0,wet:.5})}get depth(){return this._depth}set depth(t){this._depth=t;const e=this._delayTime*t;this._lfoL.min=Math.max(this._delayTime-e,0),this._lfoL.max=this._delayTime+e,this._lfoR.min=Math.max(this._delayTime-e,0),this._lfoR.max=this._delayTime+e;}get delayTime(){return 1e3*this._delayTime}set delayTime(t){this._delayTime=t/1e3,this.depth=this._depth;}get type(){return this._lfoL.type}set type(t){this._lfoL.type=t,this._lfoR.type=t;}get spread(){return this._lfoR.phase-this._lfoL.phase}set spread(t){this._lfoL.phase=90-t/2,this._lfoR.phase=t/2+90;}start(t){return this._lfoL.start(t),this._lfoR.start(t),this}stop(t){return this._lfoL.stop(t),this._lfoR.stop(t),this}sync(){return this._lfoL.sync(),this._lfoR.sync(),this}unsync(){return this._lfoL.unsync(),this._lfoR.unsync(),this}dispose(){return super.dispose(),this._lfoL.dispose(),this._lfoR.dispose(),this._delayNodeL.dispose(),this._delayNodeR.dispose(),this.frequency.dispose(),this}}class ka extends ha{constructor(){super(ui(ka.getDefaults(),arguments,["distortion"])),this.name="Distortion";const t=ui(ka.getDefaults(),arguments,["distortion"]);this._shaper=new qo({context:this.context,length:4096}),this._distortion=t.distortion,this.connectEffect(this._shaper),this.distortion=t.distortion,this.oversample=t.oversample;}static getDefaults(){return Object.assign(ha.getDefaults(),{distortion:.4,oversample:"none"})}get distortion(){return this._distortion}set distortion(t){this._distortion=t;const e=100*t,s=Math.PI/180;this._shaper.setMap((t=>Math.abs(t)<.001?0:(3+e)*t*20*s/(Math.PI+e*Math.abs(t))));}get oversample(){return this._shaper.oversample}set oversample(t){this._shaper.oversample=t;}dispose(){return super.dispose(),this._shaper.dispose(),this}}class Aa extends ha{constructor(t){super(t),this.name="FeedbackEffect",this._feedbackGain=new ho({context:this.context,gain:t.feedback,units:"normalRange"}),this.feedback=this._feedbackGain.gain,Oi(this,"feedback"),this.effectReturn.chain(this._feedbackGain,this.effectSend);}static getDefaults(){return Object.assign(ha.getDefaults(),{feedback:.125})}dispose(){return super.dispose(),this._feedbackGain.dispose(),this.feedback.dispose(),this}}class Ca extends Aa{constructor(){super(ui(Ca.getDefaults(),arguments,["delayTime","feedback"])),this.name="FeedbackDelay";const t=ui(Ca.getDefaults(),arguments,["delayTime","feedback"]);this._delayNode=new yo({context:this.context,delayTime:t.delayTime,maxDelay:t.maxDelay}),this.delayTime=this._delayNode.delayTime,this.connectEffect(this._delayNode),Oi(this,"delayTime");}static getDefaults(){return Object.assign(Aa.getDefaults(),{delayTime:.25,maxDelay:1})}dispose(){return super.dispose(),this._delayNode.dispose(),this.delayTime.dispose(),this}}class Da extends io{constructor(t){super(t),this.name="PhaseShiftAllpass",this.input=new ho({context:this.context}),this.output=new ho({context:this.context}),this.offset90=new ho({context:this.context}),this._bank0=this._createAllPassFilterBank([.6923878,.9360654322959,.988229522686,.9987488452737]),this._bank1=this._createAllPassFilterBank([.4021921162426,.856171088242,.9722909545651,.9952884791278]),this._oneSampleDelay=this.context.createIIRFilter([0,1],[1,0]),oo(this.input,...this._bank0,this._oneSampleDelay,this.output),oo(this.input,...this._bank1,this.offset90);}_createAllPassFilterBank(t){return t.map((t=>{const e=[[t*t,0,-1],[1,0,-t*t]];return this.context.createIIRFilter(e[0],e[1])}))}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this.offset90.dispose(),this._bank0.forEach((t=>t.disconnect())),this._bank1.forEach((t=>t.disconnect())),this._oneSampleDelay.disconnect(),this}}class Oa extends ha{constructor(){super(ui(Oa.getDefaults(),arguments,["frequency"])),this.name="FrequencyShifter";const t=ui(Oa.getDefaults(),arguments,["frequency"]);this.frequency=new po({context:this.context,units:"frequency",value:t.frequency,minValue:-this.context.sampleRate/2,maxValue:this.context.sampleRate/2}),this._sine=new Qo({context:this.context,type:"sine"}),this._cosine=new Zo({context:this.context,phase:-90,type:"sine"}),this._sineMultiply=new Yo({context:this.context}),this._cosineMultiply=new Yo({context:this.context}),this._negate=new fr({context:this.context}),this._add=new nr({context:this.context}),this._phaseShifter=new Da({context:this.context}),this.effectSend.connect(this._phaseShifter),this.frequency.fan(this._sine.frequency,this._cosine.frequency),this._phaseShifter.offset90.connect(this._cosineMultiply),this._cosine.connect(this._cosineMultiply.factor),this._phaseShifter.connect(this._sineMultiply),this._sine.connect(this._sineMultiply.factor),this._sineMultiply.connect(this._negate),this._cosineMultiply.connect(this._add),this._negate.connect(this._add.addend),this._add.connect(this.effectReturn);const e=this.immediate();this._sine.start(e),this._cosine.start(e);}static getDefaults(){return Object.assign(ha.getDefaults(),{frequency:0})}dispose(){return super.dispose(),this.frequency.dispose(),this._add.dispose(),this._cosine.dispose(),this._cosineMultiply.dispose(),this._negate.dispose(),this._phaseShifter.dispose(),this._sine.dispose(),this._sineMultiply.dispose(),this}}const Ma=[1557/44100,1617/44100,1491/44100,1422/44100,1277/44100,1356/44100,1188/44100,1116/44100],Ea=[225,556,441,341];class Ra extends ba{constructor(){super(ui(Ra.getDefaults(),arguments,["roomSize","dampening"])),this.name="Freeverb",this._combFilters=[],this._allpassFiltersL=[],this._allpassFiltersR=[];const t=ui(Ra.getDefaults(),arguments,["roomSize","dampening"]);this.roomSize=new po({context:this.context,value:t.roomSize,units:"normalRange"}),this._allpassFiltersL=Ea.map((t=>{const e=this.context.createBiquadFilter();return e.type="allpass",e.frequency.value=t,e})),this._allpassFiltersR=Ea.map((t=>{const e=this.context.createBiquadFilter();return e.type="allpass",e.frequency.value=t,e})),this._combFilters=Ma.map(((e,s)=>{const n=new Gr({context:this.context,dampening:t.dampening,delayTime:e});return s<Ma.length/2?this.connectEffectLeft(n,...this._allpassFiltersL):this.connectEffectRight(n,...this._allpassFiltersR),this.roomSize.connect(n.resonance),n})),Oi(this,["roomSize"]);}static getDefaults(){return Object.assign(ba.getDefaults(),{roomSize:.7,dampening:3e3})}get dampening(){return this._combFilters[0].dampening}set dampening(t){this._combFilters.forEach((e=>e.dampening=t));}dispose(){return super.dispose(),this._allpassFiltersL.forEach((t=>t.disconnect())),this._allpassFiltersR.forEach((t=>t.disconnect())),this._combFilters.forEach((t=>t.dispose())),this.roomSize.dispose(),this}}const qa=[.06748,.06404,.08212,.09004],Fa=[.773,.802,.753,.733],Ia=[347,113,37];class Va extends ba{constructor(){super(ui(Va.getDefaults(),arguments,["roomSize"])),this.name="JCReverb",this._allpassFilters=[],this._feedbackCombFilters=[];const t=ui(Va.getDefaults(),arguments,["roomSize"]);this.roomSize=new po({context:this.context,value:t.roomSize,units:"normalRange"}),this._scaleRoomSize=new ir({context:this.context,min:-0.733,max:.197}),this._allpassFilters=Ia.map((t=>{const e=this.context.createBiquadFilter();return e.type="allpass",e.frequency.value=t,e})),this._feedbackCombFilters=qa.map(((t,e)=>{const s=new Br({context:this.context,delayTime:t});return this._scaleRoomSize.connect(s.resonance),s.resonance.value=Fa[e],e<qa.length/2?this.connectEffectLeft(...this._allpassFilters,s):this.connectEffectRight(...this._allpassFilters,s),s})),this.roomSize.connect(this._scaleRoomSize),Oi(this,["roomSize"]);}static getDefaults(){return Object.assign(ba.getDefaults(),{roomSize:.5})}dispose(){return super.dispose(),this._allpassFilters.forEach((t=>t.disconnect())),this._feedbackCombFilters.forEach((t=>t.dispose())),this.roomSize.dispose(),this._scaleRoomSize.dispose(),this}}class Na extends Ta{constructor(t){super(t),this._feedbackL.disconnect(),this._feedbackL.connect(this._feedbackMerge,0,1),this._feedbackR.disconnect(),this._feedbackR.connect(this._feedbackMerge,0,0),Oi(this,["feedback"]);}}class Pa extends Na{constructor(){super(ui(Pa.getDefaults(),arguments,["delayTime","feedback"])),this.name="PingPongDelay";const t=ui(Pa.getDefaults(),arguments,["delayTime","feedback"]);this._leftDelay=new yo({context:this.context,maxDelay:t.maxDelay}),this._rightDelay=new yo({context:this.context,maxDelay:t.maxDelay}),this._rightPreDelay=new yo({context:this.context,maxDelay:t.maxDelay}),this.delayTime=new po({context:this.context,units:"time",value:t.delayTime}),this.connectEffectLeft(this._leftDelay),this.connectEffectRight(this._rightPreDelay,this._rightDelay),this.delayTime.fan(this._leftDelay.delayTime,this._rightDelay.delayTime,this._rightPreDelay.delayTime),this._feedbackL.disconnect(),this._feedbackL.connect(this._rightDelay),Oi(this,["delayTime"]);}static getDefaults(){return Object.assign(Na.getDefaults(),{delayTime:.25,maxDelay:1})}dispose(){return super.dispose(),this._leftDelay.dispose(),this._rightDelay.dispose(),this._rightPreDelay.dispose(),this.delayTime.dispose(),this}}class ja extends Aa{constructor(){super(ui(ja.getDefaults(),arguments,["pitch"])),this.name="PitchShift";const t=ui(ja.getDefaults(),arguments,["pitch"]);this._frequency=new po({context:this.context}),this._delayA=new yo({maxDelay:1,context:this.context}),this._lfoA=new rr({context:this.context,min:0,max:.1,type:"sawtooth"}).connect(this._delayA.delayTime),this._delayB=new yo({maxDelay:1,context:this.context}),this._lfoB=new rr({context:this.context,min:0,max:.1,type:"sawtooth",phase:180}).connect(this._delayB.delayTime),this._crossFade=new ca({context:this.context}),this._crossFadeLFO=new rr({context:this.context,min:0,max:1,type:"triangle",phase:90}).connect(this._crossFade.fade),this._feedbackDelay=new yo({delayTime:t.delayTime,context:this.context}),this.delayTime=this._feedbackDelay.delayTime,Oi(this,"delayTime"),this._pitch=t.pitch,this._windowSize=t.windowSize,this._delayA.connect(this._crossFade.a),this._delayB.connect(this._crossFade.b),this._frequency.fan(this._lfoA.frequency,this._lfoB.frequency,this._crossFadeLFO.frequency),this.effectSend.fan(this._delayA,this._delayB),this._crossFade.chain(this._feedbackDelay,this.effectReturn);const e=this.now();this._lfoA.start(e),this._lfoB.start(e),this._crossFadeLFO.start(e),this.windowSize=this._windowSize;}static getDefaults(){return Object.assign(Aa.getDefaults(),{pitch:0,windowSize:.1,delayTime:0,feedback:0})}get pitch(){return this._pitch}set pitch(t){this._pitch=t;let e=0;t<0?(this._lfoA.min=0,this._lfoA.max=this._windowSize,this._lfoB.min=0,this._lfoB.max=this._windowSize,e=zi(t-1)+1):(this._lfoA.min=this._windowSize,this._lfoA.max=0,this._lfoB.min=this._windowSize,this._lfoB.max=0,e=zi(t)-1),this._frequency.value=e*(1.2/this._windowSize);}get windowSize(){return this._windowSize}set windowSize(t){this._windowSize=this.toSeconds(t),this.pitch=this._pitch;}dispose(){return super.dispose(),this._frequency.dispose(),this._delayA.dispose(),this._delayB.dispose(),this._lfoA.dispose(),this._lfoB.dispose(),this._crossFade.dispose(),this._crossFadeLFO.dispose(),this._feedbackDelay.dispose(),this}}class La extends ba{constructor(){super(ui(La.getDefaults(),arguments,["frequency","octaves","baseFrequency"])),this.name="Phaser";const t=ui(La.getDefaults(),arguments,["frequency","octaves","baseFrequency"]);this._lfoL=new rr({context:this.context,frequency:t.frequency,min:0,max:1}),this._lfoR=new rr({context:this.context,frequency:t.frequency,min:0,max:1,phase:180}),this._baseFrequency=this.toFrequency(t.baseFrequency),this._octaves=t.octaves,this.Q=new po({context:this.context,value:t.Q,units:"positive"}),this._filtersL=this._makeFilters(t.stages,this._lfoL),this._filtersR=this._makeFilters(t.stages,this._lfoR),this.frequency=this._lfoL.frequency,this.frequency.value=t.frequency,this.connectEffectLeft(...this._filtersL),this.connectEffectRight(...this._filtersR),this._lfoL.frequency.connect(this._lfoR.frequency),this.baseFrequency=t.baseFrequency,this.octaves=t.octaves,this._lfoL.start(),this._lfoR.start(),Oi(this,["frequency","Q"]);}static getDefaults(){return Object.assign(ba.getDefaults(),{frequency:.5,octaves:3,stages:10,Q:10,baseFrequency:350})}_makeFilters(t,e){const s=[];for(let n=0;n<t;n++){const t=this.context.createBiquadFilter();t.type="allpass",this.Q.connect(t.Q),e.connect(t.frequency),s.push(t);}return s}get octaves(){return this._octaves}set octaves(t){this._octaves=t;const e=this._baseFrequency*Math.pow(2,t);this._lfoL.max=e,this._lfoR.max=e;}get baseFrequency(){return this._baseFrequency}set baseFrequency(t){this._baseFrequency=this.toFrequency(t),this._lfoL.min=this._baseFrequency,this._lfoR.min=this._baseFrequency,this.octaves=this._octaves;}dispose(){return super.dispose(),this.Q.dispose(),this._lfoL.dispose(),this._lfoR.dispose(),this._filtersL.forEach((t=>t.disconnect())),this._filtersR.forEach((t=>t.disconnect())),this.frequency.dispose(),this}}class za extends ha{constructor(){super(ui(za.getDefaults(),arguments,["decay"])),this.name="Reverb",this._convolver=this.context.createConvolver(),this.ready=Promise.resolve();const t=ui(za.getDefaults(),arguments,["decay"]);this._decay=t.decay,this._preDelay=t.preDelay,this.generate(),this.connectEffect(this._convolver);}static getDefaults(){return Object.assign(ha.getDefaults(),{decay:1.5,preDelay:.01})}get decay(){return this._decay}set decay(t){Un(t=this.toSeconds(t),.001),this._decay=t,this.generate();}get preDelay(){return this._preDelay}set preDelay(t){Un(t=this.toSeconds(t),0),this._preDelay=t,this.generate();}generate(){return ni(this,void 0,void 0,(function*(){const t=this.ready,e=new qi(2,this._decay+this._preDelay,this.context.sampleRate),s=new Lo({context:e}),n=new Lo({context:e}),i=new wa({context:e});s.connect(i,0,0),n.connect(i,0,1);const o=new ho({context:e}).toDestination();i.connect(o),s.start(0),n.start(0),o.gain.setValueAtTime(0,0),o.gain.setValueAtTime(1,this._preDelay),o.gain.exponentialApproachValueAtTime(0,this._preDelay,this.decay);const r=e.render();return this.ready=r.then(Ei),yield t,this._convolver.buffer=(yield r).get(),this}))}dispose(){return super.dispose(),this._convolver.disconnect(),this}}class Wa extends io{constructor(){super(ui(Wa.getDefaults(),arguments)),this.name="MidSideSplit",this._split=this.input=new xa({channels:2,context:this.context}),this._midAdd=new nr({context:this.context}),this.mid=new Yo({context:this.context,value:Math.SQRT1_2}),this._sideSubtract=new _r({context:this.context}),this.side=new Yo({context:this.context,value:Math.SQRT1_2}),this._split.connect(this._midAdd,0),this._split.connect(this._midAdd.addend,1),this._split.connect(this._sideSubtract,0),this._split.connect(this._sideSubtract.subtrahend,1),this._midAdd.connect(this.mid),this._sideSubtract.connect(this.side);}dispose(){return super.dispose(),this.mid.dispose(),this.side.dispose(),this._midAdd.dispose(),this._sideSubtract.dispose(),this._split.dispose(),this}}class Ba extends io{constructor(){super(ui(Ba.getDefaults(),arguments)),this.name="MidSideMerge",this.mid=new ho({context:this.context}),this.side=new ho({context:this.context}),this._left=new nr({context:this.context}),this._leftMult=new Yo({context:this.context,value:Math.SQRT1_2}),this._right=new _r({context:this.context}),this._rightMult=new Yo({context:this.context,value:Math.SQRT1_2}),this._merge=this.output=new wa({context:this.context}),this.mid.fan(this._left),this.side.connect(this._left.addend),this.mid.connect(this._right),this.side.connect(this._right.subtrahend),this._left.connect(this._leftMult),this._right.connect(this._rightMult),this._leftMult.connect(this._merge,0,0),this._rightMult.connect(this._merge,0,1);}dispose(){return super.dispose(),this.mid.dispose(),this.side.dispose(),this._leftMult.dispose(),this._rightMult.dispose(),this._left.dispose(),this._right.dispose(),this}}class Ua extends ha{constructor(t){super(t),this.name="MidSideEffect",this._midSideMerge=new Ba({context:this.context}),this._midSideSplit=new Wa({context:this.context}),this._midSend=this._midSideSplit.mid,this._sideSend=this._midSideSplit.side,this._midReturn=this._midSideMerge.mid,this._sideReturn=this._midSideMerge.side,this.effectSend.connect(this._midSideSplit),this._midSideMerge.connect(this.effectReturn);}connectEffectMid(...t){this._midSend.chain(...t,this._midReturn);}connectEffectSide(...t){this._sideSend.chain(...t,this._sideReturn);}dispose(){return super.dispose(),this._midSideSplit.dispose(),this._midSideMerge.dispose(),this._midSend.dispose(),this._sideSend.dispose(),this._midReturn.dispose(),this._sideReturn.dispose(),this}}class Ga extends Ua{constructor(){super(ui(Ga.getDefaults(),arguments,["width"])),this.name="StereoWidener";const t=ui(Ga.getDefaults(),arguments,["width"]);this.width=new po({context:this.context,value:t.width,units:"normalRange"}),Oi(this,["width"]),this._twoTimesWidthMid=new Yo({context:this.context,value:2}),this._twoTimesWidthSide=new Yo({context:this.context,value:2}),this._midMult=new Yo({context:this.context}),this._twoTimesWidthMid.connect(this._midMult.factor),this.connectEffectMid(this._midMult),this._oneMinusWidth=new _r({context:this.context}),this._oneMinusWidth.connect(this._twoTimesWidthMid),ro(this.context.getConstant(1),this._oneMinusWidth),this.width.connect(this._oneMinusWidth.subtrahend),this._sideMult=new Yo({context:this.context}),this.width.connect(this._twoTimesWidthSide),this._twoTimesWidthSide.connect(this._sideMult.factor),this.connectEffectSide(this._sideMult);}static getDefaults(){return Object.assign(Ua.getDefaults(),{width:.5})}dispose(){return super.dispose(),this.width.dispose(),this._midMult.dispose(),this._sideMult.dispose(),this._twoTimesWidthMid.dispose(),this._twoTimesWidthSide.dispose(),this._oneMinusWidth.dispose(),this}}class Qa extends ba{constructor(){super(ui(Qa.getDefaults(),arguments,["frequency","depth"])),this.name="Tremolo";const t=ui(Qa.getDefaults(),arguments,["frequency","depth"]);this._lfoL=new rr({context:this.context,type:t.type,min:1,max:0}),this._lfoR=new rr({context:this.context,type:t.type,min:1,max:0}),this._amplitudeL=new ho({context:this.context}),this._amplitudeR=new ho({context:this.context}),this.frequency=new po({context:this.context,value:t.frequency,units:"frequency"}),this.depth=new po({context:this.context,value:t.depth,units:"normalRange"}),Oi(this,["frequency","depth"]),this.connectEffectLeft(this._amplitudeL),this.connectEffectRight(this._amplitudeR),this._lfoL.connect(this._amplitudeL.gain),this._lfoR.connect(this._amplitudeR.gain),this.frequency.fan(this._lfoL.frequency,this._lfoR.frequency),this.depth.fan(this._lfoR.amplitude,this._lfoL.amplitude),this.spread=t.spread;}static getDefaults(){return Object.assign(ba.getDefaults(),{frequency:10,type:"sine",depth:.5,spread:180})}start(t){return this._lfoL.start(t),this._lfoR.start(t),this}stop(t){return this._lfoL.stop(t),this._lfoR.stop(t),this}sync(){return this._lfoL.sync(),this._lfoR.sync(),this.context.transport.syncSignal(this.frequency),this}unsync(){return this._lfoL.unsync(),this._lfoR.unsync(),this.context.transport.unsyncSignal(this.frequency),this}get type(){return this._lfoL.type}set type(t){this._lfoL.type=t,this._lfoR.type=t;}get spread(){return this._lfoR.phase-this._lfoL.phase}set spread(t){this._lfoL.phase=90-t/2,this._lfoR.phase=t/2+90;}dispose(){return super.dispose(),this._lfoL.dispose(),this._lfoR.dispose(),this._amplitudeL.dispose(),this._amplitudeR.dispose(),this.frequency.dispose(),this.depth.dispose(),this}}class Za extends ha{constructor(){super(ui(Za.getDefaults(),arguments,["frequency","depth"])),this.name="Vibrato";const t=ui(Za.getDefaults(),arguments,["frequency","depth"]);this._delayNode=new yo({context:this.context,delayTime:0,maxDelay:t.maxDelay}),this._lfo=new rr({context:this.context,type:t.type,min:0,max:t.maxDelay,frequency:t.frequency,phase:-90}).start().connect(this._delayNode.delayTime),this.frequency=this._lfo.frequency,this.depth=this._lfo.amplitude,this.depth.value=t.depth,Oi(this,["frequency","depth"]),this.effectSend.chain(this._delayNode,this.effectReturn);}static getDefaults(){return Object.assign(ha.getDefaults(),{maxDelay:.005,frequency:5,depth:.1,type:"sine"})}get type(){return this._lfo.type}set type(t){this._lfo.type=t;}dispose(){return super.dispose(),this._delayNode.dispose(),this._lfo.dispose(),this.frequency.dispose(),this.depth.dispose(),this}}class Xa extends io{constructor(){super(ui(Xa.getDefaults(),arguments,["type","size"])),this.name="Analyser",this._analysers=[],this._buffers=[];const t=ui(Xa.getDefaults(),arguments,["type","size"]);this.input=this.output=this._gain=new ho({context:this.context}),this._split=new xa({context:this.context,channels:t.channels}),this.input.connect(this._split),Un(t.channels,1);for(let e=0;e<t.channels;e++)this._analysers[e]=this.context.createAnalyser(),this._split.connect(this._analysers[e],e,0);this.size=t.size,this.type=t.type,this.smoothing=t.smoothing;}static getDefaults(){return Object.assign(io.getDefaults(),{size:1024,smoothing:.8,type:"fft",channels:1})}getValue(){return this._analysers.forEach(((t,e)=>{const s=this._buffers[e];"fft"===this._type?t.getFloatFrequencyData(s):"waveform"===this._type&&t.getFloatTimeDomainData(s);})),1===this.channels?this._buffers[0]:this._buffers}get size(){return this._analysers[0].frequencyBinCount}set size(t){this._analysers.forEach(((e,s)=>{e.fftSize=2*t,this._buffers[s]=new Float32Array(t);}));}get channels(){return this._analysers.length}get type(){return this._type}set type(t){Bn("waveform"===t||"fft"===t,`Analyser: invalid type: ${t}`),this._type=t;}get smoothing(){return this._analysers[0].smoothingTimeConstant}set smoothing(t){this._analysers.forEach((e=>e.smoothingTimeConstant=t));}dispose(){return super.dispose(),this._analysers.forEach((t=>t.disconnect())),this._split.dispose(),this._gain.dispose(),this}}class Ya extends io{constructor(){super(ui(Ya.getDefaults(),arguments)),this.name="MeterBase",this.input=this.output=this._analyser=new Xa({context:this.context,size:256,type:"waveform"});}dispose(){return super.dispose(),this._analyser.dispose(),this}}class $a extends Ya{constructor(){super(ui($a.getDefaults(),arguments,["smoothing"])),this.name="Meter";const t=ui($a.getDefaults(),arguments,["smoothing"]);this.input=this.output=this._analyser=new Xa({context:this.context,size:256,type:"waveform",channels:t.channelCount}),this.smoothing=t.smoothing,this.normalRange=t.normalRange,this._rms=new Array(t.channelCount),this._rms.fill(0);}static getDefaults(){return Object.assign(Ya.getDefaults(),{smoothing:.8,normalRange:false,channelCount:1})}getLevel(){return Kn("'getLevel' has been changed to 'getValue'"),this.getValue()}getValue(){const t=this._analyser.getValue(),e=(1===this.channels?[t]:t).map(((t,e)=>{const s=t.reduce(((t,e)=>t+e*e),0),n=Math.sqrt(s/t.length);return this._rms[e]=Math.max(n,this._rms[e]*this.smoothing),this.normalRange?this._rms[e]:Li(this._rms[e])}));return 1===this.channels?e[0]:e}get channels(){return this._analyser.channels}dispose(){return super.dispose(),this._analyser.dispose(),this}}class Ha extends Ya{constructor(){super(ui(Ha.getDefaults(),arguments,["size"])),this.name="FFT";const t=ui(Ha.getDefaults(),arguments,["size"]);this.normalRange=t.normalRange,this._analyser.type="fft",this.size=t.size;}static getDefaults(){return Object.assign(io.getDefaults(),{normalRange:false,size:1024,smoothing:.8})}getValue(){return this._analyser.getValue().map((t=>this.normalRange?ji(t):t))}get size(){return this._analyser.size}set size(t){this._analyser.size=t;}get smoothing(){return this._analyser.smoothing}set smoothing(t){this._analyser.smoothing=t;}getFrequencyOfIndex(t){return Bn(0<=t&&t<this.size,`index must be greater than or equal to 0 and less than ${this.size}`),t*this.context.sampleRate/(2*this.size)}}class Ja extends Ya{constructor(){super(ui(Ja.getDefaults(),arguments)),this.name="DCMeter",this._analyser.type="waveform",this._analyser.size=256;}getValue(){return this._analyser.getValue()[0]}}class Ka extends Ya{constructor(){super(ui(Ka.getDefaults(),arguments,["size"])),this.name="Waveform";const t=ui(Ka.getDefaults(),arguments,["size"]);this._analyser.type="waveform",this.size=t.size;}static getDefaults(){return Object.assign(Ya.getDefaults(),{size:1024})}getValue(){return this._analyser.getValue()}get size(){return this._analyser.size}set size(t){this._analyser.size=t;}}class tc extends io{constructor(){super(ui(tc.getDefaults(),arguments,["solo"])),this.name="Solo";const t=ui(tc.getDefaults(),arguments,["solo"]);this.input=this.output=new ho({context:this.context}),tc._allSolos.has(this.context)||tc._allSolos.set(this.context,new Set),tc._allSolos.get(this.context).add(this),this.solo=t.solo;}static getDefaults(){return Object.assign(io.getDefaults(),{solo:false})}get solo(){return this._isSoloed()}set solo(t){t?this._addSolo():this._removeSolo(),tc._allSolos.get(this.context).forEach((t=>t._updateSolo()));}get muted(){return 0===this.input.gain.value}_addSolo(){tc._soloed.has(this.context)||tc._soloed.set(this.context,new Set),tc._soloed.get(this.context).add(this);}_removeSolo(){tc._soloed.has(this.context)&&tc._soloed.get(this.context).delete(this);}_isSoloed(){return tc._soloed.has(this.context)&&tc._soloed.get(this.context).has(this)}_noSolos(){return !tc._soloed.has(this.context)||tc._soloed.has(this.context)&&0===tc._soloed.get(this.context).size}_updateSolo(){this._isSoloed()||this._noSolos()?this.input.gain.value=1:this.input.gain.value=0;}dispose(){return super.dispose(),tc._allSolos.get(this.context).delete(this),this._removeSolo(),this}}tc._allSolos=new Map,tc._soloed=new Map;class ec extends io{constructor(){super(ui(ec.getDefaults(),arguments,["pan","volume"])),this.name="PanVol";const t=ui(ec.getDefaults(),arguments,["pan","volume"]);this._panner=this.input=new pa({context:this.context,pan:t.pan,channelCount:t.channelCount}),this.pan=this._panner.pan,this._volume=this.output=new Oo({context:this.context,volume:t.volume}),this.volume=this._volume.volume,this._panner.connect(this._volume),this.mute=t.mute,Oi(this,["pan","volume"]);}static getDefaults(){return Object.assign(io.getDefaults(),{mute:false,pan:0,volume:0,channelCount:1})}get mute(){return this._volume.mute}set mute(t){this._volume.mute=t;}dispose(){return super.dispose(),this._panner.dispose(),this.pan.dispose(),this._volume.dispose(),this.volume.dispose(),this}}class sc extends io{constructor(){super(ui(sc.getDefaults(),arguments,["volume","pan"])),this.name="Channel";const t=ui(sc.getDefaults(),arguments,["volume","pan"]);this._solo=this.input=new tc({solo:t.solo,context:this.context}),this._panVol=this.output=new ec({context:this.context,pan:t.pan,volume:t.volume,mute:t.mute,channelCount:t.channelCount}),this.pan=this._panVol.pan,this.volume=this._panVol.volume,this._solo.connect(this._panVol),Oi(this,["pan","volume"]);}static getDefaults(){return Object.assign(io.getDefaults(),{pan:0,volume:0,mute:false,solo:false,channelCount:1})}get solo(){return this._solo.solo}set solo(t){this._solo.solo=t;}get muted(){return this._solo.muted||this.mute}get mute(){return this._panVol.mute}set mute(t){this._panVol.mute=t;}_getBus(t){return sc.buses.has(t)||sc.buses.set(t,new ho({context:this.context})),sc.buses.get(t)}send(t,e=0){const s=this._getBus(t),n=new ho({context:this.context,units:"decibels",gain:e});return this.connect(n),n.connect(s),n}receive(t){return this._getBus(t).connect(this),this}dispose(){return super.dispose(),this._panVol.dispose(),this.pan.dispose(),this.volume.dispose(),this._solo.dispose(),this}}sc.buses=new Map;class nc extends io{constructor(){super(ui(nc.getDefaults(),arguments)),this.name="Mono",this.input=new ho({context:this.context}),this._merge=this.output=new wa({channels:2,context:this.context}),this.input.connect(this._merge,0,0),this.input.connect(this._merge,0,1);}dispose(){return super.dispose(),this._merge.dispose(),this.input.dispose(),this}}class ic extends io{constructor(){super(ui(ic.getDefaults(),arguments,["lowFrequency","highFrequency"])),this.name="MultibandSplit",this.input=new ho({context:this.context}),this.output=void 0,this.low=new Or({context:this.context,frequency:0,type:"lowpass"}),this._lowMidFilter=new Or({context:this.context,frequency:0,type:"highpass"}),this.mid=new Or({context:this.context,frequency:0,type:"lowpass"}),this.high=new Or({context:this.context,frequency:0,type:"highpass"}),this._internalChannels=[this.low,this.mid,this.high];const t=ui(ic.getDefaults(),arguments,["lowFrequency","highFrequency"]);this.lowFrequency=new po({context:this.context,units:"frequency",value:t.lowFrequency}),this.highFrequency=new po({context:this.context,units:"frequency",value:t.highFrequency}),this.Q=new po({context:this.context,units:"positive",value:t.Q}),this.input.fan(this.low,this.high),this.input.chain(this._lowMidFilter,this.mid),this.lowFrequency.fan(this.low.frequency,this._lowMidFilter.frequency),this.highFrequency.fan(this.mid.frequency,this.high.frequency),this.Q.connect(this.low.Q),this.Q.connect(this._lowMidFilter.Q),this.Q.connect(this.mid.Q),this.Q.connect(this.high.Q),Oi(this,["high","mid","low","highFrequency","lowFrequency"]);}static getDefaults(){return Object.assign(io.getDefaults(),{Q:1,highFrequency:2500,lowFrequency:400})}dispose(){return super.dispose(),Mi(this,["high","mid","low","highFrequency","lowFrequency"]),this.low.dispose(),this._lowMidFilter.dispose(),this.mid.dispose(),this.high.dispose(),this.lowFrequency.dispose(),this.highFrequency.dispose(),this.Q.dispose(),this}}class oc extends io{constructor(){super(...arguments),this.name="Listener",this.positionX=new no({context:this.context,param:this.context.rawContext.listener.positionX}),this.positionY=new no({context:this.context,param:this.context.rawContext.listener.positionY}),this.positionZ=new no({context:this.context,param:this.context.rawContext.listener.positionZ}),this.forwardX=new no({context:this.context,param:this.context.rawContext.listener.forwardX}),this.forwardY=new no({context:this.context,param:this.context.rawContext.listener.forwardY}),this.forwardZ=new no({context:this.context,param:this.context.rawContext.listener.forwardZ}),this.upX=new no({context:this.context,param:this.context.rawContext.listener.upX}),this.upY=new no({context:this.context,param:this.context.rawContext.listener.upY}),this.upZ=new no({context:this.context,param:this.context.rawContext.listener.upZ});}static getDefaults(){return Object.assign(io.getDefaults(),{positionX:0,positionY:0,positionZ:0,forwardX:0,forwardY:0,forwardZ:-1,upX:0,upY:1,upZ:0})}dispose(){return super.dispose(),this.positionX.dispose(),this.positionY.dispose(),this.positionZ.dispose(),this.forwardX.dispose(),this.forwardY.dispose(),this.forwardZ.dispose(),this.upX.dispose(),this.upY.dispose(),this.upZ.dispose(),this}}Ti((t=>{t.listener=new oc({context:t});})),ki((t=>{t.listener.dispose();}));class rc extends io{constructor(){super(ui(rc.getDefaults(),arguments,["positionX","positionY","positionZ"])),this.name="Panner3D";const t=ui(rc.getDefaults(),arguments,["positionX","positionY","positionZ"]);this._panner=this.input=this.output=this.context.createPanner(),this.panningModel=t.panningModel,this.maxDistance=t.maxDistance,this.distanceModel=t.distanceModel,this.coneOuterGain=t.coneOuterGain,this.coneOuterAngle=t.coneOuterAngle,this.coneInnerAngle=t.coneInnerAngle,this.refDistance=t.refDistance,this.rolloffFactor=t.rolloffFactor,this.positionX=new no({context:this.context,param:this._panner.positionX,value:t.positionX}),this.positionY=new no({context:this.context,param:this._panner.positionY,value:t.positionY}),this.positionZ=new no({context:this.context,param:this._panner.positionZ,value:t.positionZ}),this.orientationX=new no({context:this.context,param:this._panner.orientationX,value:t.orientationX}),this.orientationY=new no({context:this.context,param:this._panner.orientationY,value:t.orientationY}),this.orientationZ=new no({context:this.context,param:this._panner.orientationZ,value:t.orientationZ});}static getDefaults(){return Object.assign(io.getDefaults(),{coneInnerAngle:360,coneOuterAngle:360,coneOuterGain:0,distanceModel:"inverse",maxDistance:1e4,orientationX:0,orientationY:0,orientationZ:0,panningModel:"equalpower",positionX:0,positionY:0,positionZ:0,refDistance:1,rolloffFactor:1})}setPosition(t,e,s){return this.positionX.value=t,this.positionY.value=e,this.positionZ.value=s,this}setOrientation(t,e,s){return this.orientationX.value=t,this.orientationY.value=e,this.orientationZ.value=s,this}get panningModel(){return this._panner.panningModel}set panningModel(t){this._panner.panningModel=t;}get refDistance(){return this._panner.refDistance}set refDistance(t){this._panner.refDistance=t;}get rolloffFactor(){return this._panner.rolloffFactor}set rolloffFactor(t){this._panner.rolloffFactor=t;}get distanceModel(){return this._panner.distanceModel}set distanceModel(t){this._panner.distanceModel=t;}get coneInnerAngle(){return this._panner.coneInnerAngle}set coneInnerAngle(t){this._panner.coneInnerAngle=t;}get coneOuterAngle(){return this._panner.coneOuterAngle}set coneOuterAngle(t){this._panner.coneOuterAngle=t;}get coneOuterGain(){return this._panner.coneOuterGain}set coneOuterGain(t){this._panner.coneOuterGain=t;}get maxDistance(){return this._panner.maxDistance}set maxDistance(t){this._panner.maxDistance=t;}dispose(){return super.dispose(),this._panner.disconnect(),this.orientationX.dispose(),this.orientationY.dispose(),this.orientationZ.dispose(),this.positionX.dispose(),this.positionY.dispose(),this.positionZ.dispose(),this}}class ac extends io{constructor(){super(ui(ac.getDefaults(),arguments)),this.name="Recorder";const t=ui(ac.getDefaults(),arguments);this.input=new ho({context:this.context}),Bn(ac.supported,"Media Recorder API is not available"),this._stream=this.context.createMediaStreamDestination(),this.input.connect(this._stream),this._recorder=new MediaRecorder(this._stream.stream,{mimeType:t.mimeType});}static getDefaults(){return io.getDefaults()}get mimeType(){return this._recorder.mimeType}static get supported(){return null!==ti&&Reflect.has(ti,"MediaRecorder")}get state(){return "inactive"===this._recorder.state?"stopped":"paused"===this._recorder.state?"paused":"started"}start(){return ni(this,void 0,void 0,(function*(){Bn("started"!==this.state,"Recorder is already started");const t=new Promise((t=>{const e=()=>{this._recorder.removeEventListener("start",e,false),t();};this._recorder.addEventListener("start",e,false);}));return this._recorder.start(),yield t}))}stop(){return ni(this,void 0,void 0,(function*(){Bn("stopped"!==this.state,"Recorder is not started");const t=new Promise((t=>{const e=s=>{this._recorder.removeEventListener("dataavailable",e,false),t(s.data);};this._recorder.addEventListener("dataavailable",e,false);}));return this._recorder.stop(),yield t}))}pause(){return Bn("started"===this.state,"Recorder must be started"),this._recorder.pause(),this}dispose(){return super.dispose(),this.input.dispose(),this._stream.disconnect(),this}}class cc extends io{constructor(){super(ui(cc.getDefaults(),arguments,["threshold","ratio"])),this.name="Compressor",this._compressor=this.context.createDynamicsCompressor(),this.input=this._compressor,this.output=this._compressor;const t=ui(cc.getDefaults(),arguments,["threshold","ratio"]);this.threshold=new no({minValue:this._compressor.threshold.minValue,maxValue:this._compressor.threshold.maxValue,context:this.context,convert:false,param:this._compressor.threshold,units:"decibels",value:t.threshold}),this.attack=new no({minValue:this._compressor.attack.minValue,maxValue:this._compressor.attack.maxValue,context:this.context,param:this._compressor.attack,units:"time",value:t.attack}),this.release=new no({minValue:this._compressor.release.minValue,maxValue:this._compressor.release.maxValue,context:this.context,param:this._compressor.release,units:"time",value:t.release}),this.knee=new no({minValue:this._compressor.knee.minValue,maxValue:this._compressor.knee.maxValue,context:this.context,convert:false,param:this._compressor.knee,units:"decibels",value:t.knee}),this.ratio=new no({minValue:this._compressor.ratio.minValue,maxValue:this._compressor.ratio.maxValue,context:this.context,convert:false,param:this._compressor.ratio,units:"positive",value:t.ratio}),Oi(this,["knee","release","attack","ratio","threshold"]);}static getDefaults(){return Object.assign(io.getDefaults(),{attack:.003,knee:30,ratio:12,release:.25,threshold:-24})}get reduction(){return this._compressor.reduction}dispose(){return super.dispose(),this._compressor.disconnect(),this.attack.dispose(),this.release.dispose(),this.threshold.dispose(),this.ratio.dispose(),this.knee.dispose(),this}}class hc extends io{constructor(){super(Object.assign(ui(hc.getDefaults(),arguments,["threshold","smoothing"]))),this.name="Gate";const t=ui(hc.getDefaults(),arguments,["threshold","smoothing"]);this._follower=new fa({context:this.context,smoothing:t.smoothing}),this._gt=new gr({context:this.context,value:ji(t.threshold)}),this.input=new ho({context:this.context}),this._gate=this.output=new ho({context:this.context}),this.input.connect(this._gate),this.input.chain(this._follower,this._gt,this._gate.gain);}static getDefaults(){return Object.assign(io.getDefaults(),{smoothing:.1,threshold:-40})}get threshold(){return Li(this._gt.value)}set threshold(t){this._gt.value=ji(t);}get smoothing(){return this._follower.smoothing}set smoothing(t){this._follower.smoothing=t;}dispose(){return super.dispose(),this.input.dispose(),this._follower.dispose(),this._gt.dispose(),this._gate.dispose(),this}}class lc extends io{constructor(){super(Object.assign(ui(lc.getDefaults(),arguments,["threshold"]))),this.name="Limiter";const t=ui(lc.getDefaults(),arguments,["threshold"]);this._compressor=this.input=this.output=new cc({context:this.context,ratio:20,attack:.003,release:.01,threshold:t.threshold}),this.threshold=this._compressor.threshold,Oi(this,"threshold");}static getDefaults(){return Object.assign(io.getDefaults(),{threshold:-12})}get reduction(){return this._compressor.reduction}dispose(){return super.dispose(),this._compressor.dispose(),this.threshold.dispose(),this}}class uc extends io{constructor(){super(Object.assign(ui(uc.getDefaults(),arguments))),this.name="MidSideCompressor";const t=ui(uc.getDefaults(),arguments);this._midSideSplit=this.input=new Wa({context:this.context}),this._midSideMerge=this.output=new Ba({context:this.context}),this.mid=new cc(Object.assign(t.mid,{context:this.context})),this.side=new cc(Object.assign(t.side,{context:this.context})),this._midSideSplit.mid.chain(this.mid,this._midSideMerge.mid),this._midSideSplit.side.chain(this.side,this._midSideMerge.side),Oi(this,["mid","side"]);}static getDefaults(){return Object.assign(io.getDefaults(),{mid:{ratio:3,threshold:-24,release:.03,attack:.02,knee:16},side:{ratio:6,threshold:-30,release:.25,attack:.03,knee:10}})}dispose(){return super.dispose(),this.mid.dispose(),this.side.dispose(),this._midSideSplit.dispose(),this._midSideMerge.dispose(),this}}class pc extends io{constructor(){super(Object.assign(ui(pc.getDefaults(),arguments))),this.name="MultibandCompressor";const t=ui(pc.getDefaults(),arguments);this._splitter=this.input=new ic({context:this.context,lowFrequency:t.lowFrequency,highFrequency:t.highFrequency}),this.lowFrequency=this._splitter.lowFrequency,this.highFrequency=this._splitter.highFrequency,this.output=new ho({context:this.context}),this.low=new cc(Object.assign(t.low,{context:this.context})),this.mid=new cc(Object.assign(t.mid,{context:this.context})),this.high=new cc(Object.assign(t.high,{context:this.context})),this._splitter.low.chain(this.low,this.output),this._splitter.mid.chain(this.mid,this.output),this._splitter.high.chain(this.high,this.output),Oi(this,["high","mid","low","highFrequency","lowFrequency"]);}static getDefaults(){return Object.assign(io.getDefaults(),{lowFrequency:250,highFrequency:2e3,low:{ratio:6,threshold:-30,release:.25,attack:.03,knee:10},mid:{ratio:3,threshold:-24,release:.03,attack:.02,knee:16},high:{ratio:3,threshold:-24,release:.03,attack:.02,knee:16}})}dispose(){return super.dispose(),this._splitter.dispose(),this.low.dispose(),this.mid.dispose(),this.high.dispose(),this.output.dispose(),this}}class dc extends io{constructor(){super(ui(dc.getDefaults(),arguments,["low","mid","high"])),this.name="EQ3",this.output=new ho({context:this.context}),this._internalChannels=[];const t=ui(dc.getDefaults(),arguments,["low","mid","high"]);this.input=this._multibandSplit=new ic({context:this.context,highFrequency:t.highFrequency,lowFrequency:t.lowFrequency}),this._lowGain=new ho({context:this.context,gain:t.low,units:"decibels"}),this._midGain=new ho({context:this.context,gain:t.mid,units:"decibels"}),this._highGain=new ho({context:this.context,gain:t.high,units:"decibels"}),this.low=this._lowGain.gain,this.mid=this._midGain.gain,this.high=this._highGain.gain,this.Q=this._multibandSplit.Q,this.lowFrequency=this._multibandSplit.lowFrequency,this.highFrequency=this._multibandSplit.highFrequency,this._multibandSplit.low.chain(this._lowGain,this.output),this._multibandSplit.mid.chain(this._midGain,this.output),this._multibandSplit.high.chain(this._highGain,this.output),Oi(this,["low","mid","high","lowFrequency","highFrequency"]),this._internalChannels=[this._multibandSplit];}static getDefaults(){return Object.assign(io.getDefaults(),{high:0,highFrequency:2500,low:0,lowFrequency:400,mid:0})}dispose(){return super.dispose(),Mi(this,["low","mid","high","lowFrequency","highFrequency"]),this._multibandSplit.dispose(),this.lowFrequency.dispose(),this.highFrequency.dispose(),this._lowGain.dispose(),this._midGain.dispose(),this._highGain.dispose(),this.low.dispose(),this.mid.dispose(),this.high.dispose(),this.Q.dispose(),this}}class fc extends io{constructor(){super(ui(fc.getDefaults(),arguments,["url","onload"])),this.name="Convolver",this._convolver=this.context.createConvolver();const t=ui(fc.getDefaults(),arguments,["url","onload"]);this._buffer=new Ri(t.url,(e=>{this.buffer=e,t.onload();})),this.input=new ho({context:this.context}),this.output=new ho({context:this.context}),this._buffer.loaded&&(this.buffer=this._buffer),this.normalize=t.normalize,this.input.chain(this._convolver,this.output);}static getDefaults(){return Object.assign(io.getDefaults(),{normalize:true,onload:Ei})}load(t){return ni(this,void 0,void 0,(function*(){this.buffer=yield this._buffer.load(t);}))}get buffer(){return this._buffer.length?this._buffer:null}set buffer(t){t&&this._buffer.set(t),this._convolver.buffer&&(this.input.disconnect(),this._convolver.disconnect(),this._convolver=this.context.createConvolver(),this.input.chain(this._convolver,this.output));const e=this._buffer.get();this._convolver.buffer=e||null;}get normalize(){return this._convolver.normalize}set normalize(t){this._convolver.normalize=t;}dispose(){return super.dispose(),this._buffer.dispose(),this._convolver.disconnect(),this}}function _c(){return Vi().now()}function mc(){return Vi().immediate()}const gc=Vi().transport;function vc(){return Vi().transport}const yc=Vi().destination,xc=Vi().destination;function wc(){return Vi().destination}const bc=Vi().listener;function Tc(){return Vi().listener}const Sc=Vi().draw;function kc(){return Vi().draw}const Ac=Vi();function Cc(){return Ri.loaded()}const Dc=Ri,Oc=wo,Mc=jo;})(),n})()));
		
	} (Tone));

	var ToneExports = Tone.exports;

	var scales = {
		reich: {
			minor: {
				full: 
				{
					'I': [0, 2, 3, 5, 7, 10],
					'II': [0, 3, 5, 7, 8, 10], 
					'III': [3, 5, 7, 8, 10],
					'IV': [0, 2, 5, 7, 7, 8, 8],
					'V': [0, 3, 2, 5, 7, 10],
					'VI': [0, 2, 3, 5, 7, 10],
					'VII': [2, 5, 7, 10, 0]
				},
				bass: 
				{
					'I': [0],
					'II': [2],
					'III': [3],
					'IV': [5],
					'V': [-5],
					'VI': [-4],
					'VII': [-2]
				},
				bassFree: 
				{
					'I': [0, 2, 5, 7, -4, -2],
					'II': [2, 3, 5, 7, -4, -2], 
					'III': [3, 7, 8, -2],
					'IV': [5, 7, 8, 8, -2, 2],
					'V': [7, -4, -2, 2, 5],
					'VI': [-4, -2, 0, 2, 3, 5, 7],
					'VII': [-2, 0, 2, 5, 7]
				}
				
			},
			minorFruity: {
				full: 
				{
					'I': [0, 2, 3, 5, 7, 10],
					'II': [0, 3, 5, 7, 8, 10], 
					'III': [3, 5, 7, 8, 10],
					'IV': [0, 4, 5, 7, 7, 9, 9],
					'V': [0, 2, 5, 7, 8, 10],
					'VI': [0, 2, 3, 5, 7, 10],
					'VII': [2, 5, 7, 10, 0]
				},
				bass: 
				{
					'I': [0],
					'II': [2],
					'III': [3],
					'IV': [5],
					'V': [-5],
					'VI': [-4],
					'VII': [-2]
				},
				bassFree: 
				{
					'I': [0, 2, 5, 7, -4, -2],
					'II': [2, 3, 5, 7, -4, -2], 
					'III': [3, 7, 8, -2],
					'IV': [5, 7, 9, 9, 4, -3],
					'V': [7, -4, -2, 2, 5],
					'VI': [-4, -2, 0, 2, 3, 5, 7],
					'VII': [-2, 0, 2, 5, 7]
				},
				subScales: {
					'IV' : {
						'I': [0, 2, 4, 5, 7, 9],
						'II': [2, 4, 5, 7, 9, 9], 
						'III': [4, 5, 7, 9, 9],
						'V': [5, 7, 0, 2, 4, 4],
						'VI': [0, 4, 5, 5, 7, 9],
						'VII': [2, 4, 5, 7, 9, 0]
					}
				}
				
			},
			major: {
				full: {
					'I': [0, 2, 4, 5, 7, 9, 11],
					'II': [2, 4, 7, 9, 11],
					'III': [0, 4, 7, 9, 11],
					'IV': [0, 4, 5, 7, 9],
					'V': [0, 2, 4, 7, 9, 11],
					'VI': [0, 2, 4, 5, 7, 9, 11],
					'VII': [0, 2, 4, 7, 11]
				},
				bass: 
				{
					'I': [0],
					'II': [2],
					'III': [4],
					'IV': [-7],
					'V': [-5],
					'VI': [-3],
					'VII': [-1]
				},
				bassFree: {
					'I': [0, 2, 4, 5, 7, 9],
					'II': [2, 4, 5, 9, 11, 0],
					'III': [4, 7, 9, 11],
					'IV': [5, 7, 9, 0, 2],
					'V': [7, 9, 11, 0, 2, 4, 5 ],
					'VI': [9, 0, 2, 4, 7],
					'VII': [11, 2, 5, 0]
				},
			}
		}

	};

	class NoteAtStep {
		
		constructor(data, parent) {
			// this.patternIndex = patternIndex;
			// this.chordIndex = chordIndex;
			this.data = data;
			
			if(!this.data.active) {
				this.data.active = true;
			}

			this.parent = parent;
	    }

	    harmonise(interval) {

	    	const l = this.parent.scale.length;
	    	
	    	switch(interval) {
				case 'III':
					return scales[this.parent.scaleType][this.parent.global.scaleDegree].full.I[ (this.scaleIndex + 2) % l ];
				case 'IV':
					return scales[this.parent.scaleType][this.parent.global.scaleDegree].full.I[ (this.scaleIndex + 3) % l ];
				case 'V':
					return scales[this.parent.scaleType][this.parent.global.scaleDegree].full.I[ (this.scaleIndex + 4) % l ];
				default:
					console.log('ERROR!');
					return false;
			}
	    }

	    get vel() {
	    	// pass through velocity from child note
	    	return this.data.vel;
	    }

	    dur(div) {
	    	// derive absolute duration from divisor
	    	return Math.round(div/this.data.dur);
	    }

	    note(octave, harmoniseInterval = null) {

	    	var scaleIndex = this.data.scaleIndex;

	    	var subscale = 'I';
	    	var register = '';
			switch(this.parent.partType) {
				case 'static':
					register = 'full';
					break;
				case 'melodic': 
					subscale = this.parent._modulationData.schedule[this.parent._modulationData.pos];
					register = 'full';
					break;
				case 'bass':
					subscale = this.parent._modulationData.schedule[this.parent._modulationData.pos];
					register = 'bass';
					break;
				case 'bassFree':
					subscale = this.parent._modulationData.schedule[this.parent._modulationData.pos];
					register = 'bassFree';

			}


	    	const l = scales[this.parent.scaleType][this.parent.global.scaleDegree][register][subscale].length;

	    	var harmoniseIsAbsolute = false;

	    	switch(harmoniseInterval) {
				case 'III':
					scaleIndex += 2;
					break;
				case 'IV':
					scaleIndex += 3;
					break;
				case 'V':
					scaleIndex += 4;
					break;
				default:
					if(typeof harmoniseInterval === 'number') {
						harmoniseIsAbsolute = true;
					}
			}

			scaleIndex = scaleIndex % l;

	    	var n = (harmoniseIsAbsolute ? harmoniseInterval : 0) + this.parent.getRelativeNote(scaleIndex, harmoniseInterval) + 60 + (octave - 4) * 12;
	    	



	    	return ToneExports.Frequency(n,'midi').toNote();

	    }


	}

	class Part {

		constructor(pattern = [], globalSettings, partType = 'melodic', offset = 0, noFormat = false) {
			
			switch(this.partType) {
				case 'static':
					subscale = 'I';
					register = 'full';
					break;
				case 'melodic': 
					subscale = this._modulationData.schedule[this._modulationData.pos];
					register = 'full';
					break;
				case 'bass':
					subscale = this._modulationData.schedule[this._modulationData.pos];
					register = 'bass';
					break;
				case 'bassFree':
					subscale = this._modulationData.schedule[this._modulationData.pos];
					register = 'bassFree';

			}

			this.scaleType = 'reich';
			this.global = globalSettings;

			this._masterPart = null;

			this.pattern = [];

			this.partType = partType;

			this._buildCount = 0;
			this._buildRounds = 0;

			this._modulationData = {
				schedule: ['I'],
				init: true,
				pos: 0
			};

			this._foreignModulationData = false;
			
			this._transpose = { value: offset };

			this._positions = {};

			this._activeSpeeds = {};
			
			// unformatted input pattern; format with default velocity and note duration		
			
			
			if(!noFormat)
				pattern = this.format(pattern, 1, 1);

			for(var i = 0; i < pattern.length; i++) {
				var notes = [];
				for(var j = 0; j < pattern[i].length; j++) {
					notes.push( new NoteAtStep(pattern[i][j], this) );
				}
				this.pattern.push(notes);
			}
			
			
			
			return this;

	    }



	    randInt(max) {
	    	return Math.floor( Math.random() * max);
	    }

	    setMasterTranspose(part) {
	    	this._transpose = part._transpose;
	    }

	    setMasterModulation(part) {
	    	this._modulationData = part._modulationData;
	    	this._foreignModulationData = true;
	    }

	    setMasterPositions(part) {

	    	this._positions = part._positions;
	    	this._foreignPositionData = true;
	    }

	    initBuild(rounds, speed, mode = 'forward', skipFirst = 0) {

	    	this._buildRounds = rounds;
	    	this._buildSpeed = speed;
	    	this._stepsToActivate = [];

	    	this._populatedSteps = [];

	    	this.eachNote((n, i) => {
	    		if(i >= skipFirst) {
	    			n.data.active = false;
		    		if(!this._populatedSteps.includes(i)) 
		    			this._populatedSteps.push(i);
	    		}
	    		
	    	});

	    	switch(mode) {

				case 'forward': // build notes from beginning to end
					this._stepsToActivate = this._populatedSteps;
					break;
				
				case 'backward': // build notes from end to beginning
					this._stepsToActivate = this._populatedSteps.reverse();
					break;
				
				case 'random': // build notes randomly
					this._stepsToActivate = this._populatedSteps
					    .map(value => ({ value, sort: Math.random() }))
					    .sort((a, b) => a.sort - b.sort)
					    .map(({ value }) => value);
					break;
				
				case 'zip': // alternate between forward and backward every second step
					
					this._stepsToActivate = this._populatedSteps
					    .map((value, index, arr) =>  {
					    	return index % 2 == 0 ? arr[index / 2] : arr[this._populatedSteps.length - ((index + 1) / 2) ];
					    });
					break;
				
				case 'spread': // build notes from middle outward (left/right every second step)
					
					this._stepsToActivate = this._offset(this._populatedSteps, Math.round(this._populatedSteps.length / 2));
					this._stepsToActivate = this._stepsToActivate
					    .map((value, index, arr) =>  {
					    	return index % 2 == 0 ? arr[index / 2] : arr[this._populatedSteps.length - ((index + 1) / 2) ];
					    });
					break;
				
				default:
					console.log('ERROR!');
					return false;

			}

	    	this.build();
	    	this._buildCount = -1;

	    	return this;
	    }

	    scheduleModulation(ms) {

	    	this._modulationData.schedule = ms;
	    	this._foreignModulationData = false;
	    	return this; 

	    }

	    euclid(options) {

	    	/* Thank you Torben Jansen, twitter.com/torbenjansen_, https://observablehq.com/@toja/euclidean-rhythms */

	    	let pulses = options.pulses;
	    	let steps = options.steps;
	    	let onNotes = options.onNotes;
	    	let offNotes = options.offNotes;
	    	let onVel = options.onVel ? options.onVel : 0.6;
	    	let offVel = options.offVel ? options.offVel : 0.3;

	    	let onDur = options.onDur ? options.onDur : 1;
	    	let offDur = options.offDur ? options.offDur : 1;

	    	let rotate = options.rotate ? options.rotate : 0;

	    	if (pulses > steps) pulses = steps;

			// step 0
			let a = "1";
			let b = "0"; 
			let k = pulses;
			let m = steps - pulses;

			let cpy, tmp;

			do {	
				cpy = a;
			a += b;
				if (k <= m) {  // step 1  
			  m -= k;
				} else {       // step 2, 3
			  b = cpy;
			  tmp = k;
			  k = m;
					m = tmp - m;
				}
			} while (m > 1 & k > 1);

			// step 4
			let rhythm = "";
			while (k > 0) (rhythm += a, --k);
			while (m > 0) (rhythm += b, --m);
			
			if(rotate) {
				rhythm = this.rotate(rhythm, rotate);
			}

			this.pattern = [];
			for(var char of rhythm) {
				
				var notes = char == 1 ? onNotes : offNotes;
				var outNotes = [];

				for(var j = 0; j < notes.length; j++) {
					var n = { scaleIndex: notes[j], vel: char == 1 ? onVel : offVel, dur: char == 1 ? onDur : offDur };
					outNotes.push(new NoteAtStep(n, this));
				}

				this.pattern.push(outNotes);
			}

			return this;

	    }

	    rotate(arr, places) {
	    	const n = -places % arr.length;
	  		return arr.slice(n) + arr.slice(0, n);
	    }

	    clone() {

	    	var clonedPattern = [];
	    	for(var step in this.pattern) {

	    		var s = [];
	    		for(var n in this.pattern[step]) {
	    			var i = this.pattern[step][n].data.scaleIndex;
	    			var v = this.pattern[step][n].data.vel;
	    			var d = this.pattern[step][n].data.dur;

	    			s.push({
	    				scaleIndex: i,
	    				vel: v,
	    				dur: d
	    			});
	    		}
	    		clonedPattern.push(s);

	    	}

	    	var c = new Part(clonedPattern, this.global, this.partType, this._transpose, true);

	    	return c;

	    }

	    chain(p2, location = 'after') {
	    	
	    	p2 = this.format(p2, 1, 1);

			var newPattern = [];

			for(var i = 0; i < p2.length; i++) {
				var notes = [];
				for(var j = 0; j < p2[i].length; j++) {
					notes.push( new NoteAtStep(p2[i][j], this) );
				}
				newPattern.push(notes);
			}

			var start = location == 'before' ? 0 : this.pattern.length;

			this.pattern.splice(start, 0, ...newPattern);

			return this;

	    }

	    prepend(p2) {
	    	return this.chain(p2, 'before');
	    }

	    append(p2) {
	    	return this.chain(p2, 'after');
	    }

	    offset(value) {
	    	// toroidally offset notes
	    	this.pattern = this._offset(this.pattern, value);
	    	return this;
	    }

	    _offset(arr, offset) {
	    	return [...arr.slice(-offset), ...arr.slice(0, -offset)];
	    }

	    eachNote(callback) {
	    	for(var i = 0; i < this.pattern.length; i++) {
				for(var j = 0; j < this.pattern[i].length; j++) {
					callback(this.pattern[i][j], i);
				}
			}
	    }

	    inc(speed) {

	    	if(!this._positions[speed] && !this._foreignPositionData) {
	    		this._positions[speed] = 0;
	    	}
	    	if(!this._buildCount) {
	    		this._buildCount = 0;
	    	}
	    	

	    	if(this._positions[speed] == 0 && this._buildRounds > 0 && speed == this._buildSpeed) {
	    		
	    		this._buildCount++;
	    		if(this._buildCount >= this._buildRounds) {
	    			// activate next note
	    			this.build();
	    			this._buildCount = 0;
	    		}
	    	}
	    		

			
	    	if(this._foreignPositionData && typeof this._positions == 'undefined') {
	    		// master part has been deleted; set back to own
	    		this._foreignPositionData = false;
	    	}
			
	    	
	    	if(!this._foreignPositionData) {
	    		this._positions[speed]++;
	    		this._positions[speed] = this._positions[speed] % this.pattern.length;
	    	}

	    }

	    preInc(speed) {
	    	if(!this._foreignModulationData) {
				this._modulationData.init = false;
			}

	    	if(this._positions[speed] == 0 && !this._modulationData.init && !this._foreignModulationData) {
				
				this._modulationData.pos++;
				if(this._modulationData.pos >= this._modulationData.schedule.length) {
					// activate next modulation position
					this._modulationData.pos = 0;
				}

			}
	    }

	    build() {
	    	
	    	if(this._stepsToActivate.length) {
	    		var stepToActivate = this._stepsToActivate.shift();

	    		for(var n in this.pattern[stepToActivate]) {
					this.pattern[stepToActivate][n].data.active = true;
				}
	    	}

	    	return this;
	    }

	    unbuild() {

	    }

	    pos(speed) {
	    	return this._positions[speed] ? this._positions[speed] : 0;
	    }

	    curNotes(octave, harmoniseInterval, speed) {
	    	
	    	var out = [];
	    	var p = this._positions[speed] ? this._positions[speed] : 0;

	    	for(var i in this.pattern[p]) {
	    		if(this.pattern[p][i].data.active) 
	    			out.push([ this.pattern[p][i].note(octave, harmoniseInterval), this.pattern[p][i].data.vel, this.pattern[p][i].data.dur ]);
	    	}

	    	return out;

	    }

	    format(p, vel, dur) {

			/* Formats a nested array of notes in the appropriate format for importing into a Part object */
			if(p.length && (p[0] === null || (p[0] !== null && p[0][0] !== null && !p[0][0].scaleIndex ))) {
				// unformatted input pattern; format with default velocity and note duration
				console.log('formatting');		
				const pattern = [];
				
				for(var i in p) {
					var n = [];
					for(var j in p[i]) {
						n.push( {
							'scaleIndex': p[i][j],
							'vel': vel,
							'dur': dur
						});
					}
					pattern.push(n);
				}

				return pattern;
			} else {
				return p;
			}
		}

	    velocityRamp(options) {

	    	const defaultOptions = {
	    		type: 'linear',
	    		maxPos: 0.6,
	    		min: 0.01,
	    		max: 1
	    	};

	    	options = Object.assign(defaultOptions, options );

	    	const o = options;
	    	const l = this.pattern.length;


	    	const iMaxPos = Math.round( o.maxPos * l);



	    	var i = 0;

	    	for(var i in this.pattern) {

	    		var t = i/l;
	    		var vel = o.min;
	    		var dVel = 0;

	    		if(t <= o.maxPos) {
	    			dVel = (i / iMaxPos);
	    			
	    		} else {
	    			dVel = (1 - (i - iMaxPos) / (l - iMaxPos));
	    		}


	    		
	    		if(o.type == 'fast') {
	    			dVel = Math.sqrt(dVel);
	    		} else if (o.type == 'slow') {
	    			dVel = Math.pow(dVel, 2);
	    		}

	    		dVel *= (o.max - o.min);

	    		vel += dVel;
	    		
	    		
	    		if(this.pattern[i] !== []) {

	    			for(var n in this.pattern[i]) {
	    				this.pattern[i][n].data.vel = vel;
	    			}
	    			
	    		}
	    		
	    	}

	    	return this;

	    }

	    fixDur(value) {
	    	this.eachNote(function(note, i) {
	    		note.data.dur = value;
	    	});
	    	return this;
	    }

	    scaleDur(value) {
	    	this.eachNote(function(note, i) {
	    		note.data.dur *= value;
	    	});
	    	return this;
	    }

	    fixVel(value) {
	    	this.eachNote(function(note, i) {
	    		note.data.vel = value;
	    	});
	    	return this;
	    }

	    scaleVel(value) {
	    	this.eachNote(function(note, i) {
	    		note.data.vel *= value;
	    	});
	    	return this;
	    }

	    randVel(min = 0, max = 1) {
	    	this.eachNote(function(note, i) {
	    		var newVel = min + Math.random() * (max - min);
	    		note.data.vel = newVel;
	    	});
	    	return this;
	    }

	    flip() {

	    	this.pattern.reverse();
	    	return this;

	    }


	    fill(notes, patternLength = this.pattern.length, velocity = 1, duration = 1) {


	    	if(!Array.isArray(notes[0])) {
	    		notes = [ notes ];
	    	}

	    	var index = 0;

	    	this.pattern = [];

	    	for(var i = 0; i < patternLength; i++) {	
				var notesOut = [];

				if(notes[index] == null) {
					notes[index] = [];
				}

				for(var j = 0; j < notes[index].length; j++) {
					notesOut.push( new NoteAtStep({ 'scaleIndex': notes[index][j], 'vel': typeof velocity === 'object' ? 1 : velocity, 'dur': duration }, this) );
				}
	    		this.pattern.push(notesOut);

	    		index++;
	    		index = index % notes.length;
	    	}

	    	if(typeof velocity === 'object') {
	    		this.velocityRamp(velocity);
	    	} 


	    	return this;
	    }

	    generate(options) {
	  
	    	var register = this.partType == 'melodic' ? 'full' : this.partType;
			var sl = scales[this.scaleType][this.global.scaleDegree][register]['I'].length;
	  	
	    	const defaultOptions = {
	    		density: 0.5,
	    		polyphonic: false,
	    		length: this.pattern.length,
	    		polyphonicDensity: 0.5,
	    		duration: 1,
	    		velMin: 0.3,
	    		velMax: 0.9
	    	};

	    	options = Object.assign(defaultOptions, options );

	    	const o = options;

	    	this.pattern = [];

	    	for(var i = 0; i < o.length; i++) {
	    		
	    		var notes = [];
	    		var numNotes = (Math.random() < o.density ? (
					o.polyphonic ? (
						( Math.random() < o.polyphonicDensity ? 2 : 1 )
					) : 1
				) : 0);
				
				var vel = o.velMin + (o.velMax - o.velMin) * Math.random();

	    		for(var j = 0; j < numNotes; j++) {

	    			var scaleIndex = this.randInt(sl);
					
					if(notes.length) {
						// check for melodic clash
						var prevIndex = notes[0].data.scaleIndex;
						if(prevIndex == scaleIndex) {
							scaleIndex += 2;
						} else if (Math.abs(prevIndex - scaleIndex) == 1) {
							scaleIndex++;
						}
					}
	    			notes.push( new NoteAtStep({ 'scaleIndex': scaleIndex, 'vel': vel, 'dur': o.duration }, this) );
	    		}

	    		this.pattern.push(notes);
	    	}

	    	return this;

	    }

	    generateModulationSchedule(options) {
	    	
	    	this._modulationData.schedule = [];
	    	this._foreignModulationData = false;

	    	const defaultOptions = {
	    		excludeMods: [], // exclude particular modulations, e.g. ['II','III']
	    		repeats: 2,
	    		startWithTonic: true,
	    		scheme: 'ABABC'
	    	};

	    	options = Object.assign(defaultOptions, options );
	    	const o = options;
	    	
	    	o.mods = ['I','II','III','IV','V','VI','VII'];
	    	if(o.startWithTonic) {
	    		o.mods.pop();
	    	}

	    	o.mods = o.mods.filter(x => !o.excludeMods.includes(x) );

	    	o.mods = this.shuffle(o.mods);




	    	const l = {};

	    	for(var i = 0; i < o.scheme.length; i++) {
	    		for(var j = 0; j < o.repeats; j++) {
	    			var cl = o.scheme[i];
	    			if(!l[cl]) {
	    				// new letter in scheme, choose mod
	    				o.mods;
	    				l[cl] = cl == 'A' && o.startWithTonic ? 'I' : o.mods.pop();
	    			}
	    			this._modulationData.schedule.push(l[cl]);

	    		}
	    	}

	    	// console.log('FINISHED generating modulation schedule',this._modulationData.schedule);

	    	return this;

	    }

	    shuffle(array) {

		  let currentIndex = array.length,  randomIndex;

		  // While there remain elements to shuffle.
		  while (currentIndex != 0) {

		    // Pick a remaining element.
		    randomIndex = Math.floor(Math.random() * currentIndex);
		    currentIndex--;

		    // And swap it with the current element.
		    [array[currentIndex], array[randomIndex]] = [
		      array[randomIndex], array[currentIndex]];
		  }

		  return array;
		}

	    getRelativeNote(scaleIndex, harmony) {

	  
	    	let subscale = null;
	    	let register = null;

	    	switch(this.partType) {
				case 'static':
					subscale = 'I';
					register = 'full';
					break;
				case 'melodic': 
					subscale = this._modulationData.schedule[this._modulationData.pos];
					register = 'full';
					break;
				case 'bass':
					subscale = this._modulationData.schedule[this._modulationData.pos];
					register = 'bass';
					break;
				case 'bassFree':
					subscale = this._modulationData.schedule[this._modulationData.pos];
					register = 'bassFree';

			}

			var myScale = scales[this.scaleType][this.global.scaleDegree][register][subscale];
			// check for subscales

			// console.log(this.scaleType, this.global.scaleDegree, scales[this.scaleType][this.global.scaleDegree]);
			if( scales[this.scaleType][this.global.scaleDegree].subScales && scales[this.scaleType][this.global.scaleDegree].subScales[subscale] && scales[this.scaleType][this.global.scaleDegree].subScales[subscale][harmony]) {
				myScale = scales[this.scaleType][this.global.scaleDegree].subScales[subscale][harmony];
			}

			var sl = myScale.length;
	    	
	    	var normalisedIndex = scaleIndex % sl;

	    	var o = 0;
	    	if(normalisedIndex < 0) {
	    		normalisedIndex += sl;
	    		o = -1;
	    	}

	    	o += (scaleIndex - (scaleIndex % sl)) / sl;
	    	o = 0;

	    	// const subscale = this.partType === 'static' ? 'I' : this._modulationData.schedule[this._modulationData.pos];

	    	// return this._transpose.value + this._modulationData.schedule[this._modulationData.pos] + (o * 12) + scales[this.scaleType][this.scaleDegree].full.I[ normalisedIndex ];
	    	return this.global.transpose + (o * 12) + myScale[ normalisedIndex ];

	    }

	    transpose(offset) {
	    	this._transpose.value += offset;
	    	if (this._transpose.value < -6) { 
	    		this._transpose.value += 12;
	    	} else if (this._transpose > 4) {
	    		this._transpose.value -= 12;
	    	}
	    	return this;
	    }



	}

	class PartML {

		constructor(data = [], shapeHash = '') {
			
			this.numMeasures = 64;
			this.numSubdivisions = 16;
			this.shapeHash = shapeHash;
			
			this.pattern = this.format(data);
			
			this._positions = {};

			this._activeSpeeds = { '16n' : true };
			return this;

	    }


	    format(data) {
	    	const pattern = [];
	    	let index = 0;
	    	for(var i in data) {
	    		pattern.push({
	    			time: data[i].start_time,
	    			notes: data[i].notes.map( (n) => ToneExports.Frequency(n, "midi").toNote() ),
	    			velocity: data[i].velocity / 127,
	    			duration: data[i].duration,
	    			shapeHash: this.shapeHash,
	    			index: index
	    		});
	    		index++;
	    	}

	    	return pattern;

	    }


	}

	/* Velocity-switched round-robin sampler
	   Designed to extend Tone.js's sample,
	   allowing for multiple velocity and round robin samples that are
	   automatically played on the appropriate sub-sampler 
	*/

	class vsSampler {
		
		constructor(options) {
			
			this.folder = options.name ? './samples/'+options.name+'/' : '';
			this.monitor = options.monitor ? options.monitor : null;
			this.intrinsicGain = options.intrinsicGain ? options.intrinsicGain : 1.0;
			this.numRoundRobinLayers = options.numRoundRobinLayers ? options.numRoundRobinLayers : 1;
			this.numVelocityLayers = options.numVelocityLayers ? options.numVelocityLayers : 1;
			this.notes = options.notes ? options.notes : {};
			this.format = options.format ? options.format : 'mp3';
			this.filePrefix = options.filePrefix ? options.filePrefix+'_' : '';
			this.fileSuffix = options.fileSuffix ? options.fileSuffix : '';
			this.destination = options.destination ? options.destination : null;
			this.synth = options.synth ? options.synth : false;

			this.legato = options.legato ? options.legato : false;

			this._rr = 0;

			
			if (this.monitor) this.monitor.quantity += this.numRoundRobinLayers * this.numVelocityLayers;
			

			this.matrix = []; // to contain matrix of subsamplers

			if(this.synth) {
				this.matrix.push([]);
				this.matrix[0].push(new ToneExports.Synth({
					oscillator: {
						type: "amsine",
						harmonicity: 1,
						modulationType: "square"
					},
					envelope: {
						attackCurve: "exponential",
						attack: 0.02,
						release: 0.1,
					},
					portamento: 0.0
				}).connect(this.destination));
				if (this.monitor) this.monitor.callback();
			} else {
				for(var v = 1; v < this.numVelocityLayers+1; v++) {
					
					var rrs = [];
						
					for(var r = 1; r < this.numRoundRobinLayers+1; r++) {
					
						var urls = {};
						for (var i = 0; i < this.notes.length; i++) {
							urls[ this.notes[i] ] = this.filePrefix+this.notes[i].replace('#','sharp')+'_v'+v+'_rr'+r+this.fileSuffix+'.'+this.format;
						}

						var s = new ToneExports.Sampler({
							urls: urls,
							baseUrl: this.folder,
							onload: () => { this.monitor.callback(); }
						}).connect(this.destination);	
						s.attack = 0.01;
						s.release = 0.125;

						rrs.push(s);
					}

					this.matrix.push(rrs);
				}
			}

			

			// console.log('pindle',this.matrix);

			return this;

	    }

	    get rr() {
	    	this._rr++;
	    	return this._rr % this.numRoundRobinLayers;
	    }

	    // Painted Ground: true once every sub-sampler has its buffers
	    isReady() {
	    	if(this.synth) return true;
	    	return this.matrix.every(row => row.every(s => s.loaded !== false));
	    }

	    play(note, vel, time, duration = 0.5, velocityOffset = 0) {

	 		// determine velocity layer
	 		vel += velocityOffset;
	 		vel = Math.min(0.9999, vel);
	 		vel = Math.max(0, vel);

	 		var v = Math.floor( vel * this.numVelocityLayers );
	 		// console.log('velocity layer: ',v,vel,' of '+this.numVelocityLayers+'. round robin layer: ',this.rr);
	 		
	 		v = this.synth ? 0 : v;

	 		// Painted Ground: a sampler added to the pool on the fly may still be loading; skip rather than throw
	 		if(!this.synth && this.matrix[v] && this.matrix[v][this.rr] && this.matrix[v][this.rr].loaded === false) return;
	 		
	 		if(this.legato) { 

	 			this.matrix[v][this.rr].triggerAttack(note, time, vel);
	 			this.matrix[v][this.rr].triggerRelease(note, time+3, vel);
	 		} else {
	 			
	 			this.matrix[v][this.rr].triggerAttackRelease(note, duration , time, vel);
	 		}

	 		return this;

	    }

	    mute(time) {

	    	if(this.legato) {
	    		for(var v in this.matrix) {
		    		for(var rr in this.matrix[v]) {
		    			this.matrix[v][rr].releaseAll('+0.05');
		    		}
		    	}
	    	}

	    	return this;
	    }

	}

	function VS_ClarinetStaccatoTrimmed(options) {

		options.name = 'ClarinetStaccatoTrimmed';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'ClarinetStaccatoTrimmed';
		options.fileSuffix = '';
		options.notes = ['A#2','A#3','A#4','D2','D3','D4','F2','F3','F4','F5',]; 

		return new vsSampler(options);
	}

	function VS_ClarinetVSCO(options) {

		options.name = 'ClarinetVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'ClarinetVSCO';
		options.fileSuffix = '';
		options.notes = ['A#2','A#3','A#4','D2','D3','D4','F2','F3','F4','F5',];

		return new vsSampler(options);

	}

	function VS_OboeVSCO(options) {

		options.name = 'OboeVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'OboeVSCO';
		options.fileSuffix = '';
		options.notes = ['A#2','A#3','A#4','D3','D4','F3','F4','F5',];

		return new vsSampler(options);

	}

	function VS_FluteVSCO(options) {

		options.name = 'FluteVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'FluteVSCO';
		options.fileSuffix = '';
		options.notes = ['A3','A4','A5','C5','E4','E5',];

		return new vsSampler(options);

	}

	function VS_BassoonVSCO(options) {

		options.name = 'BassoonVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 2;
		options.format = 'mp3';
		options.filePrefix = 'BassoonVSCO';
		options.fileSuffix = '';
		options.notes = ['A1','A2','C2','C3','C4','E2','E3','F1','G2','G3',];

		return new vsSampler(options);

	}

	function VS_CelloSpic(options) {

		options.name = 'CelloSpic';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 2;
		options.format = 'mp3';
		options.filePrefix = 'CelloSpic';
		options.fileSuffix = '';
		options.notes = ['A2','B1','B3','C1','C3','D2','D4','E1','E3','F2','F4','G1','G3',];

		return new vsSampler(options);

	}

	function VS_ViolinPizzVSCO(options) {

		options.name = 'ViolinPizzVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 2;
		options.format = 'mp3';
		options.filePrefix = 'ViolinPizzVSCO';
		options.fileSuffix = '';
		options.notes = ['A2','A3','B2','B4','C4','D3','D5','E4','F#3','G2','G4',];

		return new vsSampler(options);

	}

	function VS_ViolaSpicVSCO(options) {

		options.name = 'ViolaSpicVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 2;
		options.format = 'mp3';
		options.filePrefix = 'ViolaSpicVSCO';
		options.fileSuffix = '';
		options.notes = ['A3','B2','B4','C2','C4','D3','D5','E2','E4','F3','G2','G4',];

		return new vsSampler(options);

	}

	function VS_FluteStac(options) {

		options.name = 'FluteStac',
		options.numRoundRobinLayers = 2,
		options.numVelocityLayers = 3,
		options.format = 'mp3',
		options.filePrefix = 'FluteStac',
		options.fileSuffix = '',
		options.notes = ['A3','A4','A5','C5','E5',]; 

		return new vsSampler(options);
	}

	function VS_OboeStac$1(options) {

		options.name = 'OboeStac',
		options.numRoundRobinLayers = 2,
		options.numVelocityLayers = 3,
		options.format = 'mp3',
		options.filePrefix = 'OboeStac',
		options.fileSuffix = '',
		options.notes = ['A#2','A#3','D4','F3','F4','F5',]; 

		return new vsSampler(options);
	}

	function VS_OboeStac(options) {

		options.name = 'TrumpetStac';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'TrumpetStac';
		options.fileSuffix = '';
		options.notes = ['A#3','A2','A4','C3','C5','D#3','D4','F2','F3','F4','G3',]; 

		return new vsSampler(options);
	}

	function VS_TrumpetVSCO(options) {

		options.name = 'TrumpetVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'TrumpetVSCO';
		options.fileSuffix = '';
		options.notes = ['A#3','A2','A4','C3','C5','D#3','D4','F2','F3','F4','G3',];

		return new vsSampler(options);

	}

	function VS_Vibraphone(options) {

	options.name = 'Vibraphone';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 4;
	options.format = 'mp3';
	options.filePrefix = 'Vibraphone';
	options.fileSuffix = '';
	options.notes = ['A3','A4','A5','B3','B4','B5','C3','C4','C5','C6','D3','D4','D5','D6','E3','E4','E5','E6','F3','F4','F5','F6','G3','G4','G5',];

	return new vsSampler(options);

	}

	function VS_TubaStac(options) {

	options.name = 'TubaStac';
	options.numRoundRobinLayers = 4;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'TubaStac';
	options.fileSuffix = '';
	options.notes = ['A#0','A#1','A#2','D#1','D2','D3','F1','F2',];

	return new vsSampler(options);

	}

	function VS_TromboneStac(options) {

	options.name = 'TromboneStac';
	options.numRoundRobinLayers = 2;
	options.numVelocityLayers = 4;
	options.format = 'mp3';
	options.filePrefix = 'TromboneStac';
	options.fileSuffix = '';
	options.notes = ['A#0','A#1','D3','F1','F2','F3',];

	return new vsSampler(options);

	}

	function VS_TenorTromboneVSCO(options) {

		options.name = 'TenorTromboneVSCO';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 4;
		options.format = 'mp3';
		options.filePrefix = 'TenorTromboneVSCO';
		options.fileSuffix = '';
		options.notes = ['A#0','A#1','D3','F1','F2','F3',];

		return new vsSampler(options);

	}

	function VS_OldTromboneVSCO(options) {

		options.name = 'OldTromboneVSCO';
		options.numRoundRobinLayers = 4;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'OldTromboneVSCO';
		options.fileSuffix = '';
		options.notes = ['A#2','A1','A2','C2','D#2','D2','D3','F2','F3','G1','G2',];

		return new vsSampler(options);

	}

	function VS_Piano(options) {

	options.name = 'Piano';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'Piano';
	options.fileSuffix = '';
	options.notes = ['A-1','A0','A1','A2','A3','A4','A5','A6','B-1','B0','B1','B2','B3','B4','B5','B6','C#0','C#1','C#2','C#3','C#4','C#5','C#6','C7','D#0','D#1','D#2','D#3','D#4','D#5','D#6','F0','F1','F2','F3','F4','F5','F6','G0','G1','G2','G3','G4','G5','G6',];

	return new vsSampler(options);

	}

	function VS_Marimba(options) {

	options.name = 'Marimba';
	options.numRoundRobinLayers = 1;
	options.numVelocityLayers = 3;
	options.format = 'mp3';
	options.filePrefix = 'Marimba';
	options.fileSuffix = '';
	options.notes = ['b3','a6','a4','a2','c7','c5','c3','b5','d6','d4','e5','e3','g4','f2','f6','g3','f4',];

	return new vsSampler(options);

	}

	function VS_BassPizz(options) {

		options.name = 'BassPizz';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 2;
		options.format = 'mp3';
		options.filePrefix = 'BassPizz';
		options.fileSuffix = '';
		options.notes = ['A#0','A1','B2','C#2','C1','D1','E0','E1','F#0','G#2','G0',];

		return new vsSampler(options);

	}

	function VS_Glock(options) {

		options.name = 'Glock';
		options.numRoundRobinLayers = 1;
		options.numVelocityLayers = 1;
		options.format = 'mp3';
		options.filePrefix = 'Glock';
		options.fileSuffix = '';
		options.notes = ['C5','C6','C7','G4','G5','G6',];

		return new vsSampler(options);

	}

	function VS_Celesta(options) {

		options.name = 'Celesta';
		options.numRoundRobinLayers = 1;
		options.numVelocityLayers = 2;
		options.format = 'mp3';
		options.filePrefix = 'Celesta';
		options.fileSuffix = '';
		options.notes = ['C6','C7','E4','E5','E6','E7','G#4','G#5','G#7',];

		return new vsSampler(options);

	}

	function VS_BassSynth(options) {

		options.name = 'Bass Synth';
		options.numRoundRobinLayers = 1;
		options.numVelocityLayers = 1;
		options.format = null;
		options.filePrefix = '';
		options.fileSuffix = '';
		options.synth = true;
		options.notes = [];

		return new vsSampler(options);

	}

	function VS_Shaker(options) {

	options.name = 'shaker'; // Painted Ground: folder is lowercase; 'Shaker' 404s on Linux servers
	options.numRoundRobinLayers = 8;
	options.numVelocityLayers = 2;
	options.format = 'mp3';
	options.filePrefix = 'shaker';
	options.fileSuffix = '';
	options.notes = ['C1'];

	return new vsSampler(options);

	}

	function VS_Conga(options) {

		options.name = 'Conga';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'Conga';
		options.fileSuffix = '';
		options.notes = ['C1',];

		return new vsSampler(options);

	}

	function VS_Bongo(options) {

		options.name = 'Bongo';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 3;
		options.format = 'mp3';
		options.filePrefix = 'Bongo';
		options.fileSuffix = '';
		options.notes = ['G1','C1',];

		return new vsSampler(options);

	}

	function VS_Snare(options) {

		options.name = 'Snare';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 4;
		options.format = 'mp3';
		options.filePrefix = 'Snare';
		options.fileSuffix = '';
		options.notes = ['C1',];

		return new vsSampler(options);

	}

	function VS_Bassdrum(options) {

		options.name = 'Bassdrum';
		options.numRoundRobinLayers = 2;
		options.numVelocityLayers = 7;
		options.format = 'mp3';
		options.filePrefix = 'Bassdrum';
		options.fileSuffix = '';
		options.notes = ['C1',];

		return new vsSampler(options);

	}

	/*
	export const samplerPool = {
		bass: {
			bass: ['bassSynth', 'piano', 'pianoUpright']
		},
		
		mid: {
			woodwind: ['fluteStac', 'fluteVSCO', 'clarinet', 'clarinet', 'oboeStac', 'oboeVSCO', 'fluteStac', 'clarinetVSCO', 'oboeStac', 'bassoonVSCO', 'bassoonVSCO'],
			brass: [ 'trumpetStac', 'tromboneStac', 'tenorTromboneVSCO', 'oldTromboneVSCO', 'tenorTromboneVSCO', 'trumpetVSCO', 'trumpetVSCO', 'trumpetVSCO' ],
			strings: ['violinSpic','violaSpic', 'violaSpic'],
			tunedPerc: ['marimba', 'piano', 'piano', 'marimba', 'vibraphone', 'vibraphone', 'marimba', 'piano', 'piano']
		},
		
	}
	*/

	const samplerPool = {
		bass: {
			bass: ['bassSynth', 'piano', 'pianoUpright']
		},
		// percussion: {
		//	percussion: ['shaker']
		// },
		// 
		mid: {
			woodwind: ['fluteStac', 'fluteVSCO', 'clarinet', 'clarinetVSCO', 'oboeStac', 'bassoonVSCO'],
			brass: [ 'trumpetVSCO', 'trumpetStac' ],
			strings: ['violinSpic','violaSpic'],
			tunedPerc: ['vibraphone', 'marimba', 'piano']
		},
		high: {
			woodwind: ['clarinet', 'fluteStac', 'fluteVSCO', 'clarinetVSCO' ],
			brass: [ 'trumpetStac', 'trumpetVSCO', 'trumpetVSCO','tromboneStac', 'tenorTromboneVSCO','oldTromboneVSCO'],
			strings: ['violinSpic', 'violaSpic'],
			tunedPerc: ['celesta', 'piano', 'marimba']
		},
		bed: {
			tunedPerc: ['piano', 'pianoUpright', 'celesta', 'vibraphone' ]
		},
		percussion: {
			percussion: ['shaker', 'bongo', 'conga' ]
		},
		legato: {
			tunedPerc: ['marimba', 'pianoUpright', 'vibraphone', 'celesta', 'glock']
		}
	}; 


	function samplerMapping(name, destination, monitor, legato) {
		
		switch(name) {
			case 'clarinet':
				return VS_ClarinetStaccatoTrimmed({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.4 });
			case 'clarinetVSCO':
				return VS_ClarinetVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.9 });
			case 'celloSpic':
				return VS_CelloSpic({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.1});
			case 'violinSpic':
				return VS_ViolinPizzVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.6});
			case 'violaSpic':
				return VS_ViolaSpicVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.2});
			case 'fluteStac':
				return VS_FluteStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.1});
			case 'fluteVSCO':
				return VS_FluteVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.3});
			case 'oboeStac':
				return VS_OboeStac$1({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.2});
			case 'oboeVSCO':
				return VS_OboeVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.5});
			case 'bassoonVSCO':
				return VS_BassoonVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.3});
			case 'trumpetStac':
				return VS_OboeStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 2.5 });
			case 'trumpetVSCO':
				return VS_TrumpetVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.9 });
			case 'vibraphone':
				return VS_Vibraphone({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.55});
			case 'tubaStac':
				return VS_TubaStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 3.25});
			case 'tromboneStac':
				return VS_TromboneStac({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.6});
			case 'tenorTromboneVSCO':
				return VS_TenorTromboneVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.6});
			case 'oldTromboneVSCO':
				return VS_OldTromboneVSCO({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.3});
			case 'piano':
				return VS_Piano({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.8});
			case 'pianoUpright':
				return VS_Piano({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.0});
			case 'marimba':
				return VS_Marimba({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.0});
			case 'bassPizz':
				return VS_BassPizz({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.3});
			case 'glock':
				return VS_Glock({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.8});
			case 'celesta':
				return VS_Celesta({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 0.7});
			case 'bassSynth':
				return VS_BassSynth({ destination: destination, monitor: monitor, legato: legato, intrinsicGain: 1.35});
			case 'shaker':
				return VS_Shaker({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 1.0 });
			case 'conga':
				return VS_Conga({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 3.9});
			case 'bongo':
				return VS_Bongo({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 3.9});
			case 'snare':
				return VS_Snare({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 2.3});
			case 'bassdrum':
				return VS_Bassdrum({ destination: destination, monitor: monitor, legato: false, intrinsicGain: 1.9});
			default:
				console.log('error: no matching multisampler function for '+name);
				return false;
		}
	}

	//#region \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
	var __exportAll = (all, no_symbols) => {
		let target = {};
		for (var name in all) {
			__defProp(target, name, {
				get: all[name],
				enumerable: true
			});
		}
		{
			__defProp(target, Symbol.toStringTag, { value: "Module" });
		}
		return target;
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) {
					__defProp(to, key, {
						get: ((k) => from[k]).bind(null, key),
						enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
					});
				}
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(__defProp(target, "default", {
		value: mod,
		enumerable: true
	}) , mod));

	//#endregion
	//#region src/utils/methods.js
	const methods = {};
	const names = [];
	function registerMethods(name, m) {
		if (Array.isArray(name)) {
			for (const _name of name) registerMethods(_name, m);
			return;
		}
		if (typeof name === "object") {
			for (const _name in name) registerMethods(_name, name[_name]);
			return;
		}
		addMethodNames(Object.getOwnPropertyNames(m));
		methods[name] = Object.assign(methods[name] || {}, m);
	}
	function getMethodsFor(name) {
		return methods[name] || {};
	}
	function getMethodNames() {
		return [...new Set(names)];
	}
	function addMethodNames(_names) {
		names.push(..._names);
	}

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/fails.js
	var require_fails = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = function(exec) {
			try {
				return !!exec();
			} catch (error) {
				return true;
			}
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/function-bind-native.js
	var require_function_bind_native = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var fails = require_fails();
		module.exports = !fails(function() {
			var test = function() {}.bind();
			return typeof test != "function" || test.hasOwnProperty("prototype");
		});
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/function-uncurry-this.js
	var require_function_uncurry_this = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var NATIVE_BIND = require_function_bind_native();
		var FunctionPrototype = Function.prototype;
		var call = FunctionPrototype.call;
		var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);
		module.exports = NATIVE_BIND ? uncurryThisWithBind : function(fn) {
			return function() {
				return call.apply(fn, arguments);
			};
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/object-is-prototype-of.js
	var require_object_is_prototype_of = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var uncurryThis = require_function_uncurry_this();
		module.exports = uncurryThis({}.isPrototypeOf);
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/global-this.js
	var require_global_this = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var check = function(it) {
			return it && it.Math === Math && it;
		};
		module.exports = check(typeof globalThis == "object" && globalThis) || check(typeof window == "object" && window) || check(typeof self == "object" && self) || check(typeof global == "object" && global) || check(typeof exports == "object" && exports) || (function() {
			return this;
		})() || Function("return this")();
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/function-apply.js
	var require_function_apply = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var NATIVE_BIND = require_function_bind_native();
		var FunctionPrototype = Function.prototype;
		var apply = FunctionPrototype.apply;
		var call = FunctionPrototype.call;
		module.exports = typeof Reflect == "object" && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function() {
			return call.apply(apply, arguments);
		});
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/classof-raw.js
	var require_classof_raw = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var uncurryThis = require_function_uncurry_this();
		var toString = uncurryThis({}.toString);
		var stringSlice = uncurryThis("".slice);
		module.exports = function(it) {
			return stringSlice(toString(it), 8, -1);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/function-uncurry-this-clause.js
	var require_function_uncurry_this_clause = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var classofRaw = require_classof_raw();
		var uncurryThis = require_function_uncurry_this();
		module.exports = function(fn) {
			if (classofRaw(fn) === "Function") return uncurryThis(fn);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/is-callable.js
	var require_is_callable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var documentAll = typeof document == "object" && document.all;
		module.exports = typeof documentAll == "undefined" && documentAll !== void 0 ? function(argument) {
			return typeof argument == "function" || argument === documentAll;
		} : function(argument) {
			return typeof argument == "function";
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/descriptors.js
	var require_descriptors = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var fails = require_fails();
		module.exports = !fails(function() {
			return Object.defineProperty({}, 1, { get: function() {
				return 7;
			} })[1] !== 7;
		});
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/function-call.js
	var require_function_call = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var NATIVE_BIND = require_function_bind_native();
		var call = Function.prototype.call;
		module.exports = NATIVE_BIND ? call.bind(call) : function() {
			return call.apply(call, arguments);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/object-property-is-enumerable.js
	var require_object_property_is_enumerable = /* @__PURE__ */ __commonJSMin(((exports) => {
		var $propertyIsEnumerable = {}.propertyIsEnumerable;
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
		var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({ 1: 2 }, 1);
		exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
			var descriptor = getOwnPropertyDescriptor(this, V);
			return !!descriptor && descriptor.enumerable;
		} : $propertyIsEnumerable;
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/create-property-descriptor.js
	var require_create_property_descriptor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = function(bitmap, value) {
			return {
				enumerable: !(bitmap & 1),
				configurable: !(bitmap & 2),
				writable: !(bitmap & 4),
				value
			};
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/indexed-object.js
	var require_indexed_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var uncurryThis = require_function_uncurry_this();
		var fails = require_fails();
		var classof = require_classof_raw();
		var $Object = Object;
		var split = uncurryThis("".split);
		module.exports = fails(function() {
			return !$Object("z").propertyIsEnumerable(0);
		}) ? function(it) {
			return classof(it) === "String" ? split(it, "") : $Object(it);
		} : $Object;
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/is-null-or-undefined.js
	var require_is_null_or_undefined = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = function(it) {
			return it === null || it === void 0;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/require-object-coercible.js
	var require_require_object_coercible = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var isNullOrUndefined = require_is_null_or_undefined();
		var $TypeError = TypeError;
		module.exports = function(it) {
			if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
			return it;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-indexed-object.js
	var require_to_indexed_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var IndexedObject = require_indexed_object();
		var requireObjectCoercible = require_require_object_coercible();
		module.exports = function(it) {
			return IndexedObject(requireObjectCoercible(it));
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/is-object.js
	var require_is_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var isCallable = require_is_callable();
		module.exports = function(it) {
			return typeof it == "object" ? it !== null : isCallable(it);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/path.js
	var require_path = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = {};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/get-built-in.js
	var require_get_built_in = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var path = require_path();
		var globalThis = require_global_this();
		var isCallable = require_is_callable();
		var aFunction = function(variable) {
			return isCallable(variable) ? variable : void 0;
		};
		module.exports = function(namespace, method) {
			return arguments.length < 2 ? aFunction(path[namespace]) || aFunction(globalThis[namespace]) : path[namespace] && path[namespace][method] || globalThis[namespace] && globalThis[namespace][method];
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/environment-user-agent.js
	var require_environment_user_agent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var navigator = require_global_this().navigator;
		var userAgent = navigator && navigator.userAgent;
		module.exports = userAgent ? String(userAgent) : "";
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/environment-v8-version.js
	var require_environment_v8_version = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var globalThis = require_global_this();
		var userAgent = require_environment_user_agent();
		var process = globalThis.process;
		var Deno = globalThis.Deno;
		var versions = process && process.versions || Deno && Deno.version;
		var v8 = versions && versions.v8;
		var match;
		var version;
		if (v8) {
			match = v8.split(".");
			version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
		}
		if (!version && userAgent) {
			match = userAgent.match(/Edge\/(\d+)/);
			if (!match || match[1] >= 74) {
				match = userAgent.match(/Chrome\/(\d+)/);
				if (match) version = +match[1];
			}
		}
		module.exports = version;
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/symbol-constructor-detection.js
	var require_symbol_constructor_detection = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var V8_VERSION = require_environment_v8_version();
		var fails = require_fails();
		var $String = require_global_this().String;
		module.exports = !!Object.getOwnPropertySymbols && !fails(function() {
			var symbol = Symbol("symbol detection");
			return !$String(symbol) || !(Object(symbol) instanceof Symbol) || !Symbol.sham && V8_VERSION && V8_VERSION < 41;
		});
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/use-symbol-as-uid.js
	var require_use_symbol_as_uid = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var NATIVE_SYMBOL = require_symbol_constructor_detection();
		module.exports = NATIVE_SYMBOL && !Symbol.sham && typeof Symbol.iterator == "symbol";
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/is-symbol.js
	var require_is_symbol = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var getBuiltIn = require_get_built_in();
		var isCallable = require_is_callable();
		var isPrototypeOf = require_object_is_prototype_of();
		var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
		var $Object = Object;
		module.exports = USE_SYMBOL_AS_UID ? function(it) {
			return typeof it == "symbol";
		} : function(it) {
			var $Symbol = getBuiltIn("Symbol");
			return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/try-to-string.js
	var require_try_to_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var $String = String;
		module.exports = function(argument) {
			try {
				return $String(argument);
			} catch (error) {
				return "Object";
			}
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/a-callable.js
	var require_a_callable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var isCallable = require_is_callable();
		var tryToString = require_try_to_string();
		var $TypeError = TypeError;
		module.exports = function(argument) {
			if (isCallable(argument)) return argument;
			throw new $TypeError(tryToString(argument) + " is not a function");
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/get-method.js
	var require_get_method = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var aCallable = require_a_callable();
		var isNullOrUndefined = require_is_null_or_undefined();
		module.exports = function(V, P) {
			var func = V[P];
			return isNullOrUndefined(func) ? void 0 : aCallable(func);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/ordinary-to-primitive.js
	var require_ordinary_to_primitive = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var call = require_function_call();
		var isCallable = require_is_callable();
		var isObject = require_is_object();
		var $TypeError = TypeError;
		module.exports = function(input, pref) {
			var fn, val;
			if (pref === "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
			if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
			if (pref !== "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
			throw new $TypeError("Can't convert object to primitive value");
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/is-pure.js
	var require_is_pure = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = true;
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/define-global-property.js
	var require_define_global_property = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var globalThis = require_global_this();
		var defineProperty = Object.defineProperty;
		module.exports = function(key, value) {
			try {
				defineProperty(globalThis, key, {
					value,
					configurable: true,
					writable: true
				});
			} catch (error) {
				globalThis[key] = value;
			}
			return value;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/shared-store.js
	var require_shared_store = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var IS_PURE = require_is_pure();
		var globalThis = require_global_this();
		var defineGlobalProperty = require_define_global_property();
		var SHARED = "__core-js_shared__";
		var store = module.exports = globalThis[SHARED] || defineGlobalProperty(SHARED, {});
		(store.versions || (store.versions = [])).push({
			version: "3.49.0",
			mode: IS_PURE ? "pure" : "global",
			copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
			license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
			source: "https://github.com/zloirock/core-js"
		});
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/shared.js
	var require_shared = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var store = require_shared_store();
		module.exports = function(key, value) {
			return store[key] || (store[key] = value || {});
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-object.js
	var require_to_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var requireObjectCoercible = require_require_object_coercible();
		var $Object = Object;
		module.exports = function(argument) {
			return $Object(requireObjectCoercible(argument));
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/has-own-property.js
	var require_has_own_property = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var uncurryThis = require_function_uncurry_this();
		var toObject = require_to_object();
		var hasOwnProperty = uncurryThis({}.hasOwnProperty);
		module.exports = Object.hasOwn || function hasOwn(it, key) {
			return hasOwnProperty(toObject(it), key);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/uid.js
	var require_uid = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var uncurryThis = require_function_uncurry_this();
		var id = 0;
		var postfix = Math.random();
		var toString = uncurryThis(1.1.toString);
		module.exports = function(key) {
			return "Symbol(" + (key === void 0 ? "" : key) + ")_" + toString(++id + postfix, 36);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/well-known-symbol.js
	var require_well_known_symbol = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var globalThis = require_global_this();
		var shared = require_shared();
		var hasOwn = require_has_own_property();
		var uid = require_uid();
		var NATIVE_SYMBOL = require_symbol_constructor_detection();
		var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
		var Symbol = globalThis.Symbol;
		var WellKnownSymbolsStore = shared("wks");
		var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol["for"] || Symbol : Symbol && Symbol.withoutSetter || uid;
		module.exports = function(name) {
			if (!hasOwn(WellKnownSymbolsStore, name)) WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol, name) ? Symbol[name] : createWellKnownSymbol("Symbol." + name);
			return WellKnownSymbolsStore[name];
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-primitive.js
	var require_to_primitive = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var call = require_function_call();
		var isObject = require_is_object();
		var isSymbol = require_is_symbol();
		var getMethod = require_get_method();
		var ordinaryToPrimitive = require_ordinary_to_primitive();
		var wellKnownSymbol = require_well_known_symbol();
		var $TypeError = TypeError;
		var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
		module.exports = function(input, pref) {
			if (!isObject(input) || isSymbol(input)) return input;
			var exoticToPrim = getMethod(input, TO_PRIMITIVE);
			var result;
			if (exoticToPrim) {
				if (pref === void 0) pref = "default";
				result = call(exoticToPrim, input, pref);
				if (!isObject(result) || isSymbol(result)) return result;
				throw new $TypeError("Can't convert object to primitive value");
			}
			if (pref === void 0) pref = "number";
			return ordinaryToPrimitive(input, pref);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-property-key.js
	var require_to_property_key = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var toPrimitive = require_to_primitive();
		var isSymbol = require_is_symbol();
		module.exports = function(argument) {
			var key = toPrimitive(argument, "string");
			return isSymbol(key) ? key : key + "";
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/document-create-element.js
	var require_document_create_element = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var globalThis = require_global_this();
		var isObject = require_is_object();
		var document = globalThis.document;
		var EXISTS = isObject(document) && isObject(document.createElement);
		module.exports = function(it) {
			return EXISTS ? document.createElement(it) : {};
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/ie8-dom-define.js
	var require_ie8_dom_define = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var DESCRIPTORS = require_descriptors();
		var fails = require_fails();
		var createElement = require_document_create_element();
		module.exports = !DESCRIPTORS && !fails(function() {
			return Object.defineProperty(createElement("div"), "a", { get: function() {
				return 7;
			} }).a !== 7;
		});
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/object-get-own-property-descriptor.js
	var require_object_get_own_property_descriptor = /* @__PURE__ */ __commonJSMin(((exports) => {
		var DESCRIPTORS = require_descriptors();
		var call = require_function_call();
		var propertyIsEnumerableModule = require_object_property_is_enumerable();
		var createPropertyDescriptor = require_create_property_descriptor();
		var toIndexedObject = require_to_indexed_object();
		var toPropertyKey = require_to_property_key();
		var hasOwn = require_has_own_property();
		var IE8_DOM_DEFINE = require_ie8_dom_define();
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
		exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
			O = toIndexedObject(O);
			P = toPropertyKey(P);
			if (IE8_DOM_DEFINE) try {
				return $getOwnPropertyDescriptor(O, P);
			} catch (error) {}
			if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/is-forced.js
	var require_is_forced = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var fails = require_fails();
		var isCallable = require_is_callable();
		var replacement = /#|\.prototype\./;
		var isForced = function(feature, detection) {
			var value = data[normalize(feature)];
			return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
		};
		var normalize = isForced.normalize = function(string) {
			return String(string).replace(replacement, ".").toLowerCase();
		};
		var data = isForced.data = {};
		var NATIVE = isForced.NATIVE = "N";
		var POLYFILL = isForced.POLYFILL = "P";
		module.exports = isForced;
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/function-bind-context.js
	var require_function_bind_context = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var uncurryThis = require_function_uncurry_this_clause();
		var aCallable = require_a_callable();
		var NATIVE_BIND = require_function_bind_native();
		var bind = uncurryThis(uncurryThis.bind);
		module.exports = function(fn, that) {
			aCallable(fn);
			return that === void 0 ? fn : NATIVE_BIND ? bind(fn, that) : function() {
				return fn.apply(that, arguments);
			};
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/v8-prototype-define-bug.js
	var require_v8_prototype_define_bug = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var DESCRIPTORS = require_descriptors();
		var fails = require_fails();
		module.exports = DESCRIPTORS && fails(function() {
			return Object.defineProperty(function() {}, "prototype", {
				value: 42,
				writable: false
			}).prototype !== 42;
		});
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/an-object.js
	var require_an_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var isObject = require_is_object();
		var $String = String;
		var $TypeError = TypeError;
		module.exports = function(argument) {
			if (isObject(argument)) return argument;
			throw new $TypeError($String(argument) + " is not an object");
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/object-define-property.js
	var require_object_define_property = /* @__PURE__ */ __commonJSMin(((exports) => {
		var DESCRIPTORS = require_descriptors();
		var IE8_DOM_DEFINE = require_ie8_dom_define();
		var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
		var anObject = require_an_object();
		var toPropertyKey = require_to_property_key();
		var $TypeError = TypeError;
		var $defineProperty = Object.defineProperty;
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
		var ENUMERABLE = "enumerable";
		var CONFIGURABLE = "configurable";
		var WRITABLE = "writable";
		exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
			anObject(O);
			P = toPropertyKey(P);
			anObject(Attributes);
			if (typeof O === "function" && P === "prototype" && "value" in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
				var current = $getOwnPropertyDescriptor(O, P);
				if (current && current[WRITABLE]) {
					O[P] = Attributes.value;
					Attributes = {
						configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
						enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
						writable: false
					};
				}
			}
			return $defineProperty(O, P, Attributes);
		} : $defineProperty : function defineProperty(O, P, Attributes) {
			anObject(O);
			P = toPropertyKey(P);
			anObject(Attributes);
			if (IE8_DOM_DEFINE) try {
				return $defineProperty(O, P, Attributes);
			} catch (error) {}
			if ("get" in Attributes || "set" in Attributes) throw new $TypeError("Accessors not supported");
			if ("value" in Attributes) O[P] = Attributes.value;
			return O;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/create-non-enumerable-property.js
	var require_create_non_enumerable_property = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var DESCRIPTORS = require_descriptors();
		var definePropertyModule = require_object_define_property();
		var createPropertyDescriptor = require_create_property_descriptor();
		module.exports = DESCRIPTORS ? function(object, key, value) {
			return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
		} : function(object, key, value) {
			object[key] = value;
			return object;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/export.js
	var require_export = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var globalThis = require_global_this();
		var apply = require_function_apply();
		var uncurryThis = require_function_uncurry_this_clause();
		var isCallable = require_is_callable();
		var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
		var isForced = require_is_forced();
		var path = require_path();
		var bind = require_function_bind_context();
		var createNonEnumerableProperty = require_create_non_enumerable_property();
		var hasOwn = require_has_own_property();
		require_shared_store();
		var wrapConstructor = function(NativeConstructor) {
			var Wrapper = function(a, b, c) {
				if (this instanceof Wrapper) {
					switch (arguments.length) {
						case 0: return new NativeConstructor();
						case 1: return new NativeConstructor(a);
						case 2: return new NativeConstructor(a, b);
					}
					return new NativeConstructor(a, b, c);
				}
				return apply(NativeConstructor, this, arguments);
			};
			Wrapper.prototype = NativeConstructor.prototype;
			return Wrapper;
		};
		module.exports = function(options, source) {
			var TARGET = options.target;
			var GLOBAL = options.global;
			var STATIC = options.stat;
			var PROTO = options.proto;
			var nativeSource = GLOBAL ? globalThis : STATIC ? globalThis[TARGET] : globalThis[TARGET] && globalThis[TARGET].prototype;
			var target = GLOBAL ? path : path[TARGET] || createNonEnumerableProperty(path, TARGET, {})[TARGET];
			var targetPrototype = target.prototype;
			var FORCED, USE_NATIVE, VIRTUAL_PROTOTYPE;
			var key, sourceProperty, targetProperty, nativeProperty, resultProperty, descriptor;
			for (key in source) {
				FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
				USE_NATIVE = !FORCED && nativeSource && hasOwn(nativeSource, key);
				targetProperty = target[key];
				if (USE_NATIVE) if (options.dontCallGetSet) {
					descriptor = getOwnPropertyDescriptor(nativeSource, key);
					nativeProperty = descriptor && descriptor.value;
				} else nativeProperty = nativeSource[key];
				sourceProperty = USE_NATIVE && nativeProperty ? nativeProperty : source[key];
				if (!FORCED && !PROTO && typeof targetProperty == typeof sourceProperty) continue;
				if (options.bind && USE_NATIVE) resultProperty = bind(sourceProperty, globalThis);
				else if (options.wrap && USE_NATIVE) resultProperty = wrapConstructor(sourceProperty);
				else if (PROTO && isCallable(sourceProperty)) resultProperty = uncurryThis(sourceProperty);
				else resultProperty = sourceProperty;
				if (options.sham || sourceProperty && sourceProperty.sham || targetProperty && targetProperty.sham) createNonEnumerableProperty(resultProperty, "sham", true);
				createNonEnumerableProperty(target, key, resultProperty);
				if (PROTO) {
					VIRTUAL_PROTOTYPE = TARGET + "Prototype";
					if (!hasOwn(path, VIRTUAL_PROTOTYPE)) createNonEnumerableProperty(path, VIRTUAL_PROTOTYPE, {});
					createNonEnumerableProperty(path[VIRTUAL_PROTOTYPE], key, sourceProperty);
					if (options.real && targetPrototype && (FORCED || !targetPrototype[key])) createNonEnumerableProperty(targetPrototype, key, sourceProperty);
				}
			}
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/math-trunc.js
	var require_math_trunc = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var ceil = Math.ceil;
		var floor = Math.floor;
		module.exports = Math.trunc || function trunc(x) {
			var n = +x;
			return (n > 0 ? floor : ceil)(n);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-integer-or-infinity.js
	var require_to_integer_or_infinity = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var trunc = require_math_trunc();
		module.exports = function(argument) {
			var number = +argument;
			return number !== number || number === 0 ? 0 : trunc(number);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-absolute-index.js
	var require_to_absolute_index = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var toIntegerOrInfinity = require_to_integer_or_infinity();
		var max = Math.max;
		var min = Math.min;
		module.exports = function(index, length) {
			var integer = toIntegerOrInfinity(index);
			return integer < 0 ? max(integer + length, 0) : min(integer, length);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-length.js
	var require_to_length = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var toIntegerOrInfinity = require_to_integer_or_infinity();
		var min = Math.min;
		module.exports = function(argument) {
			var len = toIntegerOrInfinity(argument);
			return len > 0 ? min(len, 9007199254740991) : 0;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/length-of-array-like.js
	var require_length_of_array_like = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var toLength = require_to_length();
		module.exports = function(obj) {
			return toLength(obj.length);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/array-includes.js
	var require_array_includes = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var toIndexedObject = require_to_indexed_object();
		var toAbsoluteIndex = require_to_absolute_index();
		var lengthOfArrayLike = require_length_of_array_like();
		var createMethod = function(IS_INCLUDES) {
			return function($this, el, fromIndex) {
				var O = toIndexedObject($this);
				var length = lengthOfArrayLike(O);
				if (length === 0) return !IS_INCLUDES && -1;
				var index = toAbsoluteIndex(fromIndex, length);
				var value;
				if (IS_INCLUDES && el !== el) while (length > index) {
					value = O[index++];
					if (value !== value) return true;
				}
				else for (; length > index; index++) if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
				return !IS_INCLUDES && -1;
			};
		};
		module.exports = {
			includes: createMethod(true),
			indexOf: createMethod(false)
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/add-to-unscopables.js
	var require_add_to_unscopables = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = function() {};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/modules/es.array.includes.js
	var require_es_array_includes = /* @__PURE__ */ __commonJSMin((() => {
		var $ = require_export();
		var $includes = require_array_includes().includes;
		var fails = require_fails();
		var addToUnscopables = require_add_to_unscopables();
		var BROKEN_ON_SPARSE = fails(function() {
			return !Array(1).includes();
		});
		var BROKEN_ON_SPARSE_WITH_FROM_INDEX = fails(function() {
			return [, 1].includes(void 0, 1);
		});
		$({
			target: "Array",
			proto: true,
			forced: BROKEN_ON_SPARSE || BROKEN_ON_SPARSE_WITH_FROM_INDEX
		}, { includes: function includes(el) {
			return $includes(this, el, arguments.length > 1 ? arguments[1] : void 0);
		} });
		addToUnscopables("includes");
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/get-built-in-prototype-method.js
	var require_get_built_in_prototype_method = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var globalThis = require_global_this();
		var path = require_path();
		module.exports = function(CONSTRUCTOR, METHOD) {
			var Namespace = path[CONSTRUCTOR + "Prototype"];
			var pureMethod = Namespace && Namespace[METHOD];
			if (pureMethod) return pureMethod;
			var NativeConstructor = globalThis[CONSTRUCTOR];
			var NativePrototype = NativeConstructor && NativeConstructor.prototype;
			return NativePrototype && NativePrototype[METHOD];
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/es/array/virtual/includes.js
	var require_includes$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		require_es_array_includes();
		var getBuiltInPrototypeMethod = require_get_built_in_prototype_method();
		module.exports = getBuiltInPrototypeMethod("Array", "includes");
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/is-regexp.js
	var require_is_regexp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var isObject = require_is_object();
		var classof = require_classof_raw();
		var MATCH = require_well_known_symbol()("match");
		module.exports = function(it) {
			var isRegExp;
			return isObject(it) && ((isRegExp = it[MATCH]) !== void 0 ? !!isRegExp : classof(it) === "RegExp");
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/not-a-regexp.js
	var require_not_a_regexp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var isRegExp = require_is_regexp();
		var $TypeError = TypeError;
		module.exports = function(it) {
			if (isRegExp(it)) throw new $TypeError("The method doesn't accept regular expressions");
			return it;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-string-tag-support.js
	var require_to_string_tag_support = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var TO_STRING_TAG = require_well_known_symbol()("toStringTag");
		var test = {};
		test[TO_STRING_TAG] = "z";
		module.exports = String(test) === "[object z]";
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/classof.js
	var require_classof = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
		var isCallable = require_is_callable();
		var classofRaw = require_classof_raw();
		var TO_STRING_TAG = require_well_known_symbol()("toStringTag");
		var $Object = Object;
		var CORRECT_ARGUMENTS = classofRaw(function() {
			return arguments;
		}()) === "Arguments";
		var tryGet = function(it, key) {
			try {
				return it[key];
			} catch (error) {}
		};
		module.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function(it) {
			var O, tag, result;
			return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O) : (result = classofRaw(O)) === "Object" && isCallable(O.callee) ? "Arguments" : result;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/to-string.js
	var require_to_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var classof = require_classof();
		var $String = String;
		module.exports = function(argument) {
			if (classof(argument) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
			return $String(argument);
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/internals/correct-is-regexp-logic.js
	var require_correct_is_regexp_logic = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var MATCH = require_well_known_symbol()("match");
		module.exports = function(METHOD_NAME) {
			var regexp = /./;
			try {
				"/./"[METHOD_NAME](regexp);
			} catch (error1) {
				try {
					regexp[MATCH] = false;
					return "/./"[METHOD_NAME](regexp);
				} catch (error2) {}
			}
			return false;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/modules/es.string.includes.js
	var require_es_string_includes = /* @__PURE__ */ __commonJSMin((() => {
		var $ = require_export();
		var uncurryThis = require_function_uncurry_this();
		var notARegExp = require_not_a_regexp();
		var requireObjectCoercible = require_require_object_coercible();
		var toString = require_to_string();
		var correctIsRegExpLogic = require_correct_is_regexp_logic();
		var stringIndexOf = uncurryThis("".indexOf);
		$({
			target: "String",
			proto: true,
			forced: !correctIsRegExpLogic("includes")
		}, { includes: function includes(searchString) {
			return !!~stringIndexOf(toString(requireObjectCoercible(this)), toString(notARegExp(searchString)), arguments.length > 1 ? arguments[1] : void 0);
		} });
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/es/string/virtual/includes.js
	var require_includes$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		require_es_string_includes();
		var getBuiltInPrototypeMethod = require_get_built_in_prototype_method();
		module.exports = getBuiltInPrototypeMethod("String", "includes");
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/es/instance/includes.js
	var require_includes$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var isPrototypeOf = require_object_is_prototype_of();
		var arrayMethod = require_includes$3();
		var stringMethod = require_includes$2();
		var ArrayPrototype = Array.prototype;
		var StringPrototype = String.prototype;
		module.exports = function(it) {
			var own = it.includes;
			if (it === ArrayPrototype || isPrototypeOf(ArrayPrototype, it) && own === ArrayPrototype.includes) return arrayMethod;
			if (typeof it == "string" || it === StringPrototype || isPrototypeOf(StringPrototype, it) && own === StringPrototype.includes) return stringMethod;
			return own;
		};
	}));

	//#endregion
	//#region node_modules/.pnpm/core-js-pure@3.49.0/node_modules/core-js-pure/stable/instance/includes.js
	var require_includes = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		var parent = require_includes$1();
		module.exports = parent;
	}));
	var import_includes = /* @__PURE__ */ __toESM(require_includes());
	function map(array, block) {
		let i;
		const il = array.length;
		const result = [];
		for (i = 0; i < il; i++) result.push(block(array[i]));
		return result;
	}
	function filter(array, block) {
		let i;
		const il = array.length;
		const result = [];
		for (i = 0; i < il; i++) if (block(array[i])) result.push(array[i]);
		return result;
	}
	function radians(d) {
		return d % 360 * Math.PI / 180;
	}
	function unCamelCase(s) {
		return s.replace(/([A-Z])/g, function(m, g) {
			return "-" + g.toLowerCase();
		});
	}
	function capitalize(s) {
		return s.charAt(0).toUpperCase() + s.slice(1);
	}
	function proportionalSize(element, width, height, box) {
		if (width == null || height == null) {
			box = box || element.bbox();
			if (width == null) width = box.width / box.height * height;
			else if (height == null) height = box.height / box.width * width;
		}
		return {
			width,
			height
		};
	}
	/**
	* This function adds support for string origins.
	* It searches for an origin in o.origin o.ox and o.originX.
	* This way, origin: {x: 'center', y: 50} can be passed as well as ox: 'center', oy: 50
	**/
	function getOrigin(o, element) {
		const origin = o.origin;
		let ox = o.ox != null ? o.ox : o.originX != null ? o.originX : "center";
		let oy = o.oy != null ? o.oy : o.originY != null ? o.originY : "center";
		if (origin != null) [ox, oy] = Array.isArray(origin) ? origin : typeof origin === "object" ? [origin.x, origin.y] : [origin, origin];
		const condX = typeof ox === "string";
		const condY = typeof oy === "string";
		if (condX || condY) {
			const { height, width, x, y } = element.bbox();
			if (condX) ox = (0, import_includes.default)(ox).call(ox, "left") ? x : (0, import_includes.default)(ox).call(ox, "right") ? x + width : x + width / 2;
			if (condY) oy = (0, import_includes.default)(oy).call(oy, "top") ? y : (0, import_includes.default)(oy).call(oy, "bottom") ? y + height : y + height / 2;
		}
		return [ox, oy];
	}
	const descriptiveElements = /* @__PURE__ */ new Set([
		"desc",
		"metadata",
		"title"
	]);
	const isDescriptive = (element) => descriptiveElements.has(element.nodeName);
	const writeDataToDom = (element, data, defaults = {}) => {
		const cloned = { ...data };
		for (const key in cloned) if (cloned[key].valueOf() === defaults[key]) delete cloned[key];
		if (Object.keys(cloned).length) element.node.setAttribute("data-svgjs", JSON.stringify(cloned));
		else {
			element.node.removeAttribute("data-svgjs");
			element.node.removeAttribute("svgjs:data");
		}
	};
	const svg = "http://www.w3.org/2000/svg";
	const html = "http://www.w3.org/1999/xhtml";
	const xmlns = "http://www.w3.org/2000/xmlns/";
	const xlink = "http://www.w3.org/1999/xlink";

	//#endregion
	//#region src/utils/window.js
	const globals = {
		window: typeof window === "undefined" ? null : window,
		document: typeof document === "undefined" ? null : document
	};
	function getWindow() {
		return globals.window;
	}

	//#endregion
	//#region src/types/Base.js
	var Base = class {};

	//#endregion
	//#region src/utils/adopter.js
	const elements = {};
	const root = "___SYMBOL___ROOT___";
	function create(name, ns = svg) {
		return globals.document.createElementNS(ns, name);
	}
	function makeInstance(element, isHTML = false) {
		if (element instanceof Base) return element;
		if (typeof element === "object") return adopter(element);
		if (element == null) return new elements[root]();
		if (typeof element === "string" && element.trim().charAt(0) !== "<") return adopter(globals.document.querySelector(element));
		const wrapper = isHTML ? globals.document.createElement("div") : create("svg");
		wrapper.innerHTML = element.trim();
		element = adopter(wrapper.firstElementChild);
		wrapper.removeChild(wrapper.firstElementChild);
		return element;
	}
	function nodeOrNew(name, node) {
		return node && (node instanceof globals.window.Node || node.ownerDocument && node instanceof node.ownerDocument.defaultView.Node) ? node : create(name);
	}
	function adopt(node) {
		if (!node) return null;
		if (node.instance instanceof Base) return node.instance;
		if (node.nodeName === "#document-fragment") return new elements.Fragment(node);
		let className = capitalize(node.nodeName || "Dom");
		if (className === "LinearGradient" || className === "RadialGradient") className = "Gradient";
		else if (!elements[className]) className = "Dom";
		return new elements[className](node);
	}
	let adopter = adopt;
	function register$1(element, name = element.name, asRoot = false) {
		elements[name] = element;
		if (asRoot) elements[root] = element;
		addMethodNames(Object.getOwnPropertyNames(element.prototype));
		return element;
	}
	function getClass(name) {
		return elements[name];
	}
	let did = 1e3;
	function eid(name) {
		return "Svgjs" + capitalize(name) + did++;
	}
	function assignNewId(node) {
		for (let i = node.children.length - 1; i >= 0; i--) assignNewId(node.children[i]);
		if (node.id) {
			node.id = eid(node.nodeName);
			return node;
		}
		return node;
	}
	function extend(modules, methods) {
		let key, i;
		modules = Array.isArray(modules) ? modules : [modules];
		for (i = modules.length - 1; i >= 0; i--) for (key in methods) modules[i].prototype[key] = methods[key];
	}
	function wrapWithAttrCheck(fn) {
		return function(...args) {
			const o = args[args.length - 1];
			if (o && o.constructor === Object && !(o instanceof Array)) return fn.apply(this, args.slice(0, -1)).attr(o);
			else return fn.apply(this, args);
		};
	}

	//#endregion
	//#region src/modules/optional/arrange.js
	function siblings() {
		return this.parent().children();
	}
	function position() {
		return this.parent().index(this);
	}
	function next() {
		return this.siblings()[this.position() + 1];
	}
	function prev() {
		return this.siblings()[this.position() - 1];
	}
	function forward() {
		const i = this.position();
		this.parent().add(this.remove(), i + 1);
		return this;
	}
	function backward() {
		const i = this.position();
		this.parent().add(this.remove(), i ? i - 1 : 0);
		return this;
	}
	function front() {
		this.parent().add(this.remove());
		return this;
	}
	function back() {
		this.parent().add(this.remove(), 0);
		return this;
	}
	function before(element) {
		element = makeInstance(element);
		element.remove();
		const i = this.position();
		this.parent().add(element, i);
		return this;
	}
	function after(element) {
		element = makeInstance(element);
		element.remove();
		const i = this.position();
		this.parent().add(element, i + 1);
		return this;
	}
	function insertBefore(element) {
		element = makeInstance(element);
		element.before(this);
		return this;
	}
	function insertAfter(element) {
		element = makeInstance(element);
		element.after(this);
		return this;
	}
	registerMethods("Dom", {
		siblings,
		position,
		next,
		prev,
		forward,
		backward,
		front,
		back,
		before,
		after,
		insertBefore,
		insertAfter
	});
	const numberAndUnit = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i;
	const hex = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i;
	const rgb = /rgb\((\d+),(\d+),(\d+)\)/;
	const reference = /^(#[^\s]+)$/;
	const transforms = /\)\s*,?\s*/;
	const whitespace = /\s/g;
	const isHex = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i;
	const isRgb = /^rgb\(/;
	const isBlank = /^(\s+)?$/;
	const isNumber = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
	const isImage = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i;
	const delimiter = /[\s,]+/;
	const isPathLetter = /[MLHVCSQTAZ]/i;

	//#endregion
	//#region src/modules/optional/class.js
	function classes() {
		const attr = this.attr("class");
		return attr == null ? [] : attr.trim().split(delimiter);
	}
	function hasClass(name) {
		return this.classes().indexOf(name) !== -1;
	}
	function addClass(name) {
		if (!this.hasClass(name)) {
			const array = this.classes();
			array.push(name);
			this.attr("class", array.join(" "));
		}
		return this;
	}
	function removeClass(name) {
		if (this.hasClass(name)) this.attr("class", this.classes().filter(function(c) {
			return c !== name;
		}).join(" "));
		return this;
	}
	function toggleClass(name) {
		return this.hasClass(name) ? this.removeClass(name) : this.addClass(name);
	}
	registerMethods("Dom", {
		classes,
		hasClass,
		addClass,
		removeClass,
		toggleClass
	});

	//#endregion
	//#region src/modules/optional/css.js
	const cssName = (name) => name.startsWith("--") ? name : unCamelCase(name);
	function css(style, val) {
		const ret = {};
		if (arguments.length === 0) {
			const declaration = this.node.style;
			for (let i = 0; i < declaration.length; i++) {
				const name = declaration.item(i);
				const value = declaration.getPropertyValue(name);
				const priority = declaration.getPropertyPriority(name);
				ret[name] = priority ? `${value} !${priority}` : value;
			}
			return ret;
		}
		if (arguments.length < 2) {
			if (Array.isArray(style)) {
				for (const name of style) {
					const cased = cssName(name);
					ret[name] = this.node.style.getPropertyValue(cased);
				}
				return ret;
			}
			if (typeof style === "string") return this.node.style.getPropertyValue(cssName(style));
			if (typeof style === "object") for (const name in style) this.node.style.setProperty(cssName(name), style[name] == null || isBlank.test(style[name]) ? "" : style[name]);
		}
		if (arguments.length === 2) this.node.style.setProperty(cssName(style), val == null || isBlank.test(val) ? "" : val);
		return this;
	}
	function show() {
		return this.css("display", "");
	}
	function hide() {
		return this.css("display", "none");
	}
	function visible() {
		return this.css("display") !== "none";
	}
	registerMethods("Dom", {
		css,
		show,
		hide,
		visible
	});

	//#endregion
	//#region src/modules/optional/data.js
	function data(a, v, r) {
		if (a == null) return this.data(map(filter(this.node.attributes, (el) => el.nodeName.indexOf("data-") === 0), (el) => el.nodeName.slice(5)));
		else if (a instanceof Array) {
			const data = {};
			for (const key of a) data[key] = this.data(key);
			return data;
		} else if (typeof a === "object") for (v in a) this.data(v, a[v]);
		else if (arguments.length < 2) try {
			return JSON.parse(this.attr("data-" + a));
		} catch (e) {
			return this.attr("data-" + a);
		}
		else this.attr("data-" + a, v === null ? null : r === true || typeof v === "string" || typeof v === "number" ? v : JSON.stringify(v));
		return this;
	}
	registerMethods("Dom", { data });

	//#endregion
	//#region src/modules/optional/memory.js
	function remember(k, v) {
		if (typeof arguments[0] === "object") for (const key in k) this.remember(key, k[key]);
		else if (arguments.length === 1) return this.memory()[k];
		else this.memory()[k] = v;
		return this;
	}
	function forget() {
		if (arguments.length === 0) this._memory = {};
		else for (let i = arguments.length - 1; i >= 0; i--) delete this.memory()[arguments[i]];
		return this;
	}
	function memory() {
		return this._memory = this._memory || {};
	}
	registerMethods("Dom", {
		remember,
		forget,
		memory
	});

	//#endregion
	//#region src/types/Color.js
	function sixDigitHex(hex) {
		return hex.length === 4 ? [
			"#",
			hex.substring(1, 2),
			hex.substring(1, 2),
			hex.substring(2, 3),
			hex.substring(2, 3),
			hex.substring(3, 4),
			hex.substring(3, 4)
		].join("") : hex;
	}
	function componentHex(component) {
		const hex = Math.max(0, Math.min(255, Math.round(component))).toString(16);
		return hex.length === 1 ? "0" + hex : hex;
	}
	function is(object, space) {
		for (let i = space.length; i--;) if (object[space[i]] == null) return false;
		return true;
	}
	function getParameters(a, b) {
		const params = is(a, "rgb") ? {
			_a: a.r,
			_b: a.g,
			_c: a.b,
			_d: 0,
			space: "rgb"
		} : is(a, "xyz") ? {
			_a: a.x,
			_b: a.y,
			_c: a.z,
			_d: 0,
			space: "xyz"
		} : is(a, "hsl") ? {
			_a: a.h,
			_b: a.s,
			_c: a.l,
			_d: 0,
			space: "hsl"
		} : is(a, "lab") ? {
			_a: a.l,
			_b: a.a,
			_c: a.b,
			_d: 0,
			space: "lab"
		} : is(a, "lch") ? {
			_a: a.l,
			_b: a.c,
			_c: a.h,
			_d: 0,
			space: "lch"
		} : is(a, "cmyk") ? {
			_a: a.c,
			_b: a.m,
			_c: a.y,
			_d: a.k,
			space: "cmyk"
		} : {
			_a: 0,
			_b: 0,
			_c: 0,
			space: "rgb"
		};
		params.space = b || params.space;
		return params;
	}
	function cieSpace(space) {
		if (space === "lab" || space === "xyz" || space === "lch") return true;
		else return false;
	}
	function hueToRgb(p, q, t) {
		if (t < 0) t += 1;
		if (t > 1) t -= 1;
		if (t < 1 / 6) return p + (q - p) * 6 * t;
		if (t < 1 / 2) return q;
		if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
		return p;
	}
	var Color = class Color {
		constructor(...inputs) {
			this.init(...inputs);
		}
		static isColor(color) {
			return color && (color instanceof Color || this.isRgb(color) || this.test(color));
		}
		static isRgb(color) {
			return color && typeof color.r === "number" && typeof color.g === "number" && typeof color.b === "number";
		}
		static random(mode = "vibrant", t) {
			const { random, round, sin, PI: pi } = Math;
			if (mode === "vibrant") {
				const l = 24 * random() + 57;
				const c = 38 * random() + 45;
				const h = 360 * random();
				return new Color(l, c, h, "lch");
			} else if (mode === "sine") {
				t = t == null ? random() : t;
				const r = round(80 * sin(2 * pi * t / .5 + .01) + 150);
				const g = round(50 * sin(2 * pi * t / .5 + 4.6) + 200);
				const b = round(100 * sin(2 * pi * t / .5 + 2.3) + 150);
				return new Color(r, g, b);
			} else if (mode === "pastel") {
				const l = 8 * random() + 86;
				const c = 17 * random() + 9;
				const h = 360 * random();
				return new Color(l, c, h, "lch");
			} else if (mode === "dark") {
				const l = 10 + 10 * random();
				const c = 50 * random() + 86;
				const h = 360 * random();
				return new Color(l, c, h, "lch");
			} else if (mode === "rgb") {
				const r = 255 * random();
				const g = 255 * random();
				const b = 255 * random();
				return new Color(r, g, b);
			} else if (mode === "lab") {
				const l = 100 * random();
				const a = 256 * random() - 128;
				const b = 256 * random() - 128;
				return new Color(l, a, b, "lab");
			} else if (mode === "grey") {
				const grey = 255 * random();
				return new Color(grey, grey, grey);
			} else throw new Error("Unsupported random color mode");
		}
		static test(color) {
			return typeof color === "string" && (isHex.test(color) || isRgb.test(color));
		}
		cmyk() {
			const { _a, _b, _c } = this.rgb();
			const [r, g, b] = [
				_a,
				_b,
				_c
			].map((v) => v / 255);
			const k = Math.min(1 - r, 1 - g, 1 - b);
			if (k === 1) return new Color(0, 0, 0, 1, "cmyk");
			const c = (1 - r - k) / (1 - k);
			const m = (1 - g - k) / (1 - k);
			const y = (1 - b - k) / (1 - k);
			return new Color(c, m, y, k, "cmyk");
		}
		hsl() {
			const { _a, _b, _c } = this.rgb();
			const [r, g, b] = [
				_a,
				_b,
				_c
			].map((v) => v / 255);
			const max = Math.max(r, g, b);
			const min = Math.min(r, g, b);
			const l = (max + min) / 2;
			const isGrey = max === min;
			const delta = max - min;
			const s = isGrey ? 0 : l > .5 ? delta / (2 - max - min) : delta / (max + min);
			const h = isGrey ? 0 : max === r ? ((g - b) / delta + (g < b ? 6 : 0)) / 6 : max === g ? ((b - r) / delta + 2) / 6 : max === b ? ((r - g) / delta + 4) / 6 : 0;
			return new Color(360 * h, 100 * s, 100 * l, "hsl");
		}
		init(a = 0, b = 0, c = 0, d = 0, space = "rgb") {
			a = !a ? 0 : a;
			if (this.space) for (const component in this.space) delete this[this.space[component]];
			if (typeof a === "number") {
				space = typeof d === "string" ? d : space;
				d = typeof d === "string" ? 0 : d;
				Object.assign(this, {
					_a: a,
					_b: b,
					_c: c,
					_d: d,
					space
				});
			} else if (a instanceof Array) {
				this.space = b || (typeof a[3] === "string" ? a[3] : a[4]) || "rgb";
				Object.assign(this, {
					_a: a[0],
					_b: a[1],
					_c: a[2],
					_d: a[3] || 0
				});
			} else if (a instanceof Object) {
				const values = getParameters(a, b);
				Object.assign(this, values);
			} else if (typeof a === "string") if (isRgb.test(a)) {
				const noWhitespace = a.replace(whitespace, "");
				const [_a, _b, _c] = rgb.exec(noWhitespace).slice(1, 4).map((v) => parseInt(v));
				Object.assign(this, {
					_a,
					_b,
					_c,
					_d: 0,
					space: "rgb"
				});
			} else if (isHex.test(a)) {
				const hexParse = (v) => parseInt(v, 16);
				const [, _a, _b, _c] = hex.exec(sixDigitHex(a)).map(hexParse);
				Object.assign(this, {
					_a,
					_b,
					_c,
					_d: 0,
					space: "rgb"
				});
			} else throw Error("Unsupported string format, can't construct Color");
			const { _a, _b, _c, _d } = this;
			const components = this.space === "rgb" ? {
				r: _a,
				g: _b,
				b: _c
			} : this.space === "xyz" ? {
				x: _a,
				y: _b,
				z: _c
			} : this.space === "hsl" ? {
				h: _a,
				s: _b,
				l: _c
			} : this.space === "lab" ? {
				l: _a,
				a: _b,
				b: _c
			} : this.space === "lch" ? {
				l: _a,
				c: _b,
				h: _c
			} : this.space === "cmyk" ? {
				c: _a,
				m: _b,
				y: _c,
				k: _d
			} : {};
			Object.assign(this, components);
		}
		lab() {
			const { x, y, z } = this.xyz();
			const l = 116 * y - 16;
			const a = 500 * (x - y);
			const b = 200 * (y - z);
			return new Color(l, a, b, "lab");
		}
		lch() {
			const { l, a, b } = this.lab();
			const c = Math.sqrt(a ** 2 + b ** 2);
			let h = 180 * Math.atan2(b, a) / Math.PI;
			if (h < 0) {
				h *= -1;
				h = 360 - h;
			}
			return new Color(l, c, h, "lch");
		}
		rgb() {
			if (this.space === "rgb") return this;
			else if (cieSpace(this.space)) {
				let { x, y, z } = this;
				if (this.space === "lab" || this.space === "lch") {
					let { l, a, b } = this;
					if (this.space === "lch") {
						const { c, h } = this;
						const dToR = Math.PI / 180;
						a = c * Math.cos(dToR * h);
						b = c * Math.sin(dToR * h);
					}
					const yL = (l + 16) / 116;
					const xL = a / 500 + yL;
					const zL = yL - b / 200;
					const ct = 16 / 116;
					const mx = .008856;
					const nm = 7.787;
					x = .95047 * (xL ** 3 > mx ? xL ** 3 : (xL - ct) / nm);
					y = 1 * (yL ** 3 > mx ? yL ** 3 : (yL - ct) / nm);
					z = 1.08883 * (zL ** 3 > mx ? zL ** 3 : (zL - ct) / nm);
				}
				const rU = x * 3.2406 + y * -1.5372 + z * -0.4986;
				const gU = x * -0.9689 + y * 1.8758 + z * .0415;
				const bU = x * .0557 + y * -0.204 + z * 1.057;
				const pow = Math.pow;
				const bd = .0031308;
				const r = rU > bd ? 1.055 * pow(rU, 1 / 2.4) - .055 : 12.92 * rU;
				const g = gU > bd ? 1.055 * pow(gU, 1 / 2.4) - .055 : 12.92 * gU;
				const b = bU > bd ? 1.055 * pow(bU, 1 / 2.4) - .055 : 12.92 * bU;
				return new Color(255 * r, 255 * g, 255 * b);
			} else if (this.space === "hsl") {
				let { h, s, l } = this;
				h /= 360;
				s /= 100;
				l /= 100;
				if (s === 0) {
					l *= 255;
					return new Color(l, l, l);
				}
				const q = l < .5 ? l * (1 + s) : l + s - l * s;
				const p = 2 * l - q;
				const r = 255 * hueToRgb(p, q, h + 1 / 3);
				const g = 255 * hueToRgb(p, q, h);
				const b = 255 * hueToRgb(p, q, h - 1 / 3);
				return new Color(r, g, b);
			} else if (this.space === "cmyk") {
				const { c, m, y, k } = this;
				const r = 255 * (1 - Math.min(1, c * (1 - k) + k));
				const g = 255 * (1 - Math.min(1, m * (1 - k) + k));
				const b = 255 * (1 - Math.min(1, y * (1 - k) + k));
				return new Color(r, g, b);
			} else return this;
		}
		toArray() {
			const { _a, _b, _c, _d, space } = this;
			return [
				_a,
				_b,
				_c,
				_d,
				space
			];
		}
		toHex() {
			const [r, g, b] = this._clamped().map(componentHex);
			return `#${r}${g}${b}`;
		}
		toRgb() {
			const [rV, gV, bV] = this._clamped();
			return `rgb(${rV},${gV},${bV})`;
		}
		toString() {
			return this.toHex();
		}
		xyz() {
			const { _a: r255, _b: g255, _c: b255 } = this.rgb();
			const [r, g, b] = [
				r255,
				g255,
				b255
			].map((v) => v / 255);
			const rL = r > .04045 ? Math.pow((r + .055) / 1.055, 2.4) : r / 12.92;
			const gL = g > .04045 ? Math.pow((g + .055) / 1.055, 2.4) : g / 12.92;
			const bL = b > .04045 ? Math.pow((b + .055) / 1.055, 2.4) : b / 12.92;
			const xU = (rL * .4124 + gL * .3576 + bL * .1805) / .95047;
			const yU = (rL * .2126 + gL * .7152 + bL * .0722) / 1;
			const zU = (rL * .0193 + gL * .1192 + bL * .9505) / 1.08883;
			const x = xU > .008856 ? Math.pow(xU, 1 / 3) : 7.787 * xU + 16 / 116;
			const y = yU > .008856 ? Math.pow(yU, 1 / 3) : 7.787 * yU + 16 / 116;
			const z = zU > .008856 ? Math.pow(zU, 1 / 3) : 7.787 * zU + 16 / 116;
			return new Color(x, y, z, "xyz");
		}
		_clamped() {
			const { _a, _b, _c } = this.rgb();
			const { max, min, round } = Math;
			const format = (v) => max(0, min(round(v), 255));
			return [
				_a,
				_b,
				_c
			].map(format);
		}
	};

	//#endregion
	//#region src/types/Point.js
	var Point = class Point {
		constructor(...args) {
			this.init(...args);
		}
		clone() {
			return new Point(this);
		}
		init(x, y) {
			const base = {
				x: 0,
				y: 0
			};
			const source = Array.isArray(x) ? {
				x: x[0],
				y: x[1]
			} : typeof x === "object" ? {
				x: x.x,
				y: x.y
			} : {
				x,
				y
			};
			this.x = source.x == null ? base.x : source.x;
			this.y = source.y == null ? base.y : source.y;
			return this;
		}
		toArray() {
			return [this.x, this.y];
		}
		transform(m) {
			return this.clone().transformO(m);
		}
		transformO(m) {
			if (!Matrix.isMatrixLike(m)) m = new Matrix(m);
			const { x, y } = this;
			this.x = m.a * x + m.c * y + m.e;
			this.y = m.b * x + m.d * y + m.f;
			return this;
		}
	};
	function point(x, y) {
		return new Point(x, y).transformO(this.screenCTM().inverseO());
	}

	//#endregion
	//#region src/types/Matrix.js
	function closeEnough(a, b, threshold) {
		return Math.abs(b - a) < (1e-6);
	}
	var Matrix = class Matrix {
		constructor(...args) {
			this.init(...args);
		}
		static formatTransforms(o) {
			const flipBoth = o.flip === "both" || o.flip === true;
			const flipX = o.flip && (flipBoth || o.flip === "x") ? -1 : 1;
			const flipY = o.flip && (flipBoth || o.flip === "y") ? -1 : 1;
			const skewX = o.skew && o.skew.length ? o.skew[0] : isFinite(o.skew) ? o.skew : isFinite(o.skewX) ? o.skewX : 0;
			const skewY = o.skew && o.skew.length ? o.skew[1] : isFinite(o.skew) ? o.skew : isFinite(o.skewY) ? o.skewY : 0;
			const scaleX = o.scale && o.scale.length ? o.scale[0] * flipX : isFinite(o.scale) ? o.scale * flipX : isFinite(o.scaleX) ? o.scaleX * flipX : flipX;
			const scaleY = o.scale && o.scale.length ? o.scale[1] * flipY : isFinite(o.scale) ? o.scale * flipY : isFinite(o.scaleY) ? o.scaleY * flipY : flipY;
			const shear = o.shear || 0;
			const theta = o.rotate || o.theta || 0;
			const origin = new Point(o.origin || o.around || o.ox || o.originX, o.oy || o.originY);
			const ox = origin.x;
			const oy = origin.y;
			const position = new Point(o.position ?? o.px ?? o.positionX ?? NaN, o.py ?? o.positionY ?? NaN);
			const px = position.x;
			const py = position.y;
			const translate = new Point(o.translate || o.tx || o.translateX, o.ty || o.translateY);
			const tx = translate.x;
			const ty = translate.y;
			const relative = new Point(o.relative || o.rx || o.relativeX, o.ry || o.relativeY);
			return {
				scaleX,
				scaleY,
				skewX,
				skewY,
				shear,
				theta,
				rx: relative.x,
				ry: relative.y,
				tx,
				ty,
				ox,
				oy,
				px,
				py
			};
		}
		static fromArray(a) {
			return {
				a: a[0],
				b: a[1],
				c: a[2],
				d: a[3],
				e: a[4],
				f: a[5]
			};
		}
		static isMatrixLike(o) {
			return o.a != null || o.b != null || o.c != null || o.d != null || o.e != null || o.f != null;
		}
		static matrixMultiply(l, r, o) {
			const a = l.a * r.a + l.c * r.b;
			const b = l.b * r.a + l.d * r.b;
			const c = l.a * r.c + l.c * r.d;
			const d = l.b * r.c + l.d * r.d;
			const e = l.e + l.a * r.e + l.c * r.f;
			const f = l.f + l.b * r.e + l.d * r.f;
			o.a = a;
			o.b = b;
			o.c = c;
			o.d = d;
			o.e = e;
			o.f = f;
			return o;
		}
		around(cx, cy, matrix) {
			return this.clone().aroundO(cx, cy, matrix);
		}
		aroundO(cx, cy, matrix) {
			const dx = cx || 0;
			const dy = cy || 0;
			return this.translateO(-dx, -dy).lmultiplyO(matrix).translateO(dx, dy);
		}
		clone() {
			return new Matrix(this);
		}
		decompose(cx = 0, cy = 0) {
			const a = this.a;
			const b = this.b;
			const c = this.c;
			const d = this.d;
			const e = this.e;
			const f = this.f;
			const determinant = a * d - b * c;
			const ccw = determinant > 0 ? 1 : -1;
			const sx = ccw * Math.sqrt(a * a + b * b);
			const thetaRad = Math.atan2(ccw * b, ccw * a);
			const theta = 180 / Math.PI * thetaRad;
			const lam = (a * c + b * d) / determinant;
			return {
				scaleX: sx,
				scaleY: c * sx / (lam * a - b) || d * sx / (lam * b + a),
				shear: lam,
				rotate: theta,
				translateX: e - cx + cx * a + cy * c,
				translateY: f - cy + cx * b + cy * d,
				originX: cx,
				originY: cy,
				a: this.a,
				b: this.b,
				c: this.c,
				d: this.d,
				e: this.e,
				f: this.f
			};
		}
		equals(other) {
			if (other === this) return true;
			const comp = new Matrix(other);
			return closeEnough(this.a, comp.a) && closeEnough(this.b, comp.b) && closeEnough(this.c, comp.c) && closeEnough(this.d, comp.d) && closeEnough(this.e, comp.e) && closeEnough(this.f, comp.f);
		}
		flip(axis, around) {
			return this.clone().flipO(axis, around);
		}
		flipO(axis, around) {
			return axis === "x" ? this.scaleO(-1, 1, around, 0) : axis === "y" ? this.scaleO(1, -1, 0, around) : this.scaleO(-1, -1, axis, around || axis);
		}
		init(source) {
			const base = Matrix.fromArray([
				1,
				0,
				0,
				1,
				0,
				0
			]);
			source = source instanceof Element ? source.matrixify() : typeof source === "string" ? Matrix.fromArray(source.split(delimiter).map(parseFloat)) : Array.isArray(source) ? Matrix.fromArray(source) : typeof source === "object" && Matrix.isMatrixLike(source) ? source : typeof source === "object" ? new Matrix().transform(source) : arguments.length === 6 ? Matrix.fromArray([].slice.call(arguments)) : base;
			this.a = source.a != null ? source.a : base.a;
			this.b = source.b != null ? source.b : base.b;
			this.c = source.c != null ? source.c : base.c;
			this.d = source.d != null ? source.d : base.d;
			this.e = source.e != null ? source.e : base.e;
			this.f = source.f != null ? source.f : base.f;
			return this;
		}
		inverse() {
			return this.clone().inverseO();
		}
		inverseO() {
			const a = this.a;
			const b = this.b;
			const c = this.c;
			const d = this.d;
			const e = this.e;
			const f = this.f;
			const det = a * d - b * c;
			if (!det) throw new Error("Cannot invert " + this);
			const na = d / det;
			const nb = -b / det;
			const nc = -c / det;
			const nd = a / det;
			const ne = -(na * e + nc * f);
			const nf = -(nb * e + nd * f);
			this.a = na;
			this.b = nb;
			this.c = nc;
			this.d = nd;
			this.e = ne;
			this.f = nf;
			return this;
		}
		lmultiply(matrix) {
			return this.clone().lmultiplyO(matrix);
		}
		lmultiplyO(matrix) {
			const r = this;
			const l = matrix instanceof Matrix ? matrix : new Matrix(matrix);
			return Matrix.matrixMultiply(l, r, this);
		}
		multiply(matrix) {
			return this.clone().multiplyO(matrix);
		}
		multiplyO(matrix) {
			const l = this;
			const r = matrix instanceof Matrix ? matrix : new Matrix(matrix);
			return Matrix.matrixMultiply(l, r, this);
		}
		rotate(r, cx, cy) {
			return this.clone().rotateO(r, cx, cy);
		}
		rotateO(r, cx = 0, cy = 0) {
			r = radians(r);
			const cos = Math.cos(r);
			const sin = Math.sin(r);
			const { a, b, c, d, e, f } = this;
			this.a = a * cos - b * sin;
			this.b = b * cos + a * sin;
			this.c = c * cos - d * sin;
			this.d = d * cos + c * sin;
			this.e = e * cos - f * sin + cy * sin - cx * cos + cx;
			this.f = f * cos + e * sin - cx * sin - cy * cos + cy;
			return this;
		}
		scale() {
			return this.clone().scaleO(...arguments);
		}
		scaleO(x, y = x, cx = 0, cy = 0) {
			if (arguments.length === 3) {
				cy = cx;
				cx = y;
				y = x;
			}
			const { a, b, c, d, e, f } = this;
			this.a = a * x;
			this.b = b * y;
			this.c = c * x;
			this.d = d * y;
			this.e = e * x - cx * x + cx;
			this.f = f * y - cy * y + cy;
			return this;
		}
		shear(a, cx, cy) {
			return this.clone().shearO(a, cx, cy);
		}
		shearO(lx, cx = 0, cy = 0) {
			const { a, b, c, d, e, f } = this;
			this.a = a + b * lx;
			this.c = c + d * lx;
			this.e = e + f * lx - cy * lx;
			return this;
		}
		skew() {
			return this.clone().skewO(...arguments);
		}
		skewO(x, y = x, cx = 0, cy = 0) {
			if (arguments.length === 3) {
				cy = cx;
				cx = y;
				y = x;
			}
			x = radians(x);
			y = radians(y);
			const lx = Math.tan(x);
			const ly = Math.tan(y);
			const { a, b, c, d, e, f } = this;
			this.a = a + b * lx;
			this.b = b + a * ly;
			this.c = c + d * lx;
			this.d = d + c * ly;
			this.e = e + f * lx - cy * lx;
			this.f = f + e * ly - cx * ly;
			return this;
		}
		skewX(x, cx, cy) {
			return this.skew(x, 0, cx, cy);
		}
		skewY(y, cx, cy) {
			return this.skew(0, y, cx, cy);
		}
		toArray() {
			return [
				this.a,
				this.b,
				this.c,
				this.d,
				this.e,
				this.f
			];
		}
		toString() {
			return "matrix(" + this.a + "," + this.b + "," + this.c + "," + this.d + "," + this.e + "," + this.f + ")";
		}
		transform(o) {
			if (Matrix.isMatrixLike(o)) return new Matrix(o).multiplyO(this);
			const t = Matrix.formatTransforms(o);
			const current = this;
			const { x: ox, y: oy } = new Point(t.ox, t.oy).transform(current);
			const transformer = new Matrix().translateO(t.rx, t.ry).lmultiplyO(current).translateO(-ox, -oy).scaleO(t.scaleX, t.scaleY).skewO(t.skewX, t.skewY).shearO(t.shear).rotateO(t.theta).translateO(ox, oy);
			if (isFinite(t.px) || isFinite(t.py)) {
				const origin = new Point(ox, oy).transform(transformer);
				const dx = isFinite(t.px) ? t.px - origin.x : 0;
				const dy = isFinite(t.py) ? t.py - origin.y : 0;
				transformer.translateO(dx, dy);
			}
			transformer.translateO(t.tx, t.ty);
			return transformer;
		}
		translate(x, y) {
			return this.clone().translateO(x, y);
		}
		translateO(x, y) {
			this.e += x || 0;
			this.f += y || 0;
			return this;
		}
		valueOf() {
			return {
				a: this.a,
				b: this.b,
				c: this.c,
				d: this.d,
				e: this.e,
				f: this.f
			};
		}
	};
	function ctm() {
		return new Matrix(this.node.getCTM());
	}
	function screenCTM() {
		try {
			if (typeof this.isRoot === "function" && !this.isRoot()) {
				const rect = this.rect(1, 1);
				const m = rect.node.getScreenCTM();
				rect.remove();
				return new Matrix(m);
			}
			return new Matrix(this.node.getScreenCTM());
		} catch (e) {
			console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`);
			return new Matrix();
		}
	}
	register$1(Matrix, "Matrix");

	//#endregion
	//#region src/modules/core/parser.js
	function parser$1() {
		if (!parser$1.nodes || parser$1.nodes.svg.node.ownerDocument !== globals.document) {
			const svg = makeInstance().size(2, 0);
			svg.node.style.cssText = [
				"opacity: 0",
				"position: absolute",
				"left: -100%",
				"top: -100%",
				"overflow: hidden"
			].join(";");
			svg.attr("focusable", "false");
			svg.attr("aria-hidden", "true");
			parser$1.nodes = {
				svg,
				path: svg.path().node
			};
		}
		if (!parser$1.nodes.svg.node.parentNode) parser$1.nodes.svg.addTo(globals.document.body || globals.document.documentElement);
		return parser$1.nodes;
	}

	//#endregion
	//#region src/types/Box.js
	function isNulledBox(box) {
		return !box.width && !box.height && !box.x && !box.y;
	}
	function domContains(node) {
		return node === globals.document || (globals.document.documentElement.contains || function(node) {
			while (node.parentNode) node = node.parentNode;
			return node === globals.document;
		}).call(globals.document.documentElement, node);
	}
	var Box = class Box {
		constructor(...args) {
			this.init(...args);
		}
		addOffset() {
			this.x += globals.window.pageXOffset;
			this.y += globals.window.pageYOffset;
			return new Box(this);
		}
		init(source) {
			source = typeof source === "string" ? source.split(delimiter).map(parseFloat) : Array.isArray(source) ? source : typeof source === "object" ? [
				source.left != null ? source.left : source.x,
				source.top != null ? source.top : source.y,
				source.width,
				source.height
			] : arguments.length === 4 ? [].slice.call(arguments) : [
				0,
				0,
				0,
				0
			];
			this.x = source[0] || 0;
			this.y = source[1] || 0;
			this.width = this.w = source[2] || 0;
			this.height = this.h = source[3] || 0;
			this.x2 = this.x + this.w;
			this.y2 = this.y + this.h;
			this.cx = this.x + this.w / 2;
			this.cy = this.y + this.h / 2;
			return this;
		}
		isNulled() {
			return isNulledBox(this);
		}
		merge(box) {
			const x = Math.min(this.x, box.x);
			const y = Math.min(this.y, box.y);
			const width = Math.max(this.x + this.width, box.x + box.width) - x;
			const height = Math.max(this.y + this.height, box.y + box.height) - y;
			return new Box(x, y, width, height);
		}
		toArray() {
			return [
				this.x,
				this.y,
				this.width,
				this.height
			];
		}
		toString() {
			return this.x + " " + this.y + " " + this.width + " " + this.height;
		}
		transform(m) {
			if (!(m instanceof Matrix)) m = new Matrix(m);
			let xMin = Infinity;
			let xMax = -Infinity;
			let yMin = Infinity;
			let yMax = -Infinity;
			[
				new Point(this.x, this.y),
				new Point(this.x2, this.y),
				new Point(this.x, this.y2),
				new Point(this.x2, this.y2)
			].forEach(function(p) {
				p = p.transform(m);
				xMin = Math.min(xMin, p.x);
				xMax = Math.max(xMax, p.x);
				yMin = Math.min(yMin, p.y);
				yMax = Math.max(yMax, p.y);
			});
			return new Box(xMin, yMin, xMax - xMin, yMax - yMin);
		}
	};
	function getBox(el, getBBoxFn, retry) {
		let box;
		try {
			box = getBBoxFn(el.node);
			if (isNulledBox(box) && !domContains(el.node)) throw new Error("Element not in the dom");
		} catch (e) {
			box = retry(el);
		}
		return box;
	}
	function bbox() {
		const getBBox = (node) => node.getBBox();
		const retry = (el) => {
			try {
				const clone = el.clone().addTo(parser$1().svg).show();
				const box = clone.node.getBBox();
				clone.remove();
				return box;
			} catch (e) {
				throw new Error(`Getting bbox of element "${el.node.nodeName}" is not possible: ${e.toString()}`);
			}
		};
		const box = getBox(this, getBBox, retry);
		return new Box(box);
	}
	function rbox(el) {
		const getRBox = (node) => node.getBoundingClientRect();
		const retry = (el) => {
			throw new Error(`Getting rbox of element "${el.node.nodeName}" is not possible`);
		};
		const box = getBox(this, getRBox, retry);
		const rbox = new Box(box);
		if (el) return rbox.transform(el.screenCTM().inverseO());
		return rbox.addOffset();
	}
	function inside(x, y) {
		const box = this.bbox();
		return x > box.x && y > box.y && x < box.x + box.width && y < box.y + box.height;
	}
	registerMethods({ viewbox: {
		viewbox(x, y, width, height) {
			if (x == null) return new Box(this.attr("viewBox"));
			return this.attr("viewBox", new Box(x, y, width, height));
		},
		zoom(level, point) {
			let { width, height } = this.attr(["width", "height"]);
			if (!width && !height || typeof width === "string" || typeof height === "string") {
				width = this.node.clientWidth;
				height = this.node.clientHeight;
			}
			if (!width || !height) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
			const v = this.viewbox();
			const zoomX = width / v.width;
			const zoomY = height / v.height;
			const zoom = Math.min(zoomX, zoomY);
			if (level == null) return zoom;
			let zoomAmount = zoom / level;
			if (zoomAmount === Infinity) zoomAmount = Number.MAX_SAFE_INTEGER / 100;
			point = point || new Point(width / 2 / zoomX + v.x, height / 2 / zoomY + v.y);
			const box = new Box(v).transform(new Matrix({
				scale: zoomAmount,
				origin: point
			}));
			return this.viewbox(box);
		}
	} });
	register$1(Box, "Box");

	//#endregion
	//#region src/types/List.js
	var List = class extends Array {
		constructor(arr = [], ...args) {
			super(arr, ...args);
			if (typeof arr === "number") return this;
			this.length = 0;
			this.push(...arr);
		}
	};
	extend([List], {
		each(fnOrMethodName, ...args) {
			if (typeof fnOrMethodName === "function") return this.map((el, i, arr) => {
				return fnOrMethodName.call(el, el, i, arr);
			});
			else return this.map((el) => {
				return el[fnOrMethodName](...args);
			});
		},
		toArray() {
			return Array.prototype.concat.apply([], this);
		}
	});
	const reserved = [
		"toArray",
		"constructor",
		"each"
	];
	List.extend = function(methods) {
		methods = methods.reduce((obj, name) => {
			if ((0, import_includes.default)(reserved).call(reserved, name)) return obj;
			if (name[0] === "_") return obj;
			if (name in Array.prototype) obj["$" + name] = Array.prototype[name];
			obj[name] = function(...attrs) {
				return this.each(name, ...attrs);
			};
			return obj;
		}, {});
		extend([List], methods);
	};

	//#endregion
	//#region src/modules/core/references.js
	function getReferenceId(value) {
		let referenceValue = (value + "").trim();
		const url = referenceValue.match(/^url\((.*)\)$/i);
		if (url) {
			referenceValue = url[1].trim();
			const quote = referenceValue[0];
			if (quote === "\"" || quote === "'") {
				if (referenceValue[referenceValue.length - 1] !== quote) return null;
				referenceValue = referenceValue.slice(1, -1);
			}
		}
		const match = referenceValue.match(reference);
		return match ? match[1].slice(1) : null;
	}
	function findById(rootNode, id) {
		const selector = `#${globals.window.CSS.escape(id)}`;
		if (rootNode.nodeType === 1 && rootNode.matches(selector)) return rootNode;
		return rootNode.querySelector(selector);
	}
	function resolveReference(node, value) {
		const id = getReferenceId(value);
		return id ? findById(node.getRootNode(), id) : null;
	}
	function findReferences(node, attribute, selector = `[${attribute}]`) {
		const id = node.getAttribute("id");
		const rootNode = node.getRootNode();
		if (!id || findById(rootNode, id) !== node) return new List();
		const references = [];
		if (rootNode.nodeType === 1 && rootNode.matches(selector) && getReferenceId(rootNode.getAttribute(attribute)) === id) references.push(adopt(rootNode));
		for (const element of rootNode.querySelectorAll(selector)) if (getReferenceId(element.getAttribute(attribute)) === id) references.push(adopt(element));
		return new List(references);
	}

	//#endregion
	//#region src/modules/core/selector.js
	function baseFind(query, parent) {
		return new List(map((parent || globals.document).querySelectorAll(query), function(node) {
			return adopt(node);
		}));
	}
	function find(query) {
		return baseFind(query, this.node);
	}
	function findOne(query) {
		return adopt(this.node.querySelector(query));
	}

	//#endregion
	//#region src/modules/core/event.js
	let listenerId = 0;
	const eventStore = /* @__PURE__ */ new WeakMap();
	const listenerIds = /* @__PURE__ */ new WeakMap();
	const createEventMap = () => Object.create(null);
	function getEvents(instance) {
		const holder = instance.getEventHolder();
		let bag = eventStore.get(holder);
		if (!bag) {
			bag = createEventMap();
			eventStore.set(holder, bag);
		}
		return bag;
	}
	function getEventTarget(instance) {
		return instance.getEventTarget();
	}
	function clearEvents(instance) {
		eventStore.delete(instance.getEventHolder());
	}
	function on$1(node, events, listener, binding, options) {
		const l = listener.bind(binding || node);
		const listenerOptions = options || false;
		const instance = makeInstance(node);
		const bag = getEvents(instance);
		const n = getEventTarget(instance);
		events = Array.isArray(events) ? events : events.split(delimiter);
		let id = listenerIds.get(listener);
		if (!id) {
			id = ++listenerId;
			listenerIds.set(listener, id);
		}
		events.forEach(function(event) {
			const ev = event.split(".")[0];
			const ns = event.split(".")[1] || "*";
			bag[ev] = bag[ev] || createEventMap();
			bag[ev][ns] = bag[ev][ns] || createEventMap();
			bag[ev][ns][id] = bag[ev][ns][id] || [];
			bag[ev][ns][id].push({
				listener: l,
				options: listenerOptions
			});
			n.addEventListener(ev, l, listenerOptions);
		});
	}
	function off(node, events, listener, options) {
		const instance = makeInstance(node);
		const bag = getEvents(instance);
		const n = getEventTarget(instance);
		if (typeof listener === "function") {
			listener = listenerIds.get(listener);
			if (!listener) return;
		}
		events = Array.isArray(events) ? events : (events || "").split(delimiter);
		events.forEach(function(event) {
			const ev = event && event.split(".")[0];
			const ns = event && event.split(".")[1];
			let namespace, l;
			if (listener) {
				if (bag[ev] && bag[ev][ns || "*"]) {
					const listeners = bag[ev][ns || "*"][listener];
					if (!listeners) return;
					listeners.forEach(function(registration) {
						n.removeEventListener(ev, registration.listener, registration.options ?? options ?? false);
					});
					delete bag[ev][ns || "*"][listener];
				}
			} else if (ev && ns) {
				if (bag[ev] && bag[ev][ns]) {
					for (l in bag[ev][ns]) off(n, [ev, ns].join("."), l);
					delete bag[ev][ns];
				}
			} else if (ns) {
				for (event in bag) for (namespace in bag[event]) if (ns === namespace) off(n, [event, ns].join("."));
			} else if (ev) {
				if (bag[ev]) {
					for (namespace in bag[ev]) off(n, [ev, namespace].join("."));
					delete bag[ev];
				}
			} else {
				for (event in bag) off(n, event);
				clearEvents(instance);
			}
		});
	}
	function dispatch(node, event, data, options) {
		const n = getEventTarget(node);
		if (event instanceof globals.window.Event) n.dispatchEvent(event);
		else {
			event = new globals.window.CustomEvent(event, {
				detail: data,
				cancelable: true,
				...options
			});
			n.dispatchEvent(event);
		}
		return event;
	}

	//#endregion
	//#region src/types/EventTarget.js
	var EventTarget = class extends Base {
		addEventListener() {}
		dispatch(event, data, options) {
			return dispatch(this, event, data, options);
		}
		dispatchEvent(event) {
			const events = getEvents(this)[event.type];
			if (!events) return true;
			for (const i in events) for (const j in events[i]) events[i][j].forEach(function(registration) {
				registration.listener(event);
			});
			return !event.defaultPrevented;
		}
		fire(event, data, options) {
			this.dispatch(event, data, options);
			return this;
		}
		getEventHolder() {
			return this;
		}
		getEventTarget() {
			return this;
		}
		off(event, listener, options) {
			off(this, event, listener, options);
			return this;
		}
		on(event, listener, binding, options) {
			on$1(this, event, listener, binding, options);
			return this;
		}
		removeEventListener() {}
	};
	register$1(EventTarget, "EventTarget");
	function noop() {}
	const timeline = {
		duration: 400,
		ease: ">",
		delay: 0
	};
	const attrs = {
		"fill-opacity": 1,
		"stroke-opacity": 1,
		"stroke-width": 0,
		"stroke-linejoin": "miter",
		"stroke-linecap": "butt",
		fill: "#000000",
		stroke: "#000000",
		opacity: 1,
		x: 0,
		y: 0,
		cx: 0,
		cy: 0,
		width: 0,
		height: 0,
		r: 0,
		rx: 0,
		ry: 0,
		offset: 0,
		"stop-opacity": 1,
		"stop-color": "#000000",
		"text-anchor": "start"
	};

	//#endregion
	//#region src/types/SVGArray.js
	var SVGArray = class extends Array {
		constructor(...args) {
			super(...args);
			this.init(...args);
		}
		clone() {
			return new this.constructor(this);
		}
		init(arr) {
			if (typeof arr === "number") return this;
			this.length = 0;
			this.push(...this.parse(arr));
			return this;
		}
		parse(array = []) {
			if (array instanceof Array) return array;
			return array.trim().split(delimiter).map(parseFloat);
		}
		toArray() {
			return Array.prototype.concat.apply([], this);
		}
		toSet() {
			return new Set(this);
		}
		toString() {
			return this.join(" ");
		}
		valueOf() {
			const ret = [];
			ret.push(...this);
			return ret;
		}
	};

	//#endregion
	//#region src/types/SVGNumber.js
	var SVGNumber = class SVGNumber {
		constructor(...args) {
			this.init(...args);
		}
		convert(unit) {
			return new SVGNumber(this.value, unit);
		}
		divide(number) {
			number = new SVGNumber(number);
			return new SVGNumber(this / number, this.unit || number.unit);
		}
		init(value, unit) {
			unit = Array.isArray(value) ? value[1] : unit;
			value = Array.isArray(value) ? value[0] : value;
			this.value = 0;
			this.unit = unit || "";
			if (typeof value === "number") this.value = isNaN(value) ? 0 : !isFinite(value) ? value < 0 ? -34e37 : 34e37 : value;
			else if (typeof value === "string") {
				unit = value.match(numberAndUnit);
				if (unit) {
					this.value = parseFloat(unit[1]);
					if (unit[5] === "%") this.value /= 100;
					else if (unit[5] === "s") this.value *= 1e3;
					this.unit = unit[5];
				}
			} else if (value instanceof SVGNumber) {
				this.value = value.valueOf();
				this.unit = value.unit;
			}
			return this;
		}
		minus(number) {
			number = new SVGNumber(number);
			return new SVGNumber(this - number, this.unit || number.unit);
		}
		plus(number) {
			number = new SVGNumber(number);
			return new SVGNumber(this + number, this.unit || number.unit);
		}
		times(number) {
			number = new SVGNumber(number);
			return new SVGNumber(this * number, this.unit || number.unit);
		}
		toArray() {
			return [this.value, this.unit];
		}
		toJSON() {
			return this.toString();
		}
		toString() {
			return (this.unit === "%" ? ~~(this.value * 1e8) / 1e6 : this.unit === "s" ? this.value / 1e3 : this.value) + this.unit;
		}
		valueOf() {
			return this.value;
		}
	};

	//#endregion
	//#region src/modules/core/attr.js
	const colorAttributes = /* @__PURE__ */ new Set([
		"fill",
		"stroke",
		"color",
		"bgcolor",
		"stop-color",
		"flood-color",
		"lighting-color"
	]);
	const hooks = [];
	function registerAttrHook(fn) {
		hooks.push(fn);
	}
	function attr(attr, val, ns) {
		if (attr == null) {
			attr = {};
			val = this.node.attributes;
			for (const node of val) attr[node.nodeName] = isNumber.test(node.nodeValue) ? parseFloat(node.nodeValue) : node.nodeValue;
			return attr;
		} else if (attr instanceof Array) return attr.reduce((last, curr) => {
			last[curr] = this.attr(curr);
			return last;
		}, {});
		else if (typeof attr === "object" && attr.constructor === Object) for (val in attr) this.attr(val, attr[val]);
		else if (val === null) this.node.removeAttribute(attr);
		else if (val == null) {
			val = this.node.getAttribute(attr);
			return val == null ? attrs[attr] : isNumber.test(val) ? parseFloat(val) : val;
		} else {
			val = hooks.reduce((_val, hook) => {
				return hook(attr, _val, this);
			}, val);
			if (typeof val === "number") val = new SVGNumber(val);
			else if (colorAttributes.has(attr) && Color.isColor(val)) val = new Color(val);
			else if (val.constructor === Array) val = new SVGArray(val);
			if (attr === "leading") {
				if (this.leading) this.leading(val);
			} else typeof ns === "string" ? this.node.setAttributeNS(ns, attr, val.toString()) : this.node.setAttribute(attr, val.toString());
			if (this.rebuild && (attr === "font-size" || attr === "x")) this.rebuild();
		}
		return this;
	}

	//#endregion
	//#region src/elements/Dom.js
	var Dom = class Dom extends EventTarget {
		constructor(node, attrs) {
			super();
			this.node = node;
			this.type = node.nodeName;
			if (attrs && node !== attrs) this.attr(attrs);
		}
		add(element, i) {
			element = makeInstance(element);
			if (element.removeNamespace && this.node instanceof globals.window.SVGElement) element.removeNamespace();
			if (i == null) this.node.appendChild(element.node);
			else if (element.node !== this.node.childNodes[i]) this.node.insertBefore(element.node, this.node.childNodes[i]);
			return this;
		}
		addTo(parent, i) {
			return makeInstance(parent).put(this, i);
		}
		children() {
			return new List(map(this.node.children, function(node) {
				return adopt(node);
			}));
		}
		clear() {
			while (this.node.hasChildNodes()) this.node.removeChild(this.node.lastChild);
			return this;
		}
		clone(deep = true, assignNewIds = true) {
			this.writeDataToDom();
			let nodeClone = this.node.cloneNode(deep);
			if (assignNewIds) nodeClone = assignNewId(nodeClone);
			return new this.constructor(nodeClone);
		}
		each(block, deep) {
			const children = this.children();
			let i, il;
			for (i = 0, il = children.length; i < il; i++) {
				block.apply(children[i], [i, children]);
				if (deep) children[i].each(block, deep);
			}
			return this;
		}
		element(nodeName, attrs) {
			return this.put(new Dom(create(nodeName), attrs));
		}
		first() {
			return adopt(this.node.firstChild);
		}
		get(i) {
			return adopt(this.node.childNodes[i]);
		}
		getEventHolder() {
			return this.node;
		}
		getEventTarget() {
			return this.node;
		}
		has(element) {
			return this.index(element) >= 0;
		}
		html(htmlOrFn, outerHTML) {
			return this.xml(htmlOrFn, outerHTML, html);
		}
		id(id) {
			if (typeof id === "undefined" && !this.node.id) this.node.id = eid(this.type);
			return this.attr("id", id);
		}
		index(element) {
			return [].slice.call(this.node.childNodes).indexOf(element.node);
		}
		last() {
			return adopt(this.node.lastChild);
		}
		matches(selector) {
			const el = this.node;
			const matcher = el.matches || el.matchesSelector || el.msMatchesSelector || el.mozMatchesSelector || el.webkitMatchesSelector || el.oMatchesSelector || null;
			return matcher && matcher.call(el, selector);
		}
		parent(type) {
			let parent = this;
			if (!parent.node.parentNode) return null;
			parent = adopt(parent.node.parentNode);
			if (!type) return parent;
			do
				if (typeof type === "string" ? parent.matches(type) : parent instanceof type) return parent;
			while (parent = adopt(parent.node.parentNode));
			return parent;
		}
		put(element, i) {
			element = makeInstance(element);
			this.add(element, i);
			return element;
		}
		putIn(parent, i) {
			return makeInstance(parent).add(this, i);
		}
		remove() {
			if (this.parent()) this.parent().removeElement(this);
			return this;
		}
		removeElement(element) {
			this.node.removeChild(element.node);
			return this;
		}
		replace(element) {
			element = makeInstance(element);
			if (this.node.parentNode) this.node.parentNode.replaceChild(element.node, this.node);
			return element;
		}
		round(precision = 2, map = null) {
			const factor = 10 ** precision;
			const attrs = this.attr(map);
			for (const i in attrs) if (typeof attrs[i] === "number") attrs[i] = Math.round(attrs[i] * factor) / factor;
			this.attr(attrs);
			return this;
		}
		svg(svgOrFn, outerSVG) {
			return this.xml(svgOrFn, outerSVG, svg);
		}
		toString() {
			return this.id();
		}
		words(text) {
			this.node.textContent = text;
			return this;
		}
		wrap(node) {
			const parent = this.parent();
			if (!parent) return this.addTo(node);
			const position = parent.index(this);
			return parent.put(node, position).put(this);
		}
		writeDataToDom() {
			this.each(function() {
				this.writeDataToDom();
			});
			return this;
		}
		xml(xmlOrFn, outerXML, ns) {
			if (typeof xmlOrFn === "boolean") {
				ns = outerXML;
				outerXML = xmlOrFn;
				xmlOrFn = null;
			}
			if (xmlOrFn == null || typeof xmlOrFn === "function") {
				outerXML = outerXML == null ? true : outerXML;
				this.writeDataToDom();
				let current = this;
				if (xmlOrFn != null) {
					current = adopt(current.node.cloneNode(true));
					if (outerXML) {
						const result = xmlOrFn(current);
						current = result || current;
						if (result === false) return "";
					}
					current.each(function() {
						const result = xmlOrFn(this);
						const _this = result || this;
						if (result === false) this.remove();
						else if (result && this !== _this) this.replace(_this);
					}, true);
				}
				return outerXML ? current.node.outerHTML : current.node.innerHTML;
			}
			outerXML = outerXML == null ? false : outerXML;
			const well = create("wrapper", ns);
			const fragment = globals.document.createDocumentFragment();
			well.innerHTML = xmlOrFn;
			for (let len = well.children.length; len--;) fragment.appendChild(well.firstElementChild);
			const parent = this.parent();
			return outerXML ? this.replace(fragment) && parent : this.add(fragment);
		}
	};
	extend(Dom, {
		attr,
		find,
		findOne
	});
	register$1(Dom, "Dom");

	//#endregion
	//#region src/elements/Element.js
	var Element = class extends Dom {
		constructor(node, attrs) {
			super(node, attrs);
			this.dom = {};
			this.node.instance = this;
			if (node.hasAttribute("data-svgjs") || node.hasAttribute("svgjs:data")) this.setData(JSON.parse(node.getAttribute("data-svgjs")) ?? JSON.parse(node.getAttribute("svgjs:data")) ?? {});
		}
		center(x, y) {
			return this.cx(x).cy(y);
		}
		cx(x) {
			return x == null ? this.x() + this.width() / 2 : this.x(x - this.width() / 2);
		}
		cy(y) {
			return y == null ? this.y() + this.height() / 2 : this.y(y - this.height() / 2);
		}
		defs() {
			const root = this.root();
			return root && root.defs();
		}
		dmove(x, y) {
			return this.dx(x).dy(y);
		}
		dx(x = 0) {
			return this.x(new SVGNumber(x).plus(this.x()));
		}
		dy(y = 0) {
			return this.y(new SVGNumber(y).plus(this.y()));
		}
		getEventHolder() {
			return this;
		}
		height(height) {
			return this.attr("height", height);
		}
		move(x, y) {
			return this.x(x).y(y);
		}
		parents(until = this.root()) {
			const isSelector = typeof until === "string";
			const root = this.root();
			const rootNode = root && root.node;
			if (!isSelector) until = until && makeInstance(until).node;
			const parents = new List();
			let parent = this;
			while ((parent = parent.parent()) && parent.node !== globals.document && parent.node.nodeName !== "#document-fragment") {
				parents.push(parent);
				if (!isSelector && parent.node === until) break;
				if (isSelector && parent.matches(until)) break;
				if (rootNode && parent.node === rootNode) return null;
			}
			return parents;
		}
		reference(attr) {
			attr = this.attr(attr);
			if (!attr) return null;
			const target = resolveReference(this.node, attr);
			return target ? makeInstance(target) : null;
		}
		root() {
			const p = this.parent(getClass(root));
			return p && p.root();
		}
		setData(o) {
			this.dom = o;
			return this;
		}
		size(width, height) {
			const p = proportionalSize(this, width, height);
			return this.width(new SVGNumber(p.width)).height(new SVGNumber(p.height));
		}
		width(width) {
			return this.attr("width", width);
		}
		writeDataToDom(defaults) {
			writeDataToDom(this, this.dom, defaults);
			return super.writeDataToDom();
		}
		x(x) {
			return this.attr("x", x);
		}
		y(y) {
			return this.attr("y", y);
		}
	};
	extend(Element, {
		bbox,
		rbox,
		inside,
		point,
		ctm,
		screenCTM
	});
	register$1(Element, "Element");

	//#endregion
	//#region src/modules/optional/sugar.js
	const sugar = {
		stroke: [
			"color",
			"width",
			"opacity",
			"linecap",
			"linejoin",
			"miterlimit",
			"dasharray",
			"dashoffset"
		],
		fill: [
			"color",
			"opacity",
			"rule"
		],
		prefix: function(t, a) {
			return a === "color" ? t : t + "-" + a;
		}
	};
	["fill", "stroke"].forEach(function(m) {
		const extension = {};
		let i;
		extension[m] = function(o) {
			if (typeof o === "undefined") return this.attr(m);
			if (typeof o === "string" || o instanceof Color || Color.isRgb(o) || o instanceof Element) this.attr(m, o);
			else for (i = sugar[m].length - 1; i >= 0; i--) if (o[sugar[m][i]] != null) this.attr(sugar.prefix(m, sugar[m][i]), o[sugar[m][i]]);
			return this;
		};
		registerMethods(["Element", "Runner"], extension);
	});
	registerMethods(["Element", "Runner"], {
		matrix: function(mat, b, c, d, e, f) {
			if (mat == null) return new Matrix(this);
			return this.attr("transform", new Matrix(mat, b, c, d, e, f));
		},
		rotate: function(angle, cx, cy) {
			return this.transform({
				rotate: angle,
				ox: cx,
				oy: cy
			}, true);
		},
		skew: function(x, y, cx, cy) {
			return arguments.length === 1 || arguments.length === 3 ? this.transform({
				skew: x,
				ox: y,
				oy: cx
			}, true) : this.transform({
				skew: [x, y],
				ox: cx,
				oy: cy
			}, true);
		},
		shear: function(lam, cx, cy) {
			return this.transform({
				shear: lam,
				ox: cx,
				oy: cy
			}, true);
		},
		scale: function(x, y, cx, cy) {
			return arguments.length === 1 || arguments.length === 3 ? this.transform({
				scale: x,
				ox: y,
				oy: cx
			}, true) : this.transform({
				scale: [x, y],
				ox: cx,
				oy: cy
			}, true);
		},
		translate: function(x, y) {
			return this.transform({ translate: [x, y] }, true);
		},
		relative: function(x, y) {
			return this.transform({ relative: [x, y] }, true);
		},
		flip: function(direction = "both", origin = "center") {
			if ("xybothtrue".indexOf(direction) === -1) {
				origin = direction;
				direction = "both";
			}
			return this.transform({
				flip: direction,
				origin
			}, true);
		},
		opacity: function(value) {
			return this.attr("opacity", value);
		}
	});
	registerMethods("radius", { radius: function(x, y = x) {
		return (this._element || this).type === "radialGradient" ? this.attr("r", new SVGNumber(x)) : this.rx(x).ry(y);
	} });
	registerMethods("Path", {
		length: function() {
			return this.node.getTotalLength();
		},
		pointAt: function(length) {
			return new Point(this.node.getPointAtLength(length));
		}
	});
	registerMethods(["Element", "Runner"], { font: function(a, v) {
		if (typeof a === "object") {
			for (v in a) this.font(v, a[v]);
			return this;
		}
		return a === "leading" ? this.leading(v) : a === "anchor" ? this.attr("text-anchor", v) : a === "size" || a === "family" || a === "weight" || a === "stretch" || a === "variant" || a === "style" ? this.attr("font-" + a, v) : this.attr(a, v);
	} });
	registerMethods("Element", [
		"click",
		"dblclick",
		"mousedown",
		"mouseup",
		"mouseover",
		"mouseout",
		"mousemove",
		"mouseenter",
		"mouseleave",
		"touchstart",
		"touchmove",
		"touchleave",
		"touchend",
		"touchcancel",
		"contextmenu",
		"wheel",
		"pointerdown",
		"pointermove",
		"pointerup",
		"pointerleave",
		"pointercancel"
	].reduce(function(last, event) {
		const fn = function(f) {
			if (f === null) this.off(event);
			else this.on(event, f);
			return this;
		};
		last[event] = fn;
		return last;
	}, {}));

	//#endregion
	//#region src/modules/optional/transform.js
	function untransform() {
		return this.attr("transform", null);
	}
	function matrixify() {
		return (this.attr("transform") || "").split(transforms).slice(0, -1).map(function(str) {
			const kv = str.trim().split("(");
			return [kv[0].trim(), kv[1].split(delimiter).map(function(str) {
				return parseFloat(str);
			})];
		}).reverse().reduce(function(matrix, transform) {
			if (transform[0] === "matrix") return matrix.lmultiply(Matrix.fromArray(transform[1]));
			return matrix[transform[0]].apply(matrix, transform[1]);
		}, new Matrix());
	}
	function toParent(parent, i) {
		if (this === parent) return this;
		if (isDescriptive(this.node)) return this.addTo(parent, i);
		const ctm = this.screenCTM();
		const pCtm = parent.screenCTM().inverse();
		this.addTo(parent, i).untransform().transform(pCtm.multiply(ctm));
		return this;
	}
	function toRoot(i) {
		return this.toParent(this.root(), i);
	}
	function transform(o, relative) {
		if (o == null || typeof o === "string") {
			const decomposed = new Matrix(this).decompose();
			return o == null ? decomposed : decomposed[o];
		}
		if (!Matrix.isMatrixLike(o)) o = {
			...o,
			origin: getOrigin(o, this)
		};
		const result = new Matrix(relative === true ? this : relative || false).transform(o);
		return this.attr("transform", result);
	}
	registerMethods("Element", {
		untransform,
		matrixify,
		toParent,
		toRoot,
		transform
	});

	//#endregion
	//#region src/elements/Container.js
	var Container = class Container extends Element {
		flatten() {
			this.each(function() {
				if (this instanceof Container) return this.flatten().ungroup();
			});
			return this;
		}
		ungroup(parent = this.parent(), index = parent.index(this)) {
			index = index === -1 ? parent.children().length : index;
			this.each(function(i, children) {
				return children[children.length - i - 1].toParent(parent, index);
			});
			return this.remove();
		}
	};
	register$1(Container, "Container");

	//#endregion
	//#region src/elements/Defs.js
	var Defs = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("defs", node), attrs);
		}
		flatten() {
			return this;
		}
		ungroup() {
			return this;
		}
	};
	register$1(Defs, "Defs");

	//#endregion
	//#region src/elements/Shape.js
	var Shape = class extends Element {};
	register$1(Shape, "Shape");

	//#endregion
	//#region src/modules/core/circled.js
	var circled_exports = /* @__PURE__ */ __exportAll({
		cx: () => cx$1,
		cy: () => cy$1,
		height: () => height$2,
		rx: () => rx,
		ry: () => ry,
		width: () => width$2,
		x: () => x$3,
		y: () => y$3
	});
	function rx(rx) {
		return this.attr("rx", rx);
	}
	function ry(ry) {
		return this.attr("ry", ry);
	}
	function x$3(x) {
		return x == null ? this.cx() - this.rx() : this.cx(x + this.rx());
	}
	function y$3(y) {
		return y == null ? this.cy() - this.ry() : this.cy(y + this.ry());
	}
	function cx$1(x) {
		return this.attr("cx", x);
	}
	function cy$1(y) {
		return this.attr("cy", y);
	}
	function width$2(width) {
		return width == null ? this.rx() * 2 : this.rx(new SVGNumber(width).divide(2));
	}
	function height$2(height) {
		return height == null ? this.ry() * 2 : this.ry(new SVGNumber(height).divide(2));
	}

	//#endregion
	//#region src/elements/Ellipse.js
	var Ellipse = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("ellipse", node), attrs);
		}
		size(width, height) {
			const p = proportionalSize(this, width, height);
			return this.rx(new SVGNumber(p.width).divide(2)).ry(new SVGNumber(p.height).divide(2));
		}
	};
	extend(Ellipse, circled_exports);
	registerMethods("Container", { ellipse: wrapWithAttrCheck(function(width = 0, height = width) {
		return this.put(new Ellipse()).size(width, height).move(0, 0);
	}) });
	register$1(Ellipse, "Ellipse");

	//#endregion
	//#region src/elements/Fragment.js
	var Fragment = class extends Dom {
		constructor(node = globals.document.createDocumentFragment()) {
			super(node);
		}
		xml(xmlOrFn, outerXML, ns) {
			if (typeof xmlOrFn === "boolean") {
				ns = outerXML;
				outerXML = xmlOrFn;
				xmlOrFn = null;
			}
			if (xmlOrFn == null || typeof xmlOrFn === "function") {
				const wrapper = new Dom(create("wrapper", ns));
				wrapper.add(this.node.cloneNode(true));
				return wrapper.xml(false, ns);
			}
			return super.xml(xmlOrFn, false, ns);
		}
	};
	register$1(Fragment, "Fragment");

	//#endregion
	//#region src/modules/core/gradiented.js
	var gradiented_exports = /* @__PURE__ */ __exportAll({
		from: () => from,
		to: () => to
	});
	function from(x, y) {
		return (this._element || this).type === "radialGradient" ? this.attr({
			fx: new SVGNumber(x),
			fy: new SVGNumber(y)
		}) : this.attr({
			x1: new SVGNumber(x),
			y1: new SVGNumber(y)
		});
	}
	function to(x, y) {
		return (this._element || this).type === "radialGradient" ? this.attr({
			cx: new SVGNumber(x),
			cy: new SVGNumber(y)
		}) : this.attr({
			x2: new SVGNumber(x),
			y2: new SVGNumber(y)
		});
	}

	//#endregion
	//#region src/elements/Gradient.js
	var Gradient = class extends Container {
		constructor(type, attrs) {
			super(nodeOrNew(type + "Gradient", typeof type === "string" ? null : type), attrs);
		}
		attr(a, b, c) {
			if (a === "transform") a = "gradientTransform";
			return super.attr(a, b, c);
		}
		bbox() {
			return new Box();
		}
		targets() {
			return findReferences(this.node, "fill");
		}
		toString() {
			return this.url();
		}
		update(block) {
			this.clear();
			if (typeof block === "function") block.call(this, this);
			return this;
		}
		url() {
			return "url(#" + this.id() + ")";
		}
	};
	extend(Gradient, gradiented_exports);
	registerMethods({
		Container: { gradient(...args) {
			return this.defs().gradient(...args);
		} },
		Defs: { gradient: wrapWithAttrCheck(function(type, block) {
			return this.put(new Gradient(type)).update(block);
		}) }
	});
	register$1(Gradient, "Gradient");

	//#endregion
	//#region src/elements/Pattern.js
	var Pattern = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("pattern", node), attrs);
		}
		attr(a, b, c) {
			if (a === "transform") a = "patternTransform";
			return super.attr(a, b, c);
		}
		bbox() {
			return new Box();
		}
		targets() {
			return findReferences(this.node, "fill");
		}
		toString() {
			return this.url();
		}
		update(block) {
			this.clear();
			if (typeof block === "function") block.call(this, this);
			return this;
		}
		url() {
			return "url(#" + this.id() + ")";
		}
	};
	registerMethods({
		Container: { pattern(...args) {
			return this.defs().pattern(...args);
		} },
		Defs: { pattern: wrapWithAttrCheck(function(width, height, block) {
			return this.put(new Pattern()).update(block).attr({
				x: 0,
				y: 0,
				width,
				height,
				patternUnits: "userSpaceOnUse"
			});
		}) }
	});
	register$1(Pattern, "Pattern");

	//#endregion
	//#region src/elements/Image.js
	var Image = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("image", node), attrs);
		}
		load(url, callback) {
			if (!url) return this;
			const img = new globals.window.Image();
			on$1(img, "load", function(e) {
				const p = this.parent(Pattern);
				if (this.width() === 0 && this.height() === 0) this.size(img.width, img.height);
				if (p instanceof Pattern) {
					if (p.width() === 0 && p.height() === 0) p.size(this.width(), this.height());
				}
				if (typeof callback === "function") callback.call(this, e);
			}, this);
			on$1(img, "load error", function() {
				off(img);
			});
			return this.attr("href", img.src = url, xlink);
		}
	};
	registerAttrHook(function(attr, val, _this) {
		if (attr === "fill" || attr === "stroke") {
			if (isImage.test(val)) val = _this.root().defs().image(val);
		}
		if (val instanceof Image) val = _this.root().defs().pattern(0, 0, (pattern) => {
			pattern.add(val);
		});
		return val;
	});
	registerMethods({ Container: { image: wrapWithAttrCheck(function(source, callback) {
		return this.put(new Image()).size(0, 0).load(source, callback);
	}) } });
	register$1(Image, "Image");

	//#endregion
	//#region src/types/PointArray.js
	var PointArray = class extends SVGArray {
		bbox() {
			let maxX = -Infinity;
			let maxY = -Infinity;
			let minX = Infinity;
			let minY = Infinity;
			this.forEach(function(el) {
				maxX = Math.max(el[0], maxX);
				maxY = Math.max(el[1], maxY);
				minX = Math.min(el[0], minX);
				minY = Math.min(el[1], minY);
			});
			return new Box(minX, minY, maxX - minX, maxY - minY);
		}
		move(x, y) {
			const box = this.bbox();
			x -= box.x;
			y -= box.y;
			if (!isNaN(x) && !isNaN(y)) for (let i = this.length - 1; i >= 0; i--) this[i] = [this[i][0] + x, this[i][1] + y];
			return this;
		}
		parse(array = [0, 0]) {
			const points = [];
			if (array instanceof Array) array = Array.prototype.concat.apply([], array);
			else array = array.trim().split(delimiter).map(parseFloat);
			if (array.length % 2 !== 0) array.pop();
			for (let i = 0, len = array.length; i < len; i = i + 2) points.push([array[i], array[i + 1]]);
			return points;
		}
		size(width, height) {
			let i;
			const box = this.bbox();
			for (i = this.length - 1; i >= 0; i--) {
				if (box.width) this[i][0] = (this[i][0] - box.x) * width / box.width + box.x;
				if (box.height) this[i][1] = (this[i][1] - box.y) * height / box.height + box.y;
			}
			return this;
		}
		toLine() {
			return {
				x1: this[0][0],
				y1: this[0][1],
				x2: this[1][0],
				y2: this[1][1]
			};
		}
		toString() {
			const array = [];
			for (let i = 0, il = this.length; i < il; i++) array.push(this[i].join(","));
			return array.join(" ");
		}
		transform(m) {
			return this.clone().transformO(m);
		}
		transformO(m) {
			if (!Matrix.isMatrixLike(m)) m = new Matrix(m);
			for (let i = this.length; i--;) {
				const [x, y] = this[i];
				this[i][0] = m.a * x + m.c * y + m.e;
				this[i][1] = m.b * x + m.d * y + m.f;
			}
			return this;
		}
	};

	//#endregion
	//#region src/modules/core/pointed.js
	var pointed_exports = /* @__PURE__ */ __exportAll({
		MorphArray: () => MorphArray,
		height: () => height$1,
		width: () => width$1,
		x: () => x$2,
		y: () => y$2
	});
	const MorphArray = PointArray;
	function x$2(x) {
		return x == null ? this.bbox().x : this.move(x, this.bbox().y);
	}
	function y$2(y) {
		return y == null ? this.bbox().y : this.move(this.bbox().x, y);
	}
	function width$1(width) {
		const b = this.bbox();
		return width == null ? b.width : this.size(width, b.height);
	}
	function height$1(height) {
		const b = this.bbox();
		return height == null ? b.height : this.size(b.width, height);
	}

	//#endregion
	//#region src/elements/Line.js
	var Line = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("line", node), attrs);
		}
		array() {
			return new PointArray([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
		}
		move(x, y) {
			return this.attr(this.array().move(x, y).toLine());
		}
		plot(x1, y1, x2, y2) {
			if (x1 == null) return this.array();
			else if (typeof y1 !== "undefined") x1 = {
				x1,
				y1,
				x2,
				y2
			};
			else x1 = new PointArray(x1).toLine();
			return this.attr(x1);
		}
		size(width, height) {
			const p = proportionalSize(this, width, height);
			return this.attr(this.array().size(p.width, p.height).toLine());
		}
	};
	extend(Line, pointed_exports);
	registerMethods({ Container: { line: wrapWithAttrCheck(function(...args) {
		return Line.prototype.plot.apply(this.put(new Line()), args[0] != null ? args : [
			0,
			0,
			0,
			0
		]);
	}) } });
	register$1(Line, "Line");

	//#endregion
	//#region src/elements/Marker.js
	var Marker = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("marker", node), attrs);
		}
		height(height) {
			return this.attr("markerHeight", height);
		}
		orient(orient) {
			return this.attr("orient", orient);
		}
		ref(x, y) {
			return this.attr("refX", x).attr("refY", y);
		}
		toString() {
			return "url(#" + this.id() + ")";
		}
		update(block) {
			this.clear();
			if (typeof block === "function") block.call(this, this);
			return this;
		}
		width(width) {
			return this.attr("markerWidth", width);
		}
	};
	registerMethods({
		Container: { marker(...args) {
			return this.defs().marker(...args);
		} },
		Defs: { marker: wrapWithAttrCheck(function(width, height, block) {
			return this.put(new Marker()).size(width, height).ref(width / 2, height / 2).viewbox(0, 0, width, height).attr("orient", "auto").update(block);
		}) },
		marker: { marker(marker, width, height, block) {
			let attr = ["marker"];
			if (marker !== "all") attr.push(marker);
			attr = attr.join("-");
			marker = arguments[1] instanceof Marker ? arguments[1] : this.defs().marker(width, height, block);
			return this.attr(attr, marker);
		} }
	});
	register$1(Marker, "Marker");

	//#endregion
	//#region src/animation/Controller.js
	/***
	Base Class
	==========
	The base stepper class that will be
	***/
	function makeSetterGetter(k, f) {
		return function(v) {
			if (v == null) return this[k];
			this[k] = v;
			if (f) f.call(this);
			return this;
		};
	}
	const easing = {
		"-": function(pos) {
			return pos;
		},
		"<>": function(pos) {
			return -Math.cos(pos * Math.PI) / 2 + .5;
		},
		">": function(pos) {
			return Math.sin(pos * Math.PI / 2);
		},
		"<": function(pos) {
			return -Math.cos(pos * Math.PI / 2) + 1;
		},
		bezier: function(x1, y1, x2, y2) {
			return function(t) {
				if (t < 0) if (x1 > 0) return y1 / x1 * t;
				else if (x2 > 0) return y2 / x2 * t;
				else return 0;
				else if (t > 1) if (x2 < 1) return (1 - y2) / (1 - x2) * t + (y2 - x2) / (1 - x2);
				else if (x1 < 1) return (1 - y1) / (1 - x1) * t + (y1 - x1) / (1 - x1);
				else return 1;
				else return 3 * t * (1 - t) ** 2 * y1 + 3 * t ** 2 * (1 - t) * y2 + t ** 3;
			};
		},
		steps: function(steps, stepPosition = "end") {
			stepPosition = stepPosition.split("-").reverse()[0];
			let jumps = steps;
			if (stepPosition === "none") --jumps;
			else if (stepPosition === "both") ++jumps;
			return (t, beforeFlag = false) => {
				let step = Math.floor(t * steps);
				const jumping = t * step % 1 === 0;
				if (stepPosition === "start" || stepPosition === "both") ++step;
				if (beforeFlag && jumping) --step;
				if (t >= 0 && step < 0) step = 0;
				if (t <= 1 && step > jumps) step = jumps;
				return step / jumps;
			};
		}
	};
	var Stepper = class {
		done() {
			return false;
		}
	};
	/***
	Easing Functions
	================
	***/
	var Ease = class extends Stepper {
		constructor(fn = timeline.ease) {
			super();
			this.ease = easing[fn] || fn;
		}
		step(from, to, pos) {
			if (typeof from !== "number") return pos < 1 ? from : to;
			return from + (to - from) * this.ease(pos);
		}
	};
	/***
	Controller Types
	================
	***/
	var Controller = class extends Stepper {
		constructor(fn) {
			super();
			this.stepper = fn;
		}
		done(c) {
			return c.done;
		}
		step(current, target, dt, c) {
			return this.stepper(current, target, dt, c);
		}
	};
	function recalculate() {
		const duration = (this._duration || 500) / 1e3;
		const overshoot = this._overshoot || 0;
		const eps = 1e-10;
		const pi = Math.PI;
		const os = Math.log(overshoot / 100 + eps);
		const zeta = -os / Math.sqrt(pi * pi + os * os);
		const wn = 3.9 / (zeta * duration);
		this.d = 2 * zeta * wn;
		this.k = wn * wn;
	}
	var Spring = class extends Controller {
		constructor(duration = 500, overshoot = 0) {
			super();
			this.duration(duration).overshoot(overshoot);
		}
		step(current, target, dt, c) {
			if (typeof current === "string") return current;
			c.done = dt === Infinity;
			if (dt === Infinity) return target;
			if (dt === 0) return current;
			if (dt > 100) dt = 16;
			dt /= 1e3;
			const velocity = c.velocity || 0;
			const acceleration = -this.d * velocity - this.k * (current - target);
			const newPosition = current + velocity * dt + acceleration * dt * dt / 2;
			c.velocity = velocity + acceleration * dt;
			c.done = Math.abs(target - newPosition) + Math.abs(velocity) < .002;
			return c.done ? target : newPosition;
		}
	};
	extend(Spring, {
		duration: makeSetterGetter("_duration", recalculate),
		overshoot: makeSetterGetter("_overshoot", recalculate)
	});
	var PID = class extends Controller {
		constructor(p = .1, i = .01, d = 0, windup = 1e3) {
			super();
			this.p(p).i(i).d(d).windup(windup);
		}
		step(current, target, dt, c) {
			if (typeof current === "string") return current;
			c.done = dt === Infinity;
			if (dt === Infinity) return target;
			if (dt === 0) return current;
			const p = target - current;
			let i = (c.integral || 0) + p * dt;
			const d = (p - (c.error || 0)) / dt;
			const windup = this._windup;
			if (windup !== false) i = Math.max(-windup, Math.min(i, windup));
			c.error = p;
			c.integral = i;
			c.done = Math.abs(p) < .001;
			return c.done ? target : current + (this.P * p + this.I * i + this.D * d);
		}
	};
	extend(PID, {
		windup: makeSetterGetter("_windup"),
		p: makeSetterGetter("P"),
		i: makeSetterGetter("I"),
		d: makeSetterGetter("D")
	});

	//#endregion
	//#region src/utils/pathParser.js
	const segmentParameters = {
		M: 2,
		L: 2,
		H: 1,
		V: 1,
		C: 6,
		S: 4,
		Q: 4,
		T: 2,
		A: 7,
		Z: 0
	};
	const pathHandlers = {
		M: function(c, p, p0) {
			p.x = p0.x = c[0];
			p.y = p0.y = c[1];
			return [
				"M",
				p.x,
				p.y
			];
		},
		L: function(c, p) {
			p.x = c[0];
			p.y = c[1];
			return [
				"L",
				c[0],
				c[1]
			];
		},
		H: function(c, p) {
			p.x = c[0];
			return ["H", c[0]];
		},
		V: function(c, p) {
			p.y = c[0];
			return ["V", c[0]];
		},
		C: function(c, p) {
			p.x = c[4];
			p.y = c[5];
			return [
				"C",
				c[0],
				c[1],
				c[2],
				c[3],
				c[4],
				c[5]
			];
		},
		S: function(c, p) {
			p.x = c[2];
			p.y = c[3];
			return [
				"S",
				c[0],
				c[1],
				c[2],
				c[3]
			];
		},
		Q: function(c, p) {
			p.x = c[2];
			p.y = c[3];
			return [
				"Q",
				c[0],
				c[1],
				c[2],
				c[3]
			];
		},
		T: function(c, p) {
			p.x = c[0];
			p.y = c[1];
			return [
				"T",
				c[0],
				c[1]
			];
		},
		Z: function(c, p, p0) {
			p.x = p0.x;
			p.y = p0.y;
			return ["Z"];
		},
		A: function(c, p) {
			p.x = c[5];
			p.y = c[6];
			return [
				"A",
				c[0],
				c[1],
				c[2],
				c[3],
				c[4],
				c[5],
				c[6]
			];
		}
	};
	const mlhvqtcsaz = "mlhvqtcsaz".split("");
	for (let i = 0, il = mlhvqtcsaz.length; i < il; ++i) pathHandlers[mlhvqtcsaz[i]] = function(i) {
		return function(c, p, p0) {
			if (i === "H") c[0] = c[0] + p.x;
			else if (i === "V") c[0] = c[0] + p.y;
			else if (i === "A") {
				c[5] = c[5] + p.x;
				c[6] = c[6] + p.y;
			} else for (let j = 0, jl = c.length; j < jl; ++j) c[j] = c[j] + (j % 2 ? p.y : p.x);
			return pathHandlers[i](c, p, p0);
		};
	}(mlhvqtcsaz[i].toUpperCase());
	function makeAbsolut(parser) {
		return pathHandlers[parser.segment[0]](parser.segment.slice(1), parser.p, parser.p0);
	}
	function segmentComplete(parser) {
		return parser.segment.length && parser.segment.length - 1 === segmentParameters[parser.segment[0].toUpperCase()];
	}
	function startNewSegment(parser, token) {
		parser.inNumber && finalizeNumber(parser, false);
		const pathLetter = isPathLetter.test(token);
		if (pathLetter) parser.segment = [token];
		else {
			const lastCommand = parser.lastCommand;
			const small = lastCommand.toLowerCase();
			parser.segment = [small === "m" ? lastCommand === small ? "l" : "L" : lastCommand];
		}
		parser.inSegment = true;
		parser.lastCommand = parser.segment[0];
		return pathLetter;
	}
	function finalizeNumber(parser, inNumber) {
		if (!parser.inNumber) throw new Error("Parser Error");
		parser.number && parser.segment.push(parseFloat(parser.number));
		parser.inNumber = inNumber;
		parser.number = "";
		parser.pointSeen = false;
		parser.hasExponent = false;
		if (segmentComplete(parser)) finalizeSegment(parser);
	}
	function finalizeSegment(parser) {
		parser.inSegment = false;
		if (parser.absolute) parser.segment = makeAbsolut(parser);
		parser.segments.push(parser.segment);
	}
	function isArcFlag(parser) {
		if (!parser.segment.length) return false;
		const isArc = parser.segment[0].toUpperCase() === "A";
		const length = parser.segment.length;
		return isArc && (length === 4 || length === 5);
	}
	function isExponential(parser) {
		return parser.lastToken.toUpperCase() === "E";
	}
	const pathDelimiters = /* @__PURE__ */ new Set([
		" ",
		",",
		"	",
		"\n",
		"\r",
		"\f"
	]);
	function pathParser(d, toAbsolute = true) {
		let index = 0;
		let token = "";
		const parser = {
			segment: [],
			inNumber: false,
			number: "",
			lastToken: "",
			inSegment: false,
			segments: [],
			pointSeen: false,
			hasExponent: false,
			absolute: toAbsolute,
			p0: new Point(),
			p: new Point()
		};
		while (parser.lastToken = token, token = d.charAt(index++)) {
			if (!parser.inSegment) {
				if (startNewSegment(parser, token)) continue;
			}
			if (token === ".") {
				if (parser.pointSeen || parser.hasExponent) {
					finalizeNumber(parser, false);
					--index;
					continue;
				}
				parser.inNumber = true;
				parser.pointSeen = true;
				parser.number += token;
				continue;
			}
			if (!isNaN(parseInt(token))) {
				if (parser.number === "0" || isArcFlag(parser)) {
					parser.inNumber = true;
					parser.number = token;
					finalizeNumber(parser, true);
					continue;
				}
				parser.inNumber = true;
				parser.number += token;
				continue;
			}
			if (pathDelimiters.has(token)) {
				if (parser.inNumber) finalizeNumber(parser, false);
				continue;
			}
			if (token === "-" || token === "+") {
				if (parser.inNumber && !isExponential(parser)) {
					finalizeNumber(parser, false);
					--index;
					continue;
				}
				parser.number += token;
				parser.inNumber = true;
				continue;
			}
			if (token.toUpperCase() === "E") {
				parser.number += token;
				parser.hasExponent = true;
				continue;
			}
			if (isPathLetter.test(token)) {
				if (parser.inNumber) finalizeNumber(parser, false);
				else if (!segmentComplete(parser)) throw new Error("parser Error");
				else finalizeSegment(parser);
				--index;
			}
		}
		if (parser.inNumber) finalizeNumber(parser, false);
		if (parser.inSegment && segmentComplete(parser)) finalizeSegment(parser);
		return parser.segments;
	}

	//#endregion
	//#region src/types/PathArray.js
	function arrayToString(a) {
		let s = "";
		for (let i = 0, il = a.length; i < il; i++) {
			s += a[i][0];
			if (a[i][1] != null) {
				s += a[i][1];
				if (a[i][2] != null) {
					s += " ";
					s += a[i][2];
					if (a[i][3] != null) {
						s += " ";
						s += a[i][3];
						s += " ";
						s += a[i][4];
						if (a[i][5] != null) {
							s += " ";
							s += a[i][5];
							s += " ";
							s += a[i][6];
							if (a[i][7] != null) {
								s += " ";
								s += a[i][7];
							}
						}
					}
				}
			}
		}
		return s + " ";
	}
	var PathArray = class extends SVGArray {
		bbox() {
			parser$1().path.setAttribute("d", this.toString());
			return new Box(parser$1.nodes.path.getBBox());
		}
		move(x, y) {
			const box = this.bbox();
			x -= box.x;
			y -= box.y;
			if (!isNaN(x) && !isNaN(y)) for (let l, i = this.length - 1; i >= 0; i--) {
				l = this[i][0];
				if (l === "M" || l === "L" || l === "T") {
					this[i][1] += x;
					this[i][2] += y;
				} else if (l === "H") this[i][1] += x;
				else if (l === "V") this[i][1] += y;
				else if (l === "C" || l === "S" || l === "Q") {
					this[i][1] += x;
					this[i][2] += y;
					this[i][3] += x;
					this[i][4] += y;
					if (l === "C") {
						this[i][5] += x;
						this[i][6] += y;
					}
				} else if (l === "A") {
					this[i][6] += x;
					this[i][7] += y;
				}
			}
			return this;
		}
		parse(d = "M0 0") {
			if (Array.isArray(d)) d = Array.prototype.concat.apply([], d).toString();
			return pathParser(d);
		}
		size(width, height) {
			const box = this.bbox();
			let i, l;
			box.width = box.width === 0 ? 1 : box.width;
			box.height = box.height === 0 ? 1 : box.height;
			for (i = this.length - 1; i >= 0; i--) {
				l = this[i][0];
				if (l === "M" || l === "L" || l === "T") {
					this[i][1] = (this[i][1] - box.x) * width / box.width + box.x;
					this[i][2] = (this[i][2] - box.y) * height / box.height + box.y;
				} else if (l === "H") this[i][1] = (this[i][1] - box.x) * width / box.width + box.x;
				else if (l === "V") this[i][1] = (this[i][1] - box.y) * height / box.height + box.y;
				else if (l === "C" || l === "S" || l === "Q") {
					this[i][1] = (this[i][1] - box.x) * width / box.width + box.x;
					this[i][2] = (this[i][2] - box.y) * height / box.height + box.y;
					this[i][3] = (this[i][3] - box.x) * width / box.width + box.x;
					this[i][4] = (this[i][4] - box.y) * height / box.height + box.y;
					if (l === "C") {
						this[i][5] = (this[i][5] - box.x) * width / box.width + box.x;
						this[i][6] = (this[i][6] - box.y) * height / box.height + box.y;
					}
				} else if (l === "A") {
					this[i][1] = this[i][1] * width / box.width;
					this[i][2] = this[i][2] * height / box.height;
					this[i][6] = (this[i][6] - box.x) * width / box.width + box.x;
					this[i][7] = (this[i][7] - box.y) * height / box.height + box.y;
				}
			}
			return this;
		}
		toString() {
			return arrayToString(this);
		}
	};

	//#endregion
	//#region src/animation/Morphable.js
	const getClassForType = (value) => {
		const type = typeof value;
		if (type === "number") return SVGNumber;
		else if (type === "string") if (Color.isColor(value)) return Color;
		else if (delimiter.test(value)) return isPathLetter.test(value) ? PathArray : SVGArray;
		else if (numberAndUnit.test(value)) return SVGNumber;
		else return NonMorphable;
		else if (morphableTypes.indexOf(value.constructor) > -1) return value.constructor;
		else if (Array.isArray(value)) return SVGArray;
		else if (type === "object") return ObjectBag;
		else return NonMorphable;
	};
	var Morphable = class {
		constructor(stepper) {
			this._stepper = stepper || new Ease("-");
			this._from = null;
			this._to = null;
			this._type = null;
			this._context = null;
			this._morphObj = null;
		}
		at(pos) {
			return this._morphObj.morph(this._from, this._to, pos, this._stepper, this._context);
		}
		done() {
			return this._context.map(this._stepper.done).reduce(function(last, curr) {
				return last && curr;
			}, true);
		}
		from(val) {
			if (val == null) return this._from;
			this._from = this._set(val);
			return this;
		}
		stepper(stepper) {
			if (stepper == null) return this._stepper;
			this._stepper = stepper;
			return this;
		}
		to(val) {
			if (val == null) return this._to;
			this._to = this._set(val);
			return this;
		}
		type(type) {
			if (type == null) return this._type;
			this._type = type;
			return this;
		}
		_set(value) {
			if (!this._type) this.type(getClassForType(value));
			let result = new this._type(value);
			if (this._type === Color) result = this._to ? result[this._to[4]]() : this._from ? result[this._from[4]]() : result;
			if (this._type === ObjectBag) result = this._to ? result.align(this._to) : this._from ? result.align(this._from) : result;
			result = result.toConsumable();
			this._morphObj = this._morphObj || new this._type();
			this._context = this._context || Array.apply(null, Array(result.length)).map(Object).map(function(o) {
				o.done = true;
				return o;
			});
			return result;
		}
	};
	var NonMorphable = class {
		constructor(...args) {
			this.init(...args);
		}
		init(val) {
			val = Array.isArray(val) ? val[0] : val;
			this.value = val;
			return this;
		}
		toArray() {
			return [this.value];
		}
		valueOf() {
			return this.value;
		}
	};
	var TransformBag = class TransformBag {
		constructor(...args) {
			this.init(...args);
		}
		init(obj) {
			if (Array.isArray(obj)) obj = {
				scaleX: obj[0],
				scaleY: obj[1],
				shear: obj[2],
				rotate: obj[3],
				translateX: obj[4],
				translateY: obj[5],
				originX: obj[6],
				originY: obj[7]
			};
			Object.assign(this, TransformBag.defaults, obj);
			return this;
		}
		toArray() {
			const v = this;
			return [
				v.scaleX,
				v.scaleY,
				v.shear,
				v.rotate,
				v.translateX,
				v.translateY,
				v.originX,
				v.originY
			];
		}
	};
	TransformBag.defaults = {
		scaleX: 1,
		scaleY: 1,
		shear: 0,
		rotate: 0,
		translateX: 0,
		translateY: 0,
		originX: 0,
		originY: 0
	};
	const sortByKey = (a, b) => {
		return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
	};
	var ObjectBag = class {
		constructor(...args) {
			this.init(...args);
		}
		align(other) {
			const values = this.values;
			for (let i = 0, il = values.length; i < il; ++i) {
				if (values[i + 1] === other[i + 1]) {
					if (values[i + 1] === Color && other[i + 7] !== values[i + 7]) {
						const space = other[i + 7];
						const color = new Color(this.values.splice(i + 3, 5))[space]().toArray();
						this.values.splice(i + 3, 0, ...color);
					}
					i += values[i + 2] + 2;
					continue;
				}
				if (!other[i + 1]) return this;
				const defaultObject = new other[i + 1]().toArray();
				const toDelete = values[i + 2] + 3;
				values.splice(i, toDelete, other[i], other[i + 1], other[i + 2], ...defaultObject);
				i += values[i + 2] + 2;
			}
			return this;
		}
		init(objOrArr) {
			this.values = [];
			if (Array.isArray(objOrArr)) {
				this.values = objOrArr.slice();
				return;
			}
			objOrArr = objOrArr || {};
			const entries = [];
			for (const i in objOrArr) {
				const Type = getClassForType(objOrArr[i]);
				const val = new Type(objOrArr[i]).toArray();
				entries.push([
					i,
					Type,
					val.length,
					...val
				]);
			}
			entries.sort(sortByKey);
			this.values = entries.reduce((last, curr) => last.concat(curr), []);
			return this;
		}
		toArray() {
			return this.values;
		}
		valueOf() {
			const obj = {};
			const arr = this.values;
			while (arr.length) {
				const key = arr.shift();
				const Type = arr.shift();
				const num = arr.shift();
				obj[key] = new Type(arr.splice(0, num));
			}
			return obj;
		}
	};
	const morphableTypes = [
		NonMorphable,
		TransformBag,
		ObjectBag
	];
	function registerMorphableType(type = []) {
		morphableTypes.push(...[].concat(type));
	}
	function makeMorphable() {
		extend(morphableTypes, {
			to(val) {
				return new Morphable().type(this.constructor).from(this.toArray()).to(val);
			},
			fromArray(arr) {
				this.init(arr);
				return this;
			},
			toConsumable() {
				return this.toArray();
			},
			morph(from, to, pos, stepper, context) {
				const mapper = function(i, index) {
					return stepper.step(i, to[index], pos, context[index], context);
				};
				return this.fromArray(from.map(mapper));
			}
		});
	}

	//#endregion
	//#region src/elements/Path.js
	var Path = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("path", node), attrs);
		}
		array() {
			return this._array || (this._array = new PathArray(this.attr("d")));
		}
		clear() {
			delete this._array;
			return this;
		}
		height(height) {
			return height == null ? this.bbox().height : this.size(this.bbox().width, height);
		}
		move(x, y) {
			return this.attr("d", this.array().move(x, y));
		}
		plot(d) {
			return d == null ? this.array() : this.clear().attr("d", typeof d === "string" ? d : this._array = new PathArray(d));
		}
		size(width, height) {
			const p = proportionalSize(this, width, height);
			return this.attr("d", this.array().size(p.width, p.height));
		}
		width(width) {
			return width == null ? this.bbox().width : this.size(width, this.bbox().height);
		}
		x(x) {
			return x == null ? this.bbox().x : this.move(x, this.bbox().y);
		}
		y(y) {
			return y == null ? this.bbox().y : this.move(this.bbox().x, y);
		}
	};
	Path.prototype.MorphArray = PathArray;
	registerMethods({ Container: { path: wrapWithAttrCheck(function(d) {
		return this.put(new Path()).plot(d || new PathArray());
	}) } });
	register$1(Path, "Path");

	//#endregion
	//#region src/modules/core/poly.js
	var poly_exports = /* @__PURE__ */ __exportAll({
		array: () => array,
		clear: () => clear,
		move: () => move$2,
		plot: () => plot,
		size: () => size$1
	});
	function array() {
		return this._array || (this._array = new PointArray(this.attr("points")));
	}
	function clear() {
		delete this._array;
		return this;
	}
	function move$2(x, y) {
		return this.attr("points", this.array().move(x, y));
	}
	function plot(p) {
		return p == null ? this.array() : this.clear().attr("points", typeof p === "string" ? p : this._array = new PointArray(p));
	}
	function size$1(width, height) {
		const p = proportionalSize(this, width, height);
		return this.attr("points", this.array().size(p.width, p.height));
	}

	//#endregion
	//#region src/elements/Polygon.js
	var Polygon = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("polygon", node), attrs);
		}
	};
	registerMethods({ Container: { polygon: wrapWithAttrCheck(function(p) {
		return this.put(new Polygon()).plot(p || new PointArray());
	}) } });
	extend(Polygon, pointed_exports);
	extend(Polygon, poly_exports);
	register$1(Polygon, "Polygon");

	//#endregion
	//#region src/elements/Polyline.js
	var Polyline = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("polyline", node), attrs);
		}
	};
	registerMethods({ Container: { polyline: wrapWithAttrCheck(function(p) {
		return this.put(new Polyline()).plot(p || new PointArray());
	}) } });
	extend(Polyline, pointed_exports);
	extend(Polyline, poly_exports);
	register$1(Polyline, "Polyline");

	//#endregion
	//#region src/elements/Rect.js
	var Rect = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("rect", node), attrs);
		}
	};
	extend(Rect, {
		rx,
		ry
	});
	registerMethods({ Container: { rect: wrapWithAttrCheck(function(width, height) {
		return this.put(new Rect()).size(width, height);
	}) } });
	register$1(Rect, "Rect");

	//#endregion
	//#region src/animation/Queue.js
	var Queue = class {
		constructor() {
			this._first = null;
			this._last = null;
		}
		first() {
			return this._first && this._first.value;
		}
		last() {
			return this._last && this._last.value;
		}
		push(value) {
			const item = typeof value.next !== "undefined" ? value : {
				value,
				next: null,
				prev: null
			};
			if (this._last) {
				item.prev = this._last;
				this._last.next = item;
				this._last = item;
			} else {
				this._last = item;
				this._first = item;
			}
			return item;
		}
		remove(item) {
			if (item.prev) item.prev.next = item.next;
			if (item.next) item.next.prev = item.prev;
			if (item === this._last) this._last = item.prev;
			if (item === this._first) this._first = item.next;
			item.prev = null;
			item.next = null;
		}
		shift() {
			const remove = this._first;
			if (!remove) return null;
			this._first = remove.next;
			if (this._first) this._first.prev = null;
			this._last = this._first ? this._last : null;
			return remove.value;
		}
	};

	//#endregion
	//#region src/animation/Animator.js
	const Animator = {
		nextDraw: null,
		frames: new Queue(),
		timeouts: new Queue(),
		immediates: new Queue(),
		timer: () => globals.window.performance || globals.window.Date,
		frame(fn) {
			const node = Animator.frames.push({ run: fn });
			if (Animator.nextDraw === null) Animator.nextDraw = globals.window.requestAnimationFrame(Animator._draw);
			return node;
		},
		timeout(fn, delay) {
			delay = delay || 0;
			const time = Animator.timer().now() + delay;
			const node = Animator.timeouts.push({
				run: fn,
				time
			});
			if (Animator.nextDraw === null) Animator.nextDraw = globals.window.requestAnimationFrame(Animator._draw);
			return node;
		},
		immediate(fn) {
			const node = Animator.immediates.push(fn);
			if (Animator.nextDraw === null) Animator.nextDraw = globals.window.requestAnimationFrame(Animator._draw);
			return node;
		},
		cancelFrame(node) {
			node != null && Animator.frames.remove(node);
		},
		clearTimeout(node) {
			node != null && Animator.timeouts.remove(node);
		},
		cancelImmediate(node) {
			node != null && Animator.immediates.remove(node);
		},
		_draw(now) {
			try {
				let nextTimeout = null;
				const lastTimeout = Animator.timeouts.last();
				while (nextTimeout = Animator.timeouts.shift()) {
					if (now >= nextTimeout.time) nextTimeout.run();
					else Animator.timeouts.push(nextTimeout);
					if (nextTimeout === lastTimeout) break;
				}
				let nextFrame = null;
				const lastFrame = Animator.frames.last();
				while (nextFrame !== lastFrame && (nextFrame = Animator.frames.shift())) nextFrame.run(now);
				let nextImmediate = null;
				while (nextImmediate = Animator.immediates.shift()) nextImmediate();
			} finally {
				const pending = Animator.timeouts.first() || Animator.frames.first() || Animator.immediates.first();
				Animator.nextDraw = pending ? globals.window.requestAnimationFrame(Animator._draw) : null;
			}
		}
	};

	//#endregion
	//#region src/animation/Timeline.js
	const makeSchedule = function(runnerInfo) {
		const start = runnerInfo.start;
		const duration = runnerInfo.runner.duration();
		return {
			start,
			duration,
			end: start + duration,
			runner: runnerInfo.runner
		};
	};
	const defaultSource = function() {
		const w = globals.window;
		return (w.performance || w.Date).now();
	};
	var Timeline = class extends EventTarget {
		constructor(timeSource = defaultSource) {
			super();
			this._timeSource = timeSource;
			this.terminate();
		}
		active() {
			return !!this._nextFrame;
		}
		finish() {
			this._finishing = true;
			try {
				this.time(this.getEndTimeOfTimeline() + 1);
			} finally {
				this._finishing = false;
			}
			return this.pause();
		}
		getEndTime() {
			const lastRunnerInfo = this.getLastRunnerInfo();
			const lastDuration = lastRunnerInfo ? lastRunnerInfo.runner.duration() : 0;
			return (lastRunnerInfo ? lastRunnerInfo.start : this._time) + lastDuration;
		}
		getEndTimeOfTimeline() {
			const endTimes = this._runners.map((i) => i.start + i.runner.duration());
			return Math.max(0, ...endTimes);
		}
		getLastRunnerInfo() {
			return this.getRunnerInfoById(this._lastRunnerId);
		}
		getRunnerInfoById(id) {
			return this._runners[this._runnerIds.indexOf(id)] || null;
		}
		pause() {
			this._paused = true;
			return this._continue();
		}
		persist(dtOrForever) {
			if (dtOrForever == null) return this._persist;
			this._persist = dtOrForever;
			return this;
		}
		play() {
			this._paused = false;
			return this.updateTime()._continue();
		}
		reverse(yes) {
			const currentSpeed = this.speed();
			if (yes == null) return this.speed(-currentSpeed);
			const positive = Math.abs(currentSpeed);
			return this.speed(yes ? -positive : positive);
		}
		schedule(runner, delay, when) {
			if (runner == null) return this._runners.map(makeSchedule);
			let absoluteStartTime = 0;
			const endTime = this.getEndTime();
			delay = delay || 0;
			if (when == null || when === "last" || when === "after") absoluteStartTime = endTime;
			else if (when === "absolute" || when === "start") {
				absoluteStartTime = delay;
				delay = 0;
			} else if (when === "now") absoluteStartTime = this._time;
			else if (when === "relative") {
				const runnerInfo = this.getRunnerInfoById(runner.id);
				if (runnerInfo) {
					absoluteStartTime = runnerInfo.start + delay;
					delay = 0;
				}
			} else if (when === "with-last") {
				const lastRunnerInfo = this.getLastRunnerInfo();
				absoluteStartTime = lastRunnerInfo ? lastRunnerInfo.start : this._time;
			} else throw new Error("Invalid value for the \"when\" parameter");
			runner.unschedule();
			runner.timeline(this);
			runner._retired = false;
			const persist = runner.persist();
			const runnerInfo = {
				persist: persist === null ? this._persist : persist,
				start: absoluteStartTime + delay,
				runner
			};
			this._lastRunnerId = runner.id;
			runner._runnerInfo = runnerInfo;
			this._runners.push(runnerInfo);
			this._runners.sort((a, b) => a.start - b.start);
			this._runnerIds = this._runners.map((info) => info.runner.id);
			this.updateTime()._continue();
			return this;
		}
		seek(dt) {
			return this.time(this._time + dt);
		}
		source(fn) {
			if (fn == null) return this._timeSource;
			this._timeSource = fn;
			return this;
		}
		speed(speed) {
			if (speed == null) return this._speed;
			this._speed = speed;
			return this;
		}
		stop() {
			this.time(0);
			return this.pause();
		}
		time(time) {
			if (time == null) return this._time;
			this._time = time;
			return this._continue(true);
		}
		unschedule(runner) {
			const index = this._runnerIds.indexOf(runner.id);
			if (index < 0) return this;
			this._runners.splice(index, 1);
			this._runnerIds.splice(index, 1);
			runner.timeline(null);
			runner._runnerInfo = null;
			runner._retired = true;
			return this;
		}
		updateTime() {
			if (!this.active()) this._lastSourceTime = this._timeSource();
			return this;
		}
		_continue(immediateStep = false) {
			Animator.cancelFrame(this._nextFrame);
			this._nextFrame = null;
			if (immediateStep) return this._stepImmediate();
			if (this._paused) return this;
			this._nextFrame = Animator.frame(this._step);
			return this;
		}
		_stepFn(immediateStep = false) {
			const generation = this._generation;
			const time = this._timeSource();
			let dtSource = time - this._lastSourceTime;
			if (immediateStep) dtSource = 0;
			const dtTime = this._speed * dtSource + (this._time - this._lastStepTime);
			this._lastSourceTime = time;
			if (!immediateStep) {
				this._time += dtTime;
				this._time = this._time < 0 ? 0 : this._time;
			}
			this._lastStepTime = this._time;
			this.fire("time", this._time);
			const scheduled = this._runners.slice();
			for (let k = scheduled.length; k--;) {
				const runnerInfo = scheduled[k];
				if (runnerInfo.runner._runnerInfo !== runnerInfo) continue;
				const runner = runnerInfo.runner;
				if (this._time - runnerInfo.start < 0) runner.reset(true);
			}
			let runnersLeft = false;
			for (const runnerInfo of this._runners.slice()) {
				if (runnerInfo.runner._runnerInfo !== runnerInfo) continue;
				const runner = runnerInfo.runner;
				let dt = dtTime;
				const dtToStart = this._time - runnerInfo.start;
				if (dtToStart < 0) {
					runnersLeft = true;
					continue;
				} else if (dtToStart === 0) {
					runner.reset();
					runnersLeft = true;
					continue;
				} else if (dtToStart < dt) dt = dtToStart;
				if (!runner.active()) continue;
				const finished = (this._finishing && runner._isDeclarative ? runner.finish() : runner.step(dt)).done;
				if (runner._runnerInfo !== runnerInfo) continue;
				if (!finished) runnersLeft = true;
				else if (runnerInfo.persist !== true) {
					if (runner.duration() - runner.time() + this._time + runnerInfo.persist <= this._time) runner.unschedule();
				}
			}
			if (generation !== this._generation) return this;
			if (!runnersLeft) runnersLeft = this._runners.some(({ start, runner }) => start >= this._time || runner.active() && !runner.done);
			if (runnersLeft && !(this._speed < 0 && this._time === 0) || this._runnerIds.length && this._speed < 0 && this._time > 0) this._continue();
			else {
				this.pause();
				this.fire("finished");
			}
			return this;
		}
		terminate() {
			Animator.cancelFrame(this._nextFrame);
			this._generation = (this._generation || 0) + 1;
			this._startTime = 0;
			this._speed = 1;
			this._persist = 0;
			for (const { runner } of this._runners || []) {
				runner._retired = true;
				runner._runnerInfo = null;
			}
			this._nextFrame = null;
			this._paused = true;
			this._finishing = false;
			this._runners = [];
			this._runnerIds = [];
			this._lastRunnerId = -1;
			this._time = 0;
			this._lastSourceTime = 0;
			this._lastStepTime = 0;
			this._step = this._stepFn.bind(this, false);
			this._stepImmediate = this._stepFn.bind(this, true);
		}
	};
	registerMethods({ Element: { timeline: function(timeline) {
		if (timeline == null) {
			this._timeline = this._timeline || new Timeline();
			return this._timeline;
		} else {
			this._timeline = timeline;
			return this;
		}
	} } });

	//#endregion
	//#region src/animation/Runner.js
	var Runner = class Runner extends EventTarget {
		constructor(options) {
			super();
			this.id = Runner.id++;
			options = options == null ? timeline.duration : options;
			options = typeof options === "function" ? new Controller(options) : options;
			this._element = null;
			this._timeline = null;
			this._runnerInfo = null;
			this.done = false;
			this._queue = [];
			this._duration = typeof options === "number" && options;
			this._isDeclarative = options instanceof Controller;
			this._stepper = this._isDeclarative ? options : new Ease();
			this._history = {};
			this.enabled = true;
			this._time = 0;
			this._lastTime = 0;
			this._reseted = true;
			this.transforms = new Matrix();
			this._isAbsoluteTransform = false;
			this._hasTransform = false;
			this._transformInitialised = false;
			this._transformActive = false;
			this._retired = false;
			this._reverse = false;
			this._swing = false;
			this._wait = 0;
			this._times = 1;
			this._persist = this._isDeclarative ? true : null;
		}
		static sanitise(duration, delay, when) {
			let times = 1;
			let swing = false;
			let wait = 0;
			duration = duration ?? timeline.duration;
			delay = delay ?? timeline.delay;
			when = when || "last";
			if (typeof duration === "object" && !(duration instanceof Stepper)) {
				delay = duration.delay ?? delay;
				when = duration.when ?? when;
				swing = duration.swing || swing;
				times = duration.times ?? times;
				wait = duration.wait ?? wait;
				duration = duration.duration ?? timeline.duration;
			}
			return {
				duration,
				delay,
				swing,
				times,
				wait,
				when
			};
		}
		active(enabled) {
			if (enabled == null) return this.enabled;
			this.enabled = enabled;
			return this;
		}
		addTransform(transform) {
			this.transforms.lmultiplyO(transform);
			this._transformInitialised = true;
			this._transformActive = true;
			return this;
		}
		after(fn) {
			return this.on("finished", fn);
		}
		animate(duration, delay, when) {
			const o = Runner.sanitise(duration, delay, when);
			const runner = new Runner(o.duration);
			if (this._timeline) runner.timeline(this._timeline);
			if (this._element) runner.element(this._element);
			return runner.loop(o).schedule(o.delay, o.when);
		}
		clearTransform() {
			this.transforms = new Matrix();
			return this;
		}
		delay(delay) {
			return this.animate(0, delay);
		}
		duration() {
			return this._times * (this._wait + this._duration) - this._wait;
		}
		during(fn) {
			return this.queue(null, fn);
		}
		ease(fn) {
			this._stepper = new Ease(fn);
			return this;
		}
		element(element) {
			if (element == null) return this._element;
			this._element = element;
			element._prepareRunner();
			return this;
		}
		finish() {
			if (!this._isDeclarative) return this.time(this.duration());
			const time = this._time;
			this.step(Infinity);
			this._time = time;
			return this;
		}
		loop(times, swing, wait) {
			if (typeof times === "object") {
				swing = times.swing;
				wait = times.wait;
				times = times.times;
			}
			this._times = times || Infinity;
			this._swing = swing || false;
			this._wait = wait || 0;
			if (this._times === true) this._times = Infinity;
			return this;
		}
		loops(p) {
			const loopDuration = this._duration + this._wait;
			if (p == null) {
				const loopsDone = Math.floor(this._time / loopDuration);
				const position = (this._time - loopsDone * loopDuration) / this._duration;
				return Math.min(loopsDone + position, this._times);
			}
			const whole = Math.floor(p);
			const partial = p % 1;
			const time = loopDuration * whole + this._duration * partial;
			return this.time(time);
		}
		persist(dtOrForever) {
			if (dtOrForever == null) return this._persist;
			this._persist = dtOrForever;
			return this;
		}
		position(p) {
			const x = this._time;
			const d = this._duration;
			const w = this._wait;
			const t = this._times;
			const s = this._swing;
			const r = this._reverse;
			let position;
			if (p == null) {
				const f = function(x) {
					const swinging = s * Math.floor(x % (2 * (w + d)) / (w + d));
					const backwards = swinging && !r || !swinging && r;
					const uncliped = Math.pow(-1, backwards) * (x % (w + d)) / d + backwards;
					return Math.max(Math.min(uncliped, 1), 0);
				};
				const endTime = t * (w + d) - w;
				position = x <= 0 ? Math.round(f(1e-5)) : x < endTime ? f(x) : Math.round(f(endTime - 1e-5));
				return position;
			}
			const loopsDone = Math.floor(this.loops());
			const swingForward = s && loopsDone % 2 === 0;
			position = loopsDone + (swingForward && !r || r && swingForward ? p : 1 - p);
			return this.loops(position);
		}
		progress(p) {
			if (p == null) return Math.min(1, this._time / this.duration());
			return this.time(p * this.duration());
		}
		queue(initFn, runFn, retargetFn, isTransform) {
			if (this._isDeclarative) this.done = false;
			this._queue.push({
				initialiser: initFn || noop,
				runner: runFn || noop,
				retarget: retargetFn,
				isTransform,
				initialised: false,
				finished: false
			});
			this.timeline() && this.timeline()._continue();
			return this;
		}
		reset(deactivateTransform = false) {
			if (this._reseted) {
				const transformActive = !deactivateTransform && this._hasTransform && this.position() !== 0;
				if (transformActive && !this._transformInitialised) {
					this.step(0);
					this._reseted = true;
					return this;
				}
				if (transformActive !== this._transformActive) {
					this._transformActive = transformActive;
					this._element && this._element._addRunner(this);
				}
				return this;
			}
			if (!this._reseted) {
				this.time(0);
				this._reseted = true;
			}
			if (deactivateTransform && this._transformActive) {
				this._transformActive = false;
				this._element && this._element._addRunner(this);
			}
			return this;
		}
		reverse(reverse) {
			this._reverse = reverse == null ? !this._reverse : reverse;
			return this;
		}
		schedule(timeline, delay, when) {
			if (!(timeline instanceof Timeline)) {
				when = delay;
				delay = timeline;
				timeline = this.timeline();
			}
			if (!timeline) throw Error("Runner cannot be scheduled without timeline");
			timeline.schedule(this, delay, when);
			return this;
		}
		step(dt) {
			if (!this.enabled) return this;
			const wasDone = this.done;
			dt = dt == null ? 16 : dt;
			this._time += dt;
			const position = this.position();
			const running = this._lastPosition !== position && this._time >= 0;
			this._lastPosition = position;
			const duration = this.duration();
			const justStarted = this._lastTime <= 0 && this._time > 0;
			this._lastTime = this._time;
			if (justStarted) this.fire("start", this);
			const declarative = this._isDeclarative;
			this.done = !declarative && this._time >= duration;
			this._reseted = false;
			const transformActive = this._hasTransform && (this._time > 0 || position !== 0);
			this._transformActive = transformActive;
			let converged = false;
			if (running || declarative) {
				this._initialise(running);
				this.transforms = new Matrix();
				converged = this._run(declarative ? dt : position);
				this._transformActive = transformActive;
				this.fire("step", this);
			}
			this.done = this.done || converged && declarative;
			if (this.done && !wasDone) this.fire("finished", this);
			return this;
		}
		time(time) {
			if (time == null) return this._time;
			const dt = time - this._time;
			this.step(dt);
			return this;
		}
		timeline(timeline) {
			if (typeof timeline === "undefined") return this._timeline;
			this._timeline = timeline;
			return this;
		}
		unschedule() {
			const timeline = this.timeline();
			timeline && timeline.unschedule(this);
			return this;
		}
		_initialise(running) {
			if (!running && !this._isDeclarative) return;
			for (let i = 0, len = this._queue.length; i < len; ++i) {
				const current = this._queue[i];
				const needsIt = this._isDeclarative || !current.initialised && running;
				running = !current.finished;
				if (needsIt && running) {
					current.initialiser.call(this);
					current.initialised = true;
				}
			}
		}
		_rememberMorpher(method, morpher) {
			this._history[method] = {
				morpher,
				caller: this._queue[this._queue.length - 1]
			};
			if (this._isDeclarative) {
				const timeline = this.timeline();
				timeline && timeline.play();
			}
		}
		_run(positionOrDt) {
			let allfinished = true;
			for (let i = 0, len = this._queue.length; i < len; ++i) {
				const current = this._queue[i];
				if (this._isDeclarative && current.finished && !current.isTransform) continue;
				const converged = current.runner.call(this, positionOrDt);
				current.finished = current.finished || converged === true;
				allfinished = allfinished && current.finished;
			}
			return allfinished;
		}
		_tryRetarget(method, target, extra) {
			if (this._history[method]) {
				if (!this._history[method].caller.initialised) {
					const index = this._queue.indexOf(this._history[method].caller);
					this._queue.splice(index, 1);
					return false;
				}
				if (this._history[method].caller.retarget) this._history[method].caller.retarget.call(this, target, extra);
				else this._history[method].morpher.to(target);
				this._history[method].caller.finished = false;
				if (this._isDeclarative) this.done = false;
				const timeline = this.timeline();
				timeline && timeline.play();
				return true;
			}
			return false;
		}
	};
	Runner.id = 0;
	var FakeRunner = class {
		constructor(transforms = new Matrix(), id = -1, done = true, isAbsoluteTransform = false) {
			this.transforms = transforms;
			this.id = id;
			this.done = done;
			this._isAbsoluteTransform = isAbsoluteTransform;
			this._transformActive = true;
			this._retired = true;
		}
	};
	extend([Runner, FakeRunner], { mergeWith(runner) {
		return new FakeRunner(this._isAbsoluteTransform ? this.transforms : runner.transforms.lmultiply(this.transforms), runner.id, true, runner._isAbsoluteTransform || this._isAbsoluteTransform);
	} });
	const lmultiply = (last, curr) => last.lmultiplyO(curr);
	const getRunnerTransform = (runner) => runner.transforms;
	const isActiveTransform = (runner) => runner._transformActive;
	function activeTransformRunners(runners) {
		const activeRunners = runners.filter(isActiveTransform);
		let firstRunner = 0;
		for (let i = 0; i < activeRunners.length; ++i) if (activeRunners[i]._isAbsoluteTransform) firstRunner = i;
		return activeRunners.slice(firstRunner);
	}
	function mergeTransforms() {
		const netTransform = activeTransformRunners(this._transformationRunners.runners).map(getRunnerTransform).reduce(lmultiply, new Matrix());
		this.transform(netTransform);
		this._transformationRunners.merge();
		if (this._transformationRunners.length() === 1) this._frameId = null;
	}
	var RunnerArray = class {
		constructor() {
			this.runners = [];
		}
		add(runner) {
			var _context;
			if ((0, import_includes.default)(_context = this.runners).call(_context, runner)) return;
			this.runners.push(runner);
			return this;
		}
		edit(id, newRunner) {
			const index = this.runners.findIndex((runner) => runner.id === id);
			if (index >= 0) this.runners.splice(index, 1, newRunner);
			return this;
		}
		getByID(id) {
			return this.runners.find((runner) => runner.id === id);
		}
		length() {
			return this.runners.length;
		}
		merge() {
			let lastRunner = null;
			for (let i = 0; i < this.runners.length; ++i) {
				const runner = this.runners[i];
				if (lastRunner && runner.done && lastRunner.done && runner._retired && lastRunner._retired) {
					this.remove(runner.id);
					const newRunner = runner.mergeWith(lastRunner);
					this.edit(lastRunner.id, newRunner);
					lastRunner = newRunner;
					--i;
				} else lastRunner = runner;
			}
			return this;
		}
		remove(id) {
			const index = this.runners.findIndex((runner) => runner.id === id);
			if (index >= 0) this.runners.splice(index, 1);
			return this;
		}
	};
	registerMethods({ Element: {
		animate(duration, delay, when) {
			const o = Runner.sanitise(duration, delay, when);
			const timeline = this.timeline();
			return new Runner(o.duration).loop(o).element(this).timeline(timeline.play()).schedule(o.delay, o.when);
		},
		delay(by, when) {
			return this.animate(0, by, when);
		},
		_currentTransform(current) {
			const runners = this._transformationRunners.runners;
			const currentIndex = runners.indexOf(current);
			return activeTransformRunners(runners.slice(0, currentIndex + 1)).map(getRunnerTransform).reduce(lmultiply, new Matrix());
		},
		_addRunner(runner) {
			if (this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1) this._transformationRunners.runners[0].transforms = new Matrix(this);
			this._transformationRunners.add(runner);
			Animator.cancelImmediate(this._frameId);
			this._frameId = Animator.immediate(mergeTransforms.bind(this));
		},
		_prepareRunner() {
			if (this._frameId == null) this._transformationRunners = new RunnerArray().add(new FakeRunner(new Matrix(this)));
		}
	} });
	const difference = (a, b) => a.filter((x) => !(0, import_includes.default)(b).call(b, x));
	extend(Runner, {
		attr(a, v) {
			return this.styleAttr("attr", a, v);
		},
		css(s, v) {
			return this.styleAttr("css", s, v);
		},
		styleAttr(type, nameOrAttrs, val) {
			if (typeof nameOrAttrs === "string") return this.styleAttr(type, { [nameOrAttrs]: val });
			const attrs = nameOrAttrs;
			const history = this._history[type];
			if (history && !history.caller.initialised && history.caller.retarget) {
				history.caller.retarget.call(this, attrs);
				return this;
			}
			if (this._tryRetarget(type, attrs)) return this;
			let morpher = new Morphable(this._stepper).to(attrs);
			let keys = Object.keys(attrs);
			this.queue(function() {
				morpher = morpher.from(this.element()[type](keys));
			}, function(pos) {
				this.element()[type](morpher.at(pos).valueOf());
				return morpher.done();
			}, function(newToAttrs) {
				const differences = difference(Object.keys(newToAttrs), keys);
				if (differences.length && morpher.from() != null) {
					const addedFromAttrs = this.element()[type](differences);
					const oldFromAttrs = new ObjectBag(morpher.from()).valueOf();
					Object.assign(oldFromAttrs, addedFromAttrs);
					morpher.from(oldFromAttrs);
				}
				const mergedToAttrs = new ObjectBag(morpher.to()).valueOf();
				Object.assign(mergedToAttrs, newToAttrs);
				morpher.to(mergedToAttrs);
				keys = Object.keys(mergedToAttrs);
			});
			this._rememberMorpher(type, morpher);
			return this;
		},
		zoom(level, point) {
			if (this._tryRetarget("zoom", level, point)) return this;
			let morpher = new Morphable(this._stepper).to(new SVGNumber(level));
			this.queue(function() {
				morpher = morpher.from(this.element().zoom());
			}, function(pos) {
				this.element().zoom(morpher.at(pos), point);
				return morpher.done();
			}, function(newLevel, newPoint) {
				point = newPoint;
				morpher.to(newLevel);
			});
			this._rememberMorpher("zoom", morpher);
			return this;
		},
		/**
		** absolute transformations
		**/
		transform(transforms, relative, affine) {
			relative = transforms.relative || relative;
			this._hasTransform = true;
			this._isAbsoluteTransform = this._isAbsoluteTransform || !relative;
			if (this._isDeclarative && !relative && this._tryRetarget("transform", transforms)) return this;
			const isMatrix = Matrix.isMatrixLike(transforms);
			affine = transforms.affine != null ? transforms.affine : affine != null ? affine : !isMatrix;
			const morpher = new Morphable(this._stepper).type(affine ? TransformBag : Matrix);
			const matrixMorpher = affine ? new Morphable(this._stepper).type(Matrix) : morpher;
			let origin;
			let element;
			let current;
			let currentAngle;
			let startTransform;
			function setup() {
				element = element || this.element();
				origin = origin || getOrigin(transforms, element);
				startTransform = new Matrix(relative ? void 0 : element);
				element._addRunner(this);
			}
			function run(pos) {
				if (!relative) this.clearTransform();
				const { x, y } = new Point(origin).transform(element._currentTransform(this));
				const targetTransforms = {
					...transforms,
					origin: [x, y]
				};
				if (targetTransforms.relative === true) delete targetTransforms.relative;
				let target = new Matrix(targetTransforms);
				let start = this._isDeclarative && current ? current : startTransform;
				let activeMorpher = morpher;
				if (affine) {
					const targetParameters = target.decompose(x, y);
					const startParameters = start.decompose(x, y);
					if (!new TransformBag(targetParameters).toArray().concat(new TransformBag(startParameters).toArray()).every(Number.isFinite)) activeMorpher = matrixMorpher;
					else {
						target = targetParameters;
						start = startParameters;
						const rTarget = target.rotate;
						const rCurrent = start.rotate;
						const possibilities = [
							rTarget - 360,
							rTarget,
							rTarget + 360
						];
						const distances = possibilities.map((a) => Math.abs(a - rCurrent));
						const shortest = Math.min(...distances);
						const index = distances.indexOf(shortest);
						target.rotate = possibilities[index];
					}
				}
				if (relative && activeMorpher === morpher) {
					if (!isMatrix) target.rotate = transforms.rotate || 0;
					if (this._isDeclarative && currentAngle) start.rotate = currentAngle;
				}
				activeMorpher.from(start);
				activeMorpher.to(target);
				const affineParameters = activeMorpher.at(pos);
				currentAngle = affineParameters.rotate;
				current = new Matrix(affineParameters);
				this.addTransform(current);
				element._addRunner(this);
				return activeMorpher.done();
			}
			function retarget(newTransforms) {
				origin = getOrigin(newTransforms, element);
				transforms = { ...newTransforms };
			}
			this.queue(setup, run, retarget, true);
			this._isDeclarative && this._rememberMorpher("transform", morpher);
			return this;
		},
		x(x) {
			return this._queueNumber("x", x);
		},
		y(y) {
			return this._queueNumber("y", y);
		},
		ax(x) {
			return this._queueNumber("ax", x);
		},
		ay(y) {
			return this._queueNumber("ay", y);
		},
		dx(x = 0) {
			return this._queueNumberDelta("x", x);
		},
		dy(y = 0) {
			return this._queueNumberDelta("y", y);
		},
		dmove(x, y) {
			return this.dx(x).dy(y);
		},
		_queueNumberDelta(method, to) {
			to = new SVGNumber(to);
			if (this._tryRetarget(method, to)) return this;
			const morpher = new Morphable(this._stepper).to(to);
			let from = null;
			this.queue(function() {
				from = this.element()[method]();
				morpher.from(from);
				morpher.to(from + to);
			}, function(pos) {
				this.element()[method](morpher.at(pos));
				return morpher.done();
			}, function(newTo) {
				morpher.to(from + new SVGNumber(newTo));
			});
			this._rememberMorpher(method, morpher);
			return this;
		},
		_queueObject(method, to) {
			if (this._tryRetarget(method, to)) return this;
			const morpher = new Morphable(this._stepper).to(to);
			this.queue(function() {
				morpher.from(this.element()[method]());
			}, function(pos) {
				this.element()[method](morpher.at(pos));
				return morpher.done();
			});
			this._rememberMorpher(method, morpher);
			return this;
		},
		_queueNumber(method, value) {
			return this._queueObject(method, new SVGNumber(value));
		},
		cx(x) {
			return this._queueNumber("cx", x);
		},
		cy(y) {
			return this._queueNumber("cy", y);
		},
		move(x, y) {
			return this.x(x).y(y);
		},
		amove(x, y) {
			return this.ax(x).ay(y);
		},
		center(x, y) {
			return this.cx(x).cy(y);
		},
		size(width, height) {
			const size = proportionalSize(this._element, width, height);
			return this.width(size.width).height(size.height);
		},
		width(width) {
			return this._queueNumber("width", width);
		},
		height(height) {
			return this._queueNumber("height", height);
		},
		plot(a, b, c, d) {
			if (arguments.length === 4) return this.plot([
				a,
				b,
				c,
				d
			]);
			if (this._tryRetarget("plot", a)) return this;
			const morpher = new Morphable(this._stepper).type(this._element.MorphArray).to(a);
			this.queue(function() {
				morpher.from(this._element.array());
			}, function(pos) {
				this._element.plot(morpher.at(pos));
				return morpher.done();
			});
			this._rememberMorpher("plot", morpher);
			return this;
		},
		leading(value) {
			return this._queueNumber("leading", value);
		},
		viewbox(x, y, width, height) {
			return this._queueObject("viewbox", new Box(x, y, width, height));
		},
		update(o) {
			if (typeof o !== "object") return this.update({
				offset: arguments[0],
				color: arguments[1],
				opacity: arguments[2]
			});
			if (o.opacity != null) this.attr("stop-opacity", o.opacity);
			if (o.color != null) this.attr("stop-color", o.color);
			if (o.offset != null) this.attr("offset", o.offset);
			return this;
		}
	});
	extend(Runner, {
		rx,
		ry,
		from,
		to
	});
	register$1(Runner, "Runner");

	//#endregion
	//#region src/elements/Svg.js
	var Svg = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("svg", node), attrs);
			this.namespace();
		}
		defs() {
			if (!this.isRoot()) return this.root().defs();
			return adopt(this.node.querySelector("defs")) || this.put(new Defs());
		}
		isRoot() {
			return !this.node.parentNode || !(this.node.parentNode instanceof globals.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
		}
		namespace() {
			if (!this.isRoot()) return this.root().namespace();
			return this.attr({
				xmlns: svg,
				version: "1.1"
			}).attr("xmlns:xlink", xlink, xmlns);
		}
		removeNamespace() {
			return this.attr({
				xmlns: null,
				version: null
			}).attr("xmlns:xlink", null, xmlns).attr("xmlns:svgjs", null, xmlns);
		}
		root() {
			if (this.isRoot()) return this;
			return super.root();
		}
	};
	registerMethods({ Container: { nested: wrapWithAttrCheck(function() {
		return this.put(new Svg());
	}) } });
	register$1(Svg, "Svg", true);

	//#endregion
	//#region src/elements/Symbol.js
	var Symbol$1 = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("symbol", node), attrs);
		}
	};
	registerMethods({ Container: { symbol: wrapWithAttrCheck(function() {
		return this.put(new Symbol$1());
	}) } });
	register$1(Symbol$1, "Symbol");

	//#endregion
	//#region src/modules/core/textable.js
	var textable_exports = /* @__PURE__ */ __exportAll({
		amove: () => amove,
		ax: () => ax,
		ay: () => ay,
		build: () => build,
		center: () => center,
		cx: () => cx,
		cy: () => cy,
		length: () => length,
		move: () => move$1,
		plain: () => plain,
		x: () => x$1,
		y: () => y$1
	});
	function plain(text) {
		if (this._build === false) this.clear();
		this.node.appendChild(globals.document.createTextNode(text));
		return this;
	}
	function length() {
		return this.node.getComputedTextLength();
	}
	function x$1(x, box = this.bbox()) {
		if (x == null) return box.x;
		return this.attr("x", this.attr("x") + x - box.x);
	}
	function y$1(y, box = this.bbox()) {
		if (y == null) return box.y;
		return this.attr("y", this.attr("y") + y - box.y);
	}
	function move$1(x, y, box = this.bbox()) {
		return this.x(x, box).y(y, box);
	}
	function cx(x, box = this.bbox()) {
		if (x == null) return box.cx;
		return this.attr("x", this.attr("x") + x - box.cx);
	}
	function cy(y, box = this.bbox()) {
		if (y == null) return box.cy;
		return this.attr("y", this.attr("y") + y - box.cy);
	}
	function center(x, y, box = this.bbox()) {
		return this.cx(x, box).cy(y, box);
	}
	function ax(x) {
		return this.attr("x", x);
	}
	function ay(y) {
		return this.attr("y", y);
	}
	function amove(x, y) {
		return this.ax(x).ay(y);
	}
	function build(build) {
		this._build = !!build;
		return this;
	}

	//#endregion
	//#region src/elements/Text.js
	var Text = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("text", node), attrs);
			this.dom.leading = this.dom.leading ?? new SVGNumber(1.3);
			this._rebuild = true;
			this._build = false;
		}
		leading(value) {
			if (value == null) return this.dom.leading;
			this.dom.leading = new SVGNumber(value);
			return this.rebuild();
		}
		rebuild(rebuild) {
			if (typeof rebuild === "boolean") this._rebuild = rebuild;
			if (this._rebuild) {
				const self = this;
				let blankLineOffset = 0;
				const leading = this.dom.leading;
				this.each(function(i) {
					if (isDescriptive(this.node)) return;
					const fontSize = globals.window.getComputedStyle(this.node).getPropertyValue("font-size");
					const dy = leading * new SVGNumber(fontSize);
					if (this.dom.newLined) {
						this.attr("x", self.attr("x"));
						if (this.text() === "\n") blankLineOffset += dy;
						else {
							this.attr("dy", i ? dy + blankLineOffset : 0);
							blankLineOffset = 0;
						}
					}
				});
				this.fire("rebuild");
			}
			return this;
		}
		setData(o) {
			this.dom = o;
			this.dom.leading = new SVGNumber(o.leading || 1.3);
			return this;
		}
		writeDataToDom() {
			return super.writeDataToDom({ leading: 1.3 });
		}
		text(text) {
			if (text === void 0) {
				const children = this.node.childNodes;
				let firstLine = 0;
				text = "";
				for (let i = 0, len = children.length; i < len; ++i) {
					if (children[i].nodeName === "textPath" || isDescriptive(children[i])) {
						if (i === 0) firstLine = i + 1;
						continue;
					}
					if (i !== firstLine && children[i].nodeType !== 3 && adopt(children[i]).dom.newLined === true) text += "\n";
					text += children[i].textContent;
				}
				return text;
			}
			this.clear().build(true);
			if (typeof text === "function") text.call(this, this);
			else {
				text = (text + "").split("\n");
				for (let j = 0, jl = text.length; j < jl; j++) this.newLine(text[j]);
			}
			return this.build(false).rebuild();
		}
	};
	extend(Text, textable_exports);
	registerMethods({ Container: {
		text: wrapWithAttrCheck(function(text = "") {
			return this.put(new Text()).text(text);
		}),
		plain: wrapWithAttrCheck(function(text = "") {
			return this.put(new Text()).plain(text);
		})
	} });
	register$1(Text, "Text");

	//#endregion
	//#region src/elements/Tspan.js
	var Tspan = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("tspan", node), attrs);
			this._build = false;
		}
		dx(dx) {
			return this.attr("dx", dx);
		}
		dy(dy) {
			return this.attr("dy", dy);
		}
		newLine() {
			this.dom.newLined = true;
			const text = this.parent();
			if (!(text instanceof Text)) return this;
			const i = text.index(this);
			const fontSize = globals.window.getComputedStyle(this.node).getPropertyValue("font-size");
			const dy = text.dom.leading * new SVGNumber(fontSize);
			return this.dy(i ? dy : 0).attr("x", text.x());
		}
		text(text) {
			if (text == null) return this.node.textContent + (this.dom.newLined ? "\n" : "");
			if (typeof text === "function") {
				this.clear().build(true);
				text.call(this, this);
				this.build(false);
			} else this.plain(text);
			return this;
		}
	};
	extend(Tspan, textable_exports);
	registerMethods({
		Tspan: { tspan: wrapWithAttrCheck(function(text = "") {
			const tspan = new Tspan();
			if (!this._build) this.clear();
			return this.put(tspan).text(text);
		}) },
		Text: { newLine: function(text = "") {
			return this.tspan(text).newLine();
		} }
	});
	register$1(Tspan, "Tspan");

	//#endregion
	//#region src/elements/Circle.js
	var Circle = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("circle", node), attrs);
		}
		radius(r) {
			return this.attr("r", r);
		}
		rx(rx) {
			return this.attr("r", rx);
		}
		ry(ry) {
			return this.rx(ry);
		}
		size(size) {
			return this.radius(new SVGNumber(size).divide(2));
		}
	};
	extend(Circle, {
		x: x$3,
		y: y$3,
		cx: cx$1,
		cy: cy$1,
		width: width$2,
		height: height$2
	});
	registerMethods({ Container: { circle: wrapWithAttrCheck(function(size = 0) {
		return this.put(new Circle()).size(size).move(0, 0);
	}) } });
	register$1(Circle, "Circle");

	//#endregion
	//#region src/elements/ClipPath.js
	var ClipPath = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("clipPath", node), attrs);
		}
		remove() {
			this.targets().forEach(function(el) {
				el.unclip();
			});
			return super.remove();
		}
		targets() {
			return findReferences(this.node, "clip-path");
		}
	};
	registerMethods({
		Container: { clip: wrapWithAttrCheck(function() {
			return this.defs().put(new ClipPath());
		}) },
		Element: {
			clipper() {
				return this.reference("clip-path");
			},
			clipWith(element) {
				const clipper = element instanceof ClipPath ? element : this.parent().clip().add(element);
				return this.attr("clip-path", "url(#" + clipper.id() + ")");
			},
			unclip() {
				return this.attr("clip-path", null);
			}
		}
	});
	register$1(ClipPath, "ClipPath");

	//#endregion
	//#region src/elements/ForeignObject.js
	var ForeignObject = class extends Element {
		constructor(node, attrs = node) {
			super(nodeOrNew("foreignObject", node), attrs);
		}
	};
	registerMethods({ Container: { foreignObject: wrapWithAttrCheck(function(width, height) {
		return this.put(new ForeignObject()).size(width, height);
	}) } });
	register$1(ForeignObject, "ForeignObject");

	//#endregion
	//#region src/modules/core/containerGeometry.js
	var containerGeometry_exports = /* @__PURE__ */ __exportAll({
		dmove: () => dmove,
		dx: () => dx,
		dy: () => dy,
		height: () => height,
		move: () => move,
		size: () => size,
		width: () => width,
		x: () => x,
		y: () => y
	});
	function dmove(dx, dy) {
		this.children().forEach((child) => {
			let bbox;
			try {
				bbox = child.node instanceof getWindow().SVGSVGElement ? new Box(child.attr([
					"x",
					"y",
					"width",
					"height"
				])) : child.bbox();
			} catch (e) {
				return;
			}
			const m = new Matrix(child);
			const matrix = m.translate(dx, dy).transform(m.inverse());
			const p = new Point(bbox.x, bbox.y).transform(matrix);
			child.dmove(p.x - bbox.x, p.y - bbox.y);
		});
		return this;
	}
	function dx(dx) {
		return this.dmove(dx, 0);
	}
	function dy(dy) {
		return this.dmove(0, dy);
	}
	function height(height, box = this.bbox()) {
		if (height == null) return box.height;
		return this.size(box.width, height, box);
	}
	function move(x = 0, y = 0, box = this.bbox()) {
		const dx = x - box.x;
		const dy = y - box.y;
		return this.dmove(dx, dy);
	}
	function size(width, height, box = this.bbox()) {
		const p = proportionalSize(this, width, height, box);
		const scaleX = p.width / box.width;
		const scaleY = p.height / box.height;
		this.children().forEach((child) => {
			const o = new Point(box).transform(new Matrix(child).inverse());
			child.scale(scaleX, scaleY, o.x, o.y);
		});
		return this;
	}
	function width(width, box = this.bbox()) {
		if (width == null) return box.width;
		return this.size(width, box.height, box);
	}
	function x(x, box = this.bbox()) {
		if (x == null) return box.x;
		return this.move(x, box.y, box);
	}
	function y(y, box = this.bbox()) {
		if (y == null) return box.y;
		return this.move(box.x, y, box);
	}

	//#endregion
	//#region src/elements/G.js
	var G = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("g", node), attrs);
		}
	};
	extend(G, containerGeometry_exports);
	registerMethods({ Container: { group: wrapWithAttrCheck(function() {
		return this.put(new G());
	}) } });
	register$1(G, "G");

	//#endregion
	//#region src/elements/A.js
	var A = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("a", node), attrs);
		}
		target(target) {
			return this.attr("target", target);
		}
		to(url) {
			return this.attr("href", url, xlink);
		}
	};
	extend(A, containerGeometry_exports);
	registerMethods({
		Container: { link: wrapWithAttrCheck(function(url) {
			return this.put(new A()).to(url);
		}) },
		Element: {
			unlink() {
				const link = this.linker();
				if (!link) return this;
				const parent = link.parent();
				if (!parent) return this.remove();
				const index = parent.index(link);
				parent.add(this, index);
				link.remove();
				return this;
			},
			linkTo(url) {
				let link = this.linker();
				if (!link) {
					link = new A();
					this.wrap(link);
				}
				if (typeof url === "function") url.call(link, link);
				else link.to(url);
				return this;
			},
			linker() {
				const link = this.parent();
				if (link && link.node.nodeName.toLowerCase() === "a") return link;
				return null;
			}
		}
	});
	register$1(A, "A");

	//#endregion
	//#region src/elements/Mask.js
	var Mask = class extends Container {
		constructor(node, attrs = node) {
			super(nodeOrNew("mask", node), attrs);
		}
		remove() {
			this.targets().forEach(function(el) {
				el.unmask();
			});
			return super.remove();
		}
		targets() {
			return findReferences(this.node, "mask");
		}
	};
	registerMethods({
		Container: { mask: wrapWithAttrCheck(function() {
			return this.defs().put(new Mask());
		}) },
		Element: {
			masker() {
				return this.reference("mask");
			},
			maskWith(element) {
				const masker = element instanceof Mask ? element : this.parent().mask().add(element);
				return this.attr("mask", "url(#" + masker.id() + ")");
			},
			unmask() {
				return this.attr("mask", null);
			}
		}
	});
	register$1(Mask, "Mask");

	//#endregion
	//#region src/elements/Stop.js
	var Stop = class extends Element {
		constructor(node, attrs = node) {
			super(nodeOrNew("stop", node), attrs);
		}
		update(o) {
			if (typeof o === "number" || o instanceof SVGNumber) o = {
				offset: arguments[0],
				color: arguments[1],
				opacity: arguments[2]
			};
			if (o.opacity != null) this.attr("stop-opacity", o.opacity);
			if (o.color != null) this.attr("stop-color", o.color);
			if (o.offset != null) this.attr("offset", new SVGNumber(o.offset));
			return this;
		}
	};
	registerMethods({ Gradient: { stop: function(offset, color, opacity) {
		return this.put(new Stop()).update(offset, color, opacity);
	} } });
	register$1(Stop, "Stop");

	//#endregion
	//#region src/elements/Style.js
	function cssRule(selector, rule) {
		if (!selector) return "";
		if (!rule) return selector;
		let ret = selector + "{";
		for (const i in rule) ret += unCamelCase(i) + ":" + rule[i] + ";";
		ret += "}";
		return ret;
	}
	var Style = class extends Element {
		constructor(node, attrs = node) {
			super(nodeOrNew("style", node), attrs);
		}
		addText(w = "") {
			this.node.textContent += w;
			return this;
		}
		font(name, src, params = {}) {
			return this.rule("@font-face", {
				fontFamily: name,
				src,
				...params
			});
		}
		rule(selector, obj) {
			return this.addText(cssRule(selector, obj));
		}
	};
	registerMethods("Dom", {
		style(selector, obj) {
			return this.put(new Style()).rule(selector, obj);
		},
		fontface(name, src, params) {
			return this.put(new Style()).font(name, src, params);
		}
	});
	register$1(Style, "Style");

	//#endregion
	//#region src/elements/TextPath.js
	var TextPath = class extends Text {
		constructor(node, attrs = node) {
			super(nodeOrNew("textPath", node), attrs);
		}
		array() {
			const track = this.track();
			return track ? track.array() : null;
		}
		plot(d) {
			const track = this.track();
			let pathArray = null;
			if (track) pathArray = track.plot(d);
			return d == null ? pathArray : this;
		}
		track() {
			return this.reference("href");
		}
	};
	registerMethods({
		Container: { textPath: wrapWithAttrCheck(function(text, path) {
			if (!(text instanceof Text)) text = this.text(text);
			return text.path(path);
		}) },
		Text: {
			path: wrapWithAttrCheck(function(track, importNodes = true) {
				const textPath = new TextPath();
				if (!(track instanceof Path)) track = this.defs().path(track);
				textPath.attr("href", "#" + track, xlink);
				let node;
				if (importNodes) while (node = this.node.firstChild) textPath.node.appendChild(node);
				return this.put(textPath);
			}),
			textPath() {
				return this.findOne("textPath");
			}
		},
		Path: {
			text: wrapWithAttrCheck(function(text) {
				if (!(text instanceof Text)) text = new Text().addTo(this.parent()).text(text);
				return text.path(this);
			}),
			targets() {
				return findReferences(this.node, "href", "textPath");
			}
		}
	});
	TextPath.prototype.MorphArray = PathArray;
	register$1(TextPath, "TextPath");

	//#endregion
	//#region src/elements/Use.js
	var Use = class extends Shape {
		constructor(node, attrs = node) {
			super(nodeOrNew("use", node), attrs);
		}
		use(element, file) {
			return this.attr("href", (file || "") + "#" + element, xlink);
		}
	};
	registerMethods({ Container: { use: wrapWithAttrCheck(function(element, file) {
		return this.put(new Use()).use(element, file);
	}) } });
	register$1(Use, "Use");

	//#endregion
	//#region src/main.js
	const SVG = makeInstance;
	extend([
		Svg,
		Symbol$1,
		Image,
		Pattern,
		Marker
	], getMethodsFor("viewbox"));
	extend([
		Line,
		Polyline,
		Polygon,
		Path
	], getMethodsFor("marker"));
	extend(Text, getMethodsFor("Text"));
	extend(Path, getMethodsFor("Path"));
	extend(Defs, getMethodsFor("Defs"));
	extend([Text, Tspan], getMethodsFor("Tspan"));
	extend([
		Rect,
		Ellipse,
		Gradient,
		Runner
	], getMethodsFor("radius"));
	extend(EventTarget, getMethodsFor("EventTarget"));
	extend(Dom, getMethodsFor("Dom"));
	extend(Element, getMethodsFor("Element"));
	extend(Shape, getMethodsFor("Shape"));
	extend([Container, Fragment], getMethodsFor("Container"));
	extend(Gradient, getMethodsFor("Gradient"));
	extend(Runner, getMethodsFor("Runner"));
	List.extend(getMethodNames());
	registerMorphableType([
		SVGNumber,
		Color,
		Box,
		Matrix,
		SVGArray,
		PointArray,
		PathArray,
		Point
	]);
	makeMorphable();

	var messages = {

		lastMessageTimestamp: 0,

		waitTime: 1000,

		init: false,
		
		messageDisplayed: false,

		messageTarget: document.querySelector('#messageTarget'),
		bigTarget: document.querySelector('#bigMessageInner'),

		messageTemplate: `
		<div class="block message +++HIGHLIGHT+++">
			<a class="closeMessage" href="#">&times;</a>
			<p>+++CONTENT+++</p>
		</div>
	`,

		showBigMessage: function(text) {
			this.bigTarget.innerHTML = text;
			this.bigTarget.classList.add('visible');
		},

		closeBigMessage: function() {

			this.bigTarget.classList.remove('visible');
		},


		newMessage: function(text, highlight = false) {

			if(!this.init) {
				this.closeHandler();
				this.init = true;
			}

			const _this = this;
			if(this.messageDisplayed) {
				
				console.log('previous message displaed');
				const now = Date.now();
				const dt = now - this.lastMessageTimestamp;

				if(dt < this.waitTime) {
					console.log('previous message still young, waiting');
					window.setTimeout(function() {
						console.log('showing after waiting');
						_this.showMessage(text);
					}, this.waitTime - dt);	
				} else {
					console.log('previous message old enough, showing new one immediately');
					this.showMessage(text, highlight);
				}
			
			} else {
				console.log('no message displayed, showing new one immediately');
				this.showMessage(text, highlight);
			}
		},

		closeHandler: function() {
			const _this = this;
			document.addEventListener('click', function(e) {
				if(e.target.classList && e.target.classList.contains('closeMessage')) {
					_this.closeMessage();
				}
			});
		},

		showMessage: function(text, highlight = false) {
			
			let html = this.messageTemplate.replace('+++CONTENT+++', text);
			html = html.replace('+++HIGHLIGHT+++', highlight ? 'highlight' : '');


			if(this.messageDisplayed) {
				document.querySelector('.block.message').style.opacity = 0;
				window.setTimeout(function() {
					this.messageTarget.innerHTML = html;
					window.setTimeout(function() {
						const t = document.querySelector('.block.message');
						if(t) {
							t.style.opacity = 1;
						}
					}, 1);
				}, 300);
			} else {
				this.messageTarget.innerHTML = html;
				window.setTimeout(function() {
					document.querySelector('.block.message').style.opacity = 1;
				}, 1);
			}

			this.messageDisplayed = true;
			this.lastMessageTimestamp = Date.now();

		},

		closeMessage: function() {

			const _this = this;
			document.querySelector('.block.message').style.opacity = 0;
			window.setTimeout(function() {
				_this.messageTarget.innerHTML = '';
				_this.messageDisplayed = false;
			}, 300);

		}

	};

	extend(Element, {

		wobble: function() {
			var spaceScale = 5;
			var tick = 500;

			var _this = this;

			this.wobbleDaemon = window.setInterval(move,tick);
			
			function move() {
				
				if(ToneExports.Transport.state == 'started') {
					var x = spaceScale * (Math.random() - 0.5);
					var y = spaceScale * (Math.random() - 0.5);

					var s = "translate("+x+"px,"+y+"px)";

					_this.node.style.transform = s;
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


	var interaction = {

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

				if(_this.piece.global.ai) ; else {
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
				this.piece.shapes[killShapeKey].group.removeWobble().attr('data-hash','dying').animate().attr({'opacity': 0}).after(function(sit) { this._element.remove(); });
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



	};

	const animQueue = {};

	function loopHandler(d, ticks, piece, scales) {

		const parts = piece.parts;
		const layers = piece.layers;
		const shapes = piece.shapes;

		return new ToneExports.Loop((time) => {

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

					ToneExports.Draw.schedule(() => {
						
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

	var ws = {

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
			};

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
	  		};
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
		  		};

		  		console.log('PAYLOAD', payload, mode);

		  		this.send(payload, mode);
			}
			
		},

		sendDelete: function(hash) {
			
			
			// back-end has requested shape data
	  		const payload = {
	  			id: hash
	  		};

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


	};

	/* Target for sampler-loading callbacks; for doing stuff when ALL samples have loaded
	*/

	class Samplers_LoadMonitor {
		
		constructor(topCallback, loadNextCallback) {
			
			this.topCallback = topCallback;
			this.loadNextCallback = loadNextCallback;
			this.quantity = 0; // each vsSampler instance increments this quantity by the number of subsamplers it contains
			this.numLoaded = 0; // once this reaches quantity, meaning all subsamplers have been loaded, the main topCallback function is called
			return this;

	    }

	    callback() {

	    	this.numLoaded++;
	    	console.log(this.numLoaded + ' samplers loaded');
	    	if(this.numLoaded >= this.quantity) {
	    		this.loadNextCallback();
	    	}
	    	/* window.setTimeout(function() {
	    		console.log('waiting');
	    		_this.loadNextCallback();
	    	}, 500); */
	    }
	}

	/* Master piece object */


	var piece = {
		
		_global: {
			bpm: 118,
			ai: false,
			transpose: 0,
			scaleDegree: false,
			movementType: false, // ['pulsar', 'figure']
			transposeEvery: false,
			scheduleCounter: 0,
			bassPart: false,
			transitioning: false,
			ending: false,
			saveShape: false,
			noBassFromShapes: false,
			partsRoster: {},
			partsInShapes: {},
			masterSideShapes: {},
			masterAreaShapes: {},
			masterComplexityShapes: {},
			cogNumerator: [0, 0],
			cogDenominator: 0
		},

		ticks: {'n': 0,'t': 0, 'n.': 0},
		loopHeartbeats: {},

		cog: function() {

			if(this.global.cogNumerator == 0) {
				return [0, 0];
			} else {
				return [this.global.cogNumerator[0] / this.global.cogDenominator, this.global.cogNumerator[1] / this.global.cogDenominator];
			}

		},

		lengthFactor: 60,

		areaBins: [0, 0.5, 1.6],
		complexityBins: [0, 0.66, 1.33],

		movementTypes: ['pulsar', 'ostinato', 'melodic'],
		movementType_weights: [0.5, 0.4, 0.1],
		// movementType_weights: [0,0,1],

		scaleDegrees: ['minorFruity', 'minor'],
		scaleDegree_weights: [0.3, 0.7],

		harmonies: ['III', 'IV', 'V'],
		bassTransposes: ['I', 'I', 'I', 'III', 'IV', 'V', 'VI', 'VII'],

		speeds: [8, 16, 16, 16],
		speedDivisors: ['n', 'n', 't', 'n.'],

		speedsLegato: ['4'],

		speedsBass: ['16n', '8t', '8n', '8n.'],
		speedsPulseBass: ['16n.', '16n', '16n', '16n', '16n', '8t', '8n.'],

		speedsPercussion: ['16n', '16n.', '8n.', '8n'],

		speedsBed: ['16n', '16n', '8t', '16n.', '8t', '8n.'],

		partTypes_pulsar: ['bed', 'pulse', 'builder', 'legato'],
		partTypeWeights_pulsar: [0.2, 0.6, 0.1, 0.1],

		partTypes_ostinato: ['bed', 'melodic', 'builder', 'legato'],
		partTypeWeights_ostinato: [0.3, 0.5, 0.1, 0.1],

		partTypes_melodic: ['bed', 'pulse', 'builder', 'legato', 'melodic'],
		partTypeWeights_melodic: [0.2, 0.2, 0.2, 0.1, 0.3],


		intervals: ['n','d','t'],
		intervalWeights: [0.5, 0.25, 0.25],


		instrumentRanges: {
			bass: {
				'piano': 1,
				'bassSynth': 2,
				'pianoUpright': 3,
				'tubaStac': 3
			},
			percussion: {
				'conga': 1,
				'bongo': 1,
				'bassdrum': 0,
				'snare': 1,
				'shaker': 1
			},
			mid: {
				'clarinet': 3,
				'clarinetVSCO': 3,
				'oboeStac': 3,
				'trumpetStac': 3,
				'trumpetVSCO': 3,
				'fluteStac': 4,
				'fluteVSCO': 4,
				'tromboneStac': 3,
				'oboeVSCO': 3,
				'bassoonVSCO': 3,
				'tenorTromboneVSCO': 3,
				'oldTromboneVSCO': 3,
				'tubaStac': 3,
				'marimba': 4,
				'violinSpic': 3,
				'violaSpic': 3,
				'piano': 4,
				'vibraphone': 5,
				'tubaStac': 2
			},	
			high: {
				'celesta': 5,
				'clarinet': 3,
				'clarinetVSCO': 3,
				'oldTromboneVSCO': 3,
				'tenorTromboneVSCO': 3,
				'tromboneStac': 3,
				'oboeStac': 4,
				'oboeVSCO': 4,
				'fluteStac': 5,
				'fluteVSCO': 5,
				'violinSpic': 4,
				'violaSpic': 4,
				'trumpetStac': 3,
				'trumpetVSCO': 3,
				'marimba': 5,
				'piano': 5,
				'vibraphone': 5
			},
			bed: {
				'celesta': 4,
				'fluteStac': 4,
				'piano': 4,
				'pianoUpright': 4,
				'marimba': 4,
				'clarinet': 3,
				'vibraphone': 4,
				'oboeStac': 4
			},
			legato: {
				'glock': 5,
				'celesta': 5,
				'piano': 5,
				'pianoUpright': 5,
				'marimba': 6,
				'vibraphone': 5
			}
		},

		matchBin: function(param, value) {
			
			console.log('doing the bin on '+param+', '+value);

			var ps = 'master' + param.charAt(0).toUpperCase() + param.slice(1) + 'Shapes';

			var list = this.global[ps];

			console.log(p, list);

			var closestShape = false;
			var closestValue = -1;
			var delta = Infinity;

			for(var p in list) {
				const test = Math.abs(value - p);
				if(test < delta) {
					delta = test;
					closestShape = list[p];
					closestValue = p;
				}
			}

			if(param == 'area') console.log('checking value '+value+ ' is more than '+closestValue * this[param+'Bins'][1]+' and less than '+closestValue * this[param+'Bins'][2], closestShape, closestValue, delta);
			if(closestShape && value > closestValue * this[param+'Bins'][1] && value < closestValue * this[param+'Bins'][2]) {
				return closestShape;
			} else {
				if(param == 'area') console.log('no closest shape!');
			}
			return false;

		},

		deleteFromArray: function(a, el) {
			var index = a.indexOf(el);
			if (index !== -1) {
			  a.splice(index, 1);
			}
		},
		
		matchSidesToType: function(sides) {
			if(this.global.masterSideShapes[sides]) {
				return this.global.masterSideShapes[sides];
			}
			return false;
		},

		matchAreaToSpeed: function(area) {
			return this.matchBin('area', area);
		},

		matchComplexityToDivisor: function(complexity) {
			return this.matchBin('complexity', complexity);
		},


		permuteMovement: function( options = {} ) {
			
			// UI
			interaction.flash();

			if(this.global.bassShapeID) {
				// console.log('killing bass part before transition...');
				this.killShape('seek');
			}

			// kill all inactive parts
			this.killAllInactiveShapes();

			// randomise instrument pool

			for(var cat in this.pool) {
				for(var instType in this.pool[cat]) {
					this.pool[cat][instType] = this.shuffleArray(this.pool[cat][instType]);
				}
			}

			if(!options.bpm || !(options.bpm >= 85 && options.bpm <= 125)) {
				options.bpm = 90 + this.randInt(21);
			} 		

			if(!options.transpose || !(options.transpose >= -3 && options.bpm <= 3)) {
				options.transpose = this.randInt(6) - 3;
			}

			if(!options.scaleDegree || !(this.scaleDegrees.includes(options.scaleDegree))) {
				options.scaleDegree = this.randWeightedElement(this.scaleDegrees, this.scaleDegree_weights, 0);
			}

			if(!options.movementType || !(this.movementTypes.includes(options.movementType))) {
				options.movementType = this.randWeightedElement(this.movementTypes, this.movementType_weights, 0.2);
			}

			if(!options.transposeEvery && options.movementType != 'melodic') {
				// probabilistic transpose
				if(this.prob(1)) {
					console.log('probabilistically transposing');
					options.transposeEvery = 2;
				}
			}

			if(options.transposeEvery % 2 > 0) {
				options.transposeEvery += 1; // only even numbers
			}

			ToneExports.Transport.bpm.rampTo(options.bpm, 5);
			this.transpose(options.transpose);
			this.global.transposeEvery = options.transposeEvery;
			this.global.bpm = options.bpm;
			this.global.scaleDegree = options.scaleDegree;
			this.global.movementType = options.movementType;

			// ws.send({ global: this._global }, 'permuteMovement');

		},

		killAllInactiveShapes: function() {
			var k = true;
			while(k) {
				k = this.killShape(false, 'exclusive', true, true);
			}
		},

		requestNewMovement: function() {
			ws.send({}, 'requestNewMovement');
		},

		killAllShapes: function() {
			const keys = Object.keys(this.shapes);
			const n = keys.length;
			for(var k in this.shapes) {
				this.killShape(k, 'prioritise', k == keys[n - 1], false);
			}

			interaction.exitDrawingMode();

			if(this.global.ai) {
				ws.send({ state: 'reset' }, 'resetCommand');
			} else {
				this.permuteMovement();
			}
		},

		killShape: function(method = false, onlyInactive = 'prioritise', updateBtns = true, sendNotification = true) {

			// method == 'seek': preferentially find bass shape to kill
			// method == 'avoid': exclude bass shape from kill list

			var killShapeKey = null;


			if(method && method != 'seek' && method != 'avoid') {
				// kill specific shape
				killShapeKey = method;
			} else {
				if(method && this.global.bassShapeID) {
					// get speed
					
					if(method == 'seek') {
						killShapeKey = this.global.bassShapeID;
					} else {
						killShapeKey = this.randKey(this.shapes, killShapeKey = this.global.bassShapeID, 'active', false, onlyInactive == 'exclusive');
					}

				} else {
					killShapeKey = this.randKey(this.shapes, false, 'active', false, onlyInactive == 'exclusive');
				}
				
				if(typeof killShapeKey == 'undefined' || killShapeKey == null) {
					return false;
				}	
			}

		

			interaction.removeShape(killShapeKey);


			// check if part is in use by others layers before deleting
			if(this.global.partsInShapes[ this.shapes[killShapeKey].partID ][killShapeKey]) {
				delete this.global.partsInShapes[ this.shapes[killShapeKey].partID ][killShapeKey];
				if(!Object.keys(this.global.partsInShapes[ this.shapes[killShapeKey].partID ]).length) {
					console.log('no other shapes using part, deleting');
					delete this.parts[ this.shapes[killShapeKey].partID ];
					delete this.global.partsInShapes[ this.shapes[killShapeKey].partID ];
				} else {
					console.log('other shapes using part, not deleting');
				}
			}




			var pt = this.shapes[killShapeKey].partType;

			if(pt == 'bass') {
				console.log('updating global bass setting');
				this.global.bassShapeID = false;
			} else if (pt == 'percussion') {
				console.log('updating global percussion setting');
				this.global.percussionShapeID = false;
			}

			if(this.global.partsRoster[pt]) {
				for(var i in this.global.partsRoster[pt]) {
					if(this.global.partsRoster[pt][i] == this.shapes[killShapeKey].partID) {
						// console.log('found parts roster deleting', this.shapes[killShapeKey].partID);
						this.deleteFromArray(this.global.partsRoster[pt], this.shapes[killShapeKey].partID);
						if(!this.global.partsRoster[pt].length) {
							// console.log('also deleting empty roster cateogry', pt);
							delete this.global.partsRoster[pt];
							// console.log(this.global.partsRoster[pt]);
						}
					}
				}
			}

			// kill layers (return samplers to pool)
			for(var l = 0; l < this.shapes[killShapeKey].layerIDs.length; l++) {
				var lid = this.shapes[killShapeKey].layerIDs[l];
				var s = this.layers[lid].s;
				
				this.pool[s.cat][s.instType].push(this.layers[lid].s);
				delete this.layers[lid];
			}

			
			// remove shape from similarity lists if present
			for(var i of ['Area', 'Side', 'Complexity']) {

				var v = Object.values(this.global['master'+i+'Shapes']);
				var k = Object.keys(this.global['master'+i+'Shapes']);

				
				var j = v.indexOf(killShapeKey);
				if(j > -1) {
					// console.log('deleting shake key from similarity list');
					delete this.global['master'+i+'Shapes'][ k[j] ];
				}
			}

			
			
			// update centre of gravity
			interaction.updateCentreOfGravity(this.shapes[killShapeKey].area, this.shapes[killShapeKey].centre, -1);

			delete this.shapes[killShapeKey];

			// Painted Ground: tell the network layer the engine dropped this shape
			if(typeof this.onShapeKilled === 'function') this.onShapeKilled(killShapeKey);
			
			if (killShapeKey.indexOf('bass') == -1 && updateBtns) {
				console.log('updating button states');
				interaction.updateInstButtonsState();
			}

			if(sendNotification) {
				if(this.global.ai) ws.send({ hash: killShapeKey }, 'killShape');
			}

			
			return killShapeKey;

		},

		reinitLoop: function(divisor) {
			loopHandler(divisor, this.ticks, this);
		},

		addPartFromBackend: function(data) {

			const _this = this;
			new ToneExports.PolySynth().toDestination();

			data = JSON.parse(data);

			// format the data
			const noteData = [];
			for(var n in data.notes) {
				const note = data.notes[n];
				noteData.push({
					time: note.start_time,
					velocity: note.velocity / 127,
					note: note.notes.map((n) => ToneExports.Frequency(n, "midi").toNote()),
					duration: note.duration
				});
			}

			console.log('bork', noteData, _this.pool.bed.tunedPerc[0]);

			const part = new ToneExports.Part(((time, value) => {
					console.log('woot', value);
					// the value is an object which contains both the note and the velocity
					_this.pool.bed.tunedPerc[0].sampler.play( value.note, value.velocity, time, '8n');
				}),noteData).start(0);
			
			part.loop = true;
			part.loopStart = 0;

			const lastNote = data.notes[ data.notes.length - 1];

			part.loopEnd = lastNote.start_time + lastNote.duration;
			ToneExports.Transport.start();

			// const synth = new Tone.Synth().toDestination();

		},

		loadTestPayload: function() {

			const _this = this;

			// get test data
			var xhr = new XMLHttpRequest();

			// Setup our listener to process request state changes
			xhr.onreadystatechange = function () {

				// Only run if the request is complete
				if (xhr.readyState !== 4) return;

				// Process our return data
				if (xhr.status >= 200 && xhr.status < 300) {
					// This will run when the request is successful
					// It checks to make sure the status code is in the 200 range

					_this.addPartFromBackend(xhr.response);


					console.log('success!', _this.testJSON);
				} else {
					// This will run when it's not
					console.log('The request failed!');
				}

				// This will run either way
				// All three of these are optional, depending on what you're trying to do
				console.log('This always runs...');

			};

			// Create and send a GET request
			// The first argument is the request type (GET, POST, PUT, DELETE, etc.)
			// The second argument is the endpoint URL
			xhr.open('GET', './markov_data_packet_example.json');
			xhr.send();
		},

		init: function() {

			const _this = this;



			// set Tone.js parameters				
			ToneExports.context._latencyHint = "playback";
			ToneExports.context._latencyHint = 0;
			ToneExports.context.lookAhead = 0.2;
			ToneExports.context.lookAhead = 0.0;
			// Tone.context.debug = true;
			// Tone.Loop.debug = true;

			// init WebSockets		
			// Painted Ground: no AI back end, so the WebSocket to localhost:5001 is not opened.
			// ws.init(this, interaction.showAIButton);
			this.ws = ws;

			this.global = new Proxy(this._global, {
				set: function (target, key, val) {
					target[key] = val;
					
					var d = document.getElementById('global_'+key);
					if (d) d.innerHTML = val;

					return true;
				}
			});

			// interaction.initSync();

			/* TONE.JS master routings */
			this.masterGain = new ToneExports.Gain(0.5).toDestination();
			this.masterCompressor = new ToneExports.Compressor(-22, 3).connect(this.masterGain);
			this.masterReverb = new ToneExports.Reverb(1.5).connect(this.masterCompressor);
			this.masterReverb.wet.value = 0.333;

			this.preReverbGain = new ToneExports.Gain(1.0).connect(this.masterReverb);

			this.hpFilter = new ToneExports.Filter(220, "highpass").connect(this.preReverbGain);

			


			interaction.init(this);

			ToneExports.Transport.bpm.value = this.global.bpm;

			for(var d in this.ticks) {
				loopHandler(d, this.ticks, this);
			}

			// debug loop monitor to find disappearing loop handlers
			console.log('setting up loop monitor');
			window.setInterval(function() {	
				if ( !_this.global.ai && ToneExports.Transport.state == 'started' ) {
					const t = Date.now();
					for(var n in _this.loopHeartbeats) {
						if(t - _this.loopHeartbeats[n] > 1000) {
							/* document.getElementById('logos').innerHTML = `
								<b>DORMANT LOOP HANDLER FOR ${n}</b>. Attempting to automatically restart...
							`;
							*/
							document.getElementById('logos').style.opacity = 0.5;
							console.log(`DORMANT LOOP HANDLER FOR ${n}. Attempting to restart automatically...`);
							_this.reinitLoop(n);
						}
					}

				}
				
			}, 1000);
			


			/* Start loading samplers; first set up monitor callback */
			this.monitor = new Samplers_LoadMonitor(interaction.samplersLoaded, function() {
				_this.loadNextSampler();
			});



			this.pool = {};

			this.unrolledInstruments = [];
			for(var cat in samplerPool) {
				for(var instType in samplerPool[cat]) {
					for(var inst in samplerPool[cat][instType]) {
						this.unrolledInstruments.push({
							inst: samplerPool[cat][instType][inst],
							instType: instType,
							cat: cat
						});
					}
				}
			}

			console.log(this.unrolledInstruments);
			this.instrumentIndex = 0;
			/* for(var cat in samplerPool) {
				
				this.pool[cat] = {};
				for (var instType in samplerPool[cat]) {

					this.pool[cat][instType] = [];

					for (var id in samplerPool[cat][instType]) {

						var inst = samplerPool[cat][instType][id];

						var m = monitor;

						var dest = this.hpFilter;
						if(cat == 'bass') {
							dest = this.preReverbGain; // bypass HPF for bass-register samplers
							if(inst == 'bassSynth') m = null; // disable load monitor, not needed for synth
						}

						var gainer = new Tone.Gain(1.0).connect(dest);
						var panner = new Tone.Panner(0).connect(gainer);
						var sampler = samplerMapping( inst, panner, m, cat == 'legato' );

						this.pool[cat][instType].push({
							inst: inst,
							gainer: gainer,
							panner: panner,
							sampler: sampler,
							instType: instType,
							cat: cat
						});
					}

				}
			} */

			/* // sample options object for permuteMovement()
			{
				bpm: 85,
				transpose: -3,
				transposeEvery: 2,
				scaleDegree: 'minorFruity',
				movementType: 'ostinato'
			}
			*/

			this.permuteMovement();

			this.loadNextSampler();


		},

		newSampler: function(cat, instType, inst = false, noMonitor = false) {
			var m = this.monitor;
			var dest = this.hpFilter;

			console.log('batch loading '+inst, instType, cat);
			if(cat == 'bass') {
				dest = this.preReverbGain; // bypass HPF for bass-register samplers
				if(inst == 'bassSynth') {
					m = null; // disable load monitor, not needed for synth
					
				}
			}

			if(noMonitor) {
				m = null; // runtime instantiation of sampler, no monitor needed
			}

			const gainer = new ToneExports.Gain(1.0).connect(dest);
			const panner = new ToneExports.Panner(0).connect(gainer);
			const sampler = samplerMapping( inst, panner, m, cat == 'legato' );
			return {
				inst: inst,
				gainer: gainer,
				panner: panner,
				sampler: sampler,
				instType: instType,
				cat: cat
			}
		},

		loadNextSampler: function() {

			interaction.updateProgressBar( parseFloat(this.instrumentIndex / this.unrolledInstruments.length) );

			if(this.instrumentIndex < this.unrolledInstruments.length) {

				const i = this.unrolledInstruments[this.instrumentIndex];
				const cat = i.cat;
				const instType = i.instType;


				if(!this.pool[cat]) {
					this.pool[cat] = {};
				}
				if(!this.pool[cat][instType]) {
					this.pool[cat][instType] = [];
				}

				var inst = i.inst;

				this.pool[cat][instType].push( this.newSampler( cat, instType, inst) );			
				
				this.instrumentIndex++;
				if(cat == 'bass') {
					if(inst == 'bassSynth') {
						this.loadNextSampler();	
					}
				}


			} else {
				console.log('Finished batching sampler loads');
				this.monitor.topCallback();
				interaction.hideLoadingScreen();
				
				interaction.msgWelcome();
			}

			
		},

		toggleTransport: function() {

			this.transportCommand(ToneExports.Transport.state == 'started' ? 'stop' : 'start');	
			
		},

		transportCommand: function(command = 'stop') {

			const _this = this;
			if(command == 'stop') {
				interaction.setPlayButton('paused');
				ToneExports.Transport.stop(); 
				ToneExports.Transport.seconds = 0;

				_this.fadeTimeout = window.setTimeout(function(){
					_this.preReverbGain.gain.rampTo(0, 0.1);
				}, 200);

				if(this.global.ai) ws.send({ state: 'stopped' }, 'transportCommand');

			} else {

				if(_this.fadeTimeout) {
					console.log('clearing fadeTimeout');
					window.clearTimeout(_this.fadeTimeout);
					delete _this.fadeTimeout;
				}

				interaction.setPlayButton('playing');
				ToneExports.start();

				this.preReverbGain.gain.value = 1.0;
				ToneExports.Transport.start(); 


				if(this.global.ai) ws.send({ state: 'playing' }, 'transportCommand');
			}
		},

		shuffleArray: function(arr) {
			var narr = arr
			    .map(value => ({ value, sort: Math.random() }))
			    .sort((a, b) => a.sort - b.sort)
			    .map(({ value }) => value);
			   
			return narr;
		},

		startAI() {
			this.global.ai = true;
			this.global.movementType = 'AI';
			this.killAllShapes();
			interaction.setAIButton('on');
			ws.send({ state: 'on' }, 'aiCommand');
		},

		stopAI() {
			this.global.ai = false;
			this.killAllShapes();
			this.global.movementType = 'pulsar';
			interaction.setAIButton('off');
			ws.send({ state: 'off' }, 'aiCommand');
		},

		startPruning() {
			this.global.pruning = true;
			this.global.transitioning = 'pruning';
			console.log('starting pruning');
			this.tickPruning();

			if(this.global.ai) ws.send({ state: 'starting' }, 'pruningCommand');
		},

		stopPruning() {
			this.global.pruning = false;
			this.global.transitioning = false;
			interaction.setPruningButton('off');
			if(this.global.ai) ws.send({ state: 'stopping' }, 'pruningCommand');
		},

		tickPruning() {

			var _this = this;

			if(this.global.pruning && Object.keys(this.shapes).length > 3) {

				interaction.setPruningButton('on');
				this.killShape('seek');
				window.setTimeout(function() {
					_this.tickPruning();
				}, 300 + Math.random() * 300);
			} else {
				this.global.pruning = false;
				this.global.transitioning = false;		
				interaction.setPruningButton('off');

				if(this.global.ai) ws.send({ state: 'stopping' }, 'pruningCommand');
			}
		},

		initDiluendo() {

			this.global.transitioning = 'diluendo';
			this.global.velMult = 1;
			interaction.setDiluendoButton('on');

			if(this.global.ai) ws.send({ state: 'starting' }, 'diluendoCommand');

		},

		cancelDiluendo() {

			this.global.transitioning = false;
			this.global.velMult = 1;
			interaction.setDiluendoButton('off');
			if(this.global.ai) ws.send({ state: 'stopping' }, 'diluendoCommand');

		},

		initCrescendo() {

			this.global.transitioning = 'crescendo';
			this.global.velMult = 1;
			interaction.setCrescendoButton('on');
			if(this.global.ai) ws.send({ state: 'starting' }, 'crescendoCommand');

		},

		cancelCrescendo() {

			this.global.transitioning = false;
			this.global.velMult = 1;
			interaction.setCrescendoButton('off');
			if(this.global.ai) ws.send({ state: 'stopping' }, 'crescendoCommand');

		},

		randInt(range) {
			return Math.floor( Math.random() * range );
		},

		makePart(partType, length = 10 + Math.floor( Math.random() * 12), speed = null) {
			
			switch(partType) {

				case 'bassPulse':
					var dur = 1.1;
					if(speed == '8t') {
						dur = 1.5;
					} else if (speed == '8n.') {
						dur = 4.5;
					}
					return new Part([], this.global, 'bass').fill([ [0] ], length, 1, dur).velocityRamp({'min': 0, 'maxPos': 0.6, 'type': 'linear'}).generateModulationSchedule({
						excludeMods: ['II'], // exclude particular modulations, e.g. ['II','III']
						repeats: (speed == '8n.' || speed == '8t' ? 1 : 2) + this.randInt(3),
						startWithTonic: this.prob(0.7),
						scheme: 'ABABCDABABEE'
					});

				case 'bass':
					var dur = 1.15;
					if(speed == '8t') {
						dur = 1.5;
					} else if (speed == '8n.' || speed == '8n') {
						dur = 3;
					}


					var notes = [];
					var numRests = this.randInt(5);

					var build = this.prob(0.3);

					if(build) {
						numRests = 0;
					}

					for(var i = 0; i < length; i++) {
						var n = this.randInt(7);
						for(var j = 0; j < 2; j++) {
							if (i < length - numRests) {
								notes.push([n]);
							} else {
								notes.push([]);
							}
						}
					}

					var p = new Part(notes, this.global, 'bassFree').generateModulationSchedule({
						// excludeMods: ['VI', 'VII'], // exclude particular modulations, e.g. ['II','III']
						repeats: 3 + this.randInt(2),
						startWithTonic: true,
						scheme: 'ABACDE'
					}).fixDur(dur);
					
					if(build) {
						p.initBuild(2, speed, 'forward', 3);
					}

					return p; 

				case 'bassTransposer':
					var dur = 1.0;
					if(speed == '8t') {
						dur = 1.5;
					} else if (speed == '8n.' || speed == '8n') {
						dur = 2.5;
					}
					
					var subLen = Math.ceil(length / 4);
					var m = [];

					for(var i = 0; i < 3 + this.randInt(4); i ++) {
						var n = this.randElement(this.bassTransposes);
						var repeats = 1 + this.randInt(3);
						for(var j = 0; j < repeats; j++) {
							m.push(n);
						}
					}


					this.global.transposeEvery = speed.indexOf('16') > -1 ? 4 : 2; // speed == '16n' ? 4 : 3;

					var p = new Part([[ 0 ]], this.global, 'bass').fill([[ 0 ]], subLen, 0.8, dur);
					p._modulationData.schedule = m;


					return p;

				case 'pulse':
					var notes = [];
					var figLength = 2 + this.randInt(2);
					for(var i = 0; i < figLength; i++) {
						var n1 = this.prob(0.75) ? 0 : (this.prob(0.5) ? 3 : 4);
						var n2 = n1 == 0 ? (this.prob(0.5) ? 3 : 4) : (this.prob(0.5) ? 0 : 5);
						if (this.prob(0.33)) {
							notes.push([n1]);
						} else {
							notes.push([n1, n2]);
						}
					}
					return new Part([], this.global, 'melodic').fill( notes, length, 2).velocityRamp({'min': 0.2, 'max': 0.8, 'maxPos': 0.5, 'type': 'linear'});

				case 'percussion':
					var n1 = this.randInt(6);
					var n2 = this.randInt(6);
					var notes = [[n1], [n1], [n2], [n1], [n1], [n1, n2], [n1], [n1] ];
					var p = new Part(notes, this.global, 'static');
					for(var i = 0; i < p.pattern.length; i++) {
						for(var j = 0; j < p.pattern[i].length; j++) {
							p.pattern[i][j].data.vel = i % 2 == 0 ? 0.9 : 0.5;
							p.pattern[i][j].data.dur = 2;
						}
						
					}
					return p;


				case 'bed':
					var notes = [];
					var figLength = 3 + this.randInt(3);
					for(var i = 0; i < figLength; i++) {
						var n1 = this.prob(0.75) ? 0 : (this.prob(0.5) ? 2 : 3);
						var n2 = n1 == 0 ? (this.prob(0.5) ? 3 : 4) : (this.prob(0.5) ? 5 : 6);
						notes.push([n1, n2]);
					}
					var b = new Part([], this.global, 'melodic').fill(notes, length, 1, 1); // 
					// velocity ramp?
					if (this.prob(0.35)) {
						b.velocityRamp({ type: 'slow' });
					} else {
						b.randVel(0.2, 0.6);
					}
					return b;

				case 'melodic':
					return new Part([], this.global, 'melodic').generate({
						density: 0.7,
						polyphonic: true,
						length: length,
						polyphonicDensity: 0.3,
						duration: 1.5,
						velMin: 0.65,
						velMax: 0.85
					});
				case 'builder':
					return new Part( [], this.global, 'melodic').generate({
						density: 0.8,
						polyphonic: true,
						length: length,
						polyphonicDensity: 0.4,
						duration: 1.5,
						velMin: 0.7,
						velMax: 0.9
					}).initBuild(2, speed, 'forward');
				case 'legato':
					var p = new Part([], this.global, 'melodic').generate({
						density: 0.45,
						polyphonic: true,
						length: length,
						polyphonicDensity: 0.4,
						duration: 1.5,
						velMin: 0.8,
						velMax: 1.0
					});
					p._wasOriginalLegato = true;
					return p;


				default:
					console.log('ERROR! Invalid part type ' + partType);
					return false;
			}

		},

		transpose: function(offset, time) {
	    	this.global.transpose += offset;
	    	if (this.global.transpose <= -6) { 
	    		this.global.transpose += 12;
	    	} else if (this.global.transpose > 6) {
	    		this.global.transpose -= 12;
	    	}

	    	if(this.global.ai) ws.send({ value: this.global.transpose }, 'transposeCommand');

	    	this.muteAllLegato(time);
	    	
	    },

	    muteAllLegato: function(time) {
	    	for(var l in this.layers) {
	    		if(this.layers[l].legato) {
	    			//  console.log('legato muting: '+l);
	    			this.layers[l].s.sampler.mute(time);
	    		}
	    	}

	    },

	    weightsToRanges(weights) {
	    	var r = [];
	    	var t = 0;
	    	for(var w in weights) {
	    		t += weights[w];
	    		r.push(t);
	    	}
	    	return r;
	    },

	    randElement(arr) {
	    	return arr[ Math.floor( Math.random() * arr.length) ];
	    },

	    randProp(obj, exclude = false) {
	    	var k = Object.keys(obj);
	    	if (exclude) this.deleteFromArray(k, exclude);
	    	var n = Math.floor(Math.random() * k.length);
	    	return obj[ k[n] ];
	    },

	    randKey(obj, exclude = false, prioritiseProp = false, prioritisePropValue = false, exclusive = false) {
	    	
	    	var k = Object.keys(obj);

	    	if (exclude) this.deleteFromArray(k, exclude);

	    	if(prioritiseProp) {
	    		var k2 = [];
	    		for(var i in k) {
	    			// console.log('i',i,'k',k, obj[ k[i] ], obj);
	    			if(obj[ k[i] ][prioritiseProp] == prioritisePropValue) {
	    				k2.push(k[i]);
	    			}
	    		}
	    		if(k2.length || exclusive) {
	    			k = k2;
	    		} 
	    	}
	    	return k[ Math.floor( Math.random() * k.length) ];
	    },

	    randWeightedElement: function(arr, weights, update) {

	    	

	    	var ranges = this.weightsToRanges(weights);
	    	var k = Math.random();

	    	var i = ranges.length;
	    	while(ranges[i-1] > k) {
	    		i--;
	    	}

	    	if(update) {
	    		// update weights to favour others
	    		var debitMe = weights[i] * update;
	    		var creditOthers = debitMe / (weights.length - 1);

	    		for(var w in weights) {
	    			if(w == i) {
	    				weights[w] -= debitMe;
	    			} else {
	    				weights[w] += creditOthers;
	    			}
	    		}


	    	}

	    	return arr[i];


	    },


	    prob: function(probability = 0.5) {
	    	return Math.random() < probability;
	    },

	    rPartType: function(updateWeights = 0.05) {
	    	if(!this['partTypeWeights_'+this.global.movementType+'_live']) {
	    		this['partTypeWeights_'+this.global.movementType+'_live'] = [...this['partTypeWeights_'+this.global.movementType]]; // clone unaltered weights

	    	}
	    	return this.randWeightedElement(this['partTypes_'+this.global.movementType], this['partTypeWeights_'+this.global.movementType+'_live'], updateWeights);
	    },

	    rInterval: function(updateWeights = 0.05) {
	    	if(!this.intervalWeights_live) {
	    		this.intervalWeights_live = [...this.intervalWeights]; // clone unaltered weights
	    	}
	    	return this.randWeightedElement(this.intervals, this.intervalWeights_live, updateWeights);
	    },

	    rSpeed: function(updateWeights = 0.05) {
	    	if(!this.speedWeights_live) {
	    		this.speedWeights_live = [...this.speedWeights]; // clone unaltered weights
	    	}
	    	return this.randWeightedElement(this.speeds, this.speedWeights_live, updateWeights);
	    },

	    grabInstrument: function(match) {
	    	for(var cat in this.pool) {
	    		for(var instCat in this.pool[cat]) {
	    			for(var i in this.pool[cat][instCat]) {
	    				if(this.pool[cat][instCat][i].inst.indexOf(match) > -1) {
	    					return this.pool[cat][instCat].splice(i, 1)[0];
	    				}
	    			}
	    		}
	    	}
	    	return null;
	    },

	    // Painted Ground: a captured shape keeps its part (notes and rhythm) but changes to the
	    // capturing team's instrument family and colour.
	    reassignShape: function(hash, instType, colour) {
	    	const shape = this.shapes[hash];
	    	if(!shape) return false;
	    	for(const lid of shape.layerIDs) {
	    		const layer = this.layers[lid];
	    		if(!layer || !layer.s || layer.s.instType === instType) continue;
	    		const old = layer.s;
	    		let range = old.cat;
	    		let cat = this.pool[range] ? this.pool[range][instType] : null;
	    		if(!cat || !cat.length) {
	    			const t = this.grabAnyCategory(instType);
	    			if(!t) { console.log('no free '+instType+' instrument, keeping old timbre'); continue; }
	    			cat = t.category;
	    			range = t.range;
	    		}
	    		// prefer an instrument whose samples have finished loading
	    		let idx = cat.length - 1;
	    		for(let k = cat.length - 1; k >= 0; k--) {
	    			if(!cat[k].sampler.isReady || cat[k].sampler.isReady()) { idx = k; break; }
	    		}
	    		const s = cat.splice(idx, 1)[0];
	    		s.sampler.legato = old.sampler.legato;
	    		this.pool[old.cat][old.instType].push(old);
	    		layer.s = s;
	    		const oct = this.instrumentRanges[range] ? this.instrumentRanges[range][s.inst] : undefined;
	    		if(typeof oct !== 'undefined') layer.octave = oct;
	    		s.panner.pan.value = layer.pan;
	    		s.gainer.gain.value = s.sampler.intrinsicGain * layer.gain * (layer.teamGain || 1);
	    	}
	    	shape.instType = instType;
	    	shape.color = colour;
	    	if(shape.group) {
	    		const base = new Color(colour).to('#000');
	    		shape.group.find('path').forEach(p => p.fill(base.at(0.12 * Math.random()).toHex()));
	    		const ph = shape.group.findOne('.playhead');
	    		if(ph) ph.fill(colour);
	    	}
	    	this.replenishPool();
	    	return true;
	    },

	    grabAnyCategory: function(instType = false) {
	    	for(var i in this.pool) {
	    		if(i != 'bass' /* && i != 'percussion' */) {
	    			for (var j in this.pool[i]) {
	    				if(this.pool[i][j].length > 0 && (!instType || j == instType)) {
	    					return { category: this.pool[i][j], range: i };
	    				}
	    			}
	    		} else {
	    			console.log('ignoring pool '+i);
	    		}
	    	}

	    	return false;
	    },

	    lockBassPercUpbeat: function() {

			if(this.global.bassShapeID && this.global.percussionShapeID) {

				var bp = this.parts[ this.shapes[this.global.bassShapeID].partID ];
				var pp = this.parts[ this.shapes[this.global.percussionShapeID].partID ];
				

				var pSpeed = this.shapes[this.global.percussionShapeID].speed;

				// lock new part to up-beat
				var b = bp._positions[ this.shapes[ this.global.bassShapeID ].speed ];

				// console.log('existing bass part position: '+b, this.shapes[ this.global.bassShapeID ].speed);

				pp._positions[ pSpeed ] = b % 2 == 0 ? 0 : 1;

				console.log('perc part', pp);
				return true;
			} else {
				return false;
			}
			

	    },

	    receiveCommand( data ) {

	    	const _this = this;

	    	console.log('NEW DATA', data);

	    	// THIS IS BAD! GET BACK-END TO RETURN HASH
	    	if(!data.id) {
	    		const keys = Object.keys(this.shapes).sort();
	    		data.id = keys[ keys.length - 1];
	    		console.log('bad hash: ', data.id);
	    	} else {
	    		console.log('good hash: ', data.id);
	    	}


	    	const ts = Date.now();

	    	const layerIDs = [];

	    	const speed = '16n';

	    	if(data.bpm ) {

	    		const inst = data.instrument;
	    		const partID = 'p_' + ts;
	    		
	    		// update tempo
	    		this.global.bpm = data.bpm;
	    		ToneExports.Transport.bpm.value = this.global.bpm;

	    		const partML = new PartML(data.notes, data.id);

	    		let s = null;
	    		if(inst == 'bass') {
	    			s = this.pool.bass.bass.shift();
	    			console.log('BASS',s);
	    		} else {
	    			s = this.grabInstrument(inst);
	    		}
	    		
	    		this.parts[partID] = partML;


	    		const part = new ToneExports.Part(((time, value) => {
	    			// console.log('borko', time, value);
					// the value is an object which contains both the note and the velocity
					if(value.velocity > 0) {

						if(_this.shapes[value.shapeHash] && _this.shapes[value.shapeHash].active) {
							for(var i in value.notes) {
								s.sampler.play(value.notes[i], value.velocity, time, value.duration);
							}
						}
						
						ToneExports.Draw.schedule(() => {
						
							if(_this.shapes[value.shapeHash]) {
								const shape = _this.shapes[value.shapeHash];
								var currentStep = shape.group.findOne('[data-hash="' + value.shapeHash + '"] .step#step' + value.index);
								currentStep.animate(50, 0, 'now').attr({
									'r': 5 + 15 * 1,
									'opacity': 1.0
								}).animate(750, 100, 'after').attr({
									'r': 0,
									'opacity': 1.0
								});
								shape.playhead.center( currentStep.attr('cx'), currentStep.attr('cy'));
							}

						}, time + 0.1);
						
					}

					//triggerAttackRelease(value.notes.map( (n) => Tone.Frequency(n, "midi").toNote() ), value.duration, time, value.velocity);
				}), partML.pattern ).start(0);

				part.loop = true;
				part.loopStart = 0;

				const lastNote = data.notes[ data.notes.length - 1];

				part.loopEnd = lastNote.start_time + lastNote.duration;


				ToneExports.Transport.start();




	    		if(s == null) {
	    			console.error("Could not find free instrument matching " + inst);
	    			return false;
	    		}

		    	const layerID = 'layer_' + Date.now() + '_' + s.inst;

				this.layers[layerID] = {
					s: s,
					gain: 1,
					pan: 0,
					part: partID,
					speed: speed,
					legato: false,
					harmony: null,
					octave: 0
				};

				this.layers[layerID].s.gainer.gain.value = this.layers[layerID].s.sampler.intrinsicGain * this.layers[layerID].gain;
				this.layers[layerID].s.panner.pan.value = this.layers[layerID].pan;

				layerIDs.push(layerID);
	    		
	    		
		    	// replenish pool
		    	if(inst !== 'bass') {

		    		
		    		const cat = s.cat;
		    		const instType = s.instType;
		    		const instrument = s.inst;
		    		console.log(`in AI mode, loading new sampler to pool ${cat} ${instType} ${instrument}`);
		    		this.pool[cat][instType].push( this.newSampler(cat, instType, instrument, true) );
		    	}

		    	interaction.renderShape({
		    		hash: data.id,
		    		layerID: layerID, 
		    		partID: partID, 
		    		speed: speed, 
		    		allLayerIDs: layerIDs,
		    		partType: 'ML',
		    		matchSides: false,
					matchArea: false,
					matchComplexity: false
		    	});

		    	
			    
	    	} else if (data.command == 'newMovement') {
	    		this.permuteMovement(data.payload);
	    	}
	    },

	    shuffle: function(array) {
		  for (let i = array.length - 1; i > 0; i--) {
		    let j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i

		    // swap elements array[i] and array[j]
		    // we use "destructuring assignment" syntax to achieve that
		    // you'll find more details about that syntax in later chapters
		    // same can be written as:
		    // let t = array[i]; array[i] = array[j]; array[j] = t
		    [array[i], array[j]] = [array[j], array[i]];
		  }
		},

	    replenishPool: function() {
	    	
		    const replenish = {};
	    	

	    	// category-based replenishing
	    	for(var range in this.pool) {
	    		
	    		if(range !== 'bass') {
	    			for (var instType in this.pool[range]) {
	    				
		    			if(!this.pool[range][instType].length) {
		    				console.log(`empty category: ${range} / ${instType}`);
		    				
		    				const keys = Object.keys(this.layers);
		    				this.shuffle(keys);

		    				for(var k in keys) {
		    					const l = this.layers[ keys[k] ];
		    					if(l.s.instType == instType) {
		    						const newInst = l.s.inst;
		    						console.log(`found matching instrument ${newInst}`);
		    						if(!replenish[range]) {
		    							replenish[range] = {};
		    						}
		    						replenish[range][instType] = newInst;
		    						break;
		    					}
		    				}
		    			}
		    		}
	    		}
	    		
	    	}

	    	for(var range in replenish) {
	    		for(var instType in replenish[range]) {
	    			const inst = replenish[range][instType];
	    			console.log(`replenishing ${range}->${instType} with ${inst}`);
	    			this.pool[range][instType].push( this.newSampler(range, instType, inst, true) );
	    		}
	    	}
	    
	    	

	    },

	    newLayers: function(options = {}) {

	    	if(this.global.ai) {
	    		
	    		// TESTING
	    		// ai mode enabled -- send info to back-end

	    		ws.sendShape( JSON.parse(JSON.stringify( this.shapes[ options.hash ] )), options.hash, interaction.config.dim);
	    		
	    		return true;

	    		/*
	    		let newPart = null;
	    		
	    		if(Object.keys(this.parts).length == 3) {
	    			// create bass part if three shapes already on canvas
	    			newPart = test.newPartBass(options.hash);
	    		} else {
	    			// apply 'bingo part' (new shape follows existing shape exactly) if existing line found
	    			
	    			let foundBingo = false;
	    			for(var s in this.shapes) {
	    				if(this.shapes[s].sides == 2) {
	    					foundBingo = this.shapes[s].partID;
	    					break;
	    				}
	    			}
	    			if(foundBingo) {
	    				console.log('bingoing');
	    				newPart = test.bingoPart(foundBingo, options.hash);
	    			} else {
	    				newPart = test.newPart(options.hash); // randomised new part
	    			}
	    		}
				
				console.log(newPart);
	    		this.receiveCommand( newPart );
	    		*/
	    		
	    	} 

	    	var hash = options.hash;
	    	var sides = options.sides;
	    	var area = options.area;
	    	var length = options.length;
	    	var complexity = options.complexity;
	    	var distFromCentre = options.distFromCentre; 
	    	var panCentre = options.panCentre;

	    	var now = Date.now();
	    	var layerID = null;

	    	var layerIDs = [];

	    	// check what's already happening; choose new part category
	    	var newPartType = 'melodic';

	    	var partID = '';
	    	var speed = 0;
	    	var speedDivisor = '';
	    	var partToCopy = false;

	    	var nl = Object.keys(this.layers).length;

	    	var bassPart = this.global.bassShapeID ? this.parts[ this.shapes[this.global.bassShapeID].partID ] : false;
	    	// var percPart = this.global.percussionShapeID ? this.parts[ this.shapes[this.global.percussionShapeID].partID ] : false;

	    	var matchSides = false;
			var matchArea = false;
			var matchComplexity = false;

			const patternLength = Math.max(4, Math.round(length / this.lengthFactor));



	    	var remainingInsts = this.grabAnyCategory();
	    	if(!remainingInsts) {
	    		// kill existing shape/layers/part
	    		this.killShape('avoid');
	    	}

	    	if(nl === 0) {
	    		newPartType = 'bed';
	    	} else {
	    		// check if bass layer already present
	    		Object.keys(this.shapes).length;
	    		if(!bassPart && !this.global.noBassFromShapes && distFromCentre <= this.bassRadius) {
					
					// create bass layer
					newPartType = 'bass';
					var length = 0;

					switch (this.global.movementType) {
						case 'pulsar':
							partID = 'bassPulse';
							length = 6 * (6 + Math.floor(Math.random() * 4 ));
							break;
						case 'melodic':
							partID = 'bassTransposer';
							length = 6 * (5 + Math.floor(Math.random() * 4 ));
							break;
						default:
							partID = 'bass';
							length = 5 + (Math.floor(Math.random() * 7));
					}

					speed = this.global.movementType == 'pulsar' ? this.randElement(this.speedsPulseBass) : this.randElement(this.speedsBass); 

					// create bass part
					this.parts[partID] = this.makePart(partID, length, speed);


					
					while (this.pool.bass.bass.length) {				

						var s = this.pool.bass.bass.pop();

						var harmony = s.inst == 'pianoUpright' ? (this.prob(0.6) ? 'V' : 'IV') : null;

						layerID = 'bass_'+s.inst;


						var pan = -0.75;

						var gain = 0.5;
						if(s.inst == 'bassSynth') {
							gain = 1.7;
							pan = 0;
						}

						if(s.inst == 'piano') {
							pan = 0.75;
							gain = 0.5;
						}


						this.layers[layerID] = {
							s: s,
							gain: gain,
							pan: pan,
							part: partID,
							speed: speed,
							harmony,
							octave: this.instrumentRanges.bass[s.inst]
						};


						s.panner.pan.value = pan;
						s.gainer.gain.value = gain;
						layerIDs.push(layerID);

					}

					this.global.bassShapeID = hash;

					for(var pt in this.parts) {
						if(pt != partID) {
							this.parts[pt].setMasterModulation(this.parts[partID]);
						}
					}

					/* if(percPart) {
						// adjust percussion part to match new bass
						var pSpeed = speed;
		    			if(pSpeed[0] == 8) {
		    				pSpeed = '16' + pSpeed.slice(1);
		    				console.log('doubled percussion speed to '+pSpeed);
		    			}

		    			percPart._positions[pSpeed] = 0;
		    			percPart._activeSpeeds[pSpeed] = true;
		    			this.layers[ this.shapes[this.global.percussionShapeID].layerIDs[0] ].speed = pSpeed; 

					} */

	    		} else {
	    			
	    			// LOGIC: 
					// if SIDES, AREA, and COMPLEXITY all match (will they match the same shape)? and match the same shape,
					// use exact copy of part
					// 
					// otherwise:
					// if SIDES match, use same part type (but new part)
					// if AREA matches, use same speed
					// if COMPLEXITY matches, use same speed divisor

					// and for each of the three criteria, only add to the manifests if there ISN'T a match.

					var bingo = false;
					
					if(this.instType == 'percussion') {
						newPartType = 'percussion';
					} else {

						matchSides = this.matchSidesToType(sides);
						matchArea = this.matchAreaToSpeed(area);
						matchComplexity = this.matchComplexityToDivisor(complexity);

						console.log('pl',patternLength);
						console.log('sides shape',sides, matchSides);
						console.log('area shape',matchArea);
						console.log('complexity shape',matchComplexity);

						
						if(matchSides) {
							newPartType = this.prob(0.8) ? this.shapes[matchSides].partType : this.rPartType();
						} else {
							newPartType = this.rPartType();
						}
						if(matchArea) {
							speed = this.shapes[matchArea].speed.replace(/\D+/,'');
						}
						if(matchComplexity) {
							speedDivisor = this.shapes[matchComplexity].speed.replace(/\d+/,'');
						}


		    			if(matchArea && matchArea == matchComplexity) {
		    				partToCopy = this.shapes[matchArea].partID;
		    			}

		    			
						if(matchSides && matchSides == matchArea && matchArea == matchComplexity) {
							// bingo! copy existing part 'verbatim'
							bingo = true;
							console.log('bingo part! '+bingo);
						}
					}

					
	    		}
	    		
	    	}


	    	if(newPartType !== 'bass') {

	    		var noRoster = false;
	    		
	    		console.log('xspeed',speed,'sxpeedDivisor',speedDivisor);

	    		if(newPartType == 'bed') {
	    			if(speedDivisor && speed) {
	    				speed += speedDivisor;
	    			} else {
	    				speed = this.randElement(this.speedsBed);
	    			}
	    		} else {

	    			if(newPartType == 'percussion') {
	    				speed = this.randElement(this.speedsPercussion);
	    				noRoster = true;
	    			} else {
	    				if(speed == 0) speed = newPartType == 'legato' ? this.randElement(this.speedsLegato) : this.randElement(this.speeds);
		    		
			    		if(newPartType == 'legato') speed = this.randElement(this.speedsLegato);
		    			if(speedDivisor == '') {
		    				var rDiv = this.randElement(this.speedDivisors);

		    				if(speed == 16 && rDiv == 't') {
		    					rDiv = 'n.';
		    				}
		    				speed += rDiv;
		    			} else {
		    				speed += speedDivisor;
		    			}
	    			}

	    			
		    		
	    		}


	    		if(speed == '16t') speed = '16n'; // 16t is too goddamn fast.
	    		

	    		partID = partToCopy ? partToCopy : newPartType + '_' + now;

	    		var createNewPart = partToCopy ? false : true;

	    		var harmony = null;

	    		if(createNewPart) {
	    			console.log('new part');
	    			this.parts[partID] = this.makePart(newPartType, patternLength, speed);
	    			
					if (bassPart) {
		    			this.parts[partID].setMasterModulation(bassPart);
		    		}
	    		} else {
	    			
	    			console.log('using existing part', partToCopy);
	    			// use existing part, apply harmony
	    			partID = partToCopy ? partToCopy : this.randElement(this.global.partsRoster[newPartType]);
	    			
	    			// same speed, i.e. exact copy?
	    			if (bingo) {
	    				console.log('exact copy');
	    				speed = speed > 0 ? speed : Object.keys(this.parts[partID]._positions)[0];
	    				noRoster = true;
	    			} else {
	    				console.log('modified copy');
	    				this.parts['clonePart_'+now] = this.parts[partID].clone();
	    				partID = 'clonePart_'+now;
	    				if(newPartType == 'builder') {
		    				this.parts[partID].initBuild(2, speed, this.prob(0.5) ? 'forward' : 'backward');
		    			}
		    			if (bassPart) {
			    			this.parts[partID].setMasterModulation(bassPart);
			    		}
	    			}

	    			harmony = this.randElement(this.harmonies);	
	    		}


	    		var numInsts = newPartType == 'legato' ? 2 : Math.ceil(Math.random() * 2);
	    		
	    		console.log('about to go making layers with');
	    		console.log('newPartType', newPartType);
	    		console.log('speed', speed);
	    		console.log('partID', partID);
	    		console.log('numInsts', numInsts);

	    		var lastInst = null;

	    		for(var i = 0; i < numInsts; i++) {

	    			var range = newPartType;
		    		if(newPartType == 'melodic' || newPartType == 'builder' || newPartType == 'pulse') {
		    			range = this.prob(0.5) ? 'high' : 'mid';
		    		}

		    		console.log('range', range,'instType', this.instType);
		    		// var instrumentCategory = this.randProp(this.pool[range]);
		    		var instrumentCategory = this.pool[range][this.instType];

		    		var s = null;

		    		if(!instrumentCategory || !instrumentCategory.length) {

		    			// none left in desired category, broaden search
		    			var t = this.grabAnyCategory(this.instType);
		    			instrumentCategory = t.category;
		    			range = t.range;

		    			if(!instrumentCategory) {
		    				console.log('ALL INSTS IN USE!');
		    				if(i == 0) {
		    					// remove unused part
		    					delete this.parts[partID];
		    					noRoster = true;
		    				} else {
		    					numInsts = 1;
		    				}
		    				break;
		    			}
		    		} 

					var s = instrumentCategory.pop();

					s.sampler.legato = newPartType == 'legato' && this.parts[partID]._wasOriginalLegato;

		    		layerID = newPartType + '_' + Date.now() + '_' + i + '_' + s.inst;

		    		if(newPartType == 'percussion' || (harmony == null && i == 1)) {
		    			harmony = this.prob(0.8) ? null : this.randElement(this.harmonies);	
		    		}

		    		if(lastInst == s.inst) {
		    			console.log('ENFORCING HARMONIES for double instrument: '+lastInst);
		    			harmony = this.randElement(this.harmonies);	
		    		}

					lastInst = s.inst;

		    		// var panRange = 0.75 + 0.25 * Math.random(); // [0.5, 1]
		    		var pan = numInsts == 1 ? panCentre : (panCentre + 0.3 * (1 - (2 * i)));
		    		pan = Math.min(1.0, pan);
		    		pan = Math.max(-1, pan);

		    		console.log('pan: '+pan, i);

					this.layers[layerID] = {
						s: s,

						gain: 1.0 * numInsts == 1 ? 1.0 : 1.2,
						pan: pan,
						part: partID,
						speed: speed,
						legato: newPartType == 'legato',
						harmony: harmony,
						octave: this.instrumentRanges[range][s.inst]
					};

					this.layers[layerID].s.gainer.gain.value = this.layers[layerID].s.sampler.intrinsicGain * this.layers[layerID].gain;
					this.layers[layerID].s.panner.pan.value = this.layers[layerID].pan;

					// console.log('inst',s.inst);

					layerIDs.push(layerID);

	    		}
	    		
	    		if(!noRoster) {
		    		if(!this.global.partsRoster[newPartType]) {
						this.global.partsRoster[newPartType] = [];
					}
					this.global.partsRoster[newPartType].push(partID);
	    		} else {
	    			console.log('not rosterising ',partID, newPartType);
	    		}

				
	    	}

	    	console.log('handing over to interaction with');

	    	console.log('layerID', layerID);
	    	console.log('allLayerIDs', layerIDs);

	    	ToneExports.context.resume(); // bugfix?


	    	this.replenishPool();

	    	if(layerID !== null) {
		    	interaction.renderShape({
		    		hash: hash,
		    		layerID: layerID, 
		    		partID: partID, 
		    		speed: speed, 
		    		allLayerIDs: layerIDs,
		    		partType: newPartType,
		    		matchSides: matchSides,
					matchArea: matchArea,
					matchComplexity: matchComplexity
		    	});
		    } else {
		    	
		    	console.log('error! no layer ID');
		    	return false;

		    }
	    },

		parts: {

		},

		layers: {	
			
		},
		shapes: {

		}

	};

	const PACKET_TYPES = Object.create(null); // no Map = no polyfill
	PACKET_TYPES["open"] = "0";
	PACKET_TYPES["close"] = "1";
	PACKET_TYPES["ping"] = "2";
	PACKET_TYPES["pong"] = "3";
	PACKET_TYPES["message"] = "4";
	PACKET_TYPES["upgrade"] = "5";
	PACKET_TYPES["noop"] = "6";
	const PACKET_TYPES_REVERSE = Object.create(null);
	Object.keys(PACKET_TYPES).forEach((key) => {
	    PACKET_TYPES_REVERSE[PACKET_TYPES[key]] = key;
	});
	const ERROR_PACKET = { type: "error", data: "parser error" };

	const withNativeBlob$1 = typeof Blob === "function" ||
	    (typeof Blob !== "undefined" &&
	        Object.prototype.toString.call(Blob) === "[object BlobConstructor]");
	const withNativeArrayBuffer$2 = typeof ArrayBuffer === "function";
	// ArrayBuffer.isView method is not defined in IE10
	const isView$1 = (obj) => {
	    return typeof ArrayBuffer.isView === "function"
	        ? ArrayBuffer.isView(obj)
	        : obj && obj.buffer instanceof ArrayBuffer;
	};
	const encodePacket = ({ type, data }, supportsBinary, callback) => {
	    if (withNativeBlob$1 && data instanceof Blob) {
	        if (supportsBinary) {
	            return callback(data);
	        }
	        else {
	            return encodeBlobAsBase64(data, callback);
	        }
	    }
	    else if (withNativeArrayBuffer$2 &&
	        (data instanceof ArrayBuffer || isView$1(data))) {
	        if (supportsBinary) {
	            return callback(data);
	        }
	        else {
	            return encodeBlobAsBase64(new Blob([data]), callback);
	        }
	    }
	    // plain string
	    return callback(PACKET_TYPES[type] + (data || ""));
	};
	const encodeBlobAsBase64 = (data, callback) => {
	    const fileReader = new FileReader();
	    fileReader.onload = function () {
	        const content = fileReader.result.split(",")[1];
	        callback("b" + (content || ""));
	    };
	    return fileReader.readAsDataURL(data);
	};
	function toArray(data) {
	    if (data instanceof Uint8Array) {
	        return data;
	    }
	    else if (data instanceof ArrayBuffer) {
	        return new Uint8Array(data);
	    }
	    else {
	        return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
	    }
	}
	let TEXT_ENCODER;
	function encodePacketToBinary(packet, callback) {
	    if (withNativeBlob$1 && packet.data instanceof Blob) {
	        return packet.data.arrayBuffer().then(toArray).then(callback);
	    }
	    else if (withNativeArrayBuffer$2 &&
	        (packet.data instanceof ArrayBuffer || isView$1(packet.data))) {
	        return callback(toArray(packet.data));
	    }
	    encodePacket(packet, false, (encoded) => {
	        if (!TEXT_ENCODER) {
	            TEXT_ENCODER = new TextEncoder();
	        }
	        callback(TEXT_ENCODER.encode(encoded));
	    });
	}

	// imported from https://github.com/socketio/base64-arraybuffer
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
	// Use a lookup table to find the index.
	const lookup$1 = typeof Uint8Array === 'undefined' ? [] : new Uint8Array(256);
	for (let i = 0; i < chars.length; i++) {
	    lookup$1[chars.charCodeAt(i)] = i;
	}
	const decode$1 = (base64) => {
	    let bufferLength = base64.length * 0.75, len = base64.length, i, p = 0, encoded1, encoded2, encoded3, encoded4;
	    if (base64[base64.length - 1] === '=') {
	        bufferLength--;
	        if (base64[base64.length - 2] === '=') {
	            bufferLength--;
	        }
	    }
	    const arraybuffer = new ArrayBuffer(bufferLength), bytes = new Uint8Array(arraybuffer);
	    for (i = 0; i < len; i += 4) {
	        encoded1 = lookup$1[base64.charCodeAt(i)];
	        encoded2 = lookup$1[base64.charCodeAt(i + 1)];
	        encoded3 = lookup$1[base64.charCodeAt(i + 2)];
	        encoded4 = lookup$1[base64.charCodeAt(i + 3)];
	        bytes[p++] = (encoded1 << 2) | (encoded2 >> 4);
	        bytes[p++] = ((encoded2 & 15) << 4) | (encoded3 >> 2);
	        bytes[p++] = ((encoded3 & 3) << 6) | (encoded4 & 63);
	    }
	    return arraybuffer;
	};

	const withNativeArrayBuffer$1 = typeof ArrayBuffer === "function";
	const decodePacket = (encodedPacket, binaryType) => {
	    if (typeof encodedPacket !== "string") {
	        return {
	            type: "message",
	            data: mapBinary(encodedPacket, binaryType),
	        };
	    }
	    const type = encodedPacket.charAt(0);
	    if (type === "b") {
	        return {
	            type: "message",
	            data: decodeBase64Packet(encodedPacket.substring(1), binaryType),
	        };
	    }
	    const packetType = PACKET_TYPES_REVERSE[type];
	    if (!packetType) {
	        return ERROR_PACKET;
	    }
	    return encodedPacket.length > 1
	        ? {
	            type: PACKET_TYPES_REVERSE[type],
	            data: encodedPacket.substring(1),
	        }
	        : {
	            type: PACKET_TYPES_REVERSE[type],
	        };
	};
	const decodeBase64Packet = (data, binaryType) => {
	    if (withNativeArrayBuffer$1) {
	        const decoded = decode$1(data);
	        return mapBinary(decoded, binaryType);
	    }
	    else {
	        return { base64: true, data }; // fallback for old browsers
	    }
	};
	const mapBinary = (data, binaryType) => {
	    switch (binaryType) {
	        case "blob":
	            if (data instanceof Blob) {
	                // from WebSocket + binaryType "blob"
	                return data;
	            }
	            else {
	                // from HTTP long-polling or WebTransport
	                return new Blob([data]);
	            }
	        case "arraybuffer":
	        default:
	            if (data instanceof ArrayBuffer) {
	                // from HTTP long-polling (base64) or WebSocket + binaryType "arraybuffer"
	                return data;
	            }
	            else {
	                // from WebTransport (Uint8Array)
	                return data.buffer;
	            }
	    }
	};

	const SEPARATOR = String.fromCharCode(30); // see https://en.wikipedia.org/wiki/Delimiter#ASCII_delimited_text
	const encodePayload = (packets, callback) => {
	    // some packets may be added to the array while encoding, so the initial length must be saved
	    const length = packets.length;
	    const encodedPackets = new Array(length);
	    let count = 0;
	    packets.forEach((packet, i) => {
	        // force base64 encoding for binary packets
	        encodePacket(packet, false, (encodedPacket) => {
	            encodedPackets[i] = encodedPacket;
	            if (++count === length) {
	                callback(encodedPackets.join(SEPARATOR));
	            }
	        });
	    });
	};
	const decodePayload = (encodedPayload, binaryType) => {
	    const encodedPackets = encodedPayload.split(SEPARATOR);
	    const packets = [];
	    for (let i = 0; i < encodedPackets.length; i++) {
	        const decodedPacket = decodePacket(encodedPackets[i], binaryType);
	        packets.push(decodedPacket);
	        if (decodedPacket.type === "error") {
	            break;
	        }
	    }
	    return packets;
	};
	function createPacketEncoderStream() {
	    return new TransformStream({
	        transform(packet, controller) {
	            encodePacketToBinary(packet, (encodedPacket) => {
	                const payloadLength = encodedPacket.length;
	                let header;
	                // inspired by the WebSocket format: https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_servers#decoding_payload_length
	                if (payloadLength < 126) {
	                    header = new Uint8Array(1);
	                    new DataView(header.buffer).setUint8(0, payloadLength);
	                }
	                else if (payloadLength < 65536) {
	                    header = new Uint8Array(3);
	                    const view = new DataView(header.buffer);
	                    view.setUint8(0, 126);
	                    view.setUint16(1, payloadLength);
	                }
	                else {
	                    header = new Uint8Array(9);
	                    const view = new DataView(header.buffer);
	                    view.setUint8(0, 127);
	                    view.setBigUint64(1, BigInt(payloadLength));
	                }
	                // first bit indicates whether the payload is plain text (0) or binary (1)
	                if (packet.data && typeof packet.data !== "string") {
	                    header[0] |= 0x80;
	                }
	                controller.enqueue(header);
	                controller.enqueue(encodedPacket);
	            });
	        },
	    });
	}
	let TEXT_DECODER;
	function totalLength(chunks) {
	    return chunks.reduce((acc, chunk) => acc + chunk.length, 0);
	}
	function concatChunks(chunks, size) {
	    if (chunks[0].length === size) {
	        return chunks.shift();
	    }
	    const buffer = new Uint8Array(size);
	    let j = 0;
	    for (let i = 0; i < size; i++) {
	        buffer[i] = chunks[0][j++];
	        if (j === chunks[0].length) {
	            chunks.shift();
	            j = 0;
	        }
	    }
	    if (chunks.length && j < chunks[0].length) {
	        chunks[0] = chunks[0].slice(j);
	    }
	    return buffer;
	}
	function createPacketDecoderStream(maxPayload, binaryType) {
	    if (!TEXT_DECODER) {
	        TEXT_DECODER = new TextDecoder();
	    }
	    const chunks = [];
	    let state = 0 /* State.READ_HEADER */;
	    let expectedLength = -1;
	    let isBinary = false;
	    return new TransformStream({
	        transform(chunk, controller) {
	            chunks.push(chunk);
	            while (true) {
	                if (state === 0 /* State.READ_HEADER */) {
	                    if (totalLength(chunks) < 1) {
	                        break;
	                    }
	                    const header = concatChunks(chunks, 1);
	                    isBinary = (header[0] & 0x80) === 0x80;
	                    expectedLength = header[0] & 0x7f;
	                    if (expectedLength < 126) {
	                        state = 3 /* State.READ_PAYLOAD */;
	                    }
	                    else if (expectedLength === 126) {
	                        state = 1 /* State.READ_EXTENDED_LENGTH_16 */;
	                    }
	                    else {
	                        state = 2 /* State.READ_EXTENDED_LENGTH_64 */;
	                    }
	                }
	                else if (state === 1 /* State.READ_EXTENDED_LENGTH_16 */) {
	                    if (totalLength(chunks) < 2) {
	                        break;
	                    }
	                    const headerArray = concatChunks(chunks, 2);
	                    expectedLength = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length).getUint16(0);
	                    state = 3 /* State.READ_PAYLOAD */;
	                }
	                else if (state === 2 /* State.READ_EXTENDED_LENGTH_64 */) {
	                    if (totalLength(chunks) < 8) {
	                        break;
	                    }
	                    const headerArray = concatChunks(chunks, 8);
	                    const view = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length);
	                    const n = view.getUint32(0);
	                    if (n > Math.pow(2, 53 - 32) - 1) {
	                        // the maximum safe integer in JavaScript is 2^53 - 1
	                        controller.enqueue(ERROR_PACKET);
	                        break;
	                    }
	                    expectedLength = n * Math.pow(2, 32) + view.getUint32(4);
	                    state = 3 /* State.READ_PAYLOAD */;
	                }
	                else {
	                    if (totalLength(chunks) < expectedLength) {
	                        break;
	                    }
	                    const data = concatChunks(chunks, expectedLength);
	                    controller.enqueue(decodePacket(isBinary ? data : TEXT_DECODER.decode(data), binaryType));
	                    state = 0 /* State.READ_HEADER */;
	                }
	                if (expectedLength === 0 || expectedLength > maxPayload) {
	                    controller.enqueue(ERROR_PACKET);
	                    break;
	                }
	            }
	        },
	    });
	}
	const protocol = 4;

	/**
	 * Initialize a new `Emitter`.
	 *
	 * @api public
	 */

	function Emitter(obj) {
	  if (obj) return mixin(obj);
	}

	/**
	 * Mixin the emitter properties.
	 *
	 * @param {Object} obj
	 * @return {Object}
	 * @api private
	 */

	function mixin(obj) {
	  for (var key in Emitter.prototype) {
	    obj[key] = Emitter.prototype[key];
	  }
	  return obj;
	}

	/**
	 * Listen on the given `event` with `fn`.
	 *
	 * @param {String} event
	 * @param {Function} fn
	 * @return {Emitter}
	 * @api public
	 */

	Emitter.prototype.on =
	Emitter.prototype.addEventListener = function(event, fn){
	  this._callbacks = this._callbacks || {};
	  (this._callbacks['$' + event] = this._callbacks['$' + event] || [])
	    .push(fn);
	  return this;
	};

	/**
	 * Adds an `event` listener that will be invoked a single
	 * time then automatically removed.
	 *
	 * @param {String} event
	 * @param {Function} fn
	 * @return {Emitter}
	 * @api public
	 */

	Emitter.prototype.once = function(event, fn){
	  function on() {
	    this.off(event, on);
	    fn.apply(this, arguments);
	  }

	  on.fn = fn;
	  this.on(event, on);
	  return this;
	};

	/**
	 * Remove the given callback for `event` or all
	 * registered callbacks.
	 *
	 * @param {String} event
	 * @param {Function} fn
	 * @return {Emitter}
	 * @api public
	 */

	Emitter.prototype.off =
	Emitter.prototype.removeListener =
	Emitter.prototype.removeAllListeners =
	Emitter.prototype.removeEventListener = function(event, fn){
	  this._callbacks = this._callbacks || {};

	  // all
	  if (0 == arguments.length) {
	    this._callbacks = {};
	    return this;
	  }

	  // specific event
	  var callbacks = this._callbacks['$' + event];
	  if (!callbacks) return this;

	  // remove all handlers
	  if (1 == arguments.length) {
	    delete this._callbacks['$' + event];
	    return this;
	  }

	  // remove specific handler
	  var cb;
	  for (var i = 0; i < callbacks.length; i++) {
	    cb = callbacks[i];
	    if (cb === fn || cb.fn === fn) {
	      callbacks.splice(i, 1);
	      break;
	    }
	  }

	  // Remove event specific arrays for event types that no
	  // one is subscribed for to avoid memory leak.
	  if (callbacks.length === 0) {
	    delete this._callbacks['$' + event];
	  }

	  return this;
	};

	/**
	 * Emit `event` with the given args.
	 *
	 * @param {String} event
	 * @param {Mixed} ...
	 * @return {Emitter}
	 */

	Emitter.prototype.emit = function(event){
	  this._callbacks = this._callbacks || {};

	  var args = new Array(arguments.length - 1)
	    , callbacks = this._callbacks['$' + event];

	  for (var i = 1; i < arguments.length; i++) {
	    args[i - 1] = arguments[i];
	  }

	  if (callbacks) {
	    callbacks = callbacks.slice(0);
	    for (var i = 0, len = callbacks.length; i < len; ++i) {
	      callbacks[i].apply(this, args);
	    }
	  }

	  return this;
	};

	// alias used for reserved events (protected method)
	Emitter.prototype.emitReserved = Emitter.prototype.emit;

	/**
	 * Return array of callbacks for `event`.
	 *
	 * @param {String} event
	 * @return {Array}
	 * @api public
	 */

	Emitter.prototype.listeners = function(event){
	  this._callbacks = this._callbacks || {};
	  return this._callbacks['$' + event] || [];
	};

	/**
	 * Check if this emitter has `event` handlers.
	 *
	 * @param {String} event
	 * @return {Boolean}
	 * @api public
	 */

	Emitter.prototype.hasListeners = function(event){
	  return !! this.listeners(event).length;
	};

	const nextTick = (() => {
	    const isPromiseAvailable = typeof Promise === "function" && typeof Promise.resolve === "function";
	    if (isPromiseAvailable) {
	        return (cb) => Promise.resolve().then(cb);
	    }
	    else {
	        return (cb, setTimeoutFn) => setTimeoutFn(cb, 0);
	    }
	})();
	const globalThisShim = (() => {
	    if (typeof self !== "undefined") {
	        return self;
	    }
	    else if (typeof window !== "undefined") {
	        return window;
	    }
	    else {
	        return Function("return this")();
	    }
	})();
	const defaultBinaryType = "arraybuffer";
	function createCookieJar() { }

	function pick(obj, ...attr) {
	    return attr.reduce((acc, k) => {
	        if (obj.hasOwnProperty(k)) {
	            acc[k] = obj[k];
	        }
	        return acc;
	    }, {});
	}
	// Keep a reference to the real timeout functions so they can be used when overridden
	const NATIVE_SET_TIMEOUT = globalThisShim.setTimeout;
	const NATIVE_CLEAR_TIMEOUT = globalThisShim.clearTimeout;
	function installTimerFunctions(obj, opts) {
	    if (opts.useNativeTimers) {
	        obj.setTimeoutFn = NATIVE_SET_TIMEOUT.bind(globalThisShim);
	        obj.clearTimeoutFn = NATIVE_CLEAR_TIMEOUT.bind(globalThisShim);
	    }
	    else {
	        obj.setTimeoutFn = globalThisShim.setTimeout.bind(globalThisShim);
	        obj.clearTimeoutFn = globalThisShim.clearTimeout.bind(globalThisShim);
	    }
	}
	// base64 encoded buffers are about 33% bigger (https://en.wikipedia.org/wiki/Base64)
	const BASE64_OVERHEAD = 1.33;
	// we could also have used `new Blob([obj]).size`, but it isn't supported in IE9
	function byteLength(obj) {
	    if (typeof obj === "string") {
	        return utf8Length(obj);
	    }
	    // arraybuffer or blob
	    return Math.ceil((obj.byteLength || obj.size) * BASE64_OVERHEAD);
	}
	function utf8Length(str) {
	    let c = 0, length = 0;
	    for (let i = 0, l = str.length; i < l; i++) {
	        c = str.charCodeAt(i);
	        if (c < 0x80) {
	            length += 1;
	        }
	        else if (c < 0x800) {
	            length += 2;
	        }
	        else if (c < 0xd800 || c >= 0xe000) {
	            length += 3;
	        }
	        else {
	            i++;
	            length += 4;
	        }
	    }
	    return length;
	}
	/**
	 * Generates a random 8-characters string.
	 */
	function randomString() {
	    return (Date.now().toString(36).substring(3) +
	        Math.random().toString(36).substring(2, 5));
	}

	// imported from https://github.com/galkn/querystring
	/**
	 * Compiles a querystring
	 * Returns string representation of the object
	 *
	 * @param {Object}
	 * @api private
	 */
	function encode(obj) {
	    let str = '';
	    for (let i in obj) {
	        if (obj.hasOwnProperty(i)) {
	            if (str.length)
	                str += '&';
	            str += encodeURIComponent(i) + '=' + encodeURIComponent(obj[i]);
	        }
	    }
	    return str;
	}
	/**
	 * Parses a simple querystring into an object
	 *
	 * @param {String} qs
	 * @api private
	 */
	function decode(qs) {
	    let qry = {};
	    let pairs = qs.split('&');
	    for (let i = 0, l = pairs.length; i < l; i++) {
	        let pair = pairs[i].split('=');
	        qry[decodeURIComponent(pair[0])] = decodeURIComponent(pair.slice(1).join('='));
	    }
	    return qry;
	}

	class TransportError extends Error {
	    constructor(reason, description, context) {
	        super(reason);
	        this.description = description;
	        this.context = context;
	        this.type = "TransportError";
	    }
	}
	class Transport extends Emitter {
	    /**
	     * Transport abstract constructor.
	     *
	     * @param {Object} opts - options
	     * @protected
	     */
	    constructor(opts) {
	        super();
	        this.writable = false;
	        installTimerFunctions(this, opts);
	        this.opts = opts;
	        this.query = opts.query;
	        this.socket = opts.socket;
	        this.supportsBinary = !opts.forceBase64;
	    }
	    /**
	     * Emits an error.
	     *
	     * @param {String} reason
	     * @param description
	     * @param context - the error context
	     * @return {Transport} for chaining
	     * @protected
	     */
	    onError(reason, description, context) {
	        super.emitReserved("error", new TransportError(reason, description, context));
	        return this;
	    }
	    /**
	     * Opens the transport.
	     */
	    open() {
	        this.readyState = "opening";
	        this.doOpen();
	        return this;
	    }
	    /**
	     * Closes the transport.
	     */
	    close() {
	        if (this.readyState === "opening" || this.readyState === "open") {
	            this.doClose();
	            this.onClose();
	        }
	        return this;
	    }
	    /**
	     * Sends multiple packets.
	     *
	     * @param {Array} packets
	     */
	    send(packets) {
	        if (this.readyState === "open") {
	            this.write(packets);
	        }
	    }
	    /**
	     * Called upon open
	     *
	     * @protected
	     */
	    onOpen() {
	        this.readyState = "open";
	        this.writable = true;
	        super.emitReserved("open");
	    }
	    /**
	     * Called with data.
	     *
	     * @param {String} data
	     * @protected
	     */
	    onData(data) {
	        const packet = decodePacket(data, this.socket.binaryType);
	        this.onPacket(packet);
	    }
	    /**
	     * Called with a decoded packet.
	     *
	     * @protected
	     */
	    onPacket(packet) {
	        super.emitReserved("packet", packet);
	    }
	    /**
	     * Called upon close.
	     *
	     * @protected
	     */
	    onClose(details) {
	        this.readyState = "closed";
	        super.emitReserved("close", details);
	    }
	    /**
	     * Pauses the transport, in order not to lose packets during an upgrade.
	     *
	     * @param onPause
	     */
	    pause(onPause) { }
	    createUri(schema, query = {}) {
	        return (schema +
	            "://" +
	            this._hostname() +
	            this._port() +
	            this.opts.path +
	            this._query(query));
	    }
	    _hostname() {
	        const hostname = this.opts.hostname;
	        return hostname.indexOf(":") === -1 ? hostname : "[" + hostname + "]";
	    }
	    _port() {
	        if (this.opts.port &&
	            ((this.opts.secure && Number(this.opts.port) !== 443) ||
	                (!this.opts.secure && Number(this.opts.port) !== 80))) {
	            return ":" + this.opts.port;
	        }
	        else {
	            return "";
	        }
	    }
	    _query(query) {
	        const encodedQuery = encode(query);
	        return encodedQuery.length ? "?" + encodedQuery : "";
	    }
	}

	class Polling extends Transport {
	    constructor() {
	        super(...arguments);
	        this._polling = false;
	    }
	    get name() {
	        return "polling";
	    }
	    /**
	     * Opens the socket (triggers polling). We write a PING message to determine
	     * when the transport is open.
	     *
	     * @protected
	     */
	    doOpen() {
	        this._poll();
	    }
	    /**
	     * Pauses polling.
	     *
	     * @param {Function} onPause - callback upon buffers are flushed and transport is paused
	     * @package
	     */
	    pause(onPause) {
	        this.readyState = "pausing";
	        const pause = () => {
	            this.readyState = "paused";
	            onPause();
	        };
	        if (this._polling || !this.writable) {
	            let total = 0;
	            if (this._polling) {
	                total++;
	                this.once("pollComplete", function () {
	                    --total || pause();
	                });
	            }
	            if (!this.writable) {
	                total++;
	                this.once("drain", function () {
	                    --total || pause();
	                });
	            }
	        }
	        else {
	            pause();
	        }
	    }
	    /**
	     * Starts polling cycle.
	     *
	     * @private
	     */
	    _poll() {
	        this._polling = true;
	        this.doPoll();
	        this.emitReserved("poll");
	    }
	    /**
	     * Overloads onData to detect payloads.
	     *
	     * @protected
	     */
	    onData(data) {
	        const callback = (packet) => {
	            // if its the first message we consider the transport open
	            if ("opening" === this.readyState && packet.type === "open") {
	                this.onOpen();
	            }
	            // if its a close packet, we close the ongoing requests
	            if ("close" === packet.type) {
	                this.onClose({ description: "transport closed by the server" });
	                return false;
	            }
	            // otherwise bypass onData and handle the message
	            this.onPacket(packet);
	        };
	        // decode payload
	        decodePayload(data, this.socket.binaryType).forEach(callback);
	        // if an event did not trigger closing
	        if ("closed" !== this.readyState) {
	            // if we got data we're not polling
	            this._polling = false;
	            this.emitReserved("pollComplete");
	            if ("open" === this.readyState) {
	                this._poll();
	            }
	        }
	    }
	    /**
	     * For polling, send a close packet.
	     *
	     * @protected
	     */
	    doClose() {
	        const close = () => {
	            this.write([{ type: "close" }]);
	        };
	        if ("open" === this.readyState) {
	            close();
	        }
	        else {
	            // in case we're trying to close while
	            // handshaking is in progress (GH-164)
	            this.once("open", close);
	        }
	    }
	    /**
	     * Writes a packets payload.
	     *
	     * @param {Array} packets - data packets
	     * @protected
	     */
	    write(packets) {
	        this.writable = false;
	        encodePayload(packets, (data) => {
	            this.doWrite(data, () => {
	                this.writable = true;
	                this.emitReserved("drain");
	            });
	        });
	    }
	    /**
	     * Generates uri for connection.
	     *
	     * @private
	     */
	    uri() {
	        const schema = this.opts.secure ? "https" : "http";
	        const query = this.query || {};
	        // cache busting is forced
	        if (false !== this.opts.timestampRequests) {
	            query[this.opts.timestampParam] = randomString();
	        }
	        if (!this.supportsBinary && !query.sid) {
	            query.b64 = 1;
	        }
	        return this.createUri(schema, query);
	    }
	}

	// imported from https://github.com/component/has-cors
	let value = false;
	try {
	    value = typeof XMLHttpRequest !== 'undefined' &&
	        'withCredentials' in new XMLHttpRequest();
	}
	catch (err) {
	    // if XMLHttp support is disabled in IE then it will throw
	    // when trying to create
	}
	const hasCORS = value;

	function empty() { }
	class BaseXHR extends Polling {
	    /**
	     * XHR Polling constructor.
	     *
	     * @param {Object} opts
	     * @package
	     */
	    constructor(opts) {
	        super(opts);
	        if (typeof location !== "undefined") {
	            const isSSL = "https:" === location.protocol;
	            let port = location.port;
	            // some user agents have empty `location.port`
	            if (!port) {
	                port = isSSL ? "443" : "80";
	            }
	            this.xd =
	                (typeof location !== "undefined" &&
	                    opts.hostname !== location.hostname) ||
	                    port !== opts.port;
	        }
	    }
	    /**
	     * Sends data.
	     *
	     * @param {String} data - data to send.
	     * @param {Function} fn - called upon flush.
	     * @private
	     */
	    doWrite(data, fn) {
	        const req = this.request({
	            method: "POST",
	            data: data,
	        });
	        req.on("success", fn);
	        req.on("error", (xhrStatus, context) => {
	            this.onError("xhr post error", xhrStatus, context);
	        });
	    }
	    /**
	     * Starts a poll cycle.
	     *
	     * @private
	     */
	    doPoll() {
	        const req = this.request();
	        req.on("data", this.onData.bind(this));
	        req.on("error", (xhrStatus, context) => {
	            this.onError("xhr poll error", xhrStatus, context);
	        });
	        this.pollXhr = req;
	    }
	}
	class Request extends Emitter {
	    /**
	     * Request constructor
	     *
	     * @param {Object} options
	     * @package
	     */
	    constructor(createRequest, uri, opts) {
	        super();
	        this.createRequest = createRequest;
	        installTimerFunctions(this, opts);
	        this._opts = opts;
	        this._method = opts.method || "GET";
	        this._uri = uri;
	        this._data = undefined !== opts.data ? opts.data : null;
	        this._create();
	    }
	    /**
	     * Creates the XHR object and sends the request.
	     *
	     * @private
	     */
	    _create() {
	        var _a;
	        const opts = pick(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
	        opts.xdomain = !!this._opts.xd;
	        const xhr = (this._xhr = this.createRequest(opts));
	        try {
	            xhr.open(this._method, this._uri, true);
	            try {
	                if (this._opts.extraHeaders) {
	                    // @ts-ignore
	                    xhr.setDisableHeaderCheck && xhr.setDisableHeaderCheck(true);
	                    for (let i in this._opts.extraHeaders) {
	                        if (this._opts.extraHeaders.hasOwnProperty(i)) {
	                            xhr.setRequestHeader(i, this._opts.extraHeaders[i]);
	                        }
	                    }
	                }
	            }
	            catch (e) { }
	            if ("POST" === this._method) {
	                try {
	                    xhr.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
	                }
	                catch (e) { }
	            }
	            try {
	                xhr.setRequestHeader("Accept", "*/*");
	            }
	            catch (e) { }
	            (_a = this._opts.cookieJar) === null || _a === void 0 ? void 0 : _a.addCookies(xhr);
	            // ie6 check
	            if ("withCredentials" in xhr) {
	                xhr.withCredentials = this._opts.withCredentials;
	            }
	            if (this._opts.requestTimeout) {
	                xhr.timeout = this._opts.requestTimeout;
	            }
	            xhr.onreadystatechange = () => {
	                var _a;
	                if (xhr.readyState === 3) {
	                    (_a = this._opts.cookieJar) === null || _a === void 0 ? void 0 : _a.parseCookies(
	                    // @ts-ignore
	                    xhr.getResponseHeader("set-cookie"));
	                }
	                if (4 !== xhr.readyState)
	                    return;
	                if (200 === xhr.status || 1223 === xhr.status) {
	                    this._onLoad();
	                }
	                else {
	                    // make sure the `error` event handler that's user-set
	                    // does not throw in the same tick and gets caught here
	                    this.setTimeoutFn(() => {
	                        this._onError(typeof xhr.status === "number" ? xhr.status : 0);
	                    }, 0);
	                }
	            };
	            xhr.send(this._data);
	        }
	        catch (e) {
	            // Need to defer since .create() is called directly from the constructor
	            // and thus the 'error' event can only be only bound *after* this exception
	            // occurs.  Therefore, also, we cannot throw here at all.
	            this.setTimeoutFn(() => {
	                this._onError(e);
	            }, 0);
	            return;
	        }
	        if (typeof document !== "undefined") {
	            this._index = Request.requestsCount++;
	            Request.requests[this._index] = this;
	        }
	    }
	    /**
	     * Called upon error.
	     *
	     * @private
	     */
	    _onError(err) {
	        this.emitReserved("error", err, this._xhr);
	        this._cleanup(true);
	    }
	    /**
	     * Cleans up house.
	     *
	     * @private
	     */
	    _cleanup(fromError) {
	        if ("undefined" === typeof this._xhr || null === this._xhr) {
	            return;
	        }
	        this._xhr.onreadystatechange = empty;
	        if (fromError) {
	            try {
	                this._xhr.abort();
	            }
	            catch (e) { }
	        }
	        if (typeof document !== "undefined") {
	            delete Request.requests[this._index];
	        }
	        this._xhr = null;
	    }
	    /**
	     * Called upon load.
	     *
	     * @private
	     */
	    _onLoad() {
	        const data = this._xhr.responseText;
	        if (data !== null) {
	            this.emitReserved("data", data);
	            this.emitReserved("success");
	            this._cleanup();
	        }
	    }
	    /**
	     * Aborts the request.
	     *
	     * @package
	     */
	    abort() {
	        this._cleanup();
	    }
	}
	Request.requestsCount = 0;
	Request.requests = {};
	/**
	 * Aborts pending requests when unloading the window. This is needed to prevent
	 * memory leaks (e.g. when using IE) and to ensure that no spurious error is
	 * emitted.
	 */
	if (typeof document !== "undefined") {
	    // @ts-ignore
	    if (typeof attachEvent === "function") {
	        // @ts-ignore
	        attachEvent("onunload", unloadHandler);
	    }
	    else if (typeof addEventListener === "function") {
	        const terminationEvent = "onpagehide" in globalThisShim ? "pagehide" : "unload";
	        addEventListener(terminationEvent, unloadHandler, false);
	    }
	}
	function unloadHandler() {
	    for (let i in Request.requests) {
	        if (Request.requests.hasOwnProperty(i)) {
	            Request.requests[i].abort();
	        }
	    }
	}
	const hasXHR2 = (function () {
	    const xhr = newRequest({
	        xdomain: false,
	    });
	    return xhr && xhr.responseType !== null;
	})();
	/**
	 * HTTP long-polling based on the built-in `XMLHttpRequest` object.
	 *
	 * Usage: browser
	 *
	 * @see https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest
	 */
	class XHR extends BaseXHR {
	    constructor(opts) {
	        super(opts);
	        const forceBase64 = opts && opts.forceBase64;
	        this.supportsBinary = hasXHR2 && !forceBase64;
	    }
	    request(opts = {}) {
	        Object.assign(opts, { xd: this.xd }, this.opts);
	        return new Request(newRequest, this.uri(), opts);
	    }
	}
	function newRequest(opts) {
	    const xdomain = opts.xdomain;
	    // XMLHttpRequest can be disabled on IE
	    try {
	        if ("undefined" !== typeof XMLHttpRequest && (!xdomain || hasCORS)) {
	            return new XMLHttpRequest();
	        }
	    }
	    catch (e) { }
	    if (!xdomain) {
	        try {
	            return new globalThisShim[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
	        }
	        catch (e) { }
	    }
	}

	// detect ReactNative environment
	const isReactNative = typeof navigator !== "undefined" &&
	    typeof navigator.product === "string" &&
	    navigator.product.toLowerCase() === "reactnative";
	class BaseWS extends Transport {
	    get name() {
	        return "websocket";
	    }
	    doOpen() {
	        const uri = this.uri();
	        const protocols = this.opts.protocols;
	        // React Native only supports the 'headers' option, and will print a warning if anything else is passed
	        const opts = isReactNative
	            ? {}
	            : pick(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
	        if (this.opts.extraHeaders) {
	            opts.headers = this.opts.extraHeaders;
	        }
	        try {
	            this.ws = this.createSocket(uri, protocols, opts);
	        }
	        catch (err) {
	            return this.emitReserved("error", err);
	        }
	        this.ws.binaryType = this.socket.binaryType;
	        this.addEventListeners();
	    }
	    /**
	     * Adds event listeners to the socket
	     *
	     * @private
	     */
	    addEventListeners() {
	        this.ws.onopen = () => {
	            if (this.opts.autoUnref) {
	                this.ws._socket.unref();
	            }
	            this.onOpen();
	        };
	        this.ws.onclose = (closeEvent) => this.onClose({
	            description: "websocket connection closed",
	            context: closeEvent,
	        });
	        this.ws.onmessage = (ev) => this.onData(ev.data);
	        this.ws.onerror = (e) => this.onError("websocket error", e);
	    }
	    write(packets) {
	        this.writable = false;
	        // encodePacket efficient as it uses WS framing
	        // no need for encodePayload
	        for (let i = 0; i < packets.length; i++) {
	            const packet = packets[i];
	            const lastPacket = i === packets.length - 1;
	            encodePacket(packet, this.supportsBinary, (data) => {
	                // Sometimes the websocket has already been closed but the browser didn't
	                // have a chance of informing us about it yet, in that case send will
	                // throw an error
	                try {
	                    this.doWrite(packet, data);
	                }
	                catch (e) {
	                }
	                if (lastPacket) {
	                    // fake drain
	                    // defer to next tick to allow Socket to clear writeBuffer
	                    nextTick(() => {
	                        this.writable = true;
	                        this.emitReserved("drain");
	                    }, this.setTimeoutFn);
	                }
	            });
	        }
	    }
	    doClose() {
	        if (typeof this.ws !== "undefined") {
	            this.ws.onerror = () => { };
	            this.ws.close();
	            this.ws = null;
	        }
	    }
	    /**
	     * Generates uri for connection.
	     *
	     * @private
	     */
	    uri() {
	        const schema = this.opts.secure ? "wss" : "ws";
	        const query = this.query || {};
	        // append timestamp to URI
	        if (this.opts.timestampRequests) {
	            query[this.opts.timestampParam] = randomString();
	        }
	        // communicate binary support capabilities
	        if (!this.supportsBinary) {
	            query.b64 = 1;
	        }
	        return this.createUri(schema, query);
	    }
	}
	const WebSocketCtor = globalThisShim.WebSocket || globalThisShim.MozWebSocket;
	/**
	 * WebSocket transport based on the built-in `WebSocket` object.
	 *
	 * Usage: browser, Node.js (since v21), Deno, Bun
	 *
	 * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
	 * @see https://caniuse.com/mdn-api_websocket
	 * @see https://nodejs.org/api/globals.html#websocket
	 */
	class WS extends BaseWS {
	    createSocket(uri, protocols, opts) {
	        return !isReactNative
	            ? protocols
	                ? new WebSocketCtor(uri, protocols)
	                : new WebSocketCtor(uri)
	            : new WebSocketCtor(uri, protocols, opts);
	    }
	    doWrite(_packet, data) {
	        this.ws.send(data);
	    }
	}

	/**
	 * WebTransport transport based on the built-in `WebTransport` object.
	 *
	 * Usage: browser, Node.js (with the `@fails-components/webtransport` package)
	 *
	 * @see https://developer.mozilla.org/en-US/docs/Web/API/WebTransport
	 * @see https://caniuse.com/webtransport
	 */
	class WT extends Transport {
	    get name() {
	        return "webtransport";
	    }
	    doOpen() {
	        try {
	            // @ts-ignore
	            this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
	        }
	        catch (err) {
	            return this.emitReserved("error", err);
	        }
	        this._transport.closed
	            .then(() => {
	            this.onClose();
	        })
	            .catch((err) => {
	            this.onError("webtransport error", err);
	        });
	        // note: we could have used async/await, but that would require some additional polyfills
	        this._transport.ready.then(() => {
	            this._transport.createBidirectionalStream().then((stream) => {
	                const decoderStream = createPacketDecoderStream(Number.MAX_SAFE_INTEGER, this.socket.binaryType);
	                const reader = stream.readable.pipeThrough(decoderStream).getReader();
	                const encoderStream = createPacketEncoderStream();
	                encoderStream.readable.pipeTo(stream.writable);
	                this._writer = encoderStream.writable.getWriter();
	                const read = () => {
	                    reader
	                        .read()
	                        .then(({ done, value }) => {
	                        if (done) {
	                            return;
	                        }
	                        this.onPacket(value);
	                        read();
	                    })
	                        .catch((err) => {
	                    });
	                };
	                read();
	                const packet = { type: "open" };
	                if (this.query.sid) {
	                    packet.data = `{"sid":"${this.query.sid}"}`;
	                }
	                this._writer.write(packet).then(() => this.onOpen());
	            });
	        });
	    }
	    write(packets) {
	        this.writable = false;
	        for (let i = 0; i < packets.length; i++) {
	            const packet = packets[i];
	            const lastPacket = i === packets.length - 1;
	            this._writer.write(packet).then(() => {
	                if (lastPacket) {
	                    nextTick(() => {
	                        this.writable = true;
	                        this.emitReserved("drain");
	                    }, this.setTimeoutFn);
	                }
	            });
	        }
	    }
	    doClose() {
	        var _a;
	        (_a = this._transport) === null || _a === void 0 ? void 0 : _a.close();
	    }
	}

	const transports = {
	    websocket: WS,
	    webtransport: WT,
	    polling: XHR,
	};

	// imported from https://github.com/galkn/parseuri
	/**
	 * Parses a URI
	 *
	 * Note: we could also have used the built-in URL object, but it isn't supported on all platforms.
	 *
	 * See:
	 * - https://developer.mozilla.org/en-US/docs/Web/API/URL
	 * - https://caniuse.com/url
	 * - https://www.rfc-editor.org/rfc/rfc3986#appendix-B
	 *
	 * History of the parse() method:
	 * - first commit: https://github.com/socketio/socket.io-client/commit/4ee1d5d94b3906a9c052b459f1a818b15f38f91c
	 * - export into its own module: https://github.com/socketio/engine.io-client/commit/de2c561e4564efeb78f1bdb1ba39ef81b2822cb3
	 * - reimport: https://github.com/socketio/engine.io-client/commit/df32277c3f6d622eec5ed09f493cae3f3391d242
	 *
	 * @author Steven Levithan <stevenlevithan.com> (MIT license)
	 * @api private
	 */
	const re = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/;
	const parts = [
	    'source', 'protocol', 'authority', 'userInfo', 'user', 'password', 'host', 'port', 'relative', 'path', 'directory', 'file', 'query', 'anchor'
	];
	function parse(str) {
	    if (str.length > 8000) {
	        throw "URI too long";
	    }
	    const src = str, b = str.indexOf('['), e = str.indexOf(']');
	    if (b != -1 && e != -1) {
	        str = str.substring(0, b) + str.substring(b, e).replace(/:/g, ';') + str.substring(e, str.length);
	    }
	    let m = re.exec(str || ''), uri = {}, i = 14;
	    while (i--) {
	        uri[parts[i]] = m[i] || '';
	    }
	    if (b != -1 && e != -1) {
	        uri.source = src;
	        uri.host = uri.host.substring(1, uri.host.length - 1).replace(/;/g, ':');
	        uri.authority = uri.authority.replace('[', '').replace(']', '').replace(/;/g, ':');
	        uri.ipv6uri = true;
	    }
	    uri.pathNames = pathNames(uri, uri['path']);
	    uri.queryKey = queryKey(uri, uri['query']);
	    return uri;
	}
	function pathNames(obj, path) {
	    const regx = /\/{2,9}/g, names = path.replace(regx, "/").split("/");
	    if (path.slice(0, 1) == '/' || path.length === 0) {
	        names.splice(0, 1);
	    }
	    if (path.slice(-1) == '/') {
	        names.splice(names.length - 1, 1);
	    }
	    return names;
	}
	function queryKey(uri, query) {
	    const data = {};
	    query.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function ($0, $1, $2) {
	        if ($1) {
	            data[$1] = $2;
	        }
	    });
	    return data;
	}

	const withEventListeners = typeof addEventListener === "function" &&
	    typeof removeEventListener === "function";
	const OFFLINE_EVENT_LISTENERS = [];
	if (withEventListeners) {
	    // within a ServiceWorker, any event handler for the 'offline' event must be added on the initial evaluation of the
	    // script, so we create one single event listener here which will forward the event to the socket instances
	    addEventListener("offline", () => {
	        OFFLINE_EVENT_LISTENERS.forEach((listener) => listener());
	    }, false);
	}
	/**
	 * This class provides a WebSocket-like interface to connect to an Engine.IO server. The connection will be established
	 * with one of the available low-level transports, like HTTP long-polling, WebSocket, or WebTransport.
	 *
	 * This class comes with an upgrade mechanism, which means that once the connection is established with the first
	 * low-level transport, it will try to upgrade to a better transport.
	 *
	 * @example
	 * import { Socket } from "engine.io-client";
	 *
	 * const socket = new Socket();
	 *
	 * socket.on("open", () => {
	 *   socket.send("hello");
	 * });
	 *
	 */
	let Socket$1 = class Socket extends Emitter {
	    constructor(uri, opts = {}) {
	        var _a, _b;
	        super();
	        this.binaryType = defaultBinaryType;
	        this.writeBuffer = [];
	        this._prevBufferLen = 0;
	        this._upgrades = [];
	        this._pingInterval = -1;
	        this._pingTimeout = -1;
	        this._maxPayload = -1;
	        /**
	         * The expiration timestamp of the {@link _pingTimeoutTimer} object is tracked, in case the timer is throttled and the
	         * callback is not fired on time. This can happen for example when a laptop is suspended or when a phone is locked.
	         */
	        this._pingTimeoutTime = Infinity;
	        if (uri && "object" === typeof uri) {
	            opts = uri;
	            uri = null;
	        }
	        if (uri) {
	            const parsedUri = parse(uri);
	            opts.hostname = parsedUri.host;
	            opts.secure =
	                parsedUri.protocol === "https" || parsedUri.protocol === "wss";
	            opts.port = parsedUri.port;
	            if (parsedUri.query)
	                opts.query = parsedUri.query;
	        }
	        else if (opts.host) {
	            opts.hostname = parse(opts.host).host;
	        }
	        installTimerFunctions(this, opts);
	        this.secure =
	            null != opts.secure
	                ? opts.secure
	                : typeof location !== "undefined" && "https:" === location.protocol;
	        if (opts.hostname && !opts.port) {
	            // if no port is specified manually, use the protocol default
	            opts.port = this.secure ? "443" : "80";
	        }
	        this.hostname =
	            opts.hostname ||
	                (typeof location !== "undefined" ? location.hostname : "localhost");
	        this.port =
	            opts.port ||
	                (typeof location !== "undefined" && location.port
	                    ? location.port
	                    : this.secure
	                        ? "443"
	                        : "80");
	        if (opts.transportImplementations && opts.transports) {
	            throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");
	        }
	        if (opts.transportImplementations ||
	            (((_a = opts.transports) === null || _a === void 0 ? void 0 : _a.length) && typeof opts.transports[0] === "function")) {
	            // 'transports' option as an array of transport implementations is kept for backward compatibility
	            this.transports = [];
	            this._transportsByName = Object.create(null);
	            ((_b = opts.transportImplementations) !== null && _b !== void 0 ? _b : opts.transports).forEach((t) => {
	                const transportName = t.prototype.name;
	                this.transports.push(transportName);
	                this._transportsByName[transportName] = t;
	            });
	        }
	        else {
	            this.transports = opts.transports
	                ? [...opts.transports]
	                : ["polling", "websocket", "webtransport"];
	            this._transportsByName = transports;
	        }
	        this.opts = Object.assign({
	            path: "/engine.io",
	            agent: false,
	            withCredentials: false,
	            upgrade: true,
	            timestampParam: "t",
	            rememberUpgrade: false,
	            addTrailingSlash: true,
	            rejectUnauthorized: true,
	            perMessageDeflate: {
	                threshold: 1024,
	            },
	            transportOptions: {},
	            closeOnBeforeunload: false,
	        }, opts);
	        this.opts.path =
	            this.opts.path.replace(/\/$/, "") +
	                (this.opts.addTrailingSlash ? "/" : "");
	        if (typeof this.opts.query === "string") {
	            this.opts.query = decode(this.opts.query);
	        }
	        if (withEventListeners) {
	            if (this.opts.closeOnBeforeunload) {
	                // Firefox closes the connection when the "beforeunload" event is emitted but not Chrome. This event listener
	                // ensures every browser behaves the same (no "disconnect" event at the Socket.IO level when the page is
	                // closed/reloaded)
	                this._beforeunloadEventListener = () => {
	                    if (this.transport) {
	                        // silently close the transport
	                        this.transport.removeAllListeners();
	                        this.transport.close();
	                    }
	                };
	                addEventListener("beforeunload", this._beforeunloadEventListener, false);
	            }
	            if (this.hostname !== "localhost") {
	                this._offlineEventListener = () => {
	                    this._onClose("transport close", {
	                        description: "network connection lost",
	                    });
	                };
	                OFFLINE_EVENT_LISTENERS.push(this._offlineEventListener);
	            }
	        }
	        if (this.opts.withCredentials) {
	            this._cookieJar = createCookieJar();
	        }
	        this._open();
	    }
	    /**
	     * Creates transport of the given type.
	     *
	     * @param {String} name - transport name
	     * @return {Transport}
	     * @private
	     */
	    createTransport(name) {
	        const query = Object.assign({}, this.opts.query);
	        // append engine.io protocol identifier
	        query.EIO = protocol;
	        // transport name
	        query.transport = name;
	        // session id if we already have one
	        if (this.id)
	            query.sid = this.id;
	        const opts = Object.assign({}, this.opts, {
	            query,
	            socket: this,
	            hostname: this.hostname,
	            secure: this.secure,
	            port: this.port,
	        }, this.opts.transportOptions[name]);
	        return new this._transportsByName[name](opts);
	    }
	    /**
	     * Initializes transport to use and starts probe.
	     *
	     * @private
	     */
	    _open() {
	        if (this.transports.length === 0) {
	            // Emit error on next tick so it can be listened to
	            this.setTimeoutFn(() => {
	                this.emitReserved("error", "No transports available");
	            }, 0);
	            return;
	        }
	        const transportName = this.opts.rememberUpgrade &&
	            Socket.priorWebsocketSuccess &&
	            this.transports.indexOf("websocket") !== -1
	            ? "websocket"
	            : this.transports[0];
	        this.readyState = "opening";
	        const transport = this.createTransport(transportName);
	        transport.open();
	        this.setTransport(transport);
	    }
	    /**
	     * Sets the current transport. Disables the existing one (if any).
	     *
	     * @private
	     */
	    setTransport(transport) {
	        if (this.transport) {
	            this.transport.removeAllListeners();
	        }
	        // set up transport
	        this.transport = transport;
	        // set up transport listeners
	        transport
	            .on("drain", this._onDrain.bind(this))
	            .on("packet", this._onPacket.bind(this))
	            .on("error", this._onError.bind(this))
	            .on("close", (reason) => this._onClose("transport close", reason));
	    }
	    /**
	     * Probes a transport.
	     *
	     * @param {String} name - transport name
	     * @private
	     */
	    _probe(name) {
	        let transport = this.createTransport(name);
	        let failed = false;
	        Socket.priorWebsocketSuccess = false;
	        const onTransportOpen = () => {
	            if (failed)
	                return;
	            transport.send([{ type: "ping", data: "probe" }]);
	            transport.once("packet", (msg) => {
	                if (failed)
	                    return;
	                if ("pong" === msg.type && "probe" === msg.data) {
	                    this.upgrading = true;
	                    this.emitReserved("upgrading", transport);
	                    if (!transport)
	                        return;
	                    Socket.priorWebsocketSuccess = "websocket" === transport.name;
	                    this.transport.pause(() => {
	                        if (failed)
	                            return;
	                        if ("closed" === this.readyState)
	                            return;
	                        cleanup();
	                        this.setTransport(transport);
	                        transport.send([{ type: "upgrade" }]);
	                        this.emitReserved("upgrade", transport);
	                        transport = null;
	                        this.upgrading = false;
	                        this.flush();
	                    });
	                }
	                else {
	                    const err = new Error("probe error");
	                    // @ts-ignore
	                    err.transport = transport.name;
	                    this.emitReserved("upgradeError", err);
	                }
	            });
	        };
	        function freezeTransport() {
	            if (failed)
	                return;
	            // Any callback called by transport should be ignored since now
	            failed = true;
	            cleanup();
	            transport.close();
	            transport = null;
	        }
	        // Handle any error that happens while probing
	        const onerror = (err) => {
	            const error = new Error("probe error: " + err);
	            // @ts-ignore
	            error.transport = transport.name;
	            freezeTransport();
	            this.emitReserved("upgradeError", error);
	        };
	        function onTransportClose() {
	            onerror("transport closed");
	        }
	        // When the socket is closed while we're probing
	        function onclose() {
	            onerror("socket closed");
	        }
	        // When the socket is upgraded while we're probing
	        function onupgrade(to) {
	            if (transport && to.name !== transport.name) {
	                freezeTransport();
	            }
	        }
	        // Remove all listeners on the transport and on self
	        const cleanup = () => {
	            transport.removeListener("open", onTransportOpen);
	            transport.removeListener("error", onerror);
	            transport.removeListener("close", onTransportClose);
	            this.off("close", onclose);
	            this.off("upgrading", onupgrade);
	        };
	        transport.once("open", onTransportOpen);
	        transport.once("error", onerror);
	        transport.once("close", onTransportClose);
	        this.once("close", onclose);
	        this.once("upgrading", onupgrade);
	        if (this._upgrades.indexOf("webtransport") !== -1 &&
	            name !== "webtransport") {
	            // favor WebTransport
	            this.setTimeoutFn(() => {
	                if (!failed) {
	                    transport.open();
	                }
	            }, 200);
	        }
	        else {
	            transport.open();
	        }
	    }
	    /**
	     * Called when connection is deemed open.
	     *
	     * @private
	     */
	    onOpen() {
	        this.readyState = "open";
	        Socket.priorWebsocketSuccess = "websocket" === this.transport.name;
	        this.emitReserved("open");
	        this.flush();
	        if ("open" === this.readyState && this.opts.upgrade) {
	            for (let i = 0; i < this._upgrades.length; i++) {
	                this._probe(this._upgrades[i]);
	            }
	        }
	    }
	    /**
	     * Handles a packet.
	     *
	     * @private
	     */
	    _onPacket(packet) {
	        if ("opening" === this.readyState ||
	            "open" === this.readyState ||
	            "closing" === this.readyState) {
	            this.emitReserved("packet", packet);
	            // Socket is live - any packet counts
	            this.emitReserved("heartbeat");
	            switch (packet.type) {
	                case "open":
	                    this.onHandshake(JSON.parse(packet.data));
	                    break;
	                case "ping":
	                    this._sendPacket("pong");
	                    this.emitReserved("ping");
	                    this.emitReserved("pong");
	                    this._resetPingTimeout();
	                    break;
	                case "error":
	                    const err = new Error("server error");
	                    // @ts-ignore
	                    err.code = packet.data;
	                    this._onError(err);
	                    break;
	                case "message":
	                    this.emitReserved("data", packet.data);
	                    this.emitReserved("message", packet.data);
	                    break;
	            }
	        }
	    }
	    /**
	     * Called upon handshake completion.
	     *
	     * @param {Object} data - handshake obj
	     * @private
	     */
	    onHandshake(data) {
	        this.emitReserved("handshake", data);
	        this.id = data.sid;
	        this.transport.query.sid = data.sid;
	        this._upgrades = this._filterUpgrades(data.upgrades);
	        this._pingInterval = data.pingInterval;
	        this._pingTimeout = data.pingTimeout;
	        this._maxPayload = data.maxPayload;
	        this.onOpen();
	        // In case open handler closes socket
	        if ("closed" === this.readyState)
	            return;
	        this._resetPingTimeout();
	    }
	    /**
	     * Sets and resets ping timeout timer based on server pings.
	     *
	     * @private
	     */
	    _resetPingTimeout() {
	        this.clearTimeoutFn(this._pingTimeoutTimer);
	        const delay = this._pingInterval + this._pingTimeout;
	        this._pingTimeoutTime = Date.now() + delay;
	        this._pingTimeoutTimer = this.setTimeoutFn(() => {
	            this._onClose("ping timeout");
	        }, delay);
	        if (this.opts.autoUnref) {
	            this._pingTimeoutTimer.unref();
	        }
	    }
	    /**
	     * Called on `drain` event
	     *
	     * @private
	     */
	    _onDrain() {
	        this.writeBuffer.splice(0, this._prevBufferLen);
	        // setting prevBufferLen = 0 is very important
	        // for example, when upgrading, upgrade packet is sent over,
	        // and a nonzero prevBufferLen could cause problems on `drain`
	        this._prevBufferLen = 0;
	        if (0 === this.writeBuffer.length) {
	            this.emitReserved("drain");
	        }
	        else {
	            this.flush();
	        }
	    }
	    /**
	     * Flush write buffers.
	     *
	     * @private
	     */
	    flush() {
	        if ("closed" !== this.readyState &&
	            this.transport.writable &&
	            !this.upgrading &&
	            this.writeBuffer.length) {
	            const packets = this._getWritablePackets();
	            this.transport.send(packets);
	            // keep track of current length of writeBuffer
	            // splice writeBuffer and callbackBuffer on `drain`
	            this._prevBufferLen = packets.length;
	            this.emitReserved("flush");
	        }
	    }
	    /**
	     * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
	     * long-polling)
	     *
	     * @private
	     */
	    _getWritablePackets() {
	        const shouldCheckPayloadSize = this._maxPayload &&
	            this.transport.name === "polling" &&
	            this.writeBuffer.length > 1;
	        if (!shouldCheckPayloadSize) {
	            return this.writeBuffer;
	        }
	        let payloadSize = 1; // first packet type
	        for (let i = 0; i < this.writeBuffer.length; i++) {
	            const data = this.writeBuffer[i].data;
	            if (data) {
	                payloadSize += byteLength(data);
	            }
	            if (i > 0 && payloadSize > this._maxPayload) {
	                return this.writeBuffer.slice(0, i);
	            }
	            payloadSize += 2; // separator + packet type
	        }
	        return this.writeBuffer;
	    }
	    /**
	     * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
	     *
	     * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
	     * `write()` method then the message would not be buffered by the Socket.IO client.
	     *
	     * @return {boolean}
	     * @private
	     */
	    /* private */ _hasPingExpired() {
	        if (!this._pingTimeoutTime)
	            return true;
	        const hasExpired = Date.now() > this._pingTimeoutTime;
	        if (hasExpired) {
	            this._pingTimeoutTime = 0;
	            nextTick(() => {
	                this._onClose("ping timeout");
	            }, this.setTimeoutFn);
	        }
	        return hasExpired;
	    }
	    /**
	     * Sends a message.
	     *
	     * @param {String} msg - message.
	     * @param {Object} options.
	     * @param {Function} fn - callback function.
	     * @return {Socket} for chaining.
	     */
	    write(msg, options, fn) {
	        this._sendPacket("message", msg, options, fn);
	        return this;
	    }
	    /**
	     * Sends a message. Alias of {@link Socket#write}.
	     *
	     * @param {String} msg - message.
	     * @param {Object} options.
	     * @param {Function} fn - callback function.
	     * @return {Socket} for chaining.
	     */
	    send(msg, options, fn) {
	        this._sendPacket("message", msg, options, fn);
	        return this;
	    }
	    /**
	     * Sends a packet.
	     *
	     * @param {String} type - packet type.
	     * @param {String} data.
	     * @param {Object} options.
	     * @param {Function} fn - callback function.
	     * @private
	     */
	    _sendPacket(type, data, options, fn) {
	        if ("function" === typeof data) {
	            fn = data;
	            data = undefined;
	        }
	        if ("function" === typeof options) {
	            fn = options;
	            options = null;
	        }
	        if ("closing" === this.readyState || "closed" === this.readyState) {
	            return;
	        }
	        options = options || {};
	        options.compress = false !== options.compress;
	        const packet = {
	            type: type,
	            data: data,
	            options: options,
	        };
	        this.emitReserved("packetCreate", packet);
	        this.writeBuffer.push(packet);
	        if (fn)
	            this.once("flush", fn);
	        this.flush();
	    }
	    /**
	     * Closes the connection.
	     */
	    close() {
	        const close = () => {
	            this._onClose("forced close");
	            this.transport.close();
	        };
	        const cleanupAndClose = () => {
	            this.off("upgrade", cleanupAndClose);
	            this.off("upgradeError", cleanupAndClose);
	            close();
	        };
	        const waitForUpgrade = () => {
	            // wait for upgrade to finish since we can't send packets while pausing a transport
	            this.once("upgrade", cleanupAndClose);
	            this.once("upgradeError", cleanupAndClose);
	        };
	        if ("opening" === this.readyState || "open" === this.readyState) {
	            this.readyState = "closing";
	            if (this.writeBuffer.length) {
	                this.once("drain", () => {
	                    if (this.upgrading) {
	                        waitForUpgrade();
	                    }
	                    else {
	                        close();
	                    }
	                });
	            }
	            else if (this.upgrading) {
	                waitForUpgrade();
	            }
	            else {
	                close();
	            }
	        }
	        return this;
	    }
	    /**
	     * Called upon transport error
	     *
	     * @private
	     */
	    _onError(err) {
	        Socket.priorWebsocketSuccess = false;
	        if (this.opts.tryAllTransports &&
	            this.transports.length > 1 &&
	            this.readyState === "opening") {
	            this.transports.shift();
	            return this._open();
	        }
	        this.emitReserved("error", err);
	        this._onClose("transport error", err);
	    }
	    /**
	     * Called upon transport close.
	     *
	     * @private
	     */
	    _onClose(reason, description) {
	        if ("opening" === this.readyState ||
	            "open" === this.readyState ||
	            "closing" === this.readyState) {
	            // clear timers
	            this.clearTimeoutFn(this._pingTimeoutTimer);
	            // stop event from firing again for transport
	            this.transport.removeAllListeners("close");
	            // ensure transport won't stay open
	            this.transport.close();
	            // ignore further transport communication
	            this.transport.removeAllListeners();
	            if (withEventListeners) {
	                if (this._beforeunloadEventListener) {
	                    removeEventListener("beforeunload", this._beforeunloadEventListener, false);
	                }
	                if (this._offlineEventListener) {
	                    const i = OFFLINE_EVENT_LISTENERS.indexOf(this._offlineEventListener);
	                    if (i !== -1) {
	                        OFFLINE_EVENT_LISTENERS.splice(i, 1);
	                    }
	                }
	            }
	            // set ready state
	            this.readyState = "closed";
	            // clear session id
	            this.id = null;
	            // emit close event
	            this.emitReserved("close", reason, description);
	            // clean buffers after, so users can still
	            // grab the buffers on `close` event
	            this.writeBuffer = [];
	            this._prevBufferLen = 0;
	        }
	    }
	    /**
	     * Filters upgrades, returning only those matching client transports.
	     *
	     * @param {Array} upgrades - server upgrades
	     * @private
	     */
	    _filterUpgrades(upgrades) {
	        const filteredUpgrades = [];
	        for (let i = 0; i < upgrades.length; i++) {
	            if (~this.transports.indexOf(upgrades[i]))
	                filteredUpgrades.push(upgrades[i]);
	        }
	        return filteredUpgrades;
	    }
	};
	Socket$1.protocol = protocol;

	/**
	 * URL parser.
	 *
	 * @param uri - url
	 * @param path - the request path of the connection
	 * @param loc - An object meant to mimic window.location.
	 *        Defaults to window.location.
	 * @public
	 */
	function url(uri, path = "", loc) {
	    let obj = uri;
	    // default to window.location
	    loc = loc || (typeof location !== "undefined" && location);
	    if (null == uri)
	        uri = loc.protocol + "//" + loc.host;
	    // relative path support
	    if (typeof uri === "string") {
	        if ("/" === uri.charAt(0)) {
	            if ("/" === uri.charAt(1)) {
	                uri = loc.protocol + uri;
	            }
	            else {
	                uri = loc.host + uri;
	            }
	        }
	        if (!/^(https?|wss?):\/\//.test(uri)) {
	            if ("undefined" !== typeof loc) {
	                uri = loc.protocol + "//" + uri;
	            }
	            else {
	                uri = "https://" + uri;
	            }
	        }
	        // parse
	        obj = parse(uri);
	    }
	    // make sure we treat `localhost:80` and `localhost` equally
	    if (!obj.port) {
	        if (/^(http|ws)$/.test(obj.protocol)) {
	            obj.port = "80";
	        }
	        else if (/^(http|ws)s$/.test(obj.protocol)) {
	            obj.port = "443";
	        }
	    }
	    obj.path = obj.path || "/";
	    const ipv6 = obj.host.indexOf(":") !== -1;
	    const host = ipv6 ? "[" + obj.host + "]" : obj.host;
	    // define unique id
	    obj.id = obj.protocol + "://" + host + ":" + obj.port + path;
	    // define href
	    obj.href =
	        obj.protocol +
	            "://" +
	            host +
	            (loc && loc.port === obj.port ? "" : ":" + obj.port);
	    return obj;
	}

	const withNativeArrayBuffer = typeof ArrayBuffer === "function";
	const isView = (obj) => {
	    return typeof ArrayBuffer.isView === "function"
	        ? ArrayBuffer.isView(obj)
	        : obj.buffer instanceof ArrayBuffer;
	};
	const toString = Object.prototype.toString;
	const withNativeBlob = typeof Blob === "function" ||
	    (typeof Blob !== "undefined" &&
	        toString.call(Blob) === "[object BlobConstructor]");
	const withNativeFile = typeof File === "function" ||
	    (typeof File !== "undefined" &&
	        toString.call(File) === "[object FileConstructor]");
	/**
	 * Returns true if obj is a Buffer, an ArrayBuffer, a Blob or a File.
	 *
	 * @private
	 */
	function isBinary(obj) {
	    return ((withNativeArrayBuffer && (obj instanceof ArrayBuffer || isView(obj))) ||
	        (withNativeBlob && obj instanceof Blob) ||
	        (withNativeFile && obj instanceof File));
	}
	function hasBinary(obj, toJSON) {
	    if (!obj || typeof obj !== "object") {
	        return false;
	    }
	    if (Array.isArray(obj)) {
	        for (let i = 0, l = obj.length; i < l; i++) {
	            if (hasBinary(obj[i])) {
	                return true;
	            }
	        }
	        return false;
	    }
	    if (isBinary(obj)) {
	        return true;
	    }
	    if (obj.toJSON &&
	        typeof obj.toJSON === "function" &&
	        arguments.length === 1) {
	        return hasBinary(obj.toJSON(), true);
	    }
	    for (const key in obj) {
	        if (Object.prototype.hasOwnProperty.call(obj, key) && hasBinary(obj[key])) {
	            return true;
	        }
	    }
	    return false;
	}

	/**
	 * Replaces every Buffer | ArrayBuffer | Blob | File in packet with a numbered placeholder.
	 *
	 * @param {Object} packet - socket.io event packet
	 * @return {Object} with deconstructed packet and list of buffers
	 * @public
	 */
	function deconstructPacket(packet) {
	    const buffers = [];
	    const packetData = packet.data;
	    const pack = packet;
	    pack.data = _deconstructPacket(packetData, buffers);
	    pack.attachments = buffers.length; // number of binary 'attachments'
	    return { packet: pack, buffers: buffers };
	}
	function _deconstructPacket(data, buffers, toJSON) {
	    if (!data)
	        return data;
	    if (isBinary(data)) {
	        const placeholder = { _placeholder: true, num: buffers.length };
	        buffers.push(data);
	        return placeholder;
	    }
	    else if (Array.isArray(data)) {
	        const newData = new Array(data.length);
	        for (let i = 0; i < data.length; i++) {
	            newData[i] = _deconstructPacket(data[i], buffers);
	        }
	        return newData;
	    }
	    else if (typeof data === "object" && !(data instanceof Date)) {
	        if (data.toJSON && typeof data.toJSON === "function" && !toJSON) {
	            return _deconstructPacket(data.toJSON(), buffers, true);
	        }
	        const newData = {};
	        for (const key in data) {
	            if (Object.prototype.hasOwnProperty.call(data, key)) {
	                newData[key] = _deconstructPacket(data[key], buffers);
	            }
	        }
	        return newData;
	    }
	    return data;
	}
	/**
	 * Reconstructs a binary packet from its placeholder packet and buffers
	 *
	 * @param {Object} packet - event packet with placeholders
	 * @param {Array} buffers - binary buffers to put in placeholder positions
	 * @return {Object} reconstructed packet
	 * @public
	 */
	function reconstructPacket(packet, buffers) {
	    packet.data = _reconstructPacket(packet.data, buffers);
	    delete packet.attachments; // no longer useful
	    return packet;
	}
	function _reconstructPacket(data, buffers) {
	    if (!data)
	        return data;
	    if (data && data._placeholder === true) {
	        const isIndexValid = typeof data.num === "number" &&
	            data.num >= 0 &&
	            data.num < buffers.length;
	        if (isIndexValid) {
	            return buffers[data.num]; // appropriate buffer (should be natural order anyway)
	        }
	        else {
	            throw new Error("illegal attachments");
	        }
	    }
	    else if (Array.isArray(data)) {
	        for (let i = 0; i < data.length; i++) {
	            data[i] = _reconstructPacket(data[i], buffers);
	        }
	    }
	    else if (typeof data === "object") {
	        for (const key in data) {
	            if (Object.prototype.hasOwnProperty.call(data, key)) {
	                data[key] = _reconstructPacket(data[key], buffers);
	            }
	        }
	    }
	    return data;
	}

	/**
	 * These strings must not be used as event names, as they have a special meaning.
	 */
	const RESERVED_EVENTS$1 = [
	    "connect", // used on the client side
	    "connect_error", // used on the client side
	    "disconnect", // used on both sides
	    "disconnecting", // used on the server side
	    "newListener", // used by the Node.js EventEmitter
	    "removeListener", // used by the Node.js EventEmitter
	];
	var PacketType;
	(function (PacketType) {
	    PacketType[PacketType["CONNECT"] = 0] = "CONNECT";
	    PacketType[PacketType["DISCONNECT"] = 1] = "DISCONNECT";
	    PacketType[PacketType["EVENT"] = 2] = "EVENT";
	    PacketType[PacketType["ACK"] = 3] = "ACK";
	    PacketType[PacketType["CONNECT_ERROR"] = 4] = "CONNECT_ERROR";
	    PacketType[PacketType["BINARY_EVENT"] = 5] = "BINARY_EVENT";
	    PacketType[PacketType["BINARY_ACK"] = 6] = "BINARY_ACK";
	})(PacketType || (PacketType = {}));
	/**
	 * A socket.io Encoder instance
	 */
	class Encoder {
	    /**
	     * Encoder constructor
	     *
	     * @param {function} replacer - custom replacer to pass down to JSON.parse
	     */
	    constructor(replacer) {
	        this.replacer = replacer;
	    }
	    /**
	     * Encode a packet as a single string if non-binary, or as a
	     * buffer sequence, depending on packet type.
	     *
	     * @param {Object} obj - packet object
	     */
	    encode(obj) {
	        if (obj.type === PacketType.EVENT || obj.type === PacketType.ACK) {
	            if (hasBinary(obj)) {
	                return this.encodeAsBinary({
	                    type: obj.type === PacketType.EVENT
	                        ? PacketType.BINARY_EVENT
	                        : PacketType.BINARY_ACK,
	                    nsp: obj.nsp,
	                    data: obj.data,
	                    id: obj.id,
	                });
	            }
	        }
	        return [this.encodeAsString(obj)];
	    }
	    /**
	     * Encode packet as string.
	     */
	    encodeAsString(obj) {
	        // first is type
	        let str = "" + obj.type;
	        // attachments if we have them
	        if (obj.type === PacketType.BINARY_EVENT ||
	            obj.type === PacketType.BINARY_ACK) {
	            str += obj.attachments + "-";
	        }
	        // if we have a namespace other than `/`
	        // we append it followed by a comma `,`
	        if (obj.nsp && "/" !== obj.nsp) {
	            str += obj.nsp + ",";
	        }
	        // immediately followed by the id
	        if (null != obj.id) {
	            str += obj.id;
	        }
	        // json data
	        if (null != obj.data) {
	            str += JSON.stringify(obj.data, this.replacer);
	        }
	        return str;
	    }
	    /**
	     * Encode packet as 'buffer sequence' by removing blobs, and
	     * deconstructing packet into object with placeholders and
	     * a list of buffers.
	     */
	    encodeAsBinary(obj) {
	        const deconstruction = deconstructPacket(obj);
	        const pack = this.encodeAsString(deconstruction.packet);
	        const buffers = deconstruction.buffers;
	        buffers.unshift(pack); // add packet info to beginning of data list
	        return buffers; // write all the buffers
	    }
	}
	/**
	 * A socket.io Decoder instance
	 *
	 * @return {Object} decoder
	 */
	class Decoder extends Emitter {
	    /**
	     * Decoder constructor
	     */
	    constructor(opts) {
	        super();
	        this.opts = Object.assign({
	            reviver: undefined,
	            maxAttachments: 10,
	        }, typeof opts === "function" ? { reviver: opts } : opts);
	    }
	    /**
	     * Decodes an encoded packet string into packet JSON.
	     *
	     * @param {String} obj - encoded packet
	     */
	    add(obj) {
	        let packet;
	        if (typeof obj === "string") {
	            if (this.reconstructor) {
	                throw new Error("got plaintext data when reconstructing a packet");
	            }
	            packet = this.decodeString(obj);
	            const isBinaryEvent = packet.type === PacketType.BINARY_EVENT;
	            if (isBinaryEvent || packet.type === PacketType.BINARY_ACK) {
	                packet.type = isBinaryEvent ? PacketType.EVENT : PacketType.ACK;
	                // binary packet's json
	                this.reconstructor = new BinaryReconstructor(packet);
	            }
	            else {
	                // non-binary full packet
	                super.emitReserved("decoded", packet);
	            }
	        }
	        else if (isBinary(obj) || obj.base64) {
	            // raw binary data
	            if (!this.reconstructor) {
	                throw new Error("got binary data when not reconstructing a packet");
	            }
	            else {
	                packet = this.reconstructor.takeBinaryData(obj);
	                if (packet) {
	                    // received final buffer
	                    this.reconstructor = null;
	                    super.emitReserved("decoded", packet);
	                }
	            }
	        }
	        else {
	            throw new Error("Unknown type: " + obj);
	        }
	    }
	    /**
	     * Decode a packet String (JSON data)
	     *
	     * @param {String} str
	     * @return {Object} packet
	     */
	    decodeString(str) {
	        let i = 0;
	        // look up type
	        const p = {
	            type: Number(str.charAt(0)),
	        };
	        if (PacketType[p.type] === undefined) {
	            throw new Error("unknown packet type " + p.type);
	        }
	        // look up attachments if type binary
	        if (p.type === PacketType.BINARY_EVENT ||
	            p.type === PacketType.BINARY_ACK) {
	            const start = i + 1;
	            while (str.charAt(++i) !== "-" && i != str.length) { }
	            const buf = str.substring(start, i);
	            if (buf != Number(buf) || str.charAt(i) !== "-") {
	                throw new Error("Illegal attachments");
	            }
	            const n = Number(buf);
	            if (!isInteger(n) || n < 1) {
	                throw new Error("Illegal attachments");
	            }
	            else if (n > this.opts.maxAttachments) {
	                throw new Error("too many attachments");
	            }
	            p.attachments = n;
	        }
	        // look up namespace (if any)
	        if ("/" === str.charAt(i + 1)) {
	            const start = i + 1;
	            while (++i) {
	                const c = str.charAt(i);
	                if ("," === c)
	                    break;
	                if (i === str.length)
	                    break;
	            }
	            p.nsp = str.substring(start, i);
	        }
	        else {
	            p.nsp = "/";
	        }
	        // look up id
	        const next = str.charAt(i + 1);
	        if ("" !== next && Number(next) == next) {
	            const start = i + 1;
	            while (++i) {
	                const c = str.charAt(i);
	                if (null == c || Number(c) != c) {
	                    --i;
	                    break;
	                }
	                if (i === str.length)
	                    break;
	            }
	            p.id = Number(str.substring(start, i + 1));
	        }
	        // look up json data
	        if (str.charAt(++i)) {
	            const payload = this.tryParse(str.substr(i));
	            if (Decoder.isPayloadValid(p.type, payload)) {
	                p.data = payload;
	            }
	            else {
	                throw new Error("invalid payload");
	            }
	        }
	        return p;
	    }
	    tryParse(str) {
	        try {
	            return JSON.parse(str, this.opts.reviver);
	        }
	        catch (e) {
	            return false;
	        }
	    }
	    static isPayloadValid(type, payload) {
	        switch (type) {
	            case PacketType.CONNECT:
	                return isObject(payload);
	            case PacketType.DISCONNECT:
	                return payload === undefined;
	            case PacketType.CONNECT_ERROR:
	                return typeof payload === "string" || isObject(payload);
	            case PacketType.EVENT:
	            case PacketType.BINARY_EVENT:
	                return (Array.isArray(payload) &&
	                    (typeof payload[0] === "number" ||
	                        (typeof payload[0] === "string" &&
	                            RESERVED_EVENTS$1.indexOf(payload[0]) === -1)));
	            case PacketType.ACK:
	            case PacketType.BINARY_ACK:
	                return Array.isArray(payload);
	        }
	    }
	    /**
	     * Deallocates a parser's resources
	     */
	    destroy() {
	        if (this.reconstructor) {
	            this.reconstructor.finishedReconstruction();
	            this.reconstructor = null;
	        }
	    }
	}
	/**
	 * A manager of a binary event's 'buffer sequence'. Should
	 * be constructed whenever a packet of type BINARY_EVENT is
	 * decoded.
	 *
	 * @param {Object} packet
	 * @return {BinaryReconstructor} initialized reconstructor
	 */
	class BinaryReconstructor {
	    constructor(packet) {
	        this.packet = packet;
	        this.buffers = [];
	        this.reconPack = packet;
	    }
	    /**
	     * Method to be called when binary data received from connection
	     * after a BINARY_EVENT packet.
	     *
	     * @param {Buffer | ArrayBuffer} binData - the raw binary data received
	     * @return {null | Object} returns null if more binary data is expected or
	     *   a reconstructed packet object if all buffers have been received.
	     */
	    takeBinaryData(binData) {
	        this.buffers.push(binData);
	        if (this.buffers.length === this.reconPack.attachments) {
	            // done with buffer list
	            const packet = reconstructPacket(this.reconPack, this.buffers);
	            this.finishedReconstruction();
	            return packet;
	        }
	        return null;
	    }
	    /**
	     * Cleans up binary packet reconstruction variables.
	     */
	    finishedReconstruction() {
	        this.reconPack = null;
	        this.buffers = [];
	    }
	}
	// see https://caniuse.com/mdn-javascript_builtins_number_isinteger
	const isInteger = Number.isInteger ||
	    function (value) {
	        return (typeof value === "number" &&
	            isFinite(value) &&
	            Math.floor(value) === value);
	    };
	// see https://stackoverflow.com/questions/8511281/check-if-a-value-is-an-object-in-javascript
	function isObject(value) {
	    return Object.prototype.toString.call(value) === "[object Object]";
	}

	var parser = /*#__PURE__*/Object.freeze({
		__proto__: null,
		Decoder: Decoder,
		Encoder: Encoder,
		get PacketType () { return PacketType; }
	});

	function on(obj, ev, fn) {
	    obj.on(ev, fn);
	    return function subDestroy() {
	        obj.off(ev, fn);
	    };
	}

	/**
	 * Internal events.
	 * These events can't be emitted by the user.
	 */
	const RESERVED_EVENTS = Object.freeze({
	    connect: 1,
	    connect_error: 1,
	    disconnect: 1,
	    disconnecting: 1,
	    // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
	    newListener: 1,
	    removeListener: 1,
	});
	/**
	 * A Socket is the fundamental class for interacting with the server.
	 *
	 * A Socket belongs to a certain Namespace (by default /) and uses an underlying {@link Manager} to communicate.
	 *
	 * @example
	 * const socket = io();
	 *
	 * socket.on("connect", () => {
	 *   console.log("connected");
	 * });
	 *
	 * // send an event to the server
	 * socket.emit("foo", "bar");
	 *
	 * socket.on("foobar", () => {
	 *   // an event was received from the server
	 * });
	 *
	 * // upon disconnection
	 * socket.on("disconnect", (reason) => {
	 *   console.log(`disconnected due to ${reason}`);
	 * });
	 */
	class Socket extends Emitter {
	    /**
	     * `Socket` constructor.
	     */
	    constructor(io, nsp, opts) {
	        super();
	        /**
	         * Whether the socket is currently connected to the server.
	         *
	         * @example
	         * const socket = io();
	         *
	         * socket.on("connect", () => {
	         *   console.log(socket.connected); // true
	         * });
	         *
	         * socket.on("disconnect", () => {
	         *   console.log(socket.connected); // false
	         * });
	         */
	        this.connected = false;
	        /**
	         * Whether the connection state was recovered after a temporary disconnection. In that case, any missed packets will
	         * be transmitted by the server.
	         */
	        this.recovered = false;
	        /**
	         * Buffer for packets received before the CONNECT packet
	         */
	        this.receiveBuffer = [];
	        /**
	         * Buffer for packets that will be sent once the socket is connected
	         */
	        this.sendBuffer = [];
	        /**
	         * The queue of packets to be sent with retry in case of failure.
	         *
	         * Packets are sent one by one, each waiting for the server acknowledgement, in order to guarantee the delivery order.
	         * @private
	         */
	        this._queue = [];
	        /**
	         * A sequence to generate the ID of the {@link QueuedPacket}.
	         * @private
	         */
	        this._queueSeq = 0;
	        this.ids = 0;
	        /**
	         * A map containing acknowledgement handlers.
	         *
	         * The `withError` attribute is used to differentiate handlers that accept an error as first argument:
	         *
	         * - `socket.emit("test", (err, value) => { ... })` with `ackTimeout` option
	         * - `socket.timeout(5000).emit("test", (err, value) => { ... })`
	         * - `const value = await socket.emitWithAck("test")`
	         *
	         * From those that don't:
	         *
	         * - `socket.emit("test", (value) => { ... });`
	         *
	         * In the first case, the handlers will be called with an error when:
	         *
	         * - the timeout is reached
	         * - the socket gets disconnected
	         *
	         * In the second case, the handlers will be simply discarded upon disconnection, since the client will never receive
	         * an acknowledgement from the server.
	         *
	         * @private
	         */
	        this.acks = {};
	        this.flags = {};
	        this.io = io;
	        this.nsp = nsp;
	        if (opts && opts.auth) {
	            this.auth = opts.auth;
	        }
	        this._opts = Object.assign({}, opts);
	        if (this.io._autoConnect)
	            this.open();
	    }
	    /**
	     * Whether the socket is currently disconnected
	     *
	     * @example
	     * const socket = io();
	     *
	     * socket.on("connect", () => {
	     *   console.log(socket.disconnected); // false
	     * });
	     *
	     * socket.on("disconnect", () => {
	     *   console.log(socket.disconnected); // true
	     * });
	     */
	    get disconnected() {
	        return !this.connected;
	    }
	    /**
	     * Subscribe to open, close and packet events
	     *
	     * @private
	     */
	    subEvents() {
	        if (this.subs)
	            return;
	        const io = this.io;
	        this.subs = [
	            on(io, "open", this.onopen.bind(this)),
	            on(io, "packet", this.onpacket.bind(this)),
	            on(io, "error", this.onerror.bind(this)),
	            on(io, "close", this.onclose.bind(this)),
	        ];
	    }
	    /**
	     * Whether the Socket will try to reconnect when its Manager connects or reconnects.
	     *
	     * @example
	     * const socket = io();
	     *
	     * console.log(socket.active); // true
	     *
	     * socket.on("disconnect", (reason) => {
	     *   if (reason === "io server disconnect") {
	     *     // the disconnection was initiated by the server, you need to manually reconnect
	     *     console.log(socket.active); // false
	     *   }
	     *   // else the socket will automatically try to reconnect
	     *   console.log(socket.active); // true
	     * });
	     */
	    get active() {
	        return !!this.subs;
	    }
	    /**
	     * "Opens" the socket.
	     *
	     * @example
	     * const socket = io({
	     *   autoConnect: false
	     * });
	     *
	     * socket.connect();
	     */
	    connect() {
	        if (this.connected)
	            return this;
	        this.subEvents();
	        if (!this.io["_reconnecting"])
	            this.io.open(); // ensure open
	        if ("open" === this.io._readyState)
	            this.onopen();
	        return this;
	    }
	    /**
	     * Alias for {@link connect()}.
	     */
	    open() {
	        return this.connect();
	    }
	    /**
	     * Sends a `message` event.
	     *
	     * This method mimics the WebSocket.send() method.
	     *
	     * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
	     *
	     * @example
	     * socket.send("hello");
	     *
	     * // this is equivalent to
	     * socket.emit("message", "hello");
	     *
	     * @return self
	     */
	    send(...args) {
	        args.unshift("message");
	        this.emit.apply(this, args);
	        return this;
	    }
	    /**
	     * Override `emit`.
	     * If the event is in `events`, it's emitted normally.
	     *
	     * @example
	     * socket.emit("hello", "world");
	     *
	     * // all serializable datastructures are supported (no need to call JSON.stringify)
	     * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
	     *
	     * // with an acknowledgement from the server
	     * socket.emit("hello", "world", (val) => {
	     *   // ...
	     * });
	     *
	     * @return self
	     */
	    emit(ev, ...args) {
	        var _a, _b, _c;
	        if (RESERVED_EVENTS.hasOwnProperty(ev)) {
	            throw new Error('"' + ev.toString() + '" is a reserved event name');
	        }
	        args.unshift(ev);
	        if (this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) {
	            this._addToQueue(args);
	            return this;
	        }
	        const packet = {
	            type: PacketType.EVENT,
	            data: args,
	        };
	        packet.options = {};
	        packet.options.compress = this.flags.compress !== false;
	        // event ack callback
	        if ("function" === typeof args[args.length - 1]) {
	            const id = this.ids++;
	            const ack = args.pop();
	            this._registerAckCallback(id, ack);
	            packet.id = id;
	        }
	        const isTransportWritable = (_b = (_a = this.io.engine) === null || _a === void 0 ? void 0 : _a.transport) === null || _b === void 0 ? void 0 : _b.writable;
	        const isConnected = this.connected && !((_c = this.io.engine) === null || _c === void 0 ? void 0 : _c._hasPingExpired());
	        const discardPacket = this.flags.volatile && !isTransportWritable;
	        if (discardPacket) ;
	        else if (isConnected) {
	            this.notifyOutgoingListeners(packet);
	            this.packet(packet);
	        }
	        else {
	            this.sendBuffer.push(packet);
	        }
	        this.flags = {};
	        return this;
	    }
	    /**
	     * @private
	     */
	    _registerAckCallback(id, ack) {
	        var _a;
	        const timeout = (_a = this.flags.timeout) !== null && _a !== void 0 ? _a : this._opts.ackTimeout;
	        if (timeout === undefined) {
	            this.acks[id] = ack;
	            return;
	        }
	        // @ts-ignore
	        const timer = this.io.setTimeoutFn(() => {
	            delete this.acks[id];
	            for (let i = 0; i < this.sendBuffer.length; i++) {
	                if (this.sendBuffer[i].id === id) {
	                    this.sendBuffer.splice(i, 1);
	                }
	            }
	            ack.call(this, new Error("operation has timed out"));
	        }, timeout);
	        const fn = (...args) => {
	            // @ts-ignore
	            this.io.clearTimeoutFn(timer);
	            ack.apply(this, args);
	        };
	        fn.withError = true;
	        this.acks[id] = fn;
	    }
	    /**
	     * Emits an event and waits for an acknowledgement
	     *
	     * @example
	     * // without timeout
	     * const response = await socket.emitWithAck("hello", "world");
	     *
	     * // with a specific timeout
	     * try {
	     *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
	     * } catch (err) {
	     *   // the server did not acknowledge the event in the given delay
	     * }
	     *
	     * @return a Promise that will be fulfilled when the server acknowledges the event
	     */
	    emitWithAck(ev, ...args) {
	        return new Promise((resolve, reject) => {
	            const fn = (arg1, arg2) => {
	                return arg1 ? reject(arg1) : resolve(arg2);
	            };
	            fn.withError = true;
	            args.push(fn);
	            this.emit(ev, ...args);
	        });
	    }
	    /**
	     * Add the packet to the queue.
	     * @param args
	     * @private
	     */
	    _addToQueue(args) {
	        let ack;
	        if (typeof args[args.length - 1] === "function") {
	            ack = args.pop();
	        }
	        const packet = {
	            id: this._queueSeq++,
	            tryCount: 0,
	            pending: false,
	            args,
	            flags: Object.assign({ fromQueue: true }, this.flags),
	        };
	        args.push((err, ...responseArgs) => {
	            if (packet !== this._queue[0]) ;
	            const hasError = err !== null;
	            if (hasError) {
	                if (packet.tryCount > this._opts.retries) {
	                    this._queue.shift();
	                    if (ack) {
	                        ack(err);
	                    }
	                }
	            }
	            else {
	                this._queue.shift();
	                if (ack) {
	                    ack(null, ...responseArgs);
	                }
	            }
	            packet.pending = false;
	            return this._drainQueue();
	        });
	        this._queue.push(packet);
	        this._drainQueue();
	    }
	    /**
	     * Send the first packet of the queue, and wait for an acknowledgement from the server.
	     * @param force - whether to resend a packet that has not been acknowledged yet
	     *
	     * @private
	     */
	    _drainQueue(force = false) {
	        if (!this.connected || this._queue.length === 0) {
	            return;
	        }
	        const packet = this._queue[0];
	        if (packet.pending && !force) {
	            return;
	        }
	        packet.pending = true;
	        packet.tryCount++;
	        this.flags = packet.flags;
	        this.emit.apply(this, packet.args);
	    }
	    /**
	     * Sends a packet.
	     *
	     * @param packet
	     * @private
	     */
	    packet(packet) {
	        packet.nsp = this.nsp;
	        this.io._packet(packet);
	    }
	    /**
	     * Called upon engine `open`.
	     *
	     * @private
	     */
	    onopen() {
	        if (typeof this.auth == "function") {
	            this.auth((data) => {
	                this._sendConnectPacket(data);
	            });
	        }
	        else {
	            this._sendConnectPacket(this.auth);
	        }
	    }
	    /**
	     * Sends a CONNECT packet to initiate the Socket.IO session.
	     *
	     * @param data
	     * @private
	     */
	    _sendConnectPacket(data) {
	        this.packet({
	            type: PacketType.CONNECT,
	            data: this._pid
	                ? Object.assign({ pid: this._pid, offset: this._lastOffset }, data)
	                : data,
	        });
	    }
	    /**
	     * Called upon engine or manager `error`.
	     *
	     * @param err
	     * @private
	     */
	    onerror(err) {
	        if (!this.connected) {
	            this.emitReserved("connect_error", err);
	        }
	    }
	    /**
	     * Called upon engine `close`.
	     *
	     * @param reason
	     * @param description
	     * @private
	     */
	    onclose(reason, description) {
	        this.connected = false;
	        delete this.id;
	        this.emitReserved("disconnect", reason, description);
	        this._clearAcks();
	    }
	    /**
	     * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
	     * the server.
	     *
	     * @private
	     */
	    _clearAcks() {
	        Object.keys(this.acks).forEach((id) => {
	            const isBuffered = this.sendBuffer.some((packet) => String(packet.id) === id);
	            if (!isBuffered) {
	                // note: handlers that do not accept an error as first argument are ignored here
	                const ack = this.acks[id];
	                delete this.acks[id];
	                if (ack.withError) {
	                    ack.call(this, new Error("socket has been disconnected"));
	                }
	            }
	        });
	    }
	    /**
	     * Called with socket packet.
	     *
	     * @param packet
	     * @private
	     */
	    onpacket(packet) {
	        const sameNamespace = packet.nsp === this.nsp;
	        if (!sameNamespace)
	            return;
	        switch (packet.type) {
	            case PacketType.CONNECT:
	                if (packet.data && packet.data.sid) {
	                    this.onconnect(packet.data.sid, packet.data.pid);
	                }
	                else {
	                    this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
	                }
	                break;
	            case PacketType.EVENT:
	            case PacketType.BINARY_EVENT:
	                this.onevent(packet);
	                break;
	            case PacketType.ACK:
	            case PacketType.BINARY_ACK:
	                this.onack(packet);
	                break;
	            case PacketType.DISCONNECT:
	                this.ondisconnect();
	                break;
	            case PacketType.CONNECT_ERROR:
	                this.destroy();
	                const err = new Error(packet.data.message);
	                err.data = packet.data.data;
	                this.emitReserved("connect_error", err);
	                break;
	        }
	    }
	    /**
	     * Called upon a server event.
	     *
	     * @param packet
	     * @private
	     */
	    onevent(packet) {
	        const args = packet.data || [];
	        if (null != packet.id) {
	            args.push(this.ack(packet.id));
	        }
	        if (this.connected) {
	            this.emitEvent(args);
	        }
	        else {
	            this.receiveBuffer.push(Object.freeze(args));
	        }
	    }
	    emitEvent(args) {
	        if (this._anyListeners && this._anyListeners.length) {
	            const listeners = this._anyListeners.slice();
	            for (const listener of listeners) {
	                listener.apply(this, args);
	            }
	        }
	        super.emit.apply(this, args);
	        if (this._pid && args.length && typeof args[args.length - 1] === "string") {
	            this._lastOffset = args[args.length - 1];
	        }
	    }
	    /**
	     * Produces an ack callback to emit with an event.
	     *
	     * @private
	     */
	    ack(id) {
	        const self = this;
	        let sent = false;
	        return function (...args) {
	            // prevent double callbacks
	            if (sent)
	                return;
	            sent = true;
	            self.packet({
	                type: PacketType.ACK,
	                id: id,
	                data: args,
	            });
	        };
	    }
	    /**
	     * Called upon a server acknowledgement.
	     *
	     * @param packet
	     * @private
	     */
	    onack(packet) {
	        const ack = this.acks[packet.id];
	        if (typeof ack !== "function") {
	            return;
	        }
	        delete this.acks[packet.id];
	        // @ts-ignore FIXME ack is incorrectly inferred as 'never'
	        if (ack.withError) {
	            packet.data.unshift(null);
	        }
	        // @ts-ignore
	        ack.apply(this, packet.data);
	    }
	    /**
	     * Called upon server connect.
	     *
	     * @private
	     */
	    onconnect(id, pid) {
	        this.id = id;
	        this.recovered = pid && this._pid === pid;
	        this._pid = pid; // defined only if connection state recovery is enabled
	        this.connected = true;
	        this.emitBuffered();
	        this._drainQueue(true);
	        this.emitReserved("connect");
	    }
	    /**
	     * Emit buffered events (received and emitted).
	     *
	     * @private
	     */
	    emitBuffered() {
	        this.receiveBuffer.forEach((args) => this.emitEvent(args));
	        this.receiveBuffer = [];
	        this.sendBuffer.forEach((packet) => {
	            this.notifyOutgoingListeners(packet);
	            this.packet(packet);
	        });
	        this.sendBuffer = [];
	    }
	    /**
	     * Called upon server disconnect.
	     *
	     * @private
	     */
	    ondisconnect() {
	        this.destroy();
	        this.onclose("io server disconnect");
	    }
	    /**
	     * Called upon forced client/server side disconnections,
	     * this method ensures the manager stops tracking us and
	     * that reconnections don't get triggered for this.
	     *
	     * @private
	     */
	    destroy() {
	        if (this.subs) {
	            // clean subscriptions to avoid reconnections
	            this.subs.forEach((subDestroy) => subDestroy());
	            this.subs = undefined;
	        }
	        this.io["_destroy"](this);
	    }
	    /**
	     * Disconnects the socket manually. In that case, the socket will not try to reconnect.
	     *
	     * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
	     *
	     * @example
	     * const socket = io();
	     *
	     * socket.on("disconnect", (reason) => {
	     *   // console.log(reason); prints "io client disconnect"
	     * });
	     *
	     * socket.disconnect();
	     *
	     * @return self
	     */
	    disconnect() {
	        if (this.connected) {
	            this.packet({ type: PacketType.DISCONNECT });
	        }
	        // remove socket from pool
	        this.destroy();
	        if (this.connected) {
	            // fire events
	            this.onclose("io client disconnect");
	        }
	        return this;
	    }
	    /**
	     * Alias for {@link disconnect()}.
	     *
	     * @return self
	     */
	    close() {
	        return this.disconnect();
	    }
	    /**
	     * Sets the compress flag.
	     *
	     * @example
	     * socket.compress(false).emit("hello");
	     *
	     * @param compress - if `true`, compresses the sending data
	     * @return self
	     */
	    compress(compress) {
	        this.flags.compress = compress;
	        return this;
	    }
	    /**
	     * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
	     * ready to send messages.
	     *
	     * @example
	     * socket.volatile.emit("hello"); // the server may or may not receive it
	     *
	     * @returns self
	     */
	    get volatile() {
	        this.flags.volatile = true;
	        return this;
	    }
	    /**
	     * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
	     * given number of milliseconds have elapsed without an acknowledgement from the server:
	     *
	     * @example
	     * socket.timeout(5000).emit("my-event", (err) => {
	     *   if (err) {
	     *     // the server did not acknowledge the event in the given delay
	     *   }
	     * });
	     *
	     * @returns self
	     */
	    timeout(timeout) {
	        this.flags.timeout = timeout;
	        return this;
	    }
	    /**
	     * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
	     * callback.
	     *
	     * @example
	     * socket.onAny((event, ...args) => {
	     *   console.log(`got ${event}`);
	     * });
	     *
	     * @param listener
	     */
	    onAny(listener) {
	        this._anyListeners = this._anyListeners || [];
	        this._anyListeners.push(listener);
	        return this;
	    }
	    /**
	     * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
	     * callback. The listener is added to the beginning of the listeners array.
	     *
	     * @example
	     * socket.prependAny((event, ...args) => {
	     *   console.log(`got event ${event}`);
	     * });
	     *
	     * @param listener
	     */
	    prependAny(listener) {
	        this._anyListeners = this._anyListeners || [];
	        this._anyListeners.unshift(listener);
	        return this;
	    }
	    /**
	     * Removes the listener that will be fired when any event is emitted.
	     *
	     * @example
	     * const catchAllListener = (event, ...args) => {
	     *   console.log(`got event ${event}`);
	     * }
	     *
	     * socket.onAny(catchAllListener);
	     *
	     * // remove a specific listener
	     * socket.offAny(catchAllListener);
	     *
	     * // or remove all listeners
	     * socket.offAny();
	     *
	     * @param listener
	     */
	    offAny(listener) {
	        if (!this._anyListeners) {
	            return this;
	        }
	        if (listener) {
	            const listeners = this._anyListeners;
	            for (let i = 0; i < listeners.length; i++) {
	                if (listener === listeners[i]) {
	                    listeners.splice(i, 1);
	                    return this;
	                }
	            }
	        }
	        else {
	            this._anyListeners = [];
	        }
	        return this;
	    }
	    /**
	     * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
	     * e.g. to remove listeners.
	     */
	    listenersAny() {
	        return this._anyListeners || [];
	    }
	    /**
	     * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
	     * callback.
	     *
	     * Note: acknowledgements sent to the server are not included.
	     *
	     * @example
	     * socket.onAnyOutgoing((event, ...args) => {
	     *   console.log(`sent event ${event}`);
	     * });
	     *
	     * @param listener
	     */
	    onAnyOutgoing(listener) {
	        this._anyOutgoingListeners = this._anyOutgoingListeners || [];
	        this._anyOutgoingListeners.push(listener);
	        return this;
	    }
	    /**
	     * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
	     * callback. The listener is added to the beginning of the listeners array.
	     *
	     * Note: acknowledgements sent to the server are not included.
	     *
	     * @example
	     * socket.prependAnyOutgoing((event, ...args) => {
	     *   console.log(`sent event ${event}`);
	     * });
	     *
	     * @param listener
	     */
	    prependAnyOutgoing(listener) {
	        this._anyOutgoingListeners = this._anyOutgoingListeners || [];
	        this._anyOutgoingListeners.unshift(listener);
	        return this;
	    }
	    /**
	     * Removes the listener that will be fired when any event is emitted.
	     *
	     * @example
	     * const catchAllListener = (event, ...args) => {
	     *   console.log(`sent event ${event}`);
	     * }
	     *
	     * socket.onAnyOutgoing(catchAllListener);
	     *
	     * // remove a specific listener
	     * socket.offAnyOutgoing(catchAllListener);
	     *
	     * // or remove all listeners
	     * socket.offAnyOutgoing();
	     *
	     * @param [listener] - the catch-all listener (optional)
	     */
	    offAnyOutgoing(listener) {
	        if (!this._anyOutgoingListeners) {
	            return this;
	        }
	        if (listener) {
	            const listeners = this._anyOutgoingListeners;
	            for (let i = 0; i < listeners.length; i++) {
	                if (listener === listeners[i]) {
	                    listeners.splice(i, 1);
	                    return this;
	                }
	            }
	        }
	        else {
	            this._anyOutgoingListeners = [];
	        }
	        return this;
	    }
	    /**
	     * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
	     * e.g. to remove listeners.
	     */
	    listenersAnyOutgoing() {
	        return this._anyOutgoingListeners || [];
	    }
	    /**
	     * Notify the listeners for each packet sent
	     *
	     * @param packet
	     *
	     * @private
	     */
	    notifyOutgoingListeners(packet) {
	        if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
	            const listeners = this._anyOutgoingListeners.slice();
	            for (const listener of listeners) {
	                listener.apply(this, packet.data);
	            }
	        }
	    }
	}

	/**
	 * Initialize backoff timer with `opts`.
	 *
	 * - `min` initial timeout in milliseconds [100]
	 * - `max` max timeout [10000]
	 * - `jitter` [0]
	 * - `factor` [2]
	 *
	 * @param {Object} opts
	 * @api public
	 */
	function Backoff(opts) {
	    opts = opts || {};
	    this.ms = opts.min || 100;
	    this.max = opts.max || 10000;
	    this.factor = opts.factor || 2;
	    this.jitter = opts.jitter > 0 && opts.jitter <= 1 ? opts.jitter : 0;
	    this.attempts = 0;
	}
	/**
	 * Return the backoff duration.
	 *
	 * @return {Number}
	 * @api public
	 */
	Backoff.prototype.duration = function () {
	    var ms = this.ms * Math.pow(this.factor, this.attempts++);
	    if (this.jitter) {
	        var rand = Math.random();
	        var deviation = Math.floor(rand * this.jitter * ms);
	        ms = (Math.floor(rand * 10) & 1) == 0 ? ms - deviation : ms + deviation;
	    }
	    return Math.min(ms, this.max) | 0;
	};
	/**
	 * Reset the number of attempts.
	 *
	 * @api public
	 */
	Backoff.prototype.reset = function () {
	    this.attempts = 0;
	};
	/**
	 * Set the minimum duration
	 *
	 * @api public
	 */
	Backoff.prototype.setMin = function (min) {
	    this.ms = min;
	};
	/**
	 * Set the maximum duration
	 *
	 * @api public
	 */
	Backoff.prototype.setMax = function (max) {
	    this.max = max;
	};
	/**
	 * Set the jitter
	 *
	 * @api public
	 */
	Backoff.prototype.setJitter = function (jitter) {
	    this.jitter = jitter;
	};

	class Manager extends Emitter {
	    constructor(uri, opts) {
	        var _a;
	        super();
	        this.nsps = {};
	        this.subs = [];
	        if (uri && "object" === typeof uri) {
	            opts = uri;
	            uri = undefined;
	        }
	        opts = opts || {};
	        opts.path = opts.path || "/socket.io";
	        this.opts = opts;
	        installTimerFunctions(this, opts);
	        this.reconnection(opts.reconnection !== false);
	        this.reconnectionAttempts(opts.reconnectionAttempts || Infinity);
	        this.reconnectionDelay(opts.reconnectionDelay || 1000);
	        this.reconnectionDelayMax(opts.reconnectionDelayMax || 5000);
	        this.randomizationFactor((_a = opts.randomizationFactor) !== null && _a !== void 0 ? _a : 0.5);
	        this.backoff = new Backoff({
	            min: this.reconnectionDelay(),
	            max: this.reconnectionDelayMax(),
	            jitter: this.randomizationFactor(),
	        });
	        this.timeout(null == opts.timeout ? 20000 : opts.timeout);
	        this._readyState = "closed";
	        this.uri = uri;
	        const _parser = opts.parser || parser;
	        this.encoder = new _parser.Encoder();
	        this.decoder = new _parser.Decoder();
	        this._autoConnect = opts.autoConnect !== false;
	        if (this._autoConnect)
	            this.open();
	    }
	    reconnection(v) {
	        if (!arguments.length)
	            return this._reconnection;
	        this._reconnection = !!v;
	        if (!v) {
	            this.skipReconnect = true;
	        }
	        return this;
	    }
	    reconnectionAttempts(v) {
	        if (v === undefined)
	            return this._reconnectionAttempts;
	        this._reconnectionAttempts = v;
	        return this;
	    }
	    reconnectionDelay(v) {
	        var _a;
	        if (v === undefined)
	            return this._reconnectionDelay;
	        this._reconnectionDelay = v;
	        (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setMin(v);
	        return this;
	    }
	    randomizationFactor(v) {
	        var _a;
	        if (v === undefined)
	            return this._randomizationFactor;
	        this._randomizationFactor = v;
	        (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setJitter(v);
	        return this;
	    }
	    reconnectionDelayMax(v) {
	        var _a;
	        if (v === undefined)
	            return this._reconnectionDelayMax;
	        this._reconnectionDelayMax = v;
	        (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setMax(v);
	        return this;
	    }
	    timeout(v) {
	        if (!arguments.length)
	            return this._timeout;
	        this._timeout = v;
	        return this;
	    }
	    /**
	     * Starts trying to reconnect if reconnection is enabled and we have not
	     * started reconnecting yet
	     *
	     * @private
	     */
	    maybeReconnectOnOpen() {
	        // Only try to reconnect if it's the first time we're connecting
	        if (!this._reconnecting &&
	            this._reconnection &&
	            this.backoff.attempts === 0) {
	            // keeps reconnection from firing twice for the same reconnection loop
	            this.reconnect();
	        }
	    }
	    /**
	     * Sets the current transport `socket`.
	     *
	     * @param {Function} fn - optional, callback
	     * @return self
	     * @public
	     */
	    open(fn) {
	        if (~this._readyState.indexOf("open"))
	            return this;
	        this.engine = new Socket$1(this.uri, this.opts);
	        const socket = this.engine;
	        const self = this;
	        this._readyState = "opening";
	        this.skipReconnect = false;
	        // emit `open`
	        const openSubDestroy = on(socket, "open", function () {
	            self.onopen();
	            fn && fn();
	        });
	        const onError = (err) => {
	            this.cleanup();
	            this._readyState = "closed";
	            this.emitReserved("error", err);
	            if (fn) {
	                fn(err);
	            }
	            else {
	                // Only do this if there is no fn to handle the error
	                this.maybeReconnectOnOpen();
	            }
	        };
	        // emit `error`
	        const errorSub = on(socket, "error", onError);
	        if (false !== this._timeout) {
	            const timeout = this._timeout;
	            // set timer
	            const timer = this.setTimeoutFn(() => {
	                openSubDestroy();
	                onError(new Error("timeout"));
	                socket.close();
	            }, timeout);
	            if (this.opts.autoUnref) {
	                timer.unref();
	            }
	            this.subs.push(() => {
	                this.clearTimeoutFn(timer);
	            });
	        }
	        this.subs.push(openSubDestroy);
	        this.subs.push(errorSub);
	        return this;
	    }
	    /**
	     * Alias for open()
	     *
	     * @return self
	     * @public
	     */
	    connect(fn) {
	        return this.open(fn);
	    }
	    /**
	     * Called upon transport open.
	     *
	     * @private
	     */
	    onopen() {
	        // clear old subs
	        this.cleanup();
	        // mark as open
	        this._readyState = "open";
	        this.emitReserved("open");
	        // add new subs
	        const socket = this.engine;
	        this.subs.push(on(socket, "ping", this.onping.bind(this)), on(socket, "data", this.ondata.bind(this)), on(socket, "error", this.onerror.bind(this)), on(socket, "close", this.onclose.bind(this)), 
	        // @ts-ignore
	        on(this.decoder, "decoded", this.ondecoded.bind(this)));
	    }
	    /**
	     * Called upon a ping.
	     *
	     * @private
	     */
	    onping() {
	        this.emitReserved("ping");
	    }
	    /**
	     * Called with data.
	     *
	     * @private
	     */
	    ondata(data) {
	        try {
	            this.decoder.add(data);
	        }
	        catch (e) {
	            this.onclose("parse error", e);
	        }
	    }
	    /**
	     * Called when parser fully decodes a packet.
	     *
	     * @private
	     */
	    ondecoded(packet) {
	        // the nextTick call prevents an exception in a user-provided event listener from triggering a disconnection due to a "parse error"
	        nextTick(() => {
	            this.emitReserved("packet", packet);
	        }, this.setTimeoutFn);
	    }
	    /**
	     * Called upon socket error.
	     *
	     * @private
	     */
	    onerror(err) {
	        this.emitReserved("error", err);
	    }
	    /**
	     * Creates a new socket for the given `nsp`.
	     *
	     * @return {Socket}
	     * @public
	     */
	    socket(nsp, opts) {
	        let socket = this.nsps[nsp];
	        if (!socket) {
	            socket = new Socket(this, nsp, opts);
	            this.nsps[nsp] = socket;
	        }
	        else if (this._autoConnect && !socket.active) {
	            socket.connect();
	        }
	        return socket;
	    }
	    /**
	     * Called upon a socket close.
	     *
	     * @param socket
	     * @private
	     */
	    _destroy(socket) {
	        const nsps = Object.keys(this.nsps);
	        for (const nsp of nsps) {
	            const socket = this.nsps[nsp];
	            if (socket.active) {
	                return;
	            }
	        }
	        this._close();
	    }
	    /**
	     * Writes a packet.
	     *
	     * @param packet
	     * @private
	     */
	    _packet(packet) {
	        const encodedPackets = this.encoder.encode(packet);
	        for (let i = 0; i < encodedPackets.length; i++) {
	            this.engine.write(encodedPackets[i], packet.options);
	        }
	    }
	    /**
	     * Clean up transport subscriptions and packet buffer.
	     *
	     * @private
	     */
	    cleanup() {
	        this.subs.forEach((subDestroy) => subDestroy());
	        this.subs.length = 0;
	        this.decoder.destroy();
	    }
	    /**
	     * Close the current socket.
	     *
	     * @private
	     */
	    _close() {
	        this.skipReconnect = true;
	        this._reconnecting = false;
	        this.onclose("forced close");
	    }
	    /**
	     * Alias for close()
	     *
	     * @private
	     */
	    disconnect() {
	        return this._close();
	    }
	    /**
	     * Called when:
	     *
	     * - the low-level engine is closed
	     * - the parser encountered a badly formatted packet
	     * - all sockets are disconnected
	     *
	     * @private
	     */
	    onclose(reason, description) {
	        var _a;
	        this.cleanup();
	        (_a = this.engine) === null || _a === void 0 ? void 0 : _a.close();
	        this.backoff.reset();
	        this._readyState = "closed";
	        this.emitReserved("close", reason, description);
	        if (this._reconnection && !this.skipReconnect) {
	            this.reconnect();
	        }
	    }
	    /**
	     * Attempt a reconnection.
	     *
	     * @private
	     */
	    reconnect() {
	        if (this._reconnecting || this.skipReconnect)
	            return this;
	        const self = this;
	        if (this.backoff.attempts >= this._reconnectionAttempts) {
	            this.backoff.reset();
	            this.emitReserved("reconnect_failed");
	            this._reconnecting = false;
	        }
	        else {
	            const delay = this.backoff.duration();
	            this._reconnecting = true;
	            const timer = this.setTimeoutFn(() => {
	                if (self.skipReconnect)
	                    return;
	                this.emitReserved("reconnect_attempt", self.backoff.attempts);
	                // check again for the case socket closed in above events
	                if (self.skipReconnect)
	                    return;
	                self.open((err) => {
	                    if (err) {
	                        self._reconnecting = false;
	                        self.reconnect();
	                        this.emitReserved("reconnect_error", err);
	                    }
	                    else {
	                        self.onreconnect();
	                    }
	                });
	            }, delay);
	            if (this.opts.autoUnref) {
	                timer.unref();
	            }
	            this.subs.push(() => {
	                this.clearTimeoutFn(timer);
	            });
	        }
	    }
	    /**
	     * Called upon successful reconnect.
	     *
	     * @private
	     */
	    onreconnect() {
	        const attempt = this.backoff.attempts;
	        this._reconnecting = false;
	        this.backoff.reset();
	        this.emitReserved("reconnect", attempt);
	    }
	}

	/**
	 * Managers cache.
	 */
	const cache = {};
	function lookup(uri, opts) {
	    if (typeof uri === "object") {
	        opts = uri;
	        uri = undefined;
	    }
	    opts = opts || {};
	    const parsed = url(uri, opts.path || "/socket.io");
	    const source = parsed.source;
	    const id = parsed.id;
	    const path = parsed.path;
	    const sameNamespace = cache[id] && path in cache[id]["nsps"];
	    const newConnection = opts.forceNew ||
	        opts["force new connection"] ||
	        false === opts.multiplex ||
	        sameNamespace;
	    let io;
	    if (newConnection) {
	        io = new Manager(source, opts);
	    }
	    else {
	        if (!cache[id]) {
	            cache[id] = new Manager(source, opts);
	        }
	        io = cache[id];
	    }
	    if (parsed.query && !opts.query) {
	        opts.query = parsed.queryKey;
	    }
	    return io.socket(parsed.path, opts);
	}
	// so that "lookup" can be used both as a function (e.g. `io(...)`) and as a
	// namespace (e.g. `io.connect(...)`), for backward compatibility
	Object.assign(lookup, {
	    Manager,
	    Socket,
	    io: lookup,
	    connect: lookup,
	});

	/* Painted Ground: the shared groove for Cooperate.
	   A percussion-only layer (shaker, conga, bongo) locked to the piece's tempo, so it can never clash
	   with the key changes in Sam's engine. It fades in as the teams' territories even out. */


	// 16 sixteenth-note steps per bar; numbers are velocities (0 = rest)
	const PATTERNS = {
		shaker: [.55, .2, .35, .2, .5, .2, .35, .25, .55, .2, .35, .2, .5, .2, .35, .3],
		conga:  [.65, 0, 0, 0, 0, 0, .5, 0, 0, 0, .55, 0, 0, .4, 0, 0],
		bongo:  [0, 0, 0, .4, 0, 0, 0, .45, 0, 0, 0, .4, 0, 0, .35, .5]
	};
	const MIX = { shaker: 0.7, conga: 1.0, bongo: 0.8 };

	const groove = {

		piece: null,
		voices: {},
		level: 0,
		step: 0,
		loop: null,

		init: function(piece) {
			this.piece = piece;
			for (const inst of Object.keys(PATTERNS)) {
				// a separate sampler, not borrowed from Sam's pool, so the teams' shapes are unaffected
				const v = piece.newSampler('percussion', 'percussion', inst, true);
				v.gainer.gain.value = 0;
				v.panner.pan.value = inst === 'conga' ? -0.25 : inst === 'bongo' ? 0.25 : 0;
				this.voices[inst] = v;
			}
			this.loop = new ToneExports.Loop((time) => this.tick(time), '16n').start(0);
		},

		tick: function(time) {
			const step = this.step;
			this.step = (this.step + 1) % 16;
			if (this.level < 0.01) return;
			for (const inst of Object.keys(PATTERNS)) {
				const vel = PATTERNS[inst][step];
				const v = this.voices[inst];
				if (!vel || !v) continue;
				if (v.sampler.isReady && !v.sampler.isReady()) continue;
				try { v.sampler.play('C1', vel, time + 0.1 + Math.random() * 0.01, 0.4); } catch (e) {}
			}
		},

		// 0 = silent, 1 = full groove
		setLevel: function(level) {
			level = Math.max(0, Math.min(1, level));
			if (Math.abs(level - this.level) < 0.005) return;
			this.level = level;
			for (const inst of Object.keys(this.voices)) {
				const v = this.voices[inst];
				const g = v.sampler.intrinsicGain * MIX[inst] * level;
				try { v.gainer.gain.rampTo(g, 1.5); } catch (e) { v.gainer.gain.value = g; }
			}
		}
	};

	/* Painted Ground: network layer for the host screen.
	   Receives team shapes from the server and feeds them into Sam Healy's Painting Music engine,
	   draws builds in progress on top of the canvas, and keeps the server in sync when the
	   engine drops a shape by itself. */


	const net = {

		piece: null,
		socket: null,
		state: null,
		ready: false,          // samplers loaded
		failed: new Set(),     // shapes the engine could not render (reported back to the server)
		clockOffset: 0,

		// call BEFORE piece.init()
		prepare: function(piece) {
			this.piece = piece;
			interaction.config.networked = true;
			interaction.config.canDraw = false;
			piece._global.noBassFromShapes = true; // bass stays a host layer, team shapes never become the bass

			// Sam's on-screen tips talk about tapping on this screen; on the host they would confuse people
			for (const k of Object.keys(interaction)) {
				if (k.indexOf('msg') === 0 && typeof interaction[k] === 'function') {
					interaction[k] = function() {};
				}
			}
			interaction.msgWelcome = () => {
				messages.showBigMessage('Scan the code to join a team.<br/>Build shapes together, one tap each.');
			};

			// know when samples are loaded
			const hide = interaction.hideLoadingScreen.bind(interaction);
			interaction.hideLoadingScreen = () => {
				hide();
				this.ready = true;
				try { groove.init(this.piece); } catch (e) { console.warn('groove init failed', e); }
				this.showUnlock();
				if (this.state) this.reconcile();
			};
		},

		// call AFTER piece.init()
		init: function() {
			const piece = this.piece;
			const params = new URLSearchParams(location.search);

			this.socket = lookup({ query: { role: 'host', key: params.get('key') || '' } });
			this.socket.on('hostDenied', () => {
				document.body.innerHTML = '<p style="padding:40px;font-size:24px">Host key missing or wrong. Add ?key=… to the address.</p>';
			});
			this.socket.on('state', (s) => this.onState(s));
			this.socket.on('pointAdded', (p) => this.flashPoint(p));
			this.socket.on('shapeCaptured', (c) => this.flashCapture(c));
			this.socket.on('connect', () => document.body.classList.remove('pgOffline'));
			this.socket.on('disconnect', () => document.body.classList.add('pgOffline'));

			// engine dropped a shape (instrument pool, pruning, reset button): tell the server
			piece.onShapeKilled = (id) => {
				if (id && id.indexOf('pg') === 0) this.socket.emit('engineRemoved', { id });
			};

			const reset = document.querySelector('button#reset');
			if (reset) reset.addEventListener('click', () => this.socket.emit('reset'));

			// overlay layers drawn above Sam's shapes (outside his wobble filter)
			this.buildLayer = piece.svg.group().addClass('pgBuilds');
			this.flashLayer = piece.svg.group().addClass('pgFlashes');
			this.territoryLayer = piece.svg.group().addClass('pgTerritory');

			fetch('/join-url').then(r => r.json()).then(({ url }) => {
				const el = document.getElementById('pgUrl');
				if (el) el.textContent = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
			}).catch(() => {});

			document.getElementById('pgUnlock').addEventListener('click', () => this.unlock());

			// round controls
			document.querySelectorAll('#pgRound [data-mode]').forEach(btn => {
				btn.addEventListener('click', () => {
					const mode = btn.dataset.mode;
					const running = this.state && this.state.round.phase === 'running';
					if (running && !confirmSwitch()) return;
					this.socket.emit('startRound', { mode }, () => {});
				});
			});
			const confirmSwitch = () => window.confirm('A round is running. Start the new one and clear the canvas?');
			document.getElementById('pgEnd').addEventListener('click', () => this.socket.emit('endRound', {}, () => {}));
			document.getElementById('pgLobby').addEventListener('click', () => this.socket.emit('toLobby'));
			document.getElementById('pgResults').addEventListener('click', () => document.getElementById('pgResults').classList.remove('on'));
			this.initSetup();
			this.groove = groove; // for debugging: PG.groove.level

			requestAnimationFrame(() => this.tickPanel());
		},

		showUnlock: function() {
			document.getElementById('pgUnlock').classList.add('on');
		},

		unlock: async function() {
			try { await ToneExports.start(); } catch (e) {}
			document.getElementById('pgUnlock').classList.remove('on');
			if (Object.keys(this.piece.shapes).length) this.piece.transportCommand('start');
		},

		onState: function(s) {
			this.state = s;
			this.clockOffset = s.serverNow - Date.now();
			this.renderBuilds();
			this.renderTeams();
			this.renderTerritory();
			this.renderRound();
			if (this.ready) this.reconcile();
			this.applyGroove();
		},

		serverNow: function() { return Date.now() + this.clockOffset; },

		renderRound: function() {
			const r = this.state.round;
			document.getElementById('pgMode').textContent = r.label + (r.phase === 'ended' ? ' · over' : '');
			const subs = {
				lobby: 'Players can join and pick teams.',
				practice: 'Learn to build a shape together. No capturing.',
				compete: 'Cover more than half of a rival shape to capture it.',
				cooperate: 'Even out the territory to unlock the groove.',
				free: 'Open play, no timer.'
			};
			document.getElementById('pgModeSub').textContent = subs[r.mode] || '';
			document.querySelectorAll('#pgRound [data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === r.mode));
			document.getElementById('pgEnd').disabled = r.phase !== 'running';
			document.getElementById('pgSetupBtn').disabled = r.phase === 'running';
			document.getElementById('pgGroove').classList.toggle('on', !!r.groove);

			// results card
			const res = document.getElementById('pgResults');
			if (r.phase === 'ended' && r.results && r.mode !== 'practice') {
				if (this.shownResultsFor !== r.results) {
					this.shownResultsFor = r.results;
					this.renderResults(r);
					res.classList.add('on');
				}
			} else {
				res.classList.remove('on');
				this.shownResultsFor = null;
			}
		},

		renderResults: function(r) {
			const teams = this.state.teams;
			const name = id => (teams.find(t => t.id === id) || {}).name || id;
			const w = r.results.winners;
			let title = 'Round over';
			let sub = '';
			if (r.mode === 'compete') {
				if (!w.length) title = 'No territory, no winner';
				else if (w.length === 1) { title = name(w[0]) + ' wins!'; sub = 'Listen: ' + name(w[0]) + "'s section plays alone for a moment."; }
				else { title = w.map(name).join(' & ') + ' tie!'; sub = 'The tied sections play alone for a moment.'; }
			} else if (r.mode === 'cooperate') {
				title = 'Balance: ' + Math.round((r.results.balance || 0) * 100) + '%';
				sub = 'How even the territory was at the end (100% = perfectly shared).';
			}
			document.getElementById('pgResTitle').textContent = title;
			document.getElementById('pgResSub').textContent = sub;
			const rows = teams.slice().sort((a, b) => (r.results.shares[b.id] || 0) - (r.results.shares[a.id] || 0)).map(t => {
				const pct = Math.round((r.results.shares[t.id] || 0) * 100);
				return `<div class="pgResRow"><span>${t.name}</span><div class="pgResBar"><div style="width:${pct}%;background:${t.colour}"></div></div><span class="pgResPct">${pct}%</span></div>`;
			});
			document.getElementById('pgResBars').innerHTML = rows.join('');
		},

		// Cooperate: groove follows how even the territory is
		applyGroove: function() {
			const r = this.state.round;
			let level = 0;
			if (r.groove && this.state.shapes.length) {
				const b = this.state.balance || 0;
				const x = Math.max(0, Math.min(1, (b - 0.3) / (0.75 - 0.3)));
				level = x * x * (3 - 2 * x); // smoothstep
			}
			groove.setLevel(level);
			const fill = document.getElementById('pgGrooveFill');
			if (fill) fill.style.width = Math.round(level * 100) + '%';
		},

		// ---------- setup panel ----------
		initSetup: function() {
			const modal = document.getElementById('pgSetup');
			const countSel = document.getElementById('pgTeamCount');
			document.getElementById('pgSetupBtn').addEventListener('click', () => {
				if (!this.state) return;
				countSel.value = String(this.state.teams.length);
				this.renderSetupRows();
				const d = this.state.durations;
				document.getElementById('pgDurPractice').value = d.practice;
				document.getElementById('pgDurCompete').value = d.compete;
				document.getElementById('pgDurCooperate').value = d.cooperate;
				modal.classList.add('on');
			});
			countSel.addEventListener('change', () => this.renderSetupRows());
			document.getElementById('pgSetupCancel').addEventListener('click', () => modal.classList.remove('on'));
			document.getElementById('pgSetupSave').addEventListener('click', () => {
				const rows = Array.from(document.querySelectorAll('.pgTeamRow'));
				const teams = rows.map(row => ({
					name: row.querySelector('.pgName').value,
					colour: row.querySelector('.pgColour').value,
					instType: row.querySelector('.pgInst').value
				}));
				const durations = {
					practice: document.getElementById('pgDurPractice').value,
					compete: document.getElementById('pgDurCompete').value,
					cooperate: document.getElementById('pgDurCooperate').value
				};
				this.socket.emit('configure', { teams, durations }, (r) => {
					if (r && r.ok) modal.classList.remove('on');
					else window.alert('Could not save: ' + (r && r.reason === 'roundRunning' ? 'a round is running' : 'unknown error'));
				});
			});
		},

		renderSetupRows: function() {
			const n = parseInt(document.getElementById('pgTeamCount').value, 10);
			const box = document.getElementById('pgTeamRows');
			// keep what was typed so far
			const typed = Array.from(box.querySelectorAll('.pgTeamRow')).map(row => ({
				name: row.querySelector('.pgName').value, colour: row.querySelector('.pgColour').value, instType: row.querySelector('.pgInst').value
			}));
			const s = this.state;
			const rows = [];
			for (let i = 0; i < n; i++) {
				const cur = typed[i] || s.teams[i] || s.slotDefaults[i];
				const opts = s.instruments.map(it => `<option value="${it.id}"${it.id === cur.instType ? ' selected' : ''}>${it.label}</option>`).join('');
				rows.push(`<div class="pgTeamRow">
				<input type="color" class="pgColour" value="${cur.colour}">
				<input type="text" class="pgName" maxlength="20" value="${cur.name}">
				<select class="pgInst">${opts}</select>
			</div>`);
			}
			box.innerHTML = rows.join('');
		},

		// make the engine's shapes match the server's list
		reconcile: function() {
			const piece = this.piece;
			const want = new Map(this.state.shapes.map(s => [s.id, s]));

			for (const id of Object.keys(piece.shapes)) {
				if (id.indexOf('pg') === 0 && !want.has(id)) {
					try { piece.killShape(id); } catch (e) { console.warn('kill failed', id, e); delete piece.shapes[id]; }
				}
			}
			for (const sh of this.state.shapes) {
				if (!piece.shapes[sh.id] && !this.failed.has(sh.id)) this.addShape(sh);
			}

			// captured shapes: new team colour and instrument family, same part
			for (const sh of this.state.shapes) {
				const local = piece.shapes[sh.id];
				if (local && local.group && local.teamId !== sh.teamId) {
					try { piece.reassignShape(sh.id, sh.instType, sh.colour); } catch (e) { console.warn('reassign failed', e); }
					local.teamId = sh.teamId;
				}
			}

			this.applyLocks();
			this.applyGains();
		},

		// touching shapes play at their group leader's speed, in phase with it
		applyLocks: function() {
			const piece = this.piece;
			for (const sh of this.state.shapes) {
				const local = piece.shapes[sh.id];
				if (!local || !local.group || !local.speed) continue;
				if (!local.origSpeed) local.origSpeed = local.speed;

				const leader = sh.lockLeader ? piece.shapes[sh.lockLeader] : null;
				const target = leader && leader.group ? (leader.origSpeed || leader.speed) : local.origSpeed;
				if (local.speed === target) continue;

				const from = local.speed;
				local.group.removeClass('s_' + from.replace('.', 'dotted')).addClass('s_' + target.replace('.', 'dotted'));
				local.speed = target;
				for (const lid of local.layerIDs) if (piece.layers[lid]) piece.layers[lid].speed = target;

				const part = piece.parts[local.partID];
				if (part) {
					part._activeSpeeds[target] = true;
					if (leader) {
						const lp = piece.parts[leader.partID];
						const lpos = lp && lp._positions[target] ? lp._positions[target] : 0;
						part._positions[target] = part.pattern.length ? lpos % part.pattern.length : 0;
					}
				}
			}
		},

		// each team's loudness follows its share of visible territory (server sends dB relative to the leader)
		applyGains: function() {
			const piece = this.piece;
			const factor = {};
			for (const t of this.state.teams) factor[t.id] = Math.pow(10, (t.gainDb || 0) / 20);

			// end of Compete: the winning section plays alone for a moment
			const r = this.state.round;
			if (r.phase === 'ended' && r.results && r.results.winners.length && !r.results.soloDone) {
				for (const t of this.state.teams) factor[t.id] = r.results.winners.includes(t.id) ? 1 : 0;
			}
			for (const sh of this.state.shapes) {
				const local = piece.shapes[sh.id];
				if (!local || !local.layerIDs) continue;
				const f = typeof factor[sh.teamId] === 'number' ? factor[sh.teamId] : 1; // 0 is valid (solo)
				for (const lid of local.layerIDs) {
					const l = piece.layers[lid];
					if (!l || !l.s) continue;
					if (l.teamGain === f) continue;
					l.teamGain = f;
					const g = l.s.sampler.intrinsicGain * l.gain * f;
					try { l.s.gainer.gain.rampTo(g, 0.6); } catch (e) { l.s.gainer.gain.value = g; }
				}
			}
		},

		// thin bar across the top of the canvas, split by visible territory (no numbers)
		renderTerritory: function() {
			const L = this.territoryLayer;
			if (!L) return;
			const dim = interaction.config.dim;
			L.clear();
			const total = this.state.teams.reduce((a, t) => a + (t.territory || 0), 0);
			if (total <= 0) return;
			let x = 0;
			for (const t of this.state.teams) {
				const w = (t.territory || 0) / total * dim;
				if (w <= 0) continue;
				L.rect(w, 14).move(x, 0).fill(t.colour);
				x += w;
			}
		},

		flashCapture: function({ byTeam, captured }) {
			if (!this.flashLayer || !this.state) return;
			const t = this.state.teams.find(tt => tt.id === byTeam);
			if (!t) return;
			const dim = interaction.config.dim;
			for (const c of captured) {
				const poly = this.flashLayer.polygon(c.points.map(p => [p.x * dim, p.y * dim]))
					.fill('none').stroke({ color: t.colour, width: 18, linejoin: 'round' }).opacity(1);
				poly.animate(900).attr({ 'stroke-width': 2, opacity: 0 }).after(() => poly.remove());
			}
		},

		addShape: function(sh) {
			const piece = this.piece;
			const dim = interaction.config.dim;

			messages.closeBigMessage();
			interaction.exitDrawingMode();
			interaction.points = sh.points.map(p => [p.x * dim, p.y * dim]);
			piece.instType = sh.instType;
			interaction.netColour = sh.colour;
			interaction.netTeamId = sh.teamId;

			try {
				interaction.drawShape(sh.id);
			} catch (e) {
				console.warn('engine could not render shape', sh.id, e);
			}

			interaction.netColour = null;
			interaction.netTeamId = null;

			if (!piece.shapes[sh.id] || !piece.shapes[sh.id].group) {
				delete piece.shapes[sh.id];
				interaction.points = [];
				interaction.pendingPath = null;
				this.failed.add(sh.id);
				this.socket.emit('engineRemoved', { id: sh.id });
			}
		},

		// rings, paths and points of shapes still being built
		renderBuilds: function() {
			const L = this.buildLayer;
			if (!L) return;
			const dim = interaction.config.dim;
			L.clear();

			// shapes that can't be captured yet get a dashed outline
			const now = Date.now() + this.clockOffset;
			let nextExpiry = Infinity;
			if (this.state.config.captureEnabled) {
				for (const sh of this.state.shapes) {
					if (sh.protectedUntil > now) {
						nextExpiry = Math.min(nextExpiry, sh.protectedUntil);
						L.polygon(sh.points.map(p => [p.x * dim, p.y * dim]))
							.fill('none').stroke({ color: '#1d1d1d', width: 3, dasharray: '6 8', opacity: 0.7 });
					}
				}
			}
			clearTimeout(this.expiryTimer);
			if (nextExpiry < Infinity) this.expiryTimer = setTimeout(() => this.renderBuilds(), nextExpiry - now + 50);

			for (const t of this.state.teams) {
				const b = t.build;
				if (!b) continue;
				L.circle(b.radius * 2 * dim).center(b.centre.x * dim, b.centre.y * dim)
					.fill({ color: t.colour, opacity: 0.08 })
					.stroke({ color: t.colour, width: 4, dasharray: '14 10', opacity: 0.9 });
				if (b.points.length > 1) {
					L.polyline(b.points.map(p => [p.x * dim, p.y * dim]))
						.fill('none').stroke({ color: '#1d1d1d', width: 4, linecap: 'round', linejoin: 'round' });
				}
				b.points.forEach((p, i) => {
					L.circle(i === 0 ? 26 : 16).center(p.x * dim, p.y * dim)
						.fill(t.colour).stroke({ color: '#1d1d1d', width: 3 });
				});
			}
		},

		flashPoint: function({ teamId, x, y }) {
			if (!this.flashLayer || !this.state) return;
			const t = this.state.teams.find(tt => tt.id === teamId);
			if (!t) return;
			const dim = interaction.config.dim;
			const c = this.flashLayer.circle(20).center(x * dim, y * dim).fill(t.colour).opacity(0.9);
			c.animate(700).attr({ r: 70, opacity: 0 }).after(() => c.remove());
		},

		renderTeams: function() {
			const box = document.getElementById('pgTeams');
			if (!box) return;
			const s = this.state;
			box.innerHTML = s.teams.map(t => `
			<div class="pgTeam" data-team="${t.id}">
				<span class="pgSw" style="background:${t.colour}"></span>
				<span class="pgNm">${t.name}<small>${t.instLabel}</small></span>
				<span class="pgCt">${t.count}/${s.config.maxPerTeam}</span>
				<span class="pgShapes">${'●'.repeat(t.shapeCount)}${'○'.repeat(Math.max(0, s.config.maxShapesPerTeam - t.shapeCount))}</span>
				<span class="pgTurn" data-team="${t.id}"></span>
			</div>`).join('');
		},

		tickPanel: function() {
			if (this.state) {
				const r = this.state.round;
				const timer = document.getElementById('pgTimer');
				if (timer) {
					let txt = '';
					if (r.phase === 'running' && r.endsAt) {
						const left = Math.max(0, Math.ceil((r.endsAt - this.serverNow()) / 1000));
						txt = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
						timer.classList.toggle('low', left <= 15);
					} else if (r.phase === 'ended') txt = '0:00';
					if (timer.textContent !== txt) timer.textContent = txt;
				}
				const now = Date.now() + this.clockOffset;
				for (const t of this.state.teams) {
					const el = document.querySelector(`.pgTurn[data-team="${t.id}"]`);
					if (!el) continue;
					let txt = '';
					if (!t.count) txt = 'no players';
					else if (r.phase !== 'running') txt = 'ready';
					else if (now < t.cooldownUntil) txt = 'breathing';
					else {
						const i = t.members.findIndex(m => m.id === t.turnPlayerId);
						const secs = t.turnEndsAt ? Math.max(0, Math.ceil((t.turnEndsAt - now) / 1000)) : '';
						txt = (i > -1 ? 'P' + (i + 1) : '') + (t.build ? ' adding' : ' to start') + (secs !== '' ? ' · ' + secs + 's' : '');
					}
					if (el.textContent !== txt) el.textContent = txt;
				}
			}
			requestAnimationFrame(() => this.tickPanel());
		}
	};

	// Painted Ground host screen: Sam Healy's Painting Music engine, fed by teams on phones.

	net.prepare(piece);
	piece.init();
	net.init();

	// handy for debugging in the browser console: PG.state, PG.piece
	window.PG = net;

})();
