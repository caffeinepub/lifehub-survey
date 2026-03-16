import {
  CalendarDays,
  CheckSquare,
  CreditCard,
  FileText,
  Pill,
} from "lucide-react";
import { type Variants, motion } from "motion/react";

const features = [
  {
    icon: Pill,
    title: "Health & Medicines",
    description:
      "Track medications, set smart reminders, and never miss a dose. Manage health records, upcoming lab tests, and prescriptions all in one place.",
    color: "oklch(0.48 0.12 196)",
    bg: "oklch(0.93 0.04 196)",
  },
  {
    icon: FileText,
    title: "Documents & Certificates",
    description:
      "Store passports, IDs, insurance cards, and certificates securely. Receive timely alerts before they expire so you're always prepared.",
    color: "oklch(0.45 0.1 220)",
    bg: "oklch(0.93 0.03 220)",
  },
  {
    icon: CalendarDays,
    title: "Appointments",
    description:
      "Schedule and track doctor visits, meetings, and important events. Smart reminders ensure you never miss a critical appointment.",
    color: "oklch(0.52 0.13 175)",
    bg: "oklch(0.93 0.04 175)",
  },
  {
    icon: CreditCard,
    title: "Bills & Payments",
    description:
      "Keep track of due dates for bills, subscriptions, and recurring payments. Get notified in advance and avoid costly late fees.",
    color: "oklch(0.5 0.11 155)",
    bg: "oklch(0.93 0.04 155)",
  },
  {
    icon: CheckSquare,
    title: "Tasks & Reminders",
    description:
      "Organize daily tasks, set priorities, and stay on top of your personal to-do list. A calm, structured way to manage your day.",
    color: "oklch(0.48 0.12 196)",
    bg: "oklch(0.93 0.04 196)",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 section-gradient">
      <div className="container max-w-6xl mx-auto px-6">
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
            Feature Ideas
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            What Could LifeHub Become?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are the life management categories we're exploring. Tell us
            which ones matter most to you in the survey below.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group relative bg-white rounded-2xl p-7 shadow-xs hover:shadow-md transition-all duration-300 border border-border hover:-translate-y-1"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: feature.bg }}
              >
                <feature.icon
                  className="w-6 h-6"
                  style={{ color: feature.color }}
                />
              </div>
              <h3 className="font-serif text-xl mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}

          {/* Coming soon card */}
          <motion.div
            variants={cardVariants}
            className="relative bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-7 border border-primary/15 flex flex-col items-center justify-center text-center min-h-[180px]"
          >
            <span className="text-3xl mb-3">✨</span>
            <h3 className="font-serif text-lg text-foreground mb-1">
              And More…
            </h3>
            <p className="text-sm text-muted-foreground">
              Have another idea? Share it in the survey below.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
