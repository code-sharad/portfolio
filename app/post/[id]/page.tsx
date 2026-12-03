import { getPostBySlug, getAllPostSlugs } from "@/lib/posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ArticleBody from "@/app/components/article-body";
import { ArticleHeader, ArticleTags, ReadingPage } from "@/app/components/article-layout";
import { PostDate } from "@/app/components/post-date";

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
        <ReadingPage>
            <article>
                <ArticleHeader
                    back={{ href: "/post", label: "All posts" }}
                    title={post.title}
                    description={post.description}
                    details={
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-600 dark:text-stone-400">
                                {post.author && (
                                    <span className="font-medium text-stone-900 dark:text-stone-100">
                                        {post.author}
                                    </span>
                                )}
                                <PostDate date={post.date} />
                            </div>
                            <ArticleTags tags={post.tags} />
                        </div>
                    }
                />
                <ArticleBody
                    source={post.content}
                    title={post.title}
                    description={post.description}
                />
            </article>
        </ReadingPage>
    );
}

export function generateStaticParams() {
    return getAllPostSlugs().map((slug) => ({ id: slug }));
}

export const dynamicParams = false;
