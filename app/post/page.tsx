import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ArticleHeader, ArticleTags, ReadingPage } from "@/app/components/article-layout";
import { PostDate } from "@/app/components/post-date";

export const metadata: Metadata = {
    title: "Posts | Sharad Bhadait",
    description:
        "Blog posts, thoughts, and learnings on web development, AI, and technology.",
    openGraph: {
        title: "Posts | Sharad Bhadait",
        description:
            "Blog posts, thoughts, and learnings on web development, AI, and technology.",
        type: "website",
        url: "https://iamsharad.in/post",
    },
};

export default function PostsPage() {
    const posts = getAllPosts();

    return (
        <ReadingPage>
            <ArticleHeader back={{ href: "/", label: "Home" }} title="Posts" />
            {posts.length === 0 ? (
                <p className="py-12 text-stone-600 dark:text-stone-400">No posts yet.</p>
            ) : (
                <ul className="divide-y divide-stone-300/80 border-b border-stone-300/80 dark:divide-stone-700/70 dark:border-stone-700/70">
                    {posts.map((post) => (
                        <li key={post.slug}>
                            <Link
                                href={`/post/${post.slug}`}
                                className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2 rounded-sm py-7 transition-colors hover:bg-stone-50/70 focus-visible:outline-2 focus-visible:outline-offset-4 dark:hover:bg-stone-900/60 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:gap-x-8 sm:py-9"
                            >
                                <div className="col-start-1 row-start-1 text-sm text-stone-600 dark:text-stone-400 sm:pt-2">
                                    <PostDate date={post.date} />
                                </div>
                                <div className="col-start-1 row-start-2 min-w-0 sm:col-start-2 sm:row-start-1">
                                    <h2 className="font-garamond text-3xl leading-tight wrap-anywhere decoration-1 underline-offset-4 group-hover:underline sm:text-4xl">
                                        {post.title}
                                    </h2>
                                    {post.description && (
                                        <p className="mt-1.5 max-w-[58ch] leading-relaxed text-stone-700 dark:text-stone-300">
                                            {post.description}
                                        </p>
                                    )}
                                    {post.tags.length > 0 && (
                                        <div className="mt-3">
                                            <ArticleTags tags={post.tags} />
                                        </div>
                                    )}
                                </div>
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="col-start-2 row-start-2 mt-2 size-5 text-stone-600 transition-colors group-hover:text-stone-950 dark:text-stone-400 dark:group-hover:text-white sm:col-start-3 sm:row-start-1"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </ReadingPage>
    );
}
