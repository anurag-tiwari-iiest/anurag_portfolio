import { useEffect, useRef, useState } from "react";

const edgeId = (direction, row, col) => direction + row + "-" + col;

function makeGrid(dotsPerSide) {
  const squaresPerSide = dotsPerSide - 1;
  const dots = [];
  const edges = [];
  const squares = [];
  for (let row = 0; row < dotsPerSide; row++) {
    for (let col = 0; col < dotsPerSide; col++) {
      dots.push({ row, col });
      if (col < squaresPerSide) edges.push({ id: edgeId("h", row, col), row, col, direction: "horizontal" });
      if (row < squaresPerSide) edges.push({ id: edgeId("v", row, col), row, col, direction: "vertical" });
      if (row < squaresPerSide && col < squaresPerSide) {
        squares.push({
          row, col,
          sides: [edgeId("h", row, col), edgeId("h", row + 1, col), edgeId("v", row, col), edgeId("v", row, col + 1)],
        });
      }
    }
  }
  const edgeIds = new Set(edges.map(edge => edge.id));
  const adjacent = new Map(edges.map(edge => [edge.id, []]));
  squares.forEach((square, index) => square.sides.forEach(side => adjacent.get(side).push(index)));
  return { dots, edges, squares, adjacent, edgeIds, squaresPerSide };
}

const grids = { Easy: makeGrid(4), Medium: makeGrid(6) };

const emptyBoard = () => ({ lines: {}, owners: {}, turn: "you" });

function draw(board, edge, player, grid) {
  if (board.turn !== player || board.lines[edge] || !grid.edgeIds.has(edge)) return board;
  const lines = { ...board.lines, [edge]: player };
  const owners = { ...board.owners };
  let scored = false;
  grid.adjacent.get(edge).forEach(index => {
    const { sides } = grid.squares[index];
    if (!owners[index] && sides.every(side => lines[side])) {
      owners[index] = player;
      scored = true;
    }
  });
  return { lines, owners, turn: scored ? player : player === "you" ? "cpu" : "you" };
}

// Each mask represents the still-open edges. Capturing keeps the same player
// on move, so only a non-scoring move reverses the future score.
function solveEndgame(available, grid) {
  const bits = new Map(available.map((edge, i) => [edge.id, 1 << i]));
  const boxes = grid.squares.map(box => box.sides.reduce((mask, side) => mask | (bits.get(side) || 0), 0));
  const neighbors = available.map(edge => grid.adjacent.get(edge.id).map(box => boxes[box]));
  const initial = (1 << available.length) - 1;
  const memo = new Map([[0, 0]]);
  function value(mask) {
    if (memo.has(mask)) return memo.get(mask);
    let best = -Infinity;
    for (let i = 0; i < available.length; i++) {
      const bit = 1 << i;
      if (mask & bit) best = Math.max(best, moveValue(mask, i, bit));
    }
    memo.set(mask, best);
    return best;
  }
  function moveValue(mask, i, bit) {
    const gained = neighbors[i].filter(box => (mask & box) === bit).length;
    const next = value(mask ^ bit);
    return gained ? gained + next : -next;
  }
  return available.map((_, i) => moveValue(initial, i, 1 << i));
}

// Resolve the entire scoring run after a sacrifice, including double captures.
function captureRun(freeSides, neighbors, skipped) {
  let total = 0;
  while (true) {
    let best = -1;
    let gain = 0;
    for (let i = 0; i < neighbors.length; i++) {
      if (skipped.has(i)) continue;
      const boxes = neighbors[i].filter(box => freeSides[box] === 1).length;
      if (boxes > gain) { best = i; gain = boxes; }
    }
    if (!gain) return total;
    skipped.add(best);
    neighbors[best].forEach(box => freeSides[box]--);
    total += gain;
  }
}

function openingScores(available, board, grid) {
  const freeSides = grid.squares.map(square => square.sides.filter(side => !board.lines[side]).length);
  const neighbors = available.map(edge => grid.adjacent.get(edge.id));
  return neighbors.map((touching, index) => {
    const remaining = [...freeSides];
    touching.forEach(box => remaining[box]--);
    const gained = touching.filter(box => remaining[box] === 0).length;
    const played = new Set([index]);
    const run = captureRun(remaining, neighbors, played);
    if (!gained && run) return -run;
    // Prefer positions with an even number of safe moves left for the
    // opponent, so they are more likely to be first to open a chain.
    const safe = neighbors.filter((near, i) => !played.has(i) && near.every(box => remaining[box] > 2)).length;
    const parity = gained ? safe % 2 : (safe + 1) % 2;
    return gained + run + parity * 0.1;
  });
}

