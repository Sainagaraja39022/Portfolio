"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { SiteLogo } from "../site-logo";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="cinematic-nav">
      <SiteLogo onHomePage />
      <nav
        aria-label="Main navigation"
        className={`cinematic-nav-links${menuOpen ? " is-open" : ""}`}
        id="hero-navigation"
      >
        {links.map((link) => (
          <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="cinematic-resume"
          href="/Sai_Naga_Raja_SDE.pdf"
          rel="noopener noreferrer"
          target="_blank"
        >
          View Resume
        </a>
      </nav>
      <a className="cinematic-contact" href="#contact">
        <span>Get in touch</span>
        <span aria-hidden="true" className="cinematic-arrow">
          <ArrowUpRight size={16} strokeWidth={2} />
        </span>
      </a>
      <button
        aria-controls="hero-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        className="cinematic-menu-button"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}
