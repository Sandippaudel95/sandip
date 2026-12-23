import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/content/types";
import { readingMinutes } from "@/content/posts";
import { formatLongDate } from "@/lib/time";

/* One post on the index. The whole card is the link target rather than a
   "read more" at the end: a longer hit area, and one link per post instead
   of two pointing at the same place. */
export function PostCard({ post }: { post: Post }) {
  return (
    <li>
      <Link
        href={`/blog/${post.slug}`}
        className="group block h-full rounded-2xl border bg-card p-6 transition-colors hover:border-brand/30 hover:bg-accent/60"
      >
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <time dateTime={post.date}>{formatLongDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingMinutes(post)} min read</span>
        </p>

        <h2 className="mt-3 text-xl leading-snug font-semibold tracking-tight">
          {post.title}
        </h2>

        <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">
          {post.summary}
        </p>

        <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand">
          Read the post
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </p>
      </Link>
    </li>
  );
}
