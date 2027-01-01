import { FiArrowDownRight } from "react-icons/fi";
import portrait from "../assets/anurag-portrait.jpg";

export default function Hero() {
  return (
    <section id="hero" className="hero wrap">
      <div className="hero-copy">
        <p className="kicker">Mobile App Developer · Hyderabad</p>
        <h1>Anurag<br /><em>Tiwari.</em></h1>
        <div className="platforms">
          <span><b>iOS</b> Swift / SwiftUI</span>
          <span><b>Android</b> Kotlin / Jetpack Compose</span>
        </div>
        <p className="lede">I make apps for people to use every day. I like getting the little details right, like finding a way to do something in one tap when it used to take three. I also make games you can play with a friend.</p>
        <div className="actions">
          <a className="button" href="#projects">Explore my work <FiArrowDownRight /></a>
          <a className="text-link" href="https://drive.google.com/file/d/1VHa4rrzfNuMLnvi3t-1iIwy80OqjCdbB/view" target="_blank" rel="noreferrer">View résumé ↗</a>
        </div>
      </div>
      <figure className="photo-print">
        <img src={portrait} alt="Anurag smiling on a boat" width="1152" height="1152" fetchPriority="high" />
      </figure>
    </section>
  );
}
