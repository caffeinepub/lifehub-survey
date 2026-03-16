import { Building2, Lightbulb, User } from "lucide-react";
import { motion } from "motion/react";

export default function FounderSection() {
  return (
    <section id="founder" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.88 0.07 196 / 0.4) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.88 0.08 155 / 0.4) 0%, transparent 70%)",
        }}
      />

      <div className="container max-w-6xl mx-auto px-6 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-sm font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: "oklch(0.48 0.12 196)" }}
          >
            The Visionary Behind LifeHub
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            About the Founder
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet the person driving this initiative and learn what inspired the
            LifeHub concept.
          </p>
        </motion.div>

        {/* Main founder card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start"
        >
          {/* Left: Identity card */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-primary/8 to-accent/8 rounded-3xl p-8 border border-primary/15 text-center">
              {/* Avatar */}
              <div
                className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-serif font-bold text-primary-foreground shadow-teal"
                style={{ background: "oklch(0.48 0.12 196)" }}
              >
                <User className="w-12 h-12 text-white" />
              </div>

              <h3 className="font-serif text-2xl text-foreground mb-1">
                Mr. Omkar Sandeep Gavhane
              </h3>
              <p
                className="text-sm font-semibold tracking-wide uppercase mb-5"
                style={{ color: "oklch(0.48 0.12 196)" }}
              >
                Founder &amp; Visionary
              </p>

              <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/80 border border-border">
                <Building2
                  className="w-4 h-4 shrink-0"
                  style={{ color: "oklch(0.52 0.13 175)" }}
                />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground leading-none mb-0.5">
                    Owner of
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    SKD Group of Businesses
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-7 shadow-xs border border-border"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.93 0.04 196)" }}
                >
                  <Lightbulb
                    className="w-5 h-5"
                    style={{ color: "oklch(0.48 0.12 196)" }}
                  />
                </div>
                <h4 className="font-serif text-xl text-foreground">
                  The Motivation
                </h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Mr. Omkar Sandeep Gavhane has long believed that modern life is
                scattered across too many apps, notebooks, and reminders.
                Medications here, bills there, appointments somewhere else — the
                friction of managing everyday life adds unnecessary stress to
                people's days.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                His vision for LifeHub is simple but powerful:{" "}
                <span className="text-foreground font-medium">
                  one place where you can manage every important aspect of your
                  life
                </span>{" "}
                — health, documents, appointments, payments, and tasks — all
                together, beautifully organized.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-7 border border-primary/15"
            >
              <p className="text-muted-foreground leading-relaxed">
                Before building anything, Mr. Gavhane wants to ensure LifeHub is
                built around real needs — not assumptions. This survey is his
                initiative to listen first: to understand what people truly
                struggle with, which features would make the biggest difference,
                and what LifeHub should prioritize when development begins.
              </p>
              <p
                className="text-sm font-semibold mt-4"
                style={{ color: "oklch(0.48 0.12 196)" }}
              >
                Your response directly shapes the future of LifeHub.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
