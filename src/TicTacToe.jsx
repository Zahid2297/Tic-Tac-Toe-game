import { useState } from "react";

const WINS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board) {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[b] === board[c])
      return board[a];
  }
  if (board.every((v) => v)) return "draw";
  return null;
}

function getWinLine(board) {
  for (const line of WINS) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) return line;
  }
  return [];
}

const clr = {
  bg1: "#1e130c",
  bg2: "#9a8478",
  surface: "rgba(255,255,255,0.06)",
  surfaceHov: "rgba(255,255,255,0.11)",
  border: "rgba(255,255,255,0.10)",
  borderHov: "rgba(255,255,255,0.22)",
  text: "#f5ede6",
  muted: "#b8a89a",
  hint: "#7a6458",
  x: "#e8c9a0" /* warm gold  — X */,
  xBg: "rgba(232,201,160,0.13)",
  xBorder: "rgba(232,201,160,0.35)",
  o: "#c47a4a" /* burnt sienna — O */,
  oBg: "rgba(196,122,74,0.13)",
  oBorder: "rgba(196,122,74,0.35)",
  win: "rgba(205,133,63,0.30)" /* warm peru gold highlight */,
  winBorder: "#cd853f",
};

const s = {
  wrap: {
    minHeight: "100vh",
    width: "100vw",
    background: `linear-gradient(135deg, ${clr.bg1} 0%, #3a2416 45%, ${clr.bg2} 100%)`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  card: {
    background: "rgba(30,19,12,0.55)",
    backdropFilter: "blur(12px)",
    border: `1px solid ${clr.border}`,
    borderRadius: 22,
    padding: "2rem",
    width: "100%",
    maxWidth: 400,
    boxSizing: "border-box",
    boxShadow: "0 32px 80px rgba(0,0,0,0.55)",
  },
  scoreRow: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
  scoreBox: {
    flex: 1,
    background: clr.surface,
    border: `1px solid ${clr.border}`,
    borderRadius: 12,
    padding: "10px 0",
    textAlign: "center",
  },
  scoreLabel: {
    fontSize: 11,
    color: clr.hint,
    letterSpacing: "0.09em",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  statusBox: {
    flex: 2,
    background: clr.surface,
    border: `1px solid ${clr.border}`,
    borderRadius: 12,
    padding: "10px 0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 8,
    marginBottom: 20,
  },
  resetBtn: {
    width: "100%",
    padding: "11px 0",
    borderRadius: 11,
    border: `1px solid ${clr.border}`,
    background: clr.surface,
    color: clr.muted,
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    letterSpacing: "0.03em",
  },
};

function Cell({ value, isWin, onClick }) {
  const color = isWin
    ? "#fff"
    : value === "X"
      ? clr.x
      : value === "O"
        ? clr.o
        : "transparent";
  const bg = isWin
    ? clr.win
    : value === "X"
      ? clr.xBg
      : value === "O"
        ? clr.oBg
        : clr.surface;
  const border = isWin
    ? clr.winBorder
    : value === "X"
      ? clr.xBorder
      : value === "O"
        ? clr.oBorder
        : clr.border;
  return (
    <div
      onClick={onClick}
      role="button"
      aria-label={value ? `${value}` : "empty"}
      style={{
        aspectRatio: "1",
        borderRadius: 13,
        border: `1px solid ${border}`,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: !value ? "pointer" : "default",
        fontSize: "2rem",
        fontWeight: 600,
        color,
        transition: "background 0.15s, border-color 0.15s, transform 0.1s",
        userSelect: "none",
        letterSpacing: "-0.02em",
      }}
    >
      {value}
    </div>
  );
}

function Status({ result, turn }) {
  if (!result) {
    const dot = {
      width: 8,
      height: 8,
      borderRadius: "50%",
      display: "inline-block",
      marginRight: 8,
      background: turn === "X" ? clr.x : clr.o,
      verticalAlign: "middle",
    };
    return (
      <span style={{ fontSize: 13, color: clr.muted }}>
        <span style={dot} />
        {turn}'s turn
      </span>
    );
  }
  if (result === "draw") {
    return (
      <span style={{ fontSize: 13, color: clr.hint, fontWeight: 500 }}>
        It's a draw
      </span>
    );
  }
  return (
    <span
      style={{
        fontSize: 13,
        fontWeight: 600,
        color: result === "X" ? clr.x : clr.o,
        background: result === "X" ? clr.xBg : clr.oBg,
        border: `1px solid ${result === "X" ? clr.xBorder : clr.oBorder}`,
        padding: "3px 12px",
        borderRadius: 7,
      }}
    >
      {result} wins!
    </span>
  );
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState("X");
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const result = checkWinner(board);
  const winLine = result && result !== "draw" ? getWinLine(board) : [];

  const play = (i) => {
    if (result || board[i]) return;
    const next = [...board];
    next[i] = turn;
    const winner = checkWinner(next);
    setBoard(next);
    if (winner && winner !== "draw")
      setScores((p) => ({ ...p, [winner]: p[winner] + 1 }));
    if (!winner) setTurn((t) => (t === "X" ? "O" : "X"));
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setTurn("X");
  };

  return (
    <div style={s.wrap}>
      <div style={s.card}>
        <div style={s.scoreRow}>
          <div style={s.scoreBox}>
            <div style={s.scoreLabel}>X</div>
            <div style={{ fontSize: 24, fontWeight: 600, color: clr.x }}>
              {scores.X}
            </div>
          </div>
          <div style={s.statusBox}>
            <Status result={result} turn={turn} />
          </div>
          <div style={s.scoreBox}>
            <div style={s.scoreLabel}>O</div>
            <div style={{ fontSize: 24, fontWeight: 600, color: clr.o }}>
              {scores.O}
            </div>
          </div>
        </div>

        <div style={s.board}>
          {board.map((val, i) => (
            <Cell
              key={i}
              value={val}
              isWin={winLine.includes(i)}
              onClick={() => play(i)}
            />
          ))}
        </div>

        <button style={s.resetBtn} onClick={reset}>
          ↺ New game
        </button>
      </div>
    </div>
  );
}
