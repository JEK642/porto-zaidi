import { ABOUT_PHOTO } from "../constants/site";

// Ubah teks di sini. Tiga kalimat sudah cukup.
const INTRO =
  "I'm an Informatics graduate from Universitas Ahmad Dahlan who builds both sides of an app: the interface in React and Figma, and the bots and automation behind it in Python and Node.js. " +
  "Most of what I know I picked up by building something I'd never built before, and I like projects that push me into new territory. " +
  "Outside code, I led the Balikpapan student association in Yogyakarta, where I learned to plan programs, run events, and coordinate teams.";

const FACTS = [
  { label: "Education",  value: "B.Sc. Informatics, Universitas Ahmad Dahlan, 2021 to 2026" },
  { label: "Leadership", value: "President, KPMB Yogyakarta, 2024 to 2025" },
  { label: "Based in",   value: "Balikpapan, Indonesia" },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className={`about-inner${ABOUT_PHOTO ? " has-photo" : ""}`}>
        {ABOUT_PHOTO && (
          <img className="about-photo" src={ABOUT_PHOTO} alt="Portrait of Zaidi Mufthisor" loading="lazy" />
        )}
        <h2 className="about-title">About</h2>
        <div className="about-body">
          <p className="about-text">{INTRO}</p>
          <dl className="facts">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}