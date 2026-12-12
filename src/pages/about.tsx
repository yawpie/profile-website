import SEO from "@/components/SEO";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const summaryItems = [
  { label: "Focus", value: "Android & Backend Engineering" },
  { label: "Current Project", value: "Pridata — Sales Force Automation" },
  { label: "Core Stack", value: "Kotlin · Jetpack · Express.js · Prisma" },
  { label: "Outside Code", value: "Olympic Recurve Archery" },
];

const capabilities = [
  {
    index: "01",
    title: "Android (Kotlin, Jetpack)",
    description:
      "Modern Android UI and architecture built for day-to-day reliability in field environments.",
  },
  {
    index: "02",
    title: "Backend (Express.js, Prisma)",
    description:
      "Structured REST APIs, relational schema design, and maintainable server-side business logic.",
  },
  {
    index: "03",
    title: "Sales Force Automation Research",
    description:
      "Studying how sales teams and merchants operate on the ground to shape practical digital tools.",
  },
  {
    index: "04",
    title: "Requirements & Process Design",
    description:
      "Bridging stakeholder workflows with clear technical specifications and system boundaries.",
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Me | Muhammad Rafi"
        description="Learn about Muhammad Rafi's work in Android, backend development, and sales force automation research."
        url="https://iammuhammadrafi.my.id/about"
      />

      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
            02 / About
          </p>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[var(--foreground)] max-w-3xl mb-12">
            Engineering shaped by{" "}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              real workflows.
            </span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-[var(--muted)]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          >
            <p className="text-[var(--foreground)]">
              Hi, I&apos;m Rafi. I build Android applications and backend
              services using Kotlin, Jetpack, Express.js, and Prisma.
            </p>
            <p>
              I&apos;m currently working on Pridata, a sales force automation
              project shaped by research into the day-to-day needs of sales teams
              and merchants.
            </p>
            <p>
              I enjoy connecting software design with real operational
              workflows—from gathering requirements and mapping processes to
              shipping practical, dependable features. Outside of engineering,
              I practice Olympic Recurve archery.
            </p>
          </motion.div>

          <motion.aside
            className="lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)] mb-6">
              Profile Summary
            </p>
            <dl className="divide-y divide-[var(--border)]">
              {summaryItems.map((item) => (
                <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                  <dt className="font-mono text-xs text-[var(--muted)] mb-1">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--foreground)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

        <div className="border-t border-[var(--border)] pt-14 mt-16">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-8">
            Capabilities &amp; Skills
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capabilities.map((skill) => (
              <div
                key={skill.index}
                className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="font-mono text-xs text-[var(--muted)] block mb-3">
                  {skill.index}
                </span>
                <h3 className="text-base font-semibold text-[var(--foreground)] mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
