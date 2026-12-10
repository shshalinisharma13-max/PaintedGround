# Painted Ground

A networked team game built on **Painting Music** by Sam Healy / Ray Interactive (with Kate Steenhauer, Andrew Starkey and Jack Caven). Sam's engine turns each shape into a musical part; Painted Ground lets teams build those shapes together from their phones. Sam's original code in the folder above is not changed: this folder uses a copy of it (`host-src/`) plus his samples.

## Run it on your laptop

You need Node.js 18 or newer.

```
cd PaintedGround
npm install
npm start
```

- Host screen (projector, plays all the sound): http://localhost:3000/host/
- Phones: scan the QR code on the host screen, or open the address shown under it.

Phones must be able to reach your laptop, so on the same Wi-Fi this works at home or on a hotspot. Eduroam usually blocks phones from reaching a laptop, so for the class use Render (below).

Click **Click to start sound** on the host screen once the samples have loaded.

## Running a session (host screen, left column)

1. **Setup** (before you start): number of teams (2–6), each team's colour, name and instrument family, and how long each round lasts. Saving clears the canvas.
2. While people scan and join, the game sits in the **Lobby**: players can pick and change teams, nobody can draw.
3. **Practice** (default 40 s): learn to build a shape together. No capturing, no cooldown.
4. **Compete** (default 3 min): capturing on. When the timer ends, drawing freezes, the results card shows each team's share, and the winning section plays alone for 8 seconds.
5. **Cooperate** (default 3 min): no capturing. The shared groove (shaker, conga, bongo) fades in as the teams' territories even out; the meter under the mode shows how much of it is unlocked. The results card shows the final balance.

Each new round clears the canvas. **End round** stops a round early; **Lobby** clears everything and goes back to waiting. Players can't change team while a round is running.

## Put it online (Render), for the class

1. In this folder run `npm run copy-assets`. It copies Sam's samples and icons into `host/` so this folder works on its own.
2. Put this folder in a **private** GitHub repo (it contains Sam's code and samples, which aren't licensed for public sharing).
3. On Render: New → Web Service → pick the repo.
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables (optional): `HOST_KEY` = a password for the host screen (then open `/host/?key=yourpassword`); `TEAMS` = number of teams (2–6, default 4); `PUBLIC_URL` = your Render address, so the QR code always points there.
4. Open the Render address a few minutes before class (free instances sleep and take ~1 minute to wake).

## How a turn works (stage 1)

- Players pick a team (max 6 per team). Teams take turns in a fixed order, one tap per turn, 8 seconds each before it skips.
- The first tap opens a ring; every point must land inside it. A tap that would cross a line, land outside the ring or sit on another point is rejected (the phone buzzes).
- To finish, press **Finish** (next to the status line on your turn) or tap the big first point (at least 3 points, and everyone in the team has had a turn). Until then the Finish button is greyed out and says what it's waiting for. When finishing is allowed, a dashed white circle shows how big the tap-to-finish area around the first point is. Shapes under 1% of the canvas fizzle.
- Zig-zag shapes: if the straight line back to the start would cross the path, the shape is no longer refused. The points are reordered into an outline that doesn't cross itself (every point is kept, the first point stays first), and the phone says "lines untangled". The faint fill on your team's phones shows what the shape will look like if you finish now.
- Your turn: phones vibrate (Android), flash the screen and pulse a frame around the edge, and buzz again halfway through the turn if you haven't tapped. The status line says "You're next!" one turn ahead. iPhones can't vibrate from a web page, so they get a short chime instead (toggle "sound on/off" at the top; it follows the phone's silent switch). Phones also ask to keep the screen on so they don't lock while waiting (this needs https, so it works on Render but not over plain http on a laptop).
- 2 second breath between a team's shapes. At most 5 shapes per team: a 6th removes the team's oldest.
- Each team plays its own instrument family through Sam's engine. Team shapes never become the bass.

## Capture, loudness and locking (stage 2)

- **Capture:** a new shape that covers more than half of another team's shape flips it to your team. It keeps its notes and rhythm but switches to your instrument family and colour.
- **Protection:** new and just-captured shapes can't be captured for 8 seconds (dashed outline on phones and projector).
- Captured shapes count toward your 5-shape limit, so capturing when you're full removes your own oldest shape.
- **Territory = loudness:** only the area you can see counts (the shape on top owns any overlap). The team with most territory plays at full level; the others are quieter in proportion, never more than 12 dB below. The bar along the top of the canvas shows the split.
- **Rhythmic locking:** shapes that touch or overlap (any team) play at the speed of the oldest shape in their group, in phase with it. When they stop touching, they go back to their own speed.
- Capturing is on only in Compete.

## Changing things

- Rules (turn time, ring size, caps, `closeRadius` for the tap-to-finish area): `CONFIG` at the top of `game.js`. What each mode changes: `MODES` in `game.js`.
- Team names, colours, instruments and round lengths: the **Setup** button on the host screen (defaults in `DEFAULT_TEAMS` and `DEFAULT_DURATIONS` in `game.js`).
- The groove pattern: `host-src/modules/groove.js`.
- After editing anything in `host-src/`, run `npm run build`.

## Files

- `server.js` web server and sockets. `game.js` the rules.
- `phone/index.html` the phone page (one file).
- `host/` the host screen; `host/bundle.js` is built from `host-src/` (Sam's engine + `modules/net.js`).

Changes to Sam's engine in `host-src/` are marked with "Painted Ground" comments. Two fixes also matter for Sam's own version: the shaker sampler asked for `samples/Shaker/` but the folder is `shaker/` (works on a Mac, fails on Linux servers), and a sampler added to the pool on the fly could be played before its samples had loaded, which threw an error.

In the host browser console, `PG.state` shows the current game state, `PG.piece` Sam's engine and `PG.groove.level` the groove level.

The host layout was also changed so the canvas always sits between the two side columns (on smaller projector resolutions such as 1366×768, Sam's original layout let the canvas slide under the columns).

## Not built (ideas from the design sessions)

- Event logging for Study 1 (only with ethics approval).
- A "pass" button so teams can control how many sides a shape has (right now a shape has at least as many sides as the team has players).
- A bass line in the groove (left out because Sam's engine changes key over time and a fixed bass could clash).
