export default {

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

}