import { profile } from "./portfolio-data";
export default function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-row">
    <div>© {new Date().getFullYear()} {profile.name}. Built with curiosity and code.</div>
    <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.website}>Portfolio</a><a href={`mailto:${profile.email}`}>Email</a></div>
    <div>Template adapted from PraisesPJMT/praises · MIT</div>
  </div></footer>;
}
