import type { GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimePreview, { type AnimePreviewData } from "@/components/AnimePreview";
import SEO from "@/components/SEO";
import { ArrowRightIcon } from "@/components/Icons";
import { getAnimeList } from "@/lib/myanimelist";

const EASE = [0.22, 1, 0.36, 1] as const;

const focusAreas = [
  {
    index: "01",
    title: "Android Engineering",
    detail:
      "Kotlin and Jetpack applications built with clean state management and offline-first mobile architecture.",
  },
  {
    index: "02",
    title: "Backend Systems",
    detail:
      "Express.js and Prisma services focused on relational data modeling, predictable APIs, and operational reliability.",
  },
  {
    index: "03",
    title: "Sales Force Automation",
    detail:
      "Pridata: field research translating day-to-day merchant and sales team workflows into practical software.",
  },
];

type HomeProps = { animePreview: AnimePreviewData | null };

export default function Home({ animePreview }: HomeProps) {
  return (
    <>
      <SEO
        title="Muhammad Rafi | Software Engineer"
        description="Muhammad Rafi — Software Engineer building Android apps with Kotlin & Jetpack and backend systems with Express.js & Prisma."
      />

      {/* Screen 1: Asymmetric Editorial Hero */}
      <section className="min-h-[calc(100svh-4.5rem)] flex items-center border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto w-full px-6 sm:px-10 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-6">
                Software Engineer · Android &amp; Backend
              </p>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-[var(--foreground)] mb-6">
                Muhammad{" "}
                <span className="font-serif italic font-normal text-[var(--accent)]">
                  Rafi
                </span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-xl mb-10">
                Building reliable Android applications with Kotlin and Jetpack
                alongside backend systems in Express.js and Prisma—grounded in
                real operational workflows.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors active:scale-[0.98]"
                >
                  <span>View Projects</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center px-6 py-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] text-sm font-medium hover:border-[var(--accent)] transition-colors active:scale-[0.98]"
                >
                  About Me
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            >
              <div className="relative aspect-[4/5] max-w-sm lg:max-w-none mx-auto w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] group">
                <Image
                  src="/profile.jpg"
                  alt="Portrait of Muhammad Rafi"
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Screen 2: Selected Focus */}
      <section className="min-h-[80svh] flex items-center py-20 lg:py-28">
        <div className="max-w-6xl mx-auto w-full px-6 sm:px-10 lg:px-12">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-3">
              01 / Focus
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--foreground)] max-w-2xl">
              Engineering across mobile, backend, and field workflows.
            </h2>
          </div>

          <div className="border-b border-[var(--border)]">
            {focusAreas.map((area) => (
              <div
                key={area.index}
                className="border-t border-[var(--border)] py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <span className="md:col-span-2 font-mono text-xs text-[var(--muted)]">
                  {area.index}
                </span>
                <h3 className="md:col-span-4 text-lg font-medium text-[var(--foreground)]">
                  {area.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8 text-sm font-medium text-[var(--foreground)]">
            <Link href="/projects" className="editorial-link">
              <span>Explore repositories</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="editorial-link text-[var(--muted)] hover:text-[var(--foreground)]">
              <span>Get in touch</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <AnimePreview preview={animePreview} />
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async ({ revalidateReason }) => {
  try {
    const entries = await getAnimeList();
    const previewSize = 4;
    const highestRated = entries
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || Number(b.status === 2) - Number(a.status === 2))
      .slice(0, previewSize);
    const watching = entries
      .filter((entry) => entry.status === 1 && entry.watchedEpisodes > 0)
      .slice(0, previewSize);

    return { props: { animePreview: { highestRated, watching } }, revalidate: 900 };
  } catch (error) {
    if (revalidateReason === "stale" && process.env.NODE_ENV === "production") {
      throw error;
    }

    console.warn("Failed to load the MyAnimeList preview", error);
    return { props: { animePreview: null }, revalidate: 60 };
  }
};
