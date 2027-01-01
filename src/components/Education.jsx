import { useEffect, useId, useRef } from "react";
import { animate, motion as Motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import microgrid from "../assets/project_pics/pic_4.png";

export default function Education() {
  const clipId = useId();
  const playback = useRef(null);
  const figure = useRef(null);
  const { scrollYProgress } = useScroll({ target: figure, offset: ["start 95%", "end 40%"] });
  const progress = useMotionValue(0);
  const sweepX = useTransform(progress, [0, 1], [0, 400]);

  useEffect(() => {
    progress.set(scrollYProgress.get());
    return () => playback.current?.stop();
  }, [progress, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", value => {
    // Keep the completed replay visible until scrolling reaches a matching endpoint
    // or the figure leaves the viewport below.
    if (playback.current && value > 0 && value < 1) return;
    playback.current?.stop();
    playback.current = null;
    progress.set(value);
  });

  function replayTrace() {
    playback.current?.stop();
    progress.set(0);
    playback.current = animate(progress, 1, { duration: 1.8, ease: "linear" });
  }
  return (
    <section id="education" className="education section"><div className="wrap">
      <h2>Education</h2>
      <div className="degree">
        <div>
          <small>2020–2024 · 8.42 CGPA</small>
          <h3>Electrical Engineering</h3>
          <p>B.Tech · IIEST Shibpur, Howrah</p>
          <p>For my final-year project, I simulated a microgrid in MATLAB and compared how two reinforcement learning algorithms, Q-learning and DDPG, regulated its voltage.</p>
          <a className="text-link" href="https://drive.google.com/file/d/1LgpgTmAfimIr4634B_rcp_QUgIeTGPAR/view?usp=sharing">Read the project report ↗</a>
        </div>
        <figure className="research-print" ref={figure}>
          <img src={microgrid} width="1219" height="703" loading="lazy" alt="Preview from the microgrid voltage control project" />
          <div className="scope-strip" aria-hidden="true">
            <svg viewBox="0 0 400 60" preserveAspectRatio="none">
              <defs>
                <clipPath id={clipId}>
                  <Motion.rect x="0" y="0" width={sweepX} height="60" />
                </clipPath>
              </defs>
              <path className="wave-trace" clipPath={`url(#${clipId})`}
                d="M0 30 H25 C35 30 35 5 45 5 S55 55 65 55 S75 9 85 9 S95 50 105 50 S115 14 125 14 S135 45 145 45 S155 20 165 20 S175 39 185 39 S195 24 205 24 S215 35 225 35 S235 27 245 27 S255 32 265 32 S275 29 285 29 S295 30 305 30 H400" />
              <Motion.line className="sweep-head" x1={sweepX} x2={sweepX} y1="0" y2="60" />
            </svg>
          </div>
          <figcaption className="scope-caption"><span>Voltage control study</span>
            <button type="button" onClick={replayTrace}>Replay trace ↻</button>
          </figcaption>
        </figure>
      </div>
      <article><small>2019–2020</small><div><h3>Higher Secondary Examination</h3><p>St. Paul Junior College, Nagpur</p></div><strong>86.4%</strong></article>
      <article><small>2017–2018</small><div><h3>Secondary Examination</h3><p>Jawaharlal Darda Convent, Nagpur</p></div><strong>94.4%</strong></article>
    </div></section>
  );
}
