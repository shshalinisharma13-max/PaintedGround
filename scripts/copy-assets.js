// Copies Sam's samples and icons from the Painting Music project (the folder this one sits in)
// into host/, so Painted Ground can be deployed on its own (e.g. to Render).
const fs = require('fs');
const path = require('path');

const from = path.join(__dirname, '..', '..', 'public');
const to = path.join(__dirname, '..', 'host');

for (const name of ['samples', 'icons']) {
	const src = path.join(from, name);
	const dst = path.join(to, name);
	if (!fs.existsSync(src)) {
		console.error(`Could not find ${src}. Run this from inside the Painting Music project folder.`);
		process.exit(1);
	}
	fs.cpSync(src, dst, { recursive: true, filter: (p) => !p.endsWith('.DS_Store') });
	console.log(`Copied ${name} -> host/${name}`);
}
