"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["home", "/"],
  ["projects", "/projects"],
  ["about", "/about"],
  ["contact", "/contact"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">N</span>
          <span>SYED <span style={{color:"var(--accent)"}}>TAYYAB</span></span>
        </Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? "CLOSE ×" : "MENU ☰"}</button>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} onClick={() => setOpen(false)}><span>#</span>{label}</Link>)}
          <a href="https://github.com/syedtayyab44" target="_blank" rel="noreferrer"><span>#</span>github</a>
        </nav>
      </div>
    </header>
  );
}
