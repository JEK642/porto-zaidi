import { useEffect, useRef } from "react";
import ProjectImage from "./ui/ProjectImage";

// Panel detail memakai <dialog> bawaan browser: Esc menutup, fokus keyboard terjaga.
export default function ProjectDrawer({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="drawer-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      {project && (
        <div className="drawer-inner">
          <button type="button" className="drawer-close" onClick={close}>Close</button>
          <ProjectImage src={project.image} title={project.title} className="drawer-img" />
          <h2 id="drawer-title" className="drawer-title">{project.title}</h2>
          {(project.type || project.date) && (
            <p className="drawer-meta">{[project.type, project.date].filter(Boolean).join(", ")}</p>
          )}
          <dl className="drawer-details">
            {project.details.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>{d.text}</dd>
              </div>
            ))}
          </dl>
          <div className="tags">
            {project.stack.map((s) => <span key={s} className="tag">{s}</span>)}
          </div>
          {project.github && (
            <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}