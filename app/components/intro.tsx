import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import portrait from "@/public/sharad-unbac.png";
import SocialLinks from "./social-links";

export default function Intro() {
  return (
    <section id="home" className="hero portfolio-hero" data-enter>
      <div className="wrap hero-grid">
        <div className="hero-text hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Open to remote roles</p>
          <h1>
            <span className="hero-name">Sharad<br />Bhadait<span>.</span></span>
            <span className="hero-role">Full-stack software engineer</span>
          </h1>
          <p className="hero__lead hero-lead">I build web apps from database to deployment, including payment workflows, booking systems, and AI tools.</p>
          <div className="portfolio-actions">
            <a className="btn btn--primary" href="#projects">View projects <ArrowDown size={17} aria-hidden /></a>
            <a className="btn btn--secondary" href="/Sharad_Bhadait_CV.pdf" download>Download CV <Download size={17} aria-hidden /></a>
          </div>
          <SocialLinks label="Social profiles" />
        </div>
        <div className="hero-visual hero-portrait" data-visual data-enter-media>
          <Image src={portrait} alt="Sharad Bhadait" preload sizes="(max-width: 700px) 160px, 320px" />
        </div>
        <div className="hero-meta">
          <span>Based in Maharashtra, India</span>
          <span>Electronics &amp; Computer Engineering · 2026</span>
        </div>
      </div>
    </section>
  );
}
