import { useState } from "react";
import { PROJECTS } from "../constants/projects";
import ProjectCard from "./ui/ProjectCard";
import ProjectDrawer from "./ProjectDrawer";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <h2 className="section-title">Projects</h2>
        <div className="project-grid">
          {PROJECTS.map((p) => <ProjectCard key={p.id} p={p} onOpen={setSelected} />)}
        </div>
      </div>
      <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}