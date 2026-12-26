import Link from "next/link";

const links = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/work#projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Sai Naga Raja home">
        <span className="status-dot" aria-hidden="true" />
        Sai Naga Raja
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <Link className="button button-primary header-cta" href="/contact">
        Get in touch <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
