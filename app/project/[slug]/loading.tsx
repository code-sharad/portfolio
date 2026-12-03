import { ReadingPage } from "@/app/components/article-layout";

export default function Loading() {
  return (
    <ReadingPage>
      <div role="status" className="motion-safe:animate-pulse">
        <span className="sr-only">Loading project</span>
        <div aria-hidden="true">
          <div className="mb-8 h-11 w-28 rounded-md bg-stone-200 dark:bg-stone-800" />
          <div className="h-12 w-3/4 rounded-lg bg-stone-200 dark:bg-stone-800 sm:h-20" />
          <div className="mt-5 h-5 w-2/3 rounded-md bg-stone-200 dark:bg-stone-800" />
          <div className="mt-12 aspect-video rounded-2xl bg-stone-200 dark:bg-stone-800" />
        </div>
      </div>
    </ReadingPage>
  );
}
