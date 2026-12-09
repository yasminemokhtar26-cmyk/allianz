# FWZ Crowd: closing page for pitch games (ESS)

Instructions for Claude: install this at the end of the game.

1. Copy this whole `fwz-crowd` folder (with `media/`) into the root of the repo, next to `index.html`.
2. Add `<script src="fwz-crowd/fwz-crowd.js"></script>` before `</body>`. Then delete the old final page that opens after the game ends, and call `FWZCrowd.show(...)` wherever that page used to open.

The page is generic. No brand is written into it. Set `brand` and `ask` for each game:

```js
// Game for Brand A
FWZCrowd.show({
  into: document.getElementById('app'),   // the element the old final page used; omit to take the whole body
  brand: 'Brand A',                         // shows "Picture Brand A in the middle of it."
  ask: 'Reply "YES" to my email and I\'ll send you the full ESS 2027 plan for Brand A.'
});

// Next game, for Brand B: same line, only the two values change
FWZCrowd.show({ into: document.getElementById('app'), brand: 'Brand B', ask: 'Your call to action for Brand B.' });

// No brand: shows "Picture your brand in the middle of it." and a plain "Let's talk" card
FWZCrowd.show({ into: document.getElementById('app') });
```

Optional fields: `name`, `role`, `email` (defaults are Yasmine Mokhtar, Business Development Manager, FWZ, yasmine.mokhtar@fwz.gg) and `accent` (highlight colour, default `#c6ff3d`).

Notes:
- The page runs inside a Shadow DOM, so the game's CSS can't break it and it can't break the game.
- The video is muted and loops. Under prefers-reduced-motion the video and the photo strip stay still.
- Don't change the photos, clips or figures. They're FWZ's own, from ESS. Ask Zein if they need to change.
- To preview it, open `demo.html` (next to this folder in the zip) on a local server. Add `#open` to the URL. To try a brand, use `demo.html?brand=Brand%20A&ask=Your%20line#open`.
