import { useState } from "react";
import { FiCopy, FiSend } from "react-icons/fi";

export default function Contact() {
  const email = "iamanuragtiwari101@gmail.com";
  const [status, setStatus] = useState("");
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(value === email ? "Email copied." : "Phone number copied.");
    } catch {
      setStatus("Select the address or number to copy it.");
    }
  }
  return (
    <footer id="contact"><div className="wrap section">
      <div className="letter">
        <div className="letter-intro">
          <h2>Get in <em>touch.</em></h2>
          <p>I’d love to hear what you’re building with SwiftUI or Compose. You can reach me directly here.</p>
        </div>
        <div className="address">
          <span className="postmark" aria-hidden="true"><FiSend /></span>
          <small>Anurag Vinod Tiwari · Hyderabad, India</small>
      <div className="contact-row"><a href={'mailto:' + email}>{email}</a><button aria-label="Copy email" onClick={() => copy(email)}><FiCopy /></button></div>
      <div className="contact-row"><a href="tel:+919561116958">+91 95611 16958</a><button aria-label="Copy phone number" onClick={() => copy("+919561116958")}><FiCopy /></button></div>
      <span role="status">{status}</span>
        </div>
      </div>
      <div className="closing"><span>Anurag Vinod Tiwari</span><div><a href="https://github.com/anurag-tiwari-iiest">GitHub ↗</a><a href="https://www.linkedin.com/in/anurag-tiwari-84ab3623b">LinkedIn ↗</a><a href="#hero">Top ↑</a></div></div>
    </div></footer>
  );
}
