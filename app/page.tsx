import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { experiencesData, projectsData, skillsData } from "@/lib/data";
import { getAllPosts } from "@/lib/posts";
import Intro from "./components/intro";
import Statement from "./components/statement";
import { TrackedAnchor, TrackedLink } from "./components/tracked-link";

export default function Home() {
  const posts = getAllPosts();

  return (
    <main id="main" tabIndex={-1}>
      <Intro />
      <section className="portfolio-section project-section" id="projects">
        <div className="wrap">
          <div className="section-heading">
            <h2>Selected work</h2>
            <p>Tools for writing code, booking appointments, and collecting information.</p>
          </div>
          <div className="project-grid grid">
            {projectsData.map((project) => (
              <TrackedLink
                className="card portfolio-card"
                key={project.slug}
                href={`/project/${project.slug}`}
                event="project_opened"
                properties={{ project_slug: project.slug, project_title: project.title, source: "project_grid" }}
              >
                <div className="project-image" data-visual>
                  <Image src={project.preview} alt={`${project.title} interface`} unoptimized />
                </div>
                <div className="project-title">
                  <h3>{project.title}</h3>
                  <ArrowUpRight size={21} aria-hidden />
                </div>
                <p>{project.tags.slice(0, 3).join(" · ")}</p>
              </TrackedLink>
            ))}
          </div>
        </div>
      </section>
      <Statement />
      <section className="portfolio-section experience-section" id="experience">
        <div className="wrap">
          <div className="section-heading"><h2>Experience</h2></div>
          <ol className="experience-list">
            {[...experiencesData].reverse().map((item) => (
              <li key={item.title} className="experience-row">
                <p className="experience-date">{item.date}</p>
                <div>
                  <h3>{item.title}</h3>
                  <p className="experience-location">{item.location}</p>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div id="skills" className="portfolio-skills">
            <h3>Toolkit</h3>
            <ul>{skillsData.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="portfolio-section writing-section" id="writing">
        <div className="wrap">
          {posts.length > 0 && (
            <>
              <div className="section-heading">
                <h2>Writing</h2>
                <Link className="btn btn--secondary" href="/post">Browse all posts <ArrowRight size={17} aria-hidden /></Link>
              </div>
              {posts.slice(0, 3).map((post) => (
                <TrackedLink
                  key={post.slug}
                  className="writing-row"
                  href={`/post/${post.slug}`}
                  event="blog_post_opened"
                  properties={{ post_slug: post.slug }}
                >
                  <div>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                  </div>
                  <ArrowUpRight size={23} aria-hidden />
                </TrackedLink>
              ))}
            </>
          )}
          <div className="contact-section" id="contact">
            {posts.length > 0 ? <h3>Let’s work together.</h3> : <h2>Let’s work together.</h2>}
            <p>Have a role or a project in mind?</p>
            <TrackedAnchor className="btn btn--primary" href="mailto:bhadaitsharad7@gmail.com" event="contact_email_clicked">Email Sharad <ArrowUpRight size={18} aria-hidden /></TrackedAnchor>
          </div>
        </div>
      </section>
    </main>
  );
}
