import { motion } from "framer-motion";
import { ArrowUpRightIcon, InstagramIcon } from "@/components/Icons";
import { getPostPreviewUrl, type InstagramPost } from "@/lib/instagram";

const EASE = [0.22, 1, 0.36, 1] as const;

interface InstagramFeedProps {
  posts: InstagramPost[];
  configured: boolean;
  error?: string;
}

function getMediaBadge(type: InstagramPost["media_type"]): string | null {
  if (type === "VIDEO") return "REEL";
  if (type === "CAROUSEL_ALBUM") return "ALBUM";
  return null;
}

export default function InstagramFeed({
  posts,
  configured,
  error,
}: InstagramFeedProps) {
  if (!configured) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3">
              Meta App Integration Ready
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] mb-3">
              Connect your Instagram Professional account.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)] mb-6">
              Add your Meta Developer App credentials to{" "}
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--surface-muted)] text-[var(--foreground)]">
                .env.local
              </code>{" "}
              to pull live posts automatically through{" "}
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--surface-muted)] text-[var(--foreground)]">
                /api/instagram
              </code>
              .
            </p>

            <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] mb-6">
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <dt className="font-mono text-xs text-[var(--foreground)]">
                  INSTAGRAM_ACCESS_TOKEN
                </dt>
                <dd className="text-xs text-[var(--muted)]">
                  Required · Long-lived Meta App token
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <dt className="font-mono text-xs text-[var(--foreground)]">
                  INSTAGRAM_USER_ID
                </dt>
                <dd className="text-xs text-[var(--muted)]">
                  Optional · Defaults to &quot;me&quot;
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <dt className="font-mono text-xs text-[var(--foreground)]">
                  INSTAGRAM_GRAPH_BASE_URL
                </dt>
                <dd className="text-xs text-[var(--muted)]">
                  Optional · graph.instagram.com/v21.0
                </dd>
              </div>
            </dl>
          </div>

          <a
            href="https://instagram.com/iammuhammadrafi"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-sm font-medium text-[var(--foreground)] self-start"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Open @iammuhammadrafi on Instagram</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {["01", "02", "03", "04"].map((slot) => (
            <div
              key={slot}
              className="aspect-square rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-muted)]/60 p-4 flex flex-col justify-between"
            >
              <span className="font-mono text-xs text-[var(--muted)]">
                {slot}
              </span>
              <InstagramIcon className="w-4 h-4 text-[var(--muted)]/70 self-end" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 text-center">
        <p className="text-base text-[var(--muted)] mb-2">
          {error
            ? "Could not load Instagram posts right now."
            : "No Instagram posts available yet."}
        </p>
        {error && (
          <p className="font-mono text-xs text-[var(--muted)] mb-5">
            {error}
          </p>
        )}
        <a
          href="https://instagram.com/iammuhammadrafi"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link text-sm font-medium text-[var(--accent)]"
        >
          <span>View @iammuhammadrafi on Instagram</span>
          <ArrowUpRightIcon className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {posts.map((post, index) => {
        const previewUrl = getPostPreviewUrl(post);
        const badge = getMediaBadge(post.media_type);
        const altText = post.caption
          ? post.caption.slice(0, 120)
          : `Instagram post ${index + 1} by Muhammad Rafi`;

        return (
          <motion.a
            key={post.id}
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={altText}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all duration-300"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: Math.min(index * 0.05, 0.3),
              ease: EASE,
            }}
          >
            <img
              src={previewUrl}
              alt={altText}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />

            {badge && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[var(--background)]/85 backdrop-blur-sm border border-[var(--border)] font-mono text-[10px] tracking-[0.14em] text-[var(--foreground)]">
                {badge}
              </span>
            )}

            <span
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[var(--background)]/85 backdrop-blur-sm border border-[var(--border)] flex items-center justify-center text-[var(--foreground)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden="true"
            >
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </span>
          </motion.a>
        );
      })}
    </div>
  );
}
