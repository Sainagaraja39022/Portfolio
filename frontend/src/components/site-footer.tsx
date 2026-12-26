import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Sai Naga Raja</strong>
        <span className="footer-meta">HYDERABAD, INDIA · IST · © 2026</span>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/work">Work &amp; Projects</Link>
        <Link href="/contact">Contact</Link>
        <a className="top-link" href="#top">↑ Top</a>
      </nav>
    </footer>
  );
}
