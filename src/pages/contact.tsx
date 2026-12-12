import SEO from "@/components/SEO";
import { motion } from "framer-motion";
import {
  ArrowUpRightIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
} from "@/components/Icons";

const EASE = [0.22, 1, 0.36, 1] as const;

const channels = [
  {
    name: "Email",
    handle: "iammuhammadrafi@proton.me",
    href: "mailto:iammuhammadrafi@proton.me",
    icon: MailIcon,
  },
  {
    name: "GitHub",
    handle: "github.com/yawpie",
    href: "https://github.com/yawpie",
    icon: GithubIcon,
  },
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/iammuhammadrafi",
    href: "https://www.linkedin.com/in/iammuhammadrafi/",
    icon: LinkedinIcon,
  },
  {
    name: "Instagram",
    handle: "@iammuhammadrafi",
    href: "https://instagram.com/iammuhammadrafi",
    icon: InstagramIcon,
  },
];

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Me | Muhammad Rafi"
        description="Connect with Muhammad Rafi via GitHub, LinkedIn, Instagram, or email."
        url="https://iammuhammadrafi.my.id/contact"
      />

      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
              {process.env.NEXT_PUBLIC_INSTAGRAM_ENABLED === "true"
                ? "05 / Contact"
                : "04 / Contact"}
            </p>

            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[var(--foreground)] mb-6">
              Let&apos;s start a{" "}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                conversation.
              </span>
            </h1>

            <p className="text-base leading-relaxed text-[var(--muted)] mb-8">
              Open to discussing Android engineering, backend architecture,
              product workflows, or potential collaborations.
            </p>

            <a
              href="mailto:iammuhammadrafi@proton.me"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors active:scale-[0.98]"
            >
              <MailIcon className="w-4 h-4" />
              <span>iammuhammadrafi@proton.me</span>
            </a>
          </motion.div>

          <motion.div
            className="lg:col-span-7 space-y-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          >
            {channels.map((channel) => {
              const Icon = channel.icon;
              const isExternal = channel.href.startsWith("http");

              return (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] flex items-center justify-center text-[var(--foreground)] group-hover:text-[var(--accent)] group-hover:border-[var(--accent)] transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--foreground)]">
                        {channel.name}
                      </p>
                      <p className="font-mono text-xs text-[var(--muted)] truncate">
                        {channel.handle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRightIcon className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}
