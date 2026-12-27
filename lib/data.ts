import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap, LuBuilding, LuUsers, LuPresentation } from "react-icons/lu";
import projecthub from "@/public/projecthubs.png";
import invoice from "@/public/invoice-managemtn.png";
import ecesa from "@/public/ecesa.png";
import certifyPro from "@/public/certifyPro.png";
import agent from "@/public/agent.png";
import pdfQaRag from "@/public/pdf_qa.png";
import appointmentBooking from "@/public/appointment.png";
import formGenerator from "@/public/ai_form.png";
import phoneCamImage from "@/public/phonecam.webp";
import liveSubsImage from "@/public/livesubs.webp";
import stowLibrary from "@/public/stow-library.webp";
import phoneCamPreview from "@/public/project-previews/phonecam.webp";
import liveSubsPreview from "@/public/project-previews/livesubs.webp";
import stowLibraryPreview from "@/public/project-previews/stow-extension.webp";
import agentPreview from "@/public/project-previews/coding-agent.webp";
import appointmentBookingPreview from "@/public/project-previews/appointment-booking.webp";
import formGeneratorPreview from "@/public/project-previews/ai-form-generator.webp";
import pdfQaRagPreview from "@/public/project-previews/pdf-qa-chat.webp";
import invoicePreview from "@/public/project-previews/invoice-management.webp";
import ecesaPreview from "@/public/project-previews/ecesa.webp";
import certifyProPreview from "@/public/project-previews/certify-pro.webp";
import projecthubPreview from "@/public/project-previews/project-hub.webp";

export const links = [
  {
    name: "Home",
    hash: "/",
  },
  {
    name: "About",
    hash: "/#about",
  },
  {
    name: "Projects",
    hash: "/#projects",
  },
  // {
  //   name: "Skills",
  //   hash: "/#skills",
  // },
  {
    name: "Experience",
    hash: "/#experience",
  },
  {
    name: "Posts",
    hash: "/post",
  },

] as const;

export const experiencesData = [
  {
    title: "Maharashtra Institute of Technology",
    location: "Chhatrapati Sambhajinagar, Maharashtra, India",
    description:
      "Bachelor of Technology in Electronics & Computer Engineering (CGPA: 7.65).",
    icon: React.createElement(LuGraduationCap),
    date: "Nov 2022 - June 2026",
  },
  {
    title: "Arohi Softwares",
    location: "Remote, India",
    description:
      "Built the frontend and backend for the Employee Management System (EMS). Developed product pages, categories, and filters for Apna Bazar, an e-commerce platform. Designed and built the company website's UI using React.",
    icon: React.createElement(LuBuilding),
    date: "June 2024 - Sept 2024",
  },
  {
    title: "GDSC Web Development Lead",
    location: "Google Developer Student Club",
    description:
      "Led Node.js, Express.js, and MongoDB workshops for 100+ students as the Web Development Lead of the Google Developer Student Club.",
    icon: React.createElement(LuPresentation),
    date: "Nov 2024 - Sept 2025",
  },
  {
    title: "ECESA Vice President",
    location: "Electronics & Computer Engineering Student Association",
    description:
      "Led a 15+ member team and built the ECESA website (Next.js, PostgreSQL, Razorpay) for registrations and payments of 200+ students per event.",
    icon: React.createElement(LuUsers),
    date: "Feb 2025 - Nov 2025",
  },
  {
    title: "Freelance Software Developer",
    location: "Invoice Management System",
    description:
      "Built a full-stack invoice management system for small businesses to simplify accounting and inventory tracking — real-time inventory updates, product search and categorization, invoice generation, and automated tax calculations. Built with React, Express, and MongoDB, deployed on GCP using Docker for containerization.",
    icon: React.createElement(CgWorkAlt),
    date: "April 2025",
  },
  {
    title: "TechlyAssist",
    location: "Full Stack Developer Intern",
    description:
      "Built Stripe payment integration with automated subscription management and a user onboarding system using REST APIs and JWT authentication. Integrated 5 third-party OAuth services (Slack, Gmail, Trello, GitHub, Jira) with secure token encryption, error handling, and asynchronous job processing using BullMQ. Implemented LangSmith tracing and performance monitoring to debug and identify bottlenecks in AI agent workflows.",
    icon: React.createElement(CgWorkAlt),
    date: "Oct 2025 - Feb 2026",
  },
] as const;

export const projectCategories = {
  ai: "AI Tools",
  desktop: "Desktop & Browser Tools",
  web: "Web Apps",
} as const;

export const featuredProject = {
  title: "PhoneCam",
  slug: "phonecam",
  category: "desktop",
  description: "Turn your Android phone into a Linux webcam and recorder over Wi-Fi or USB.",
  tags: ["Android", "Linux", "Camera2", "Python", "v4l2loopback"],
  imageUrl: phoneCamImage,
  imageAlt: "Illustration of an Android phone mounted above a laptop during a video call",
  preview: phoneCamPreview,
  url: "https://phonecam.codesharad.workers.dev/",
} as const;

