// Painted Ground host screen: Sam Healy's Painting Music engine, fed by teams on phones.
import piece from './modules/piece.js';
import net from './modules/net.js';

net.prepare(piece);
piece.init();
net.init();

// handy for debugging in the browser console: PG.state, PG.piece
window.PG = net;
