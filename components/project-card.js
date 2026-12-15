export default function ProjectCard({ project, index = 0 }) {
  return <article className="project-card">
    <div className="project-visual"><small>PROJECT_{String(index + 1).padStart(2,"0")} / {project.type}</small><b>0{index + 1}</b></div>
    <div className="project-content">
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="tags">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      <div className="card-links">{project.code && <a href={project.code} target="_blank" rel="noreferrer">[ source code ↗ ]</a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer">[ live demo ↗ ]</a>}</div>
    </div>
  </article>;
}
