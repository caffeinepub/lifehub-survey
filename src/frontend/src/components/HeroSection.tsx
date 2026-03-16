import { ArrowDown, Users } from "lucide-react";
import { motion } from "motion/react";
import { useGetResponseCount } from "../hooks/useQueries";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HeroSection() {
  const { data: count } = useGetResponseCount();

  return (
    <section className="relative min-h-screen flex items-center pt-16 mesh-bg overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-32 right-16 w-64 h-64 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-32 left-8 w-80 h-80 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          {/* Research badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/15 border border-accent/25 text-sm font-medium text-accent-foreground mb-8"
            style={{ color: "oklch(0.35 0.1 158)" }}
          >
            <span
              className="w-2 h-2 rounded-full bg-accent animate-pulse"
              style={{ backgroundColor: "oklch(0.55 0.12 158)" }}
            />
            Research Initiative · Open for responses
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-foreground mb-6"
          >
            One Place for{" "}
            <span
              className="relative"
              style={{ color: "oklch(0.48 0.12 196)" }}
            >
              Everything
              <svg
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 8 C60 2, 120 10, 180 6 S260 2, 298 7"
                  stroke="oklch(0.65 0.14 158)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{" "}
            That Matters
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-4 max-w-2xl"
          >
            LifeHub is a vision for an all-in-one life management platform —
            helping you track medications and set reminders, store important
            documents and certificates, schedule doctor appointments, and stay
            on top of bill payments and document expiry dates.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-base text-muted-foreground leading-relaxed mb-10 max-w-2xl"
          >
            We're in the research phase — your input directly shapes what we
            build. Tell us which features matter most to you.
          </motion.p>

          {/* CTA + social proof */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <button
              type="button"
              data-ocid="hero.primary_button"
              onClick={() => scrollToSection("survey")}
              className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full text-base font-semibold shadow-teal hover:opacity-90 transition-all hover:shadow-lg"
            >
              Share Your Thoughts
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
            </button>

            {count !== undefined && count > BigInt(0) && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-border text-sm text-muted-foreground backdrop-blur-sm">
                <Users
                  className="w-4 h-4"
                  style={{ color: "oklch(0.48 0.12 196)" }}
                />
                <span>
                  <strong className="text-foreground">
                    {count.toString()}
                  </strong>{" "}
                  {Number(count) === 1 ? "person has" : "people have"} responded
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/40"
      >
        <ArrowDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
