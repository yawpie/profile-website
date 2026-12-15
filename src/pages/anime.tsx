import type { GetServerSideProps } from "next";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import AnimePoster from "@/components/AnimePoster";
import { ArrowUpRightIcon, StarIcon } from "@/components/Icons";
import SEO from "@/components/SEO";
import {
  animeListUrl,
  formatEpisodeProgress,
  getAnimeList,
  getAnimeUrl,
  type AnimeEntry,
  type AnimeStatus,
} from "@/lib/myanimelist";

const statusLabels: Record<AnimeStatus, string> = {
  1: "Watching",
  2: "Completed",
  3: "On Hold",
  4: "Dropped",
  6: "Plan to Watch",
};

const filters = [null, 1, 2, 6, 3, 4] as const;
const pageSize = 20;

type AnimePageProps = { entries: AnimeEntry[]; unavailable: boolean };

function AnimeCard({ entry }: { entry: AnimeEntry }) {
  return (
    <li className="min-w-0">
      <a
        href={getAnimeUrl(entry.id)}
        target="_blank"
        rel="noopener noreferrer"
        className="group block h-full overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <AnimePoster src={entry.poster} className="aspect-[192/272]" />
        <div className="p-3 sm:p-4">
          <div className="mb-2 flex items-center justify-between gap-1.5 text-xs text-muted">
            <span className={entry.status === 1 ? "font-medium text-accent" : undefined}>
              {statusLabels[entry.status]}
            </span>
            {entry.score > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1 font-mono" aria-label={`My score ${entry.score} out of 10`}>
                <StarIcon className="size-3 text-accent" />
                {entry.score}
              </span>
            )}
          </div>
          <h2 className="text-sm leading-snug font-semibold break-words group-hover:text-accent">
            {entry.title}
          </h2>
          <p className="mt-2 font-mono text-xs text-muted">{formatEpisodeProgress(entry)}</p>
        </div>
      </a>
    </li>
  );
}

export default function AnimePage({ entries, unavailable }: AnimePageProps) {
  const [status, setStatus] = useState<AnimeStatus | null>(null);
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const query = search.trim().toLowerCase();
  const matching = entries.filter((entry) =>
    (status === null || status === entry.status) &&
    (entry.title.toLowerCase().includes(query) || entry.englishTitle.toLowerCase().includes(query))
  );

  return (
    <>
      <SEO
        title="Anime List | Muhammad Rafi"
        description="Browse Muhammad Rafi's anime watchlist, episode progress, and ratings from MyAnimeList."
        url="https://iammuhammadrafi.my.id/anime"
      />

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mb-10">
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            My anime <span className="font-serif font-normal italic text-accent">list.</span>
          </h1>
          <a
            href={animeListUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link mb-1 text-sm font-medium text-accent"
          >
            <span>View on MyAnimeList</span>
            <ArrowUpRightIcon />
          </a>
        </div>

        {unavailable || entries.length === 0 ? (
          <p className="rounded-xl border border-border bg-surface p-6 text-sm text-muted sm:p-8">
            {unavailable ? "The anime list couldn’t load. Try again later." : "There are no anime entries yet."}
          </p>
        ) : (
          <>
            <div className="flex flex-col gap-4 border-y border-border py-4 lg:flex-row lg:items-center lg:justify-between">
              <div role="group" aria-label="Filter by watch status" className="flex flex-wrap gap-1.5">
                {filters.map((filter) => (
                  <button
                    type="button"
                    key={filter ?? "all"}
                    aria-pressed={status === filter}
                    onClick={() => {
                      setStatus(filter);
                      setVisibleCount(pageSize);
                    }}
                    className="cursor-pointer rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
                  >
                    {filter === null ? "All" : statusLabels[filter]}
                  </button>
                ))}
              </div>
              <label className="flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 focus-within:border-accent lg:w-60">
                <FiSearch aria-hidden="true" className="size-4 shrink-0 text-muted" />
                <span className="sr-only">Search anime titles</span>
                <input
                  type="search"
                  placeholder="Search titles…"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setVisibleCount(pageSize);
                  }}
                  className="min-w-0 flex-1 bg-transparent py-2.5 text-sm outline-none placeholder:text-muted"
                />
              </label>
            </div>

            <p role="status" className="py-4 font-mono text-xs text-muted">
              {matching.length === 0
                ? "No matching titles."
                : `Showing ${Math.min(visibleCount, matching.length)} of ${matching.length} ${matching.length === 1 ? "title" : "titles"}`}
            </p>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
              {matching.slice(0, visibleCount).map((entry) => <AnimeCard key={entry.id} entry={entry} />)}
            </ul>

            {visibleCount < matching.length && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + pageSize)}
                  className="cursor-pointer rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Show more
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<AnimePageProps> = async ({ res }) => {
  try {
    const entries = await getAnimeList();
    res.setHeader("Cache-Control", "public, s-maxage=900, stale-while-revalidate=3600");
    return { props: { entries, unavailable: false } };
  } catch (error) {
    console.warn("Failed to load the anime list from MyAnimeList", error);
    res.setHeader("Cache-Control", "no-store");
    return { props: { entries: [], unavailable: true } };
  }
};
