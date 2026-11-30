import { CV_URL, EMAIL, LINKEDIN, GITHUB } from "../constants/site";

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="contact-inner">
        <h2 className="visually-hidden">Contact</h2>
        <p className="contact-lead">Open to full-time roles, freelance projects, and collaborations.</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="contact-links">
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          <a href={CV_URL} download="CV-Zaidi-Mufthisor.pdf">Download CV</a>
        </div>
        <div className="contact-foot">
          <span>© 2026 Zaidi Mufthisor</span>
          <span>Built with React, hosted on Vercel</span>
        </div>
      </div>
    </footer>
  );
}