export const projectsData = [
  featuredProject,
  {
    title: "LiveSubs",
    slug: "livesubs",
    category: "desktop",
    description: "A Linux desktop app that captions the audio playing on your computer, with a click-through overlay, offline transcription, and optional translation.",
    tags: ["Rust", "Wayland", "Whisper", "Rune", "PipeWire", "Fish Audio"],
    imageUrl: liveSubsImage,
    imageAlt: "Caption overlay on a moonlit mountain scene reading ‘The whole valley goes quiet under the moon.’",
    preview: liveSubsPreview,
    url: "https://code-sharad.github.io/livesubs/",
  },
  {
    title: "AI Coding Agent",
    slug: "coding-agent",
    category: "ai",
    description:
      "An AI coding agent that clones a GitHub repository into an isolated Vercel Sandbox, explores and edits the codebase with agentic tools, and opens a pull request — powered by DeepSeek V4.1 Flash via OpenRouter.",
    tags: ["Next.js", "DeepSeek V4.1", "OpenRouter", "AI SDK", "GitHub API", "Vercel Sandbox"],
    imageUrl: agent,
    preview: agentPreview,
    url: "https://agent31.vercel.app"
  },
  {
    title: "Stow Browser Extension",
    slug: "stow-extension",
    category: "desktop",
    description:
      "A local-first tab manager for Chrome and Firefox that saves open tabs to a searchable library before closing them. Restore a single tab or a whole list whenever you need it.",
    tags: ["WXT", "React", "TypeScript", "IndexedDB"],
    imageUrl: stowLibrary,
    preview: stowLibraryPreview,
    url: "https://stow-tabs.vercel.app/"
  },
  {
    title: "Appointment Booking Platform",
    slug: "appointment-booking",
    category: "web",
    description: "A two-sided appointment platform where sellers define availability and buyers search, book, and manage appointments. Seller confirmation creates a Google Meet link and syncs the event to both calendars, with PostgreSQL transactions preventing double-booking.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Google Calendar API", "OAuth"],
    imageUrl: appointmentBooking,
    preview: appointmentBookingPreview,
    url: "https://appointment-booking2.vercel.app"
  },
  {
    title: "AI Form Builder",
    slug: "ai-form-generator",
    category: "ai",
    description: "An LLM-powered form builder that turns natural-language prompts into dynamic forms — generating the schema, validation logic, and UI. Includes a drag-and-drop editor with live preview, a submission analytics dashboard, and Cloudinary file uploads.",
    tags: ["Next.js", "TypeScript", "Qwen3.8-27B", "Groq", "LangChain", "Cloudinary", "Recharts"],
    imageUrl: formGenerator,
    preview: formGeneratorPreview,
    url: "https://form-generator31.vercel.app"
  },
  {
    title: "PDF Q&A Chat Application",
    slug: "pdf-qa-chat",
    category: "ai",
    description: "A modern, real-time PDF question-answering application featuring AI-powered document analysis with streaming responses. Upload PDFs and ask questions to get intelligent answers using advanced semantic search and vector embeddings.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "OpenAI", "LangChain", "Pinecone", "Vercel AI SDK"],
    imageUrl: pdfQaRag,
    preview: pdfQaRagPreview,
    url: "https://chat31.vercel.app"
  },
  {
    title: "Invoice Management System",
    slug: "invoice-management",
    category: "web",
    description: "A full-stack invoice management system for small businesses — real-time inventory updates, product search and categorization, invoice generation, and automated tax calculations. Built with React, Express, and MongoDB, deployed on GCP with Docker.",
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'GCP'],
    imageUrl: invoice,
    preview: invoicePreview,
    url: "https://invoice31.vercel.app/"
  },
  {
    title: "ECESA",
    slug: "ecesa",
    category: "web",
    description: "Full-stack registration and payments platform for college workshops and events, built as ECESA Vice President — powering registrations for 200+ students per event.",
    tags: ['React', 'Tailwind CSS', 'Next.js', 'PostgreSQL', 'Razorpay'],
    imageUrl: ecesa,
    preview: ecesaPreview,
    url: "https://ecesa2.vercel.app"
  },
  {
    title: "CertifyPro",
    slug: "certify-pro",
    category: "web",
    description: "Built a platform to generate bulk certificates using CSV uploads and a drag-and-drop editor. Features include font customization, live preview, ZIP download.",
    tags: ['Vercel', 'Next.js', 'Tailwind CSS', 'MongoDB', 'Node.js'],
    imageUrl: certifyPro,
    preview: certifyProPreview,
    url: "https://certifygen31.vercel.app/"
  },
  {
    title: "ProjectHub",
    slug: "project-hub",
    category: "web",
    description: "It's a platform where students can share their projects with the world. Whether you're into coding, design, engineering, or any other field, you can upload your projects.",
    tags: ['ReactJS', 'Tailwind CSS', 'Appwrite', 'DigitalOcean'],
    imageUrl: projecthub,
    preview: projecthubPreview,
    url: "https://projecthubs.vercel.app/"
  },

] as const;

export const skillsData = [
  "TypeScript",
  "JavaScript",
  "Python",
  "SQL",
  "Java",
  "C++",
  "C",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "REST API",
  "OAuth 2.0",
  "JWT",
  "BullMQ",
  "Stripe",
  "PostgreSQL",
  "MongoDB",
  "Drizzle ORM",
  "LangChain",
  "LangSmith",
  "Groq",
  "OpenRouter",
  "Vercel AI SDK",
  "Agentic AI",
  "Tailwind",
  "shadcn/ui",
  "HTML",
  "CSS",
  "Redux",
  "Framer Motion",
  "Figma",
  "Docker",
  "Git",
  "Linux",
  "AWS",
  "GCP",
  "DigitalOcean"
] as const;
