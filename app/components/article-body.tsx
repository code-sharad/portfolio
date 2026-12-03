import { compileMDX } from "next-mdx-remote/rsc";
import { ChevronDown } from "lucide-react";
import { mdxComponents } from "./mdx-content";

// The remark transform only needs headings and their inline text.
type MarkdownNode = {
  type: string;
  depth?: number;
  children?: MarkdownNode[];
  value?: string;
  alt?: string;
  data?: { hProperties?: Record<string, unknown> };
};

const sectionSeparator = new RegExp("[^\\p{L}\\p{N}]+", "gu");

function headingText(node: MarkdownNode): string {
  return node.value ?? node.alt ?? node.children?.map(headingText).join("") ?? "";
}

export default async function ArticleBody({
  source,
  title,
  description,
}: {
  source: string;
  title: string;
  description?: string;
}) {
  const sections: { id: string; label: string }[] = [];
  const headingIds = new Set<string>();
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [
          () => (tree: { children: MarkdownNode[] }) => {
            tree.children = tree.children.filter((node, index) => {
              if (node.type !== "heading" || node.depth === undefined || node.depth > 2) return true;

              const label = headingText(node).trim();
              if (node.depth === 1 && (label === title || (index === 0 && label === description))) {
                return false;
              }

              node.depth = 2;
              if (!label) return true;

              const slug = label.toLowerCase().replace(sectionSeparator, "-").replace(/^-|-$/g, "");
              const baseId = `section-${slug || "heading"}`;
              let id = baseId;
              for (let suffix = 2; headingIds.has(id); suffix++) id = `${baseId}-${suffix}`;
              headingIds.add(id);
              node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
              sections.push({ id, label });
              return true;
            });
          },
        ],
      },
    },
  });

  const sectionLinks = (
    <ul className="space-y-0.5">
      {sections.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="block rounded-sm py-1.5 text-sm leading-snug text-stone-700 decoration-stone-400 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-stone-300"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="py-8 sm:py-12 lg:grid lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)] lg:gap-16">
      {sections.length > 1 && (
        <>
          <details className="group mb-8 rounded-xl border border-stone-300/80 bg-stone-50/70 dark:border-stone-800 dark:bg-stone-900/60 lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
              On this page
              <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
            </summary>
            <nav aria-label="On this page" className="px-4 pb-3">{sectionLinks}</nav>
          </details>
          <nav
            aria-label="On this page"
            className="hidden border-l border-stone-300/80 pl-5 dark:border-stone-700 lg:col-start-2 lg:row-start-1 lg:block lg:self-start"
          >
            <p className="mb-3 text-sm font-semibold">On this page</p>
            {sectionLinks}
          </nav>
        </>
      )}
      <div className="prose-reset reading-body min-w-0 max-w-2xl lg:col-start-1 lg:row-start-1">
        {content}
      </div>
    </div>
  );
}
