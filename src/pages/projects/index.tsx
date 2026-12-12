import SEO from "@/components/SEO";
import { getPinnedRepos, type Repo } from "@/lib/github";
import { motion } from "framer-motion";
import { ArrowUpRightIcon, GitForkIcon, StarIcon } from "@/components/Icons";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectsPage({ repos }: { repos: Repo[] }) {
  return (
    <>
      <SEO
        title="Projects | Muhammad Rafi"
        description="Explore my projects including Android apps, backend systems, and software engineering experiments."
        url="https://iammuhammadrafi.my.id/projects"
      />

      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-16 lg:py-24">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
            03 / Projects
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[var(--foreground)]">
              Selected{" "}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                Repositories
              </span>
            </h1>

            <a
              href="https://github.com/yawpie"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono text-xs text-[var(--muted)] hover:text-[var(--foreground)] self-start md:self-auto"
            >
              <span>github.com/yawpie</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {repos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {repos.map((repo, index) => (
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all duration-300"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: EASE,
                }}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="font-mono text-xs text-[var(--muted)] block mb-2">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                        {repo.name}
                      </h2>
                    </div>
                    <ArrowUpRightIcon className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--muted)] mb-8">
                    {repo.description || "No repository description provided."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-[var(--border)] font-mono text-xs text-[var(--muted)]">
                  {repo.primaryLanguage && (
                    <span className="inline-flex items-center gap-2 text-[var(--foreground)]">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: repo.primaryLanguage.color }}
                      />
                      {repo.primaryLanguage.name}
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1.5">
                    <StarIcon className="w-3.5 h-3.5" />
                    {repo.stargazerCount}
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <GitForkIcon className="w-3.5 h-3.5" />
                    {repo.forkCount}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 text-center">
            <p className="text-base text-[var(--muted)] mb-4">
              Pinned repositories are currently unavailable here.
            </p>
            <a
              href="https://github.com/yawpie"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-sm font-medium text-[var(--accent)]"
            >
              <span>Browse all repositories on GitHub</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>
        )}
      </section>
    </>
  );
}

export async function getServerSideProps() {
  const repos = await getPinnedRepos();
  return { props: { repos } };
}
