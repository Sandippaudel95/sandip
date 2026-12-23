import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { PostBody } from "@/components/blog/PostBody";
import { ReferenceList } from "@/components/blog/ReferenceList";
import { posts, findPost, readingMinutes } from "@/content/posts";
import { formatLongDate } from "@/lib/time";
import { profile } from "@/content/profile";
import {
  JsonLd,
  blogPostingSchema,
  breadcrumbSchema,
} from "@/lib/schema";

/* One page per post, generated from src/content/posts.ts. */

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      authors: [profile.name],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  const others = postsOtherThan(post.slug);

  return (
    <>
      <JsonLd
        schema={[
          blogPostingSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Notes", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <Section className="pt-10 pb-0 sm:pt-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All notes
        </Link>

        <article className="mt-6">
          <header className="max-w-3xl">
            <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              <time dateTime={post.date}>{formatLongDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{readingMinutes(post)} min read</span>
              {post.updated && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Updated {formatLongDate(post.updated)}</span>
                </>
              )}
            </p>

            {/* The one h1. */}
            <h1 className="mt-4 text-4xl leading-[1.15] font-normal tracking-tight text-balance sm:text-5xl">
              {post.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              {post.summary}
            </p>

            {post.tags && post.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Badge
                      variant="outline"
                      className="border-brand/30 bg-brand-soft text-brand"
                    >
                      {tag}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </header>

          <PostBody blocks={post.body} />

          {post.references && post.references.length > 0 && (
            <div className="max-w-3xl">
              <ReferenceList references={post.references} />
            </div>
          )}
        </article>
      </Section>

      {others.length > 0 && (
        <Section alt>
          <h2 className="text-sm font-semibold tracking-[0.12em] text-brand uppercase">
            More notes
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="block h-full rounded-xl border bg-card p-5 transition-colors hover:border-brand/30 hover:bg-accent/60"
                >
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

/** The three most recent other posts, for the footer of a post. */
function postsOtherThan(slug: string) {
  return posts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
}
