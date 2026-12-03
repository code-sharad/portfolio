import { projectsData } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import ArticleBody from "@/app/components/article-body";
import { ArticleHeader, ArticleTags, ReadingPage } from "@/app/components/article-layout";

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

    const project = projectsData.find((entry) => entry.slug === slug);
    const filePath = path.join(process.cwd(), "content", `${slug}.mdx`);

    if (!project || !fs.existsSync(filePath)) {
        notFound();
    }

    const source = fs.readFileSync(filePath, "utf-8");

    return (
        <ReadingPage>
            <article>
                <ArticleHeader
                    back={{ href: "/#projects", label: "All projects" }}
                    title={project.title}
                    description={project.description}
                    details={
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                            {project.url && (
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-stone-900 px-5 text-sm font-medium text-white transition-colors hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
                                >
                                    Visit project
                                    <ArrowUpRight aria-hidden="true" className="size-4" />
                                </a>
                            )}
                            <ArticleTags tags={project.tags} />
                        </div>
                    }
                />
                <div className="mt-6 overflow-hidden rounded-2xl border border-stone-300/80 bg-stone-200/60 dark:border-stone-800 dark:bg-stone-900 sm:mt-8">
                    <Image
                        src={project.imageUrl}
                        alt={`Screenshot of ${project.title}`}
                        sizes="(min-width: 72rem) 64rem, calc(100vw - 2.5rem)"
                        className="h-auto max-h-[34rem] w-full object-contain"
                        loading="eager"
                    />
                </div>
                <ArticleBody source={source} title={project.title} />
            </article>
        </ReadingPage>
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
