import BoxMasterRound from "./BoxMasterRound";
import { useEffect, useRef, useState } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import pic1 from '../assets/project_pics/pic_1.png';
import pic5 from '../assets/project_pics/pic_5.png';
import boxmaster from '../assets/project_pics/boxmaster.png';
import superheroGuesser from '../assets/project_pics/superhero-guesser.png';

const projectsData = [
  {
    title: "BoxMaster",
    round: BoxMasterRound,
    description: "A dots-and-boxes game for Android. Draw edges, claim squares, and take on an AI opponent across multiple difficulty levels.",
    tech: "Kotlin · Jetpack Compose · Canvas",
    image: boxmaster,
    appLink: "https://play.google.com/store/apps/details?id=com.yoink.dotsandboxes",
    visitText: "Play on Android",

  },
  {
    title: "CrazyToe",
    round: PracticeRound,
    description: "A multiplayer tic-tac-toe game where only each player’s last three moves stay visible. Play against a friend in real time or challenge the Minimax AI.",
    tech: "Kotlin · Node.js · Socket.IO",
    image: pic5,
    webLink: "https://twoplayer-ttt-timer-1.onrender.com/",
    appLink: "https://play.google.com/store/apps/details?id=com.anuragtiwari.crazytoe",
    codeLink: "https://github.com/anurag-tiwari-iiest/2player-ttt-timer",
    visitText: "Play on Android",

  },
  {
    title: "Plant Care Assistant",
    description: "Plant care advice grounded in each species’ needs and local weather, with a chatbot for follow-up questions.",
    tech: "React · Flask · PostgreSQL",
    image: pic1,
    appLink: "https://v2-plant-1.onrender.com",
    codeLink: "https://github.com/anurag-tiwari-iiest/v2-plant",
    visitText: "Try App"
  },
  {
    title: "Superhero Guesser",
    description: "Answer yes-or-no questions and watch a Bayesian model narrow down your superhero.",
    tech: "Flask · SQLite · NumPy",
    image: superheroGuesser,
    appLink: "https://medium.com/@iamanuragtiwari101/how-i-built-an-akinator-style-ai-using-bayes-theorem-and-a-little-bit-of-magic-df2273e3f580",
    webLink: "https://akinator-bayes-theorem-1.onrender.com/",
    codeLink: "https://github.com/anurag-tiwari-iiest/akinator_bayes_theorem",
    visitText: "Read Article"
  },
];

