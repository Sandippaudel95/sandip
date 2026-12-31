import Link from "next/link";
import { ExternalLink, ArrowRight, BadgeCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConferenceCard } from "./ConferenceCard";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Publication, PublicationStatus } from "@/content/types";
import {
  publications,
  workingPapers,
  consultancyReports,
} from "@/content/publications";
import { conferences, featuredConferences } from "@/content/conferences";
import { training } from "@/content/training";
import { researchInterests } from "@/content/profile";

/* Status badges reuse the restrained status palette from the old site
   rather than introducing new hues. */
const quartileStyles: Record<
  NonNullable<Publication["quartile"]>,
  string
> = {
  Q1: "bg-success/15 text-success border-success/30",
  Q2: "bg-brand-soft text-brand border-brand/30",
  Q3: "bg-warning/15 text-warning border-warning/30",
  Q4: "bg-accent text-muted-foreground border-transparent",
};

const statusStyles: Record<PublicationStatus, string> = {
  published: "bg-success/15 text-success border-success/30",
  "under-review": "bg-brand-soft text-brand border-brand/30",
  revising: "bg-warning/15 text-warning border-warning/30",
  "in-progress": "bg-accent text-muted-foreground border-transparent",
};

function Citation({ item }: { item: Publication }) {
  return (
    <li
      className={cn(
        "border-b py-5 last:border-b-0",
        item.quartile === "Q1" &&
          "-mx-4 rounded-2xl border-b-0 bg-success/[0.07] px-4 ring-1 ring-success/30",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        {item.year && (
          <span className="font-display text-sm font-semibold text-brand tabular-nums">
            {item.year}
          </span>
        )}
        {item.quartile && (
          <Badge
            variant="outline"
            className={cn(
              "text-xs font-semibold",
              quartileStyles[item.quartile],
            )}
            title={`${item.quartile} journal`}
          >
            {item.quartile} journal
          </Badge>
        )}
        {item.jppsStarRated && (
          <Badge
            variant="outline"
            className="border-brand/30 bg-brand-soft text-xs font-semibold text-brand"
            title="JPPS star rated journal"
          >
            <Star className="size-3 shrink-0" aria-hidden="true" />
            JPPS star rated
          </Badge>
        )}
        {item.statusLabel && (
          <Badge
            variant="outline"
            className={cn("text-xs", statusStyles[item.status])}
          >
            {item.statusLabel}
          </Badge>
        )}
      </div>

      <p className="prose-academic mt-2">
        {item.citation}
        {item.outlet && <em> {item.outlet}</em>}
      </p>

      {item.note && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {item.note}
        </p>
      )}

      {item.doi && (
        <a
          href={item.doi}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 text-sm text-brand underline-offset-4 hover:underline"
        >
          {item.doi.replace(/^https?:\/\//, "")}
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

function Subhead({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-16 border-b pb-3 text-2xl font-semibold tracking-tight first:mt-0">
      {children}
    </h2>
  );
}

export function ResearchList() {
  return (
    <div>
      {/* Focus areas */}
      <Subhead>Research focus areas</Subhead>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {researchInterests.map((interest) => (
          <li key={interest.title} className="rounded-2xl border bg-card p-5">
            <h3 className="font-display text-base font-semibold text-brand">
              {interest.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {interest.description}
            </p>
          </li>
        ))}
      </ul>

      {/* Peer-reviewed */}
      <Subhead>Peer-reviewed journal articles</Subhead>
      <ol className="mt-2">
        {publications.map((item) => (
          <Citation key={item.citation} item={item} />
        ))}
      </ol>

      {/* Working papers */}
      <Subhead>Working papers and manuscripts under review</Subhead>
      <ol className="mt-2">
        {workingPapers.map((item) => (
          <Citation key={item.citation} item={item} />
        ))}
      </ol>

      {/* Consultancy */}
      <Subhead>Research consultancy</Subhead>
      <ol className="mt-2">
        {consultancyReports.map((item) => (
          <Citation key={item.citation} item={item} />
        ))}
      </ol>

      {/* Conferences: highlights only, full list on its own page. */}
      <Subhead>Conference presentations</Subhead>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuredConferences.map((item) => (
          <ConferenceCard key={`${item.date}-${item.paper}`} item={item} />
        ))}
      </div>
      <Button asChild variant="outline" className="mt-6">
        <Link href="/research/conferences">
          See all {conferences.length} conferences
          <ArrowRight aria-hidden="true" />
        </Link>
      </Button>

      {/* Training */}
      <Subhead>Training, credentials and workshops</Subhead>
      <ul className="mt-6 divide-y rounded-2xl border bg-card">
        {training.map((item) => (
          <li
            key={`${item.date}-${item.title}`}
            className={cn(
              "grid gap-1 p-5 sm:grid-cols-[8rem_1fr] sm:gap-5",
              item.credential && "bg-brand/[0.08]",
            )}
          >
            <p className="text-sm font-medium text-muted-foreground">
              {item.date}
            </p>
            <div>
              {item.badge && (
                <Badge className="mb-2 bg-brand text-primary-foreground hover:bg-brand/85">
                  <BadgeCheck className="size-4" aria-hidden="true" />
                  {item.badge}
                </Badge>
              )}
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.organizer}
              </p>
              {item.detail && (
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              )}
              <Badge
                variant="outline"
                className={cn(
                  "mt-3 text-xs",
                  item.role === "Trainee"
                    ? "bg-accent text-muted-foreground border-transparent"
                    : "bg-brand-soft text-brand border-brand/30",
                )}
              >
                {item.role}
              </Badge>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