function chooseEdge(board, grid) {
  const available = grid.edges.filter(edge => !board.lines[edge.id]);
  const scores = available.length <= 15 ? solveEndgame(available, grid) : openingScores(available, board, grid);
  const best = Math.max(...scores);
  const choices = available.filter((_, index) => scores[index] === best);
  return choices[Math.floor(Math.random() * choices.length)].id;
}

export default function BoxMasterRound() {
  const [board, setBoard] = useState(emptyBoard);
  const [difficulty, setDifficulty] = useState("Easy");
  const grid = grids[difficulty];
  const { dots, edges, squares, squaresPerSide } = grid;
  const position = ({ row, col }) => ({ left: col / squaresPerSide * 100 + "%", top: row / squaresPerSide * 100 + "%" });
  const you = Object.values(board.owners).filter(owner => owner === "you").length;
  const cpu = Object.keys(board.owners).length - you;
  const finished = you + cpu === squares.length;
  const again = useRef(null);
  const edgeBoard = useRef(null);

  useEffect(() => {
    if (finished || board.turn !== "cpu") return;
    const timer = window.setTimeout(() => {
      const edge = chooseEdge(board, grid);
      setBoard(current => current === board ? draw(current, edge, "cpu", grid) : current);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [board, grid, finished]);

  useEffect(() => {
    if (finished) again.current?.focus({ preventScroll: true });
  }, [finished]);

  function restart() {
    setBoard(emptyBoard());
    requestAnimationFrame(() => edgeBoard.current?.querySelector("button")?.focus({ preventScroll: true }));
  }

  return (
    <div className="practice box-practice">
      <p>Tap a line between two dots. Close a box to claim it and go again. Most boxes wins.</p>
      <div className="box-level" role="group" aria-label="Board size">
        {["Easy", "Medium"].map(level => <button key={level} aria-pressed={level === difficulty}
          onClick={() => {
            if (level !== difficulty) { setBoard(emptyBoard()); setDifficulty(level); }
          }}>{level} · {grids[level].squaresPerSide + 1}×{grids[level].squaresPerSide + 1}</button>)}
      </div>
      <div className="box-score"><span>You <b>{you}</b></span><span>Computer <b>{cpu}</b></span></div>
      <div className="board-stage box-stage">
        <div className="edge-board" style={{ "--cell-size": (100 / squaresPerSide) + "%" }} ref={edgeBoard} inert={finished}>
          {squares.map((square, index) => <span className="claimed-box" style={position(square)} key={index}
            data-owner={board.owners[index]}>{board.owners[index] === "you" ? "Y" : board.owners[index] ? "C" : ""}</span>)}
          {edges.map(edge => (
            <button key={edge.id} style={position(edge)} className={'box-edge ' + edge.direction}
              aria-label={edge.direction + ' line, row ' + (edge.row + 1) + ', column ' + (edge.col + 1) + (board.lines[edge.id] ? ', taken' : '')}
              data-owner={board.lines[edge.id]} aria-disabled={Boolean(board.lines[edge.id]) || board.turn !== "you"}
              onClick={() => setBoard(current => draw(current, edge.id, "you", grid))} />
          ))}
          {dots.map(dot => <i className="board-dot" aria-hidden="true" key={dot.row + "-" + dot.col} style={position(dot)} />)}
        </div>
        {finished && <div className="round-result">
          <strong role="status">{you > cpu ? "You won!" : "Computer wins"}</strong>
          <span>{you} – {cpu} boxes</span>
          <button onClick={restart} ref={again}>Play again ↻</button>
        </div>}
      </div>
      {!finished && <div className="round-controls"><span role="status" className="turn-chip" data-turn={board.turn}>{board.turn === "you" ? "Your move" : "Computer is thinking…"}</span>
        <button onClick={restart}>Restart ↻</button></div>}
    </div>
  );
}
