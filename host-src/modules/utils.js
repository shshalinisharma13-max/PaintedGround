const format = function(p, vel, dur) {

	/* Formats a nested array of notes in the appropriate format for importing into a Part object */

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
}