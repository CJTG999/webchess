# WebChess!

Gemini + Stockfish chess arena (RoChess-inspired UI).

https://wc.cjtg999.lol/

## Files
- `index.html` — page shell
- `style.css` — styles
- `app.js` — game logic (board, AI, timers, SFX, etc.)
- `p2p.js` — manual WebRTC P2P (Host/Join offer-answer, no server)

## Online P2P
Open the **Online** tab → Host (White) or Join (Black) → exchange Offer/Answer text via any chat → Connect.

## Local play
Open `index.html` in a browser (or serve the folder). Set a Gemini API key in the Setup tab for vs Gemini / Arena modes. Stockfish runs in-browser via CDN/WASM as configured in the app.
