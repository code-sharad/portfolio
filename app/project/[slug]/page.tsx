import { projectsData } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";
import { MDXRemote } from "next-mdx-remote/rsc";
import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { mdxComponents } from "@/app/components/mdx-content";

// Generate dynamic metadata for each project page
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const project = projectsData.find((p) => p.slug === slug);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    const projectPath = `/project/${project.slug}`;

    return {
        title: `${project.title} | Sharad Bhadait`,
        description: project.description,
        alternates: {
            canonical: projectPath,
        },
        openGraph: {
            title: project.title,
            description: project.description,
            type: "article",
            url: projectPath,
        },
    };
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    // Check if MDX file exists
    const filePath = path.join(process.cwd(), "content", `${slug}.mdx`);

    if (!fs.existsSync(filePath)) {
        notFound();
    }

    const source = fs.readFileSync(filePath, "utf-8");
    const project = projectsData.find((p) => p.slug === slug);

    return (
        <main className="min-h-screen bg-stone-50 dark:bg-stone-950 overflow-x-hidden">
            <article className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-28 overflow-hidden">
                {/* Navigation */}
                <nav className="mb-12">
                    <Link
                        href="/#projects"
                        className="group inline-flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
                    >
                        <BsArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        Back to Projects
                    </Link>
                </nav>

                {/* Project Link */}
                {project?.url && (
                    <div className="mb-10">
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-full hover:bg-stone-800 dark:hover:bg-white transition-colors shadow-sm"
                        >
                            View Live Project
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>
                )}

                {/* Content */}
                <div className="prose-reset overflow-hidden">
                    <MDXRemote source={source} components={mdxComponents} />
                </div>
            </article>
        </main>
    );
}

export function generateStaticParams() {
    return projectsData
        .filter((p) => p.slug)
        .map((p) => ({
            slug: p.slug,
        }));
}

export const dynamicParams = false;
