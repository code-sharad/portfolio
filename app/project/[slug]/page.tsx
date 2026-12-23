import { projectsData } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import ArticleBody from "@/app/components/article-body";
import { ArticleHeader, ArticleTags, ReadingPage } from "@/app/components/article-layout";
import { TrackedAnchor } from "@/app/components/tracked-link";
import { logToPostHog } from "@/lib/posthog-logger";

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
        if (project) {
            logToPostHog("project case study content file missing", { project_slug: project.slug }, "warn");
        }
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
                                <TrackedAnchor
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn--primary"
                                    event="project_external_link_clicked"
                                    properties={{ project_slug: project.slug, project_title: project.title }}
                                >
                                    Visit project
                                    <ArrowUpRight aria-hidden="true" className="size-4" />
                                </TrackedAnchor>
                            )}
                            <ArticleTags tags={project.tags} />
                        </div>
                    }
                />
                <div className="project-image">
                    <Image
                        src={project.imageUrl}
                        alt={`Screenshot of ${project.title}`}
                        sizes="(max-width: 900px) 90vw, 830px"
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
