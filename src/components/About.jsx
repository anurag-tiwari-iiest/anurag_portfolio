import { useState } from "react";

const notes = {
  iOS: { language: "Swift", ui: "SwiftUI", package: "Swift Package Manager" },
  Android: { language: "Kotlin", ui: "Jetpack Compose", package: "Gradle modules" },
};

export default function About() {
  const [platform, setPlatform] = useState("iOS");
  const tools = notes[platform];
  return (
    <section id="about" className="about-band section"><div className="about wrap">
      <div>
        <h2>About me</h2>
        <p className="intro">I’m Anurag, a mobile developer in Hyderabad. I studied electrical engineering at IIEST Shibpur. These days I spend most of my time in Swift and Kotlin, working out how the same interaction should feel on an iPhone and an Android phone.</p>
        <p className="intro">At TCS, I work with other mobile teams on shared UI components. One of my favorite parts is handing a component to another developer and seeing where the API could be simpler. My own apps give me room to try out those ideas.</p>
      </div>
      <aside className="platform-note">
        <h3>My mobile toolkit</h3>
        <div className="platform-switch" role="group" aria-label="Choose a platform">
          {Object.keys(notes).map(name => <button key={name} type="button" aria-pressed={name === platform} onClick={() => setPlatform(name)}>{name}</button>)}
        </div>
        <dl key={platform} aria-live="polite">
          <div><dt>Language</dt><dd>{tools.language}</dd></div>
          <div><dt>Interface</dt><dd>{tools.ui}</dd></div>
          <div><dt>Packaging</dt><dd>{tools.package}</dd></div>
        </dl>
      </aside>
    </div></section>
  );
}
