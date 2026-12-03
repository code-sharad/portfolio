import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function ReadingPage({ children }: { children: ReactNode }) {
  return (
    <main id="main" tabIndex={-1} className="reading-page">
      <div className="wrap reading-wrap">{children}</div>
    </main>
  );
}

export function ArticleHeader({
  back,
  title,
  description,
  details,
}: {
  back: { href: string; label: string };
  title: string;
  description?: string;
  details?: ReactNode;
}) {
  return (
    <>
      <nav aria-label="Back navigation">
        <Link href={back.href} className="back-link m-link">
          <ArrowLeft size={17} aria-hidden />
          {back.label}
        </Link>
      </nav>
      <header className="reading-head" data-enter>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {details && <div className="portfolio-actions">{details}</div>}
      </header>
    </>
  );
}

export function ArticleTags({ tags }: { tags: readonly string[] }) {
  if (!tags.length) return null;

  return (
    <ul aria-label="Tags" className="reading-tags">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}
