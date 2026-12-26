import Link from "next/link";
import { SiteLogo } from "./site-logo";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <SiteLogo />
      <nav className="main-nav" aria-label="Main navigation">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <Link className="button button-primary header-cta" href="/#contact">
        Get in touch <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
