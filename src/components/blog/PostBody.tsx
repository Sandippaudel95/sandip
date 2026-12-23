import type { PostBlock } from "@/content/types";

/* The post body, rendered from typed blocks.
 *
 * No markdown parser: the blocks are already structured, so there is
 * nothing to parse and nothing to sanitise. Headings are h2 because the
 * post title is the page's only h1. */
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
              <p
                key={i}
                className="mt-5 text-[1.0625rem] leading-[1.75] text-pretty"
              >
                {block.text}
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
                  <li
                    key={item}
                    className="text-[1.0625rem] leading-[1.75] text-pretty"
                  >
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
