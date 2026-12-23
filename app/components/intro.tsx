import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { projectsData } from "@/lib/data";
import portrait from "@/public/sharad-unbac.png";
import SocialLinks from "./social-links";
import { TrackedAnchor, TrackedLink } from "./tracked-link";

const featuredProject = projectsData.find(({ slug }) => slug === "stow-extension");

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
            <TrackedAnchor className="btn btn--secondary" href="/Sharad_Bhadait_CV.pdf" download event="cv_downloaded">Download CV <Download size={17} aria-hidden /></TrackedAnchor>
          </div>
          <div className="hero-profile">
            <Image className="hero-avatar" src={portrait} alt="" width={48} height={48} />
            <SocialLinks label="Social profiles" />
          </div>
        </div>
        {featuredProject && (
          <TrackedLink
            href={`/project/${featuredProject.slug}`}
            className="card hero-feature"
            data-enter-media
            event="project_opened"
            properties={{ project_slug: featuredProject.slug, project_title: featuredProject.title, source: "hero_featured" }}
          >
            <div className="hero-feature-copy">
              <p className="eyebrow">Featured project</p>
              <h2>{featuredProject.title}</h2>
              <p>Save open tabs to a searchable library and restore them whenever you need them.</p>
            </div>
            <div className="hero-feature-image" data-visual>
              <Image src={featuredProject.preview} alt="Stow’s searchable library of saved tabs" preload unoptimized />
            </div>
            <span className="hero-feature-link">Read the case study <ArrowUpRight size={16} aria-hidden /></span>
          </TrackedLink>
        )}
        <div className="hero-meta">
          <span>Based in Maharashtra, India</span>
          <span>Electronics &amp; Computer Engineering · 2026</span>
        </div>
      </div>
    </section>
  );
}
