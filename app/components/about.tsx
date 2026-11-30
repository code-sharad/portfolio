"use client";

import React from "react";
import Image from "next/image";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import useSectionInView from "@/lib/hooks";

// Highlight marker component - Attio-style subtle marker effect
const Highlight = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline-block text-stone-900 dark:text-stone-100 font-medium">
    <span className="relative z-10">{children}</span>
    <span
      className="absolute inset-0 -inset-x-1 bottom-0 h-[90%] bg-amber-200/60 dark:bg-amber-500/10 -z-0 rounded-sm"
      aria-hidden="true"
    />
  </span>
);

function About() {
  const { ref } = useSectionInView("About", 0.5);

  return (
    <motion.section
      ref={ref}
      id="about"
      className="my-28 max-w-3xl mx-auto px-6 scroll-mt-28"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <SectionHeading>
        <span className="inline-flex items-center gap-2">
          About
          <Image
            src="/emojis/technologist.webp"
            alt="Technologist"
            width={36}
            height={36}
            className="w-8 h-8 sm:w-9 sm:h-9"
          />
        </span>
      </SectionHeading>

      <div className="space-y-6">
        {/* Intro paragraph */}
        <p className="text-stone-600 dark:text-stone-400 leading-[1.8] text-[1.0625rem]">
          I&apos;m a full-stack software engineer with a B.Tech in Electronics &amp;
          Computer Engineering from the{" "}
          <Highlight>Maharashtra Institute of Technology</Highlight> (Nov 2022–June 2026)
          and nine months of full-stack internship experience. I build web
          applications with{" "}
          <Highlight>React, Next.js, Node.js, TypeScript, Express, PostgreSQL, and MongoDB</Highlight> —
          from REST APIs and Stripe billing to five OAuth integrations and async
          job processing with BullMQ. I&apos;m available immediately and open to
          remote roles.
        </p>

        {/* Core interests */}
        <p className="text-stone-600 dark:text-stone-400 leading-[1.8] text-[1.0625rem]">
          What excites me most is the intersection of{" "}
          <Highlight>AI and software engineering</Highlight>
          . I&apos;ve built LLM-powered products with Groq, OpenRouter, LangChain,
          LangSmith, and the Vercel AI SDK — from an AI coding agent that clones a
          repo, edits the code, and opens a pull request, to a form builder that
          turns a prompt into a working form. I believe AI will fundamentally
          change how we build and interact with software.
        </p>

        {/* Technical depth */}
        <p className="text-stone-600 dark:text-stone-400 leading-[1.8] text-[1.0625rem]">
          I care about the details: clean architecture, type safety, and developer experience.
          I&apos;ve shipped with Docker, AWS, GCP, and Git/GitHub workflows, and I like
          problems that need <Highlight>thoughtful system design</Highlight>—not just
          code that works. When I&apos;m not coding, you&apos;ll find me reading about
          personal development, playing badminton, or exploring new anime series.
        </p>


      </div>
    </motion.section>
  );
}

export default About;
