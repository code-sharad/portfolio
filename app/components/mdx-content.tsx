import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";

/**
 * Shared renderers for MDX content (case studies and blog posts).
 * Typed against the intrinsic elements they replace so props stay checked.
 */

function isImageNode(node: React.ReactNode): boolean {
  if (!React.isValidElement<{ src?: unknown }>(node)) return false;
  return typeof node.props.src === "string";
}

function Heading1(props: React.ComponentPropsWithoutRef<"h1">) {
  return (
    <h1
      className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-950 dark:text-stone-50 mt-12 mb-6 leading-[1.1] break-words"
      {...props}
    />
  );
}

function Heading2(props: React.ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 mt-12 mb-4 leading-tight break-words"
      {...props}
    />
  );
}

function Heading3(props: React.ComponentPropsWithoutRef<"h3">) {
  return (
    <h3
      className="text-xl font-semibold text-stone-800 dark:text-stone-200 mt-8 mb-3 leading-snug"
      {...props}
    />
  );
}

function Paragraph({ children, ...props }: React.ComponentPropsWithoutRef<"p">) {
  // Avoid nesting <figure> inside <p> when a paragraph holds only an image.
  const onlyChild = React.Children.count(children) === 1
    ? React.Children.toArray(children)[0]
    : null;

  if (onlyChild && isImageNode(onlyChild)) {
    return <>{children}</>;
  }

  return (
    <p
      className="text-stone-600 dark:text-stone-400 leading-[1.8] mb-6 text-[1.0625rem] break-words overflow-wrap-anywhere"
      {...props}
    >
      {children}
    </p>
  );
}

function UnorderedList(props: React.ComponentPropsWithoutRef<"ul">) {
  return (
    <ul
      className="space-y-3 mb-6 text-stone-600 dark:text-stone-400 text-[1.0625rem]"
      {...props}
    />
  );
}

function OrderedList(props: React.ComponentPropsWithoutRef<"ol">) {
  return (
    <ol
      className="space-y-3 mb-6 text-stone-600 dark:text-stone-400 list-decimal list-outside ml-5 text-[1.0625rem]"
      {...props}
    />
  );
}

function ListItem(props: React.ComponentPropsWithoutRef<"li">) {
  return (
    <li
      className="leading-[1.7] pl-2 relative before:content-[''] before:absolute before:left-[-1rem] before:top-[0.75rem] before:w-1.5 before:h-1.5 before:rounded-full before:bg-stone-300 dark:before:bg-stone-600 list-none"
      {...props}
    />
  );
}

function Anchor({ href, ...props }: React.ComponentPropsWithoutRef<"a">) {
  return (
    <Link
      href={href ?? "#"}
      className="text-stone-900 dark:text-stone-100 font-medium underline decoration-stone-300 dark:decoration-stone-600 underline-offset-[3px] decoration-1 hover:decoration-stone-500 dark:hover:decoration-stone-400 transition-colors break-all"
      {...props}
    />
  );
}

function Code({ children, className, ...props }: React.ComponentPropsWithoutRef<"code">) {
  // A className means this is a fenced block; let the <pre> wrapper style it.
  if (className) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }

  return (
    <code
      className="px-1.5 py-0.5 text-[0.8em] sm:text-[0.875em] font-mono bg-stone-100 dark:bg-stone-800/80 text-stone-800 dark:text-stone-200 rounded-md border border-stone-200/80 dark:border-stone-700/50"
      style={{ wordBreak: "break-all", overflowWrap: "anywhere" }}
      {...props}
    >
      {children}
    </code>
  );
}

