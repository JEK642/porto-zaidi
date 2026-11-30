import { CV_URL, PHOTO } from "../constants/site";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className={`hero-inner${PHOTO ? " has-photo" : ""}`}>
        <div>
          <h1 className="hero-name">Zaidi<br />Mufthisor</h1>
          <p className="hero-role">Software developer</p>
          <p className="hero-lead">
            Informatics graduate from Universitas Ahmad Dahlan. I build web interfaces
            and the automation behind them, from Figma sketches to React pages to Telegram bots.
          </p>
          <div className="hero-actions">
            <a href={CV_URL} download="CV-Zaidi-Mufthisor.pdf" className="btn btn-primary">Download CV</a>
            <a href="#projects" className="link-quiet">See projects</a>
          </div>
          <p className="hero-note">Open to full-time roles. Based in Balikpapan, Indonesia.</p>
        </div>
        {PHOTO && <img className="hero-photo" src={PHOTO} alt="Portrait of Zaidi Mufthisor" />}
      </div>
    </section>
  );
}