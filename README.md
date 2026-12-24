# WebChess!

Gemini + Stockfish chess arena (RoChess-inspired UI).

## Files
- `index.html` — page shell
- `style.css` — styles
- `app.js` — game logic (board, AI, timers, SFX, P2P hooks)
- `p2p.js` — manual WebRTC P2P (no server)

## Online P2P (same idea as Blackjack)

1. **Host (White)** clicks Host → copies the **Offer** → sends it to the guest.
2. **Guest (Black)** clicks Join → pastes the Offer → **Create Answer** → copies the **Answer** → sends it back.
3. **Host** pastes the Answer → **Connect**.

You only exchange two short text codes (Offer, then Answer). No accounts or game server.

## Local play
Open `index.html` in a browser (or serve the folder). Set a Gemini API key in the Setup tab for vs Gemini / Arena modes.
