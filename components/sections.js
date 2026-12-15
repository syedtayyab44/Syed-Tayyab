import Link from "next/link";
import { profile, projects, skillGroups, experience, education, certifications } from "./portfolio-data";
import ProjectCard from "./project-card";

export function SectionTitle({ children, note }) {
  return <><div className="section-head"><h2><span>#</span>{children}</h2></div>{note && <p className="section-sub">{note}</p>}</>;
}
export function ProjectsSection({ limit }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return <section className="section" id="projects"><div className="container"><SectionTitle note="A selection of independent builds, experiments and concepts.">projects</SectionTitle><div className="project-grid">{list.map((p,i)=><ProjectCard key={p.title} project={p} index={i}/>)}</div>{limit && <div className="actions"><Link className="btn" href="/projects">View all projects →</Link></div>}</div></section>;
}
export function SkillsSection() {
  return <section className="section" id="skills"><div className="container"><SectionTitle note="Tools and technologies I use or am actively learning.">skills</SectionTitle><div className="skill-groups">{skillGroups.map(g=><div className="skill-box" key={g.title}><h3>{g.title}</h3><p>{g.items.join("  ·  ")}</p></div>)}</div></div></section>;
}
export function AboutSection({ compact = false }) {
  return <section className="section" id="about"><div className="container"><SectionTitle note="A little context about the person behind the projects.">about-me</SectionTitle><div className="two-col"><div className="panel"><h3>Who am I?</h3>{profile.about.slice(0, compact ? 2 : profile.about.length).map((p,i)=><p key={i}>{p}</p>)}{compact && <Link className="card-links" href="/about">[ read more → ]</Link>}</div><div className="panel"><h3>Quick facts</h3><ul><li>Based in {profile.location}</li><li>Freelance web development since May 2022</li><li>Interested in frontend, full-stack and AI-assisted products</li><li>Portfolio-first: projects and practical learning</li><li>Open to remote and collaborative opportunities</li></ul></div></div></div></section>;
}
export function ExperienceSection() {
  return <section className="section"><div className="container"><SectionTitle>experience</SectionTitle><div className="panel"><div className="timeline">{experience.map((e)=><div className="timeline-item" key={e.title}><h3>{e.title} <span style={{color:"var(--muted)",fontWeight:400}}>· {e.place}</span></h3><small>{e.date}</small><ul>{e.details.map(d=><li key={d}>{d}</li>)}</ul></div>)}</div></div></div></section>;
}
export function EducationSection() {
  return <section className="section"><div className="container"><SectionTitle>education</SectionTitle><div className="panel"><h3>{education.school}</h3><p>{education.qualification} · {education.date}<br/>{education.location}</p></div></div></section>;
}
export function CertificationsSection() {
  return <section className="section" id="certifications"><div className="container"><SectionTitle note="Selected learning and virtual experience programs.">certifications</SectionTitle><div className="cert-grid">{certifications.map(c=><article className="cert" key={c.title}><h3>{c.title}</h3><p>{c.provider} · {c.date}<br/>{c.note}</p>{c.link && <p style={{marginTop:10}}><a style={{color:"var(--accent)"}} href={c.link} target="_blank" rel="noreferrer">View credential ↗</a></p>}</article>)}</div></div></section>;
}
export function ContactSection() {
  return <section className="section" id="contact"><div className="container"><SectionTitle note="Have a role, project or idea in mind?">contacts</SectionTitle><div className="contact-box"><div><h3>Let’s build something useful.</h3><p>I’m open to discussing web development opportunities, collaborations and practical product ideas.</p><p style={{color:"var(--accent)",marginTop:12}}>{profile.email}</p></div><div className="actions"><a className="btn primary" href={`mailto:${profile.email}?subject=Let's%20work%20together`}>Email me ↗</a><a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></div></div></section>;
}