function ProjectPreview({ project }) {
  const frame = useRef(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "center center"] });
  const rotation = useTransform(scrollYProgress, [0, 1], [-7, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [28, 0]);
  return (
    <a className="project-frame" href={project.appLink} ref={frame} aria-label={project.visitText + " — " + project.title}>
      <Motion.span className="mounted-print" style={{ rotateX: rotation, y: lift }}>
        <img src={project.image} loading="lazy" alt={project.title + " project preview"} />
      </Motion.span>
      <span className="preview-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6],
  [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6],
];
const cells = Array.from({ length: 9 }, (_, index) => index);
const newRound = () => ({ X: [], O: [], next: "X" });
const other = mark => mark === "X" ? "O" : "X";
const wins = moves => winningLines.some(line => line.every(cell => moves.includes(cell)));

function place(round, cell) {
  const mark = round.next;
  return { ...round, [mark]: [...round[mark], cell].slice(-3), next: other(mark) };
}

function options(round) {
  return cells.filter(cell => !round.X.includes(cell) && !round.O.includes(cell));
}

// Limit the search because expired marks allow the same position to recur.
function score(round, depth) {
  if (wins(round[other(round.next)])) return -10 - depth;
  if (depth === 0) return 0;
  return Math.max(...options(round).map(cell => -score(place(round, cell), depth - 1)));
}

function PracticeRound() {
  const [round, setRound] = useState(newRound);
  const restart = useRef(null);
  const grid = useRef(null);
  const winner = wins(round[other(round.next)]) ? other(round.next) : null;
  useEffect(() => {
    if (winner || round.next !== "O") return;
    const reply = window.setTimeout(() => {
      const moves = options(round);
      const ratings = moves.map(cell => -score(place(round, cell), 4));
      setRound(place(round, moves[ratings.indexOf(Math.max(...ratings))]));
    }, 350);
    return () => window.clearTimeout(reply);
  }, [round, winner]);

  useEffect(() => {
    if (winner) restart.current?.focus({ preventScroll: true });
  }, [winner]);

  function restartGame() {
    setRound(newRound());
    requestAnimationFrame(() => grid.current?.querySelector("button")?.focus({ preventScroll: true }));
  }

  return (
    <div className="practice">
      <p>You’re X. Line up three marks before your opponent does. Your fourth mark clears your oldest one.</p>
      <div className="board-stage">
      <div className="practice-grid" ref={grid} inert={Boolean(winner)}>{cells.map(cell => {
        const mark = round.X.includes(cell) ? "X" : round.O.includes(cell) ? "O" : "";
        const blocked = Boolean(mark || winner || round.next !== "X");
        const expiring = mark && round[mark].length === 3 && round[mark][0] === cell;
        return <button key={cell} aria-label={'Square ' + (cell + 1) + ', ' + (mark || 'empty')}
          aria-disabled={blocked} data-expiring={Boolean(expiring && !winner)}
          onClick={() => { if (!blocked) setRound(place(round, cell)); }}>
          {mark && <b data-mark={mark}>{mark}</b>}
        </button>;
      })}</div>
      {winner && <div className="round-result" data-winner={winner}>
        <div className="winning-marks" aria-hidden="true">{[0,1,2].map(i => <i key={i} style={{ "--i": i }}>{winner}</i>)}</div>
        <strong role="status">{winner === "X" ? "You won!" : "Your opponent won"}</strong>
        <span>{winner} lined up three marks.</span>
        <button ref={restart} onClick={restartGame}>Play again ↻</button>
      </div>}
      </div>
      {!winner && <div className="round-controls">
        <span role="status" className="turn-chip" data-turn={round.next === "X" ? "you" : "cpu"}>{round.next === "X" ? "Your move · X" : "O is thinking…"}</span>
        <button onClick={restartGame}>Restart ↻</button>
      </div>}
    </div>
  );
}

function PlayRound({ project }) {
  const Round = project.round;
  const dialog = useRef(null);
  const [playing, setPlaying] = useState(false);
  function play() {
    setPlaying(true);
    dialog.current.showModal();
  }
  return (
    <>
      <button className="launch-game" type="button" onClick={play}>Play a round</button>
      <dialog className="game-dialog" ref={dialog} onClose={() => setPlaying(false)} aria-label={'Play ' + project.title}>
        <div className="game-toolbar"><strong>{project.title}</strong>
          <a href={project.webLink || project.appLink} target="_blank" rel="noreferrer">{project.webLink ? "Open full game" : "Play on Android"} ↗</a>
          <button type="button" onClick={() => dialog.current.close()}>Close</button>
        </div>
        {playing && <Round />}
      </dialog>
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects section"><div className="wrap">
      <h2>Selected work</h2>
      <div className="project-grid">
        {projectsData.map((project) => (
          <article className="project" key={project.title}>
            <ProjectPreview project={project} />
            <small>{project.tech}</small>
            <h3>{project.title}</h3><p>{project.description}</p>
            {project.round && <div className="game-launch-row"><PlayRound project={project} /></div>}
            <div className="project-links">
              {project.webLink && <a href={project.webLink} target="_blank" rel="noreferrer">Play a round ↗</a>}
              <a href={project.appLink}>{project.visitText} ↗</a>
              {project.codeLink && <a href={project.codeLink}>Source ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </div></section>
  );
}
