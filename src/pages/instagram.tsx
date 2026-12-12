import type { GetServerSideProps } from "next";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";
import InstagramFeed from "@/components/InstagramFeed";
import { ArrowUpRightIcon } from "@/components/Icons";
import {
  getInstagramPosts,
  isInstagramConfigured,
  type InstagramFeedResult,
} from "@/lib/instagram";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function InstagramPage({
  posts,
  configured,
  error,
}: InstagramFeedResult) {
  return (
    <>
      <SEO
        title="Instagram | Muhammad Rafi"
        description="Recent Instagram posts and visual updates from Muhammad Rafi."
        url="https://iammuhammadrafi.my.id/instagram"
      />

      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-16 lg:py-24">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
            04 / Instagram
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[var(--foreground)]">
              Recent{" "}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                Moments
              </span>
            </h1>

            <a
              href="https://instagram.com/iammuhammadrafi"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono text-xs text-[var(--muted)] hover:text-[var(--foreground)] self-start md:self-auto"
            >
              <span>@iammuhammadrafi</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        <InstagramFeed posts={posts} configured={configured} error={error} />
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<InstagramFeedResult> =
  async ({ res }) => {
    if (!isInstagramConfigured()) {
      return { notFound: true };
    }

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=1800, stale-while-revalidate=3600"
    );

    const feed = await getInstagramPosts(9);
    return {
      props: feed,
    };
  };
