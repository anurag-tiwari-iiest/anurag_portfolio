import { useEffect, useState } from "react";
import { FiCheck, FiLayers, FiMoon, FiSliders, FiSun } from "react-icons/fi";

const palettes = [
  { name: "Cobalt", colors: ["#4255b4", "#8399e1", "#e6ebff"] },
  { name: "Juniper", colors: ["#27635c", "#82b3a2", "#d9ede0"] },
  { name: "Terracotta", colors: ["#934730", "#d39274", "#f4dfc9"] },
];

function MaterialStack({ palette }) {
  return (
    <div className="material-stack" aria-hidden="true" key={palette.name}>
      {palette.colors.map((color, index) => (
        <i key={color} style={{ "--surface": color, "--layer": index }} />
      ))}
    </div>
  );
}

function ComponentStudio() {
  const [platform, setPlatform] = useState("iOS");
  const [palette, setPalette] = useState(palettes[0]);
  const [dark, setDark] = useState(false);
  const [panel, setPanel] = useState("closed");

  useEffect(() => {
    if (panel !== "applying") return;
    const timer = window.setTimeout(() => setPanel("applied"), 600);
    return () => window.clearTimeout(timer);
  }, [panel]);

  const editing = panel === "editing" || panel === "applying";
  return (
    <div className="sdk-studio" aria-label="Interactive mobile theme editor">
      <div className="studio-header"><span><FiLayers /> Component studio</span>
        <div className="platform-picker" role="group" aria-label="Preview platform">
          {["iOS", "Android"].map(os => <button key={os} type="button" aria-pressed={platform === os} onClick={() => setPlatform(os)}>{os}</button>)}
        </div>
      </div>
      <div className="device-stage" data-platform={platform}>
        <div className="sdk-device" data-dark={dark} style={{ "--tint": palette.colors[0] }}>
          <div className="device-camera" aria-hidden="true" />
          <div className="studio-screen" key={platform}>
            <small>{platform === "iOS" ? "SwiftUI" : "Jetpack Compose"}</small>
            <strong>Theme editor</strong>
            <MaterialStack palette={palette} />
            <div className="token-row"><span>{palette.name}</span><span>{dark ? "Dark" : "Light"}</span></div>
          </div>
          {editing && <div className="theme-sheet" id="theme-options">
            <span className="sheet-grip" />
            <fieldset disabled={panel === "applying"}>
              <legend>Accent color</legend>
              <div className="swatches">{palettes.map(item => (
                <button key={item.name} type="button" aria-label={item.name} aria-pressed={palette === item}
                  style={{ background: item.colors[0] }} onClick={() => setPalette(item)}>{palette === item && <FiCheck />}</button>
              ))}</div>
              <button className="mode-toggle" type="button" aria-pressed={dark} onClick={() => setDark(!dark)}>
                {dark ? <FiMoon /> : <FiSun />} Dark mode <i />
              </button>
            </fieldset>
          </div>}
          <button className="edit-theme" type="button" disabled={panel === "applying"} aria-expanded={editing}
            onClick={() => setPanel(editing ? "applying" : "editing")}>
            {editing ? <FiCheck /> : <FiSliders />}
            {panel === "applying" ? "Applying…" : editing ? "Apply theme" : "Edit theme"}
          </button>
          <div className="gesture-line" aria-hidden="true" />
        </div>
      </div>
      <small className="studio-status" role="status">{panel === "applied" ? palette.name + " theme applied." : "Try both platforms and customize the theme."}</small>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="experience section"><div className="wrap">
      <h2>Experience</h2>
      <div className="sdk-career">
        <article className="role primary-role">
          <small>April 2025 – Present · Hyderabad, India</small>
          <h3>Mobile App Developer</h3><p className="company">Tata Consultancy Services (TCS)</p>
          <dl className="client-facts">
            <div><dt>Client:</dt><dd>Align Technology</dd></div>
            <div><dt>Product:</dt><dd>MyInvisalign App</dd></div>
          </dl>
          <p>I translate Figma designs into native SDK components with SwiftUI and Jetpack Compose. I work with mobile teams to integrate and validate those components in MyInvisalign.</p>
          <p className="component-count"><strong>30+</strong><span>reusable components, adopted across two applications by multiple mobile teams.</span></p>
          <div className="role-notes">
            <details open><summary>Design systems & delivery</summary><p>I build configurable component states and reusable light and dark themes. Teams integrate the iOS SDK through Swift Package Manager and the Android SDK through Gradle modules.</p></details>
            <details open><summary>UI automation & CI/CD</summary><p>I write new Appium tests for iOS and Android and migrated existing XCTest and JUnit tests to Appium. I contributed to 200+ automated UI test scenarios and 100+ UX test scenarios, and supported automated builds and tests in Bitrise.</p></details>
          </div>
        </article>
        <ComponentStudio />
      </div>
      <article className="role intern-role">
        <div><small>May – July 2023 · Nagpur, India</small><h3>Software Developer Intern</h3><p className="company">Hesten Solutions Pvt. Ltd.</p></div>
        <div><p>I audited website performance with Google PageSpeed Insights and improved load times through minification, lazy loading, browser caching, and CDN integration.</p>
          <a className="text-link" href="https://drive.google.com/file/d/1EbjWo-5qNtOBUpB9OhMWBYKVTRbDdx9O/view">Internship certificate ↗</a></div>
      </article>
    </div></section>
  );
}
