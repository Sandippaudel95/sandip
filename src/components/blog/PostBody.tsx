import type { Inline, PostBlock } from "@/content/types";

/* The post body, rendered from typed blocks.
 *
 * No markdown parser: the blocks are already structured, so there is
 * nothing to parse and nothing to sanitise. Headings are h2 because the
 * post title is the page's only h1. */

const PROSE = "text-[1.0625rem] leading-[1.75] text-pretty";

/** Plain text, or a run of spans where one of them is a link. */
function Text({ value }: { value: string | Inline[] }) {
  if (typeof value === "string") return <>{value}</>;

  return (
    <>
      {value.map((span, i) =>
        typeof span === "string" ? (
          <span key={i}>{span}</span>
        ) : (
          <a
            key={i}
            href={span.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand underline-offset-4 hover:underline"
          >
            {span.text}
          </a>
        ),
      )}
    </>
  );
}

/* Scrolls sideways rather than squeezing columns on a narrow screen, and
   is announced as a region so a keyboard user can reach the scroll. */
function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div
      role="region"
      aria-label="Table"
      tabIndex={0}
      className="mt-6 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
    >
      <table className="w-full min-w-xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b">
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="py-2.5 pr-4 align-bottom font-semibold"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-b last:border-0">
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={
                    c === 0
                      ? "py-2.5 pr-4 align-top font-medium"
                      : "py-2.5 pr-4 align-top text-muted-foreground"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="mt-10 max-w-2xl">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={i}
                className="mt-12 text-2xl font-semibold tracking-tight first:mt-0 sm:text-3xl"
              >
                {block.text}
              </h2>
            );

          case "paragraph":
            return (
              <p key={i} className={`mt-5 ${PROSE}`}>
                <Text value={block.text} />
              </p>
            );

          case "note":
            return (
              <p
                key={i}
                className="mt-6 rounded-xl border border-brand/30 bg-brand-soft p-4 text-sm leading-relaxed"
              >
                {block.text}
              </p>
            );

          case "quote":
            return (
              <blockquote
                key={i}
                className="mt-6 border-l-2 border-brand/40 pl-5 text-[1.0625rem] leading-[1.75] text-muted-foreground italic text-pretty"
              >
                {block.text}
              </blockquote>
            );

          case "table":
            return <Table key={i} head={block.head} rows={block.rows} />;

          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List
                key={i}
                className={
                  block.ordered
                    ? "mt-5 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-brand"
                    : "mt-5 list-disc space-y-2 pl-6 marker:text-brand"
                }
              >
                {block.items.map((item) => (
                  <li key={item} className={PROSE}>
                    {item}
                  </li>
                ))}
              </List>
            );
          }
        }
      })}
    </div>
  );
}
