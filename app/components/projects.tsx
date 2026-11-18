"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import EmblaCarousel from "./EmblaCarousel";
import useSectionInView from "@/lib/hooks";

function Projects() {
  const { ref } = useSectionInView('Projects', 0.1);

  return (
    <section ref={ref} id="projects" className="scroll-mt-28 mb-28 w-full px-4">
      <SectionHeading>Projects</SectionHeading>

      {/* Mobile Swipe Hint */}
      <div className="flex sm:hidden justify-center items-center gap-2 mb-6 text-stone-400 dark:text-stone-500 text-sm">
        <span>Swipe to explore</span>
        <Image
          src="/emojis/backhand-pointing-right.webp"
          alt="Swipe right"
          width={24}
          height={24}
          className="w-6 h-6"
        />
      </div>

      {/* Mobile: Carousel View */}
      <EmblaCarousel options={{ loop: false, align: "center", containScroll: "trimSnaps" }} />

      {/* Desktop: Grid View */}
      <div className="hidden sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-8 max-w-5xl mx-auto">
        {projectsData.map((project, index) => (
          <React.Fragment key={index}>
            <Project {...project} />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

export default Projects;
