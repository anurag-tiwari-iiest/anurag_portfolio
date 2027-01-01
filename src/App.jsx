import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Education from "./components/Education";
import Contact from "./components/Contact";
import "./App.css";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15 });
    const elements = document.querySelectorAll(".game-launch-row, .role, .platform-note, .research-print, .education article, .address, .section h2");
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main id="main" tabIndex="-1">
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Education />
      </main>
      <Contact />
    </>
  );
}
