import ProjectImage from "./ProjectImage";

export default function ProjectCard({ p, onOpen }) {
  return (
    <article className="card">
      <button type="button" className="card-open" onClick={() => onOpen(p)}>
        <ProjectImage src={p.image} title={p.title} className="card-img" />
        <span className="card-title">{p.title}</span>
        <span className="card-summary">{p.summary}</span>
        <span className="tags">
          {p.stack.slice(0, 3).map((s) => <span key={s} className="tag">{s}</span>)}
        </span>
      </button>
      {p.github && (
        <a className="card-link" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
      )}
    </article>
  );
}