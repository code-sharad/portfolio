import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ThemeSwitch from "./theme-switch";

export function ReadingPage({ children }: { children: ReactNode }) {
  return (
    <main data-reading-page className="min-h-screen w-full px-5 pb-24 pt-8 sm:px-8 sm:pt-28 lg:px-12">
      <div className="mx-auto max-w-5xl">{children}</div>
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
    <header className="border-b border-stone-300/80 pb-8 dark:border-stone-700/70 sm:pb-10">
      <div className="mb-6 flex items-center justify-between gap-3 sm:mb-10">
        <nav aria-label="Back navigation">
          <Link
            href={back.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-stone-600 transition-colors hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-stone-300 dark:hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {back.label}
          </Link>
        </nav>
        <ThemeSwitch inline />
      </div>
      <h1 className="max-w-[20ch] font-garamond text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.97] tracking-[-0.035em] text-balance wrap-anywhere">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-pretty text-stone-700 dark:text-stone-300 sm:text-xl">
          {description}
        </p>
      )}
      {details && <div className="mt-6">{details}</div>}
    </header>
  );
}

export function ArticleTags({ tags }: { tags: readonly string[] }) {
  if (!tags.length) return null;

  return (
    <ul aria-label="Tags" className="flex flex-wrap gap-x-2 gap-y-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-md border border-stone-300/80 px-2.5 py-1 text-xs font-medium text-stone-700 dark:border-stone-700 dark:text-stone-300"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
