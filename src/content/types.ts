/* ==========================================================================
   Content types

   All site copy lives in src/content as typed data rather than in markup,
   so adding a paper or a service is a one-line change to an array.
   ========================================================================== */

export type PublicationStatus =
  "published" | "under-review" | "revising" | "in-progress";

export interface Publication {
  /** Full citation, authors through page range. */
  citation: string;
  status: PublicationStatus;
  /** Year of publication; omitted for unpublished work. */
  year?: number;
  /** Journal or outlet, rendered in the serif accent. */
  outlet?: string;
  doi?: string;
  /**
   * Journal ranking quartile (Scimago/JCR). Rendered as a coloured badge,
   * so set it on any paper whose outlet is ranked.
   */
  quartile?: "Q1" | "Q2" | "Q3" | "Q4";
  /**
   * The journal carries a JPPS star rating. JPPS is the quality standard
   * NepJOL applies to Nepalese journals, which sit outside the Scimago
   * and JCR quartiles, so it is a separate mark rather than a quartile.
   */
  jppsStarRated?: boolean;
  /** Shown instead of a DOI for work not yet published. */
  statusLabel?: string;
  /** Scope or method caveats we want stated plainly alongside the title. */
  note?: string;
}

export interface Conference {
  /** Name of the event itself. */
  conference: string;
  /** Host institution and place. */
  venue: string;
  /**
   * Title of the paper presented. Absent for an attendance-only
   * appearance, where the event name becomes the card's heading.
   */
  paper?: string;
  /** Track or stream, where the event ran them. */
  track?: string;
  /** As printed on the programme, e.g. "20-21 February 2026". */
  date: string;
  /** Held separately from `date`, which is free text, for sorting. */
  year: number;
  /** Present only where an award was given. */
  award?: string;
  /**
   * Surfaced on /research as a highlight. Keep this to two or three;
   * the rest live on /research/conferences.
   */
  featured?: boolean;
}

/** Whether Sandip delivered the session or attended it. */
export type TrainingRole =
  | "Session Expert"
  | "Trainer"
  | "Editor-in-Chief"
  | "Trainee"
  | "Certified Master Trainer";

export interface Training {
  /** As printed on the programme, e.g. "30-31 January 2026". */
  date: string;
  /** Held separately from `date`, which is free text, for sorting. */
  year: number;
  title: string;
  organizer: string;
  role: TrainingRole;
  /** Extra context: modules covered, cohort, scores. */
  detail?: string;
  /** A formal qualification rather than a session delivered or attended. */
  credential?: boolean;
  /** Short award line shown on a highlighted entry, e.g. "UGC certified". */
  badge?: string;
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  detail?: string;
}

export interface ResearchInterest {
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ServicePackage {
  /** Stable key, also used as the anchor id. */
  id: string;
  name: string;
  summary: string;
  /** Who the package is designed for. */
  audience: string;
  /** Concrete deliverables. */
  includes: string[];
  /** Typical engagement shape, e.g. "2-4 weeks". */
  format: string;
  /**
   * Headline fee. A fixed hourly rate for general sessions; specialised
   * work is scoped and quoted, so it reads "By negotiation".
   */
  price: string;
  /** Optional qualifier shown under the price. */
  priceNote?: string;
  /** Marks the package highlighted on the pricing grid. */
  featured?: boolean;
}

export interface ProfileLink {
  label: string;
  href: string;
}

/* ==========================================================================
   Blog posts

   The body is a list of typed blocks rather than a markdown string, so no
   parser ships to the browser and a malformed post is a type error rather
   than a page that renders half a heading. Add a block type here when a
   post genuinely needs one.
   ========================================================================== */

/**
 * A span of post text: a plain string, or a link.
 *
 * Paragraph text is usually just a string. It becomes a list of spans only
 * where a sentence has to carry a link, which avoids inventing an inline
 * markup syntax that would then need parsing at render time.
 */
export type Inline = string | { text: string; href: string };

export type PostBlock =
  | { type: "paragraph"; text: string | Inline[] }
  /** A section heading. Rendered as h2: the post title owns the h1. */
  | { type: "heading"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  /** An aside set apart from the argument, e.g. a disclaimer. */
  | { type: "note"; text: string }
  /** A worked example or extract, set off from the surrounding prose. */
  | { type: "quote"; text: string }
  /** Every row must have as many cells as `head`, or the table misaligns. */
  | { type: "table"; head: string[]; rows: string[][] };

/**
 * One entry in an APA 7th reference list.
 *
 * Held as parts rather than one finished string because APA italicises the
 * journal and the volume but not the issue or the pages. Assembling it at
 * render time means every entry is punctuated identically and a new one
 * cannot quietly adopt a different house style.
 */
export interface Reference {
  /** Every author, APA order: "Surname, A. A., & Surname, B. B." */
  authors: string;
  /**
   * Which APA form to set the entry in. Default "article".
   *
   * It decides what gets italicised: a journal article italicises the
   * journal, while a book or report italicises its own title.
   */
  kind?: "article" | "book" | "chapter" | "web";
  /** Four-digit year, or "n.d." where the work carries none. */
  year: string;
  /** Title in sentence case. Never italicised for an article. */
  title: string;
  /** Journal or other container. Italicised. */
  source?: string;
  /** Volume. Italicised, per APA 7th. */
  volume?: string;
  /** Issue. In parentheses, never italicised. */
  issue?: string;
  /** Page range with an en dash, or an article number as "Article 103174". */
  pages?: string;
  /** Edition or similar, without brackets: "5th ed.". */
  edition?: string;
  /** For a chapter: the italicised book it sits in, set as "In ...". */
  container?: string;
  /** Publisher, or the site name for a web page. */
  publisher?: string;
  /** DOI in preference to a publisher URL. Closes the entry. */
  url?: string;
}

export interface Post {
  /** URL segment. Also the React key, so it must stay unique. */
  slug: string;
  title: string;
  /** One or two sentences, used on the index and in link previews. */
  summary: string;
  /** Publication date, "YYYY-MM-DD". Posts are listed newest first. */
  date: string;
  /** Set only when a post is substantively revised after publication. */
  updated?: string;
  /** Topic labels shown on the post. */
  tags?: string[];
  body: PostBlock[];
  /** Must be entered in APA alphabetical order; it is rendered as given. */
  references?: Reference[];
}
