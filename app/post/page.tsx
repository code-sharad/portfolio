import { ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import { PostDate } from "@/app/components/post-date";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing | Sharad Bhadait",
  description: "Posts by Sharad Bhadait on software and personal projects.",
  alternates: { canonical: "/post" },
  openGraph: { title: "Writing | Sharad Bhadait", url: "/post" },
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <main id="main" tabIndex={-1} className="reading-page">
      <div className="wrap reading-wrap">
        <header className="reading-head" data-enter><h1>Writing</h1></header>
        {posts.length === 0 && <p>No posts yet.</p>}
        {posts.map((post) => (
          <Link key={post.slug} className="writing-row" href={`/post/${post.slug}`}>
            <div>
              <div className="eyebrow"><PostDate date={post.date} /></div>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <ul className="reading-tags">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
            <ArrowUpRight size={23} aria-hidden />
          </Link>
        ))}
      </div>
    </main>
  );
}
