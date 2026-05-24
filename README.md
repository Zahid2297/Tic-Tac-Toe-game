# Tic Tac Toe

A two-player Tic Tac Toe game built with React. Clean warm UI with a Hersheys-inspired brown gradient theme.

![Gameplay](./preview/preview1.png)
![Gameplay](./preview/preview2.png)

---

## Features

- 3x3 game board
- Two-player turn system (X and O)
- Winner detection across all 8 lines
- Draw detection when the board fills
- Winning cells highlight in gold
- Score tracking across rounds
- New game reset button

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React | UI and state management |
| Vite | Dev server and bundler |
| DM Sans | Clean UI font |
| CSS-in-JS | Inline styling, no external CSS library |

---

## Getting Started

```bash
git clone https://github.com/Zahid2297/tic-tac-toe.git
cd tic-tac-toe
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for production

```bash
npm run build
```

---

## Game Logic

- `checkWinner(board)` — loops all 8 win lines, returns winner or `"draw"`
- `getWinLine(board)` — returns the 3 winning cell indices for highlight
- All state managed with `useState` — no external libraries
