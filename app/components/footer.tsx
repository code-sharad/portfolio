import Link from "next/link";
import SocialLinks from "./social-links";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="wrap footer-inner">
        <Link href="/" className="portfolio-brand">sharad<span>.</span></Link>
        <SocialLinks label="Footer social profiles" />
        <small>© {new Date().getFullYear()} Sharad Bhadait</small>
      </div>
    </footer>
  );
}
