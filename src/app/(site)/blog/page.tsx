import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/layout/Section";
import { CTA } from "@/components/sections/CTA";
import { PostCard } from "@/components/blog/PostCard";
import { postsByDate } from "@/content/posts";
import { JsonLd, blogSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Notes by Sandip Paudel on financial econometrics, market efficiency on the Nepal Stock Exchange, behavioral finance and research methods, written for students and fellow researchers.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = postsByDate();

  return (
    <>
      <JsonLd schema={blogSchema(posts)} />

      <Section className="pb-0">
        <SectionHeader
          kicker="Notes"
          title="Notes"
          level={1}
          lede="Writing about the research as it goes: what the methods actually showed, what they could not show, and what I would be careful about concluding."
        />
      </Section>

      <Section className="pt-10">
        {posts.length === 0 ? (
          <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
            Nothing published yet.
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </ul>
        )}
      </Section>

      <CTA
        title="Questions about the research"
        body="If you are working on something similar, or you disagree with any of it, I would be glad to hear from you."
      />
    </>
  );
}
