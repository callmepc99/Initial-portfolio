import { Github, ExternalLink } from "lucide-react";

// Props: title, description, tech[], github, live
export default function ProjectCard({ title, description, tech, github, live }) {
  return (
    <article className="card project">
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="tags">{tech.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="project-links">
        {github && <a href={github} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
        {live && <a href={live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a>}
      </div>
    </article>
  );
}
