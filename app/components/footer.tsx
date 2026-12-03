import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const profiles = [
  { label: "GitHub", href: "https://github.com/code-sharad" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sharad-bhadait/" },
  { label: "X", href: "https://x.com/BhadaitSharad" },
];

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="wrap footer-inner">
        <Link href="/" className="portfolio-brand">sharad<span>.</span></Link>
        <nav aria-label="Social profiles">
          {profiles.map(({ label, href }) => (
            <a key={label} className="m-link" href={href}>{label} <ArrowUpRight size={14} aria-hidden /></a>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} Sharad Bhadait</small>
      </div>
    </footer>
  );
}
