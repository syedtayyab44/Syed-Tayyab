import Link from "next/link";
import { profile } from "./portfolio-data";
export default function Hero() {
  return <section className="hero"><div className="container hero-grid">
    <div>
      <div className="eyebrow">— {profile.brand} / independent developer</div>
      <h1>Hey, I’m <em>Syed Tayyab</em>.<br/>I build for the web.</h1>
      <p className="hero-copy">{profile.summary}</p>
      <div className="actions"><Link className="btn primary" href="/projects">Explore projects <span>↗</span></Link><Link className="btn" href="/contact">Get in touch <span>→</span></Link></div>
      <div className="status"><i/> Available for opportunities · {profile.location}</div>
    </div>
    <div className="terminal" aria-label="Developer terminal illustration">
      <div className="terminal-top"><i className="dot"/><i className="dot"/><i className="dot"/><span style={{marginLeft:8}}>tayyab@mr-null: ~/portfolio</span></div>
      <div className="terminal-body">
        <div><span className="purple">$</span> whoami</div><div><strong>Syed Tayyab</strong></div>
        <br/><div><span className="purple">$</span> focus --list</div>
        <div>01&nbsp; Web Development</div><div>02&nbsp; Frontend Engineering</div><div>03&nbsp; AI-assisted Products</div><div>04&nbsp; Learning & Building</div>
        <br/><div><span className="purple">$</span> cat status.txt</div><div><strong>Building. Learning. Shipping.</strong></div>
        <div className="status"><i/> system online</div>
      </div>
    </div>
  </div></section>;
}
