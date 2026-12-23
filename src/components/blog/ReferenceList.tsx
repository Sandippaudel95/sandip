import type { Reference } from "@/content/types";

/* ==========================================================================
   APA 7th reference list.

   Assembled from the parts of each Reference rather than printed from a
   finished string, so every entry is punctuated the same way and the
   italics land where APA puts them. `kind` decides which element is
   italicised: an article italicises its journal and volume, while a book
   or a web page italicises its own title.

   The order is the order given. Nothing is sorted here on purpose — see
   the note in src/content/posts.ts.
   ========================================================================== */

/** " (5th ed.)" — nothing at all when there is no edition. */
function Edition({ edition }: { edition?: string }) {
  if (!edition) return null;
  return <span> ({edition})</span>;
}

function Link({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="break-words text-brand underline-offset-4 hover:underline"
    >
      {url}
    </a>
  );
}

function Body({ reference: r }: { reference: Reference }) {
  switch (r.kind) {
    // Authors (Year). *Title* (Edition). Publisher.
    case "book":
    case "web":
      return (
        <>
          <em>{r.title}</em>
          <Edition edition={r.edition} />
          <span>. </span>
          {r.publisher && <span>{r.publisher}. </span>}
        </>
      );

    // Authors (Year). Title. In *Book* (Edition). Publisher.
    case "chapter":
      return (
        <>
          <span>{r.title}. </span>
          <span>In </span>
          <em>{r.container}</em>
          <Edition edition={r.edition} />
          <span>. </span>
          {r.publisher && <span>{r.publisher}. </span>}
        </>
      );

    // Authors (Year). Title. *Journal*, *Vol*(Issue), Pages.
    default:
      return (
        <>
          <span>{r.title}. </span>
          {r.source && (
            <>
              <em>{r.source}</em>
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
        </>
      );
  }
}

function Entry({ reference: r }: { reference: Reference }) {
  return (
    <li className="apa-reference">
      <span>{r.authors} </span>
      <span>({r.year}). </span>
      <Body reference={r} />
      {r.url && <Link url={r.url} />}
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
        {references.length === 1
          ? "1 source, APA 7th edition."
          : `${references.length} sources, APA 7th edition.`}
      </p>

      <ol className="mt-6 space-y-4">
        {references.map((r) => (
          <Entry key={`${r.authors}-${r.year}-${r.title}`} reference={r} />
        ))}
      </ol>
    </section>
  );
}
