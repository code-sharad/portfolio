import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { experiencesData, featuredProject, projectCategories, projectsData, skillsData } from "@/lib/data";
import { getAllPosts } from "@/lib/posts";
import Intro from "./components/intro";
import Statement from "./components/statement";

const projectGroups = Object.entries(projectCategories).map(([id, title]) => ({
  id: `projects-${id}`,
  title,
  projects: projectsData.filter((project) => project.category === id && project.slug !== featuredProject.slug),
})).filter(({ projects }) => projects.length > 0);

export default function Home() {
  const posts = getAllPosts();

  return (
    <main id="main" tabIndex={-1}>
      <Intro />
      <section className="portfolio-section project-section" id="projects">
        <div className="wrap">
          <div className="section-heading">
            <h2>Selected work</h2>
          </div>
          {projectGroups.map(({ id, title, projects }) => (
            <section className="project-group" key={id} aria-labelledby={id}>
              <h3 className="project-group-title" id={id}>{title}</h3>
              <div className="project-grid">
                {projects.map((project) => (
                  <Link className="card portfolio-card" key={project.slug} href={`/project/${project.slug}`}>
                    <div className="project-image" data-visual>
                      <Image src={project.preview} alt={"imageAlt" in project ? project.imageAlt : `${project.title} interface`} unoptimized />
                    </div>
                    <div className="project-title">
                      <h4>{project.title}</h4>
                      <ArrowUpRight size={21} aria-hidden />
                    </div>
                    <p>{project.tags.slice(0, 3).join(" · ")}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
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
                <Link key={post.slug} className="writing-row" href={`/post/${post.slug}`}>
                  <div>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                  </div>
                  <ArrowUpRight size={23} aria-hidden />
                </Link>
              ))}
            </>
          )}
          <div className="contact-section" id="contact">
            {posts.length > 0 ? <h3>Let’s work together.</h3> : <h2>Let’s work together.</h2>}
            <p>Have a role or a project in mind?</p>
            <a className="btn btn--primary" href="mailto:bhadaitsharad7@gmail.com" data-analytics-event="email_clicked" data-analytics-location="contact">Email Sharad <ArrowUpRight size={18} aria-hidden /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
