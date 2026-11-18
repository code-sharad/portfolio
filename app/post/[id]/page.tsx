import { getPostBySlug, getAllPostSlugs } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import { mdxComponents } from "@/app/components/mdx-content";

// Generate dynamic metadata for each post page
export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const post = getPostBySlug(id);

    if (!post) {
        return { title: "Post Not Found" };
    }

    return {
        title: `${post.title} | Sharad Bhadait`,
        description: post.description,
        openGraph: {
            title: post.title,
            description: post.description,
            type: "article",
            url: `https://iamsharad.in/post/${id}`,
            publishedTime: post.date,
            authors: [post.author],
            tags: post.tags,
        },
    };
}

export default async function PostPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const post = getPostBySlug(id);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-stone-50 dark:bg-stone-950 overflow-x-hidden">
            <article className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-28 overflow-hidden">
                {/* Navigation */}
                <nav className="mb-12">
                    <Link
                        href="/post"
                        className="group inline-flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
                    >
                        <BsArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        Back to Posts
                    </Link>
                </nav>

                {/* Post Header */}
                <header className="mb-12">
                    <time className="block text-sm font-mono text-stone-400 dark:text-stone-500 mb-4 tracking-tight">
                        {new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </time>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-[1.15] mb-4 break-words">
                        {post.title}
                    </h1>
                    <p className="text-lg text-stone-500 dark:text-stone-400 leading-relaxed mb-6">
                        {post.description}
                    </p>

                    {/* Tags */}
                    {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-xs font-medium px-2.5 py-1 rounded-full bg-stone-200/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-400"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-stone-200 dark:via-stone-800 to-transparent" />
                </header>

                {/* Post Content */}
                <div className="prose-reset overflow-hidden">
                    <MDXRemote source={post.content} components={mdxComponents} />
                </div>

                {/* Footer */}
                <footer className="mt-16 pt-8 border-t border-stone-200 dark:border-stone-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <p className="text-sm text-stone-400 dark:text-stone-500">
                            Written by{" "}
                            <span className="font-medium text-stone-600 dark:text-stone-300">
                                {post.author}
                            </span>
                        </p>
                        <Link
                            href="/post"
                            className="text-sm font-medium text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
                        >
                            All Posts →
                        </Link>
                    </div>
                </footer>
            </article>
        </main>
    );
}

export function generateStaticParams() {
    return getAllPostSlugs().map((slug) => ({ id: slug }));
}

export const dynamicParams = false;