function Pre({ children, ...props }: React.ComponentPropsWithoutRef<"pre">) {
  return (
    <div className="my-8 overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-950 dark:bg-black shadow-sm -mx-2 sm:mx-0">
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-stone-800/50 bg-stone-900/50 dark:bg-stone-900/30">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-stone-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-stone-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-stone-600" />
        </div>
      </div>
      <pre
        className="p-3 sm:p-5 overflow-x-auto text-[0.8rem] sm:text-[0.9rem] leading-relaxed text-stone-300 font-mono max-w-full"
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}

function Blockquote(props: React.ComponentPropsWithoutRef<"blockquote">) {
  return (
    <blockquote
      className="my-8 pl-6 py-1 border-l-2 border-stone-300 dark:border-stone-600 text-stone-500 dark:text-stone-400 italic"
      {...props}
    />
  );
}

function HorizontalRule() {
  return (
    <hr className="my-12 border-none h-px bg-gradient-to-r from-transparent via-stone-200 dark:via-stone-800 to-transparent" />
  );
}

function Strong(props: React.ComponentPropsWithoutRef<"strong">) {
  return <strong className="font-semibold text-stone-800 dark:text-stone-200" {...props} />;
}

function Emphasis(props: React.ComponentPropsWithoutRef<"em">) {
  return <em className="italic text-stone-700 dark:text-stone-300" {...props} />;
}

function toDimension(value: number | string | undefined, fallback: number): number {
  const parsed = typeof value === "string" ? Number(value) : value;
  return typeof parsed === "number" && Number.isFinite(parsed) ? parsed : fallback;
}

function MarkdownImage({
  src,
  alt,
  title,
  width,
  height,
  className,
}: React.ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") return null;

  // GitHub user attachments are often MP4s served without an extension.
  const isVideo =
    src.includes("user-attachments/assets") ||
    src.endsWith(".mp4") ||
    src.endsWith(".webm") ||
    src.endsWith(".mov");

  if (isVideo) {
    return (
      <figure className="my-10">
        <div className="overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800 shadow-sm bg-stone-100 dark:bg-stone-900">
          <video
            src={src}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="w-full h-auto"
          />
        </div>
        {alt && (
          <figcaption className="mt-3 text-center text-sm text-stone-500 dark:text-stone-400">
            {alt}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800 shadow-sm relative">
        <Image
          src={src}
          alt={alt ?? ""}
          title={title}
          width={toDimension(width, 800)}
          height={toDimension(height, 600)}
          className={className ? `w-full h-auto ${className}` : "w-full h-auto"}
          sizes="(max-width: 768px) 100vw, 800px"
          unoptimized={src.endsWith(".gif")}
        />
      </div>
      {alt && (
        <figcaption className="mt-3 text-center text-sm text-stone-500 dark:text-stone-400">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

function Table(props: React.ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-8 overflow-x-auto -mx-2 sm:mx-0 rounded-xl border border-stone-200 dark:border-stone-800">
      <table
        className="w-full text-sm text-left text-stone-600 dark:text-stone-400 border-collapse min-w-[400px]"
        {...props}
      />
    </div>
  );
}

function TableHead(props: React.ComponentPropsWithoutRef<"thead">) {
  return (
    <thead
      className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-900/50"
      {...props}
    />
  );
}

function TableBody(props: React.ComponentPropsWithoutRef<"tbody">) {
  return <tbody className="divide-y divide-stone-200 dark:divide-stone-800" {...props} />;
}

function TableRow(props: React.ComponentPropsWithoutRef<"tr">) {
  return (
    <tr className="hover:bg-stone-50 dark:hover:bg-stone-900/30 transition-colors" {...props} />
  );
}

function TableHeaderCell(props: React.ComponentPropsWithoutRef<"th">) {
  return (
    <th
      className="px-4 py-3 font-semibold text-stone-800 dark:text-stone-200 whitespace-nowrap"
      {...props}
    />
  );
}

function TableCell(props: React.ComponentPropsWithoutRef<"td">) {
  return <td className="px-4 py-3" {...props} />;
}

export const mdxComponents: MDXComponents = {
  h1: Heading1,
  h2: Heading2,
  h3: Heading3,
  p: Paragraph,
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  a: Anchor,
  code: Code,
  pre: Pre,
  blockquote: Blockquote,
  hr: HorizontalRule,
  strong: Strong,
  em: Emphasis,
  img: MarkdownImage,
  table: Table,
  thead: TableHead,
  tbody: TableBody,
  tr: TableRow,
  th: TableHeaderCell,
  td: TableCell,
};
