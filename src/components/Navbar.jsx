import { useEffect, useRef, useState } from "react";
import { motion as Motion, useScroll } from "framer-motion";

const links = [["Experience", "experience"], ["Work", "projects"], ["About", "about"], ["Education", "education"], ["Contact ↗", "contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const button = useRef(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 701px)");
    const close = () => setOpen(false);
    const outside = event => { if (!nav.current.contains(event.target)) close(); };
    const escape = event => {
      if (event.key === "Escape") {
        close();
        button.current.focus();
      }
    };
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="mast">
      <a className="skip" href="#main">Skip to content</a>
      <nav ref={nav} className="wrap" aria-label="Main navigation" onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
        <a href="#hero" className="wordmark" aria-label="Anurag Tiwari, home" onClick={() => setOpen(false)}>at<span>.</span></a>
        <button ref={button} className="menu-toggle" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          <span aria-hidden="true"><i /><i /><i /></span>
        </button>
        <div id="nav-links" className="nav-links" data-open={open}>
          {links.map(([label, id]) => <a key={id} href={'#' + id} className={id === "contact" ? "contact-link" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </div>
      </nav>
      <Motion.div aria-hidden="true" className="reading-line" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
