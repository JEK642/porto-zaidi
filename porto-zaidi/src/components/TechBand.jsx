import { useState } from "react";
import { TECH, ICON_BASE } from "../constants/tech";

function Item({ t }) {
  const [failed, setFailed] = useState(false);
  return (
    <li className="band-item">
      {!failed && (
        <img
          src={`${ICON_BASE}/${t.icon}/${t.icon}-original.svg`}
          alt=""
          width="28"
          height="28"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      <span>{t.name}</span>
    </li>
  );
}

export default function TechBand() {
  return (
    <section className="band" aria-label="Technologies I work with">
      <div className="band-track">
        <ul className="band-list">
          {TECH.map((t) => <Item key={t.name} t={t} />)}
        </ul>
        {/* salinan untuk putaran mulus; disembunyikan dari screen reader */}
        <ul className="band-list" aria-hidden="true">
          {TECH.map((t) => <Item key={t.name} t={t} />)}
        </ul>
      </div>
    </section>
  );
}