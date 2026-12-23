import type { Reference } from "@/content/types";

/* ==========================================================================
   APA 7th reference list.

   Assembled from the parts of each Reference rather than printed from a
   finished string, so every entry is punctuated the same way and the
   italics land where APA puts them: the journal and the volume, never the
   issue, the pages or the title of an article.

   The order is the order given. Nothing is sorted here on purpose — see
   the note in src/content/posts.ts.
   ========================================================================== */

function Entry({ reference: r }: { reference: Reference }) {
  return (
    <li className="apa-reference">
      {/* Authors (year). Title. */}
      <span>{r.authors} </span>
      <span>({r.year}). </span>
      <span>{r.title}. </span>

      {r.source && (
        <>
          <em>{r.source}</em>
          {/* A volume follows the journal with a comma; without one the
              entry ends at the journal, so the comma would dangle. */}
          {r.volume ? <span>, </span> : <span>. </span>}
        </>
      )}

      {r.volume && (
        <>
          <em>{r.volume}</em>
          {r.issue && <span>({r.issue})</span>}
          {r.pages ? <span>, </span> : <span>. </span>}
        </>
      )}

      {r.pages && <span>{r.pages}. </span>}

      {r.url && (
        <a
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="break-words text-brand underline-offset-4 hover:underline"
        >
          {r.url}
        </a>
      )}
    </li>
  );
}

export function ReferenceList({ references }: { references: Reference[] }) {
  if (references.length === 0) return null;

  return (
    <section aria-labelledby="references" className="mt-16 border-t pt-10">
      <h2 id="references" className="text-2xl font-semibold tracking-tight">
        References
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {references.length} sources, APA 7th edition.
      </p>

      <ol className="mt-6 space-y-4">
        {references.map((r) => (
          <Entry key={`${r.authors}-${r.year}-${r.title}`} reference={r} />
        ))}
      </ol>
    </section>
  );
}
