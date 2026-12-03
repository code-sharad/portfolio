import Link from "next/link";
import ThemeSwitch from "./theme-switch";

export default function Header() {
  return (
    <header className="nav portfolio-header">
      <a className="portfolio-skip" href="#main">Skip to content</a>
      <div className="wrap header-inner">
        <Link href="/" className="portfolio-brand" aria-label="Sharad Bhadait, home">sharad<span>.</span></Link>
        <nav aria-label="Main navigation" className="portfolio-nav">
          <Link className="m-link" href="/#projects">Work</Link>
          <Link className="m-link" href="/#about">About</Link>
          <Link className="m-link" href="/post">Writing</Link>
        </nav>
        <div className="header-actions">
          <ThemeSwitch />
          <Link className="btn btn--secondary header-contact" href="/#contact">Contact</Link>
        </div>
      </div>
    </header>
  );
}
