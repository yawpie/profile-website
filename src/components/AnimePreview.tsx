import Link from "next/link";
import AnimePoster from "@/components/AnimePoster";
import { ArrowRightIcon, ArrowUpRightIcon, StarIcon } from "@/components/Icons";
import { formatEpisodeProgress, getAnimeUrl, type AnimeEntry } from "@/lib/myanimelist";

export type AnimePreviewData = {
  highestRated: AnimeEntry[];
  watching: AnimeEntry[];
};

function PreviewList({ entries, watching = false }: { entries: AnimeEntry[]; watching?: boolean }) {
  return (
    <section aria-labelledby={watching ? "anime-watching" : "anime-top-rated"}>
      <h3
        id={watching ? "anime-watching" : "anime-top-rated"}
        className="mb-3 text-base font-semibold text-foreground"
      >
        {watching ? "Currently watching" : "Top rated"}
      </h3>
      {entries.length === 0 ? (
        <p className="border-t border-border py-4 text-sm text-muted">
          {watching ? "No anime in progress yet." : "No anime rated yet."}
        </p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {entries.map((entry) => (
            <li key={entry.id}>
              <a
                href={getAnimeUrl(entry.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-24 items-center gap-3 rounded-sm py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:gap-4"
              >
                <AnimePoster src={entry.poster} className="h-16 w-11 shrink-0 rounded-md" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug font-semibold break-words transition-colors group-hover:text-accent">
                    {entry.title}
                  </p>
                  {watching ? (
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono text-xs text-muted">{formatEpisodeProgress(entry)}</span>
                      {entry.totalEpisodes > 0 && (
                        <span aria-hidden="true" className="h-1 w-12 shrink-0 overflow-hidden rounded-full bg-surface-muted">
                          <span
                            className="block h-full rounded-full bg-accent"
                            style={{ width: `${Math.min(100, entry.watchedEpisodes / entry.totalEpisodes * 100)}%` }}
                          />
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-muted">
                      <StarIcon className="size-3 text-accent" />
                      <span className="sr-only">My score </span>{entry.score}/10
                    </span>
                  )}
                </div>
                <ArrowUpRightIcon className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function AnimePreview({ preview }: { preview: AnimePreviewData | null }) {
  return (
    <section aria-labelledby="anime-preview" className="border-t border-border py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-4 sm:mb-10">
          <h2 id="anime-preview" className="scroll-mt-24 text-4xl font-semibold tracking-tight sm:text-5xl">
            My <span className="font-serif font-normal italic text-accent">anime.</span>
          </h2>
          <Link href="/anime" className="editorial-link text-sm font-medium text-accent">
            <span>View full anime list</span>
            <ArrowRightIcon />
          </Link>
        </div>

        {preview ? (
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:gap-x-16">
            <PreviewList entries={preview.highestRated} />
            <PreviewList entries={preview.watching} watching />
          </div>
        ) : (
          <p className="border-y border-border py-4 text-sm text-muted">The anime preview couldn’t load. Try again later.</p>
        )}
      </div>
    </section>
  );
}
