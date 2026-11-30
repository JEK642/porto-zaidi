import { CV_URL } from "../constants/site";

const LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#about",    label: "About" },
  { href: "#contact",  label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-name">Zaidi Mufthisor</a>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <a href={CV_URL} download="CV-Zaidi-Mufthisor.pdf" className="btn btn-primary btn-sm">
          Download CV
        </a>
      </div>
    </header>
  );
}