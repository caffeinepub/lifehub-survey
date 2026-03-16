import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, Heart, Loader2, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";
import { useSubmitSurvey } from "../hooks/useQueries";

const FEATURE_OPTIONS = [
  { id: "health", label: "Health & Medicines" },
  { id: "documents", label: "Documents & Certificates" },
  { id: "appointments", label: "Appointments" },
  { id: "bills", label: "Bills & Payments" },
  { id: "tasks", label: "Tasks & Reminders" },
];

const AGE_GROUPS = ["Under 18", "18-25", "26-35", "36-50", "51+"];
const USAGE_OPTIONS = [
  "Multiple times a day",
  "Once a day",
  "A few times a week",
  "Once a week",
  "Rarely",
];

export default function SurveySection() {
  const [name, setName] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [usageFrequency, setUsageFrequency] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [inlineError, setInlineError] = useState("");

  const { actor, isFetching: isActorLoading } = useActor();
  const { mutate: submitSurvey, isPending } = useSubmitSurvey();

  const isBackendReady = !!actor && !isActorLoading;

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInlineError("");

    if (!ageGroup) {
      setInlineError("Please select your age group.");
      return;
    }
    if (!usageFrequency) {
      setInlineError("Please select how often you'd use LifeHub.");
      return;
    }
    if (selectedFeatures.length === 0) {
      setInlineError("Please select at least one feature.");
      return;
    }

    submitSurvey(
      {
        name: name.trim() || null,
        ageGroup,
        selectedFeatures,
        usageFrequency,
        suggestions,
      },
      {
        onSuccess: () => {
          setInlineError("");
          setSubmitted(true);
        },
        onError: (err) =>
          setInlineError(
            err instanceof Error
              ? err.message
              : "Failed to submit. Please try again.",
          ),
      },
    );
  };

  return (
    <section id="survey" className="py-24 bg-background">
      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span
            className="text-sm font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: "oklch(0.48 0.12 196)" }}
          >
            Community Survey
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            Share Your Thoughts
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Your feedback shapes what LifeHub becomes. The survey takes about 2
            minutes.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                data-ocid="survey.success_state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="text-center py-16 px-8 bg-white rounded-3xl border border-border shadow-xs"
              >
                <div
                  className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 shadow-teal"
                  style={{ backgroundColor: "oklch(0.93 0.04 196)" }}
                >
                  <Sparkles
                    className="w-9 h-9"
                    style={{ color: "oklch(0.48 0.12 196)" }}
                  />
                </div>
                <h3 className="font-serif text-3xl text-foreground mb-3">
                  Thank you so much!
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Your response has been recorded. We'll use your feedback to
                  build something truly useful.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Heart
                    className="w-4 h-4"
                    style={{ color: "oklch(0.55 0.15 20)" }}
                  />
                  Built with care, shaped by people like you
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-border shadow-xs p-8 md:p-10 space-y-8"
              >
                {/* Name */}
                <div className="space-y-2">
                  <Label
                    htmlFor="survey-name"
                    className="text-sm font-semibold text-foreground"
                  >
                    Your Name
                    <span className="ml-1.5 text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="survey-name"
                    data-ocid="survey.input"
                    placeholder="Your name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl border-border focus-visible:ring-primary h-11"
                  />
                </div>

                {/* Age group */}
                <div className="space-y-2">
                  <Label
                    htmlFor="survey-age"
                    className="text-sm font-semibold text-foreground"
                  >
                    Age Group <span className="text-destructive">*</span>
                  </Label>
                  <Select value={ageGroup} onValueChange={setAgeGroup}>
                    <SelectTrigger
                      id="survey-age"
                      data-ocid="survey.select"
                      className="rounded-xl border-border h-11"
                    >
                      <SelectValue placeholder="Select your age group" />
                    </SelectTrigger>
                    <SelectContent>
                      {AGE_GROUPS.map((group) => (
                        <SelectItem key={group} value={group}>
                          {group}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground">
                    Which features would you find most useful?{" "}
                    <span className="text-destructive">*</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Select all that apply
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FEATURE_OPTIONS.map((feature, index) => (
                      <div
                        key={feature.id}
                        className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                          selectedFeatures.includes(feature.id)
                            ? "border-primary/50 bg-primary/5"
                            : "border-border hover:border-primary/30 hover:bg-muted/50"
                        }`}
                      >
                        <Checkbox
                          id={`feature-${feature.id}`}
                          data-ocid={`survey.checkbox.${index + 1}`}
                          checked={selectedFeatures.includes(feature.id)}
                          onCheckedChange={() => toggleFeature(feature.id)}
                          className="border-primary/40 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <Label
                          htmlFor={`feature-${feature.id}`}
                          className="text-sm font-medium text-foreground cursor-pointer flex-1"
                        >
                          {feature.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Usage frequency */}
                <div className="space-y-2">
                  <Label
                    htmlFor="survey-frequency"
                    className="text-sm font-semibold text-foreground"
                  >
                    How often would you use LifeHub?{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={usageFrequency}
                    onValueChange={setUsageFrequency}
                  >
                    <SelectTrigger
                      id="survey-frequency"
                      data-ocid="survey.select"
                      className="rounded-xl border-border h-11"
                    >
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      {USAGE_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Suggestions */}
                <div className="space-y-2">
                  <Label
                    htmlFor="survey-suggestions"
                    className="text-sm font-semibold text-foreground"
                  >
                    Any other features or thoughts?
                    <span className="ml-1.5 text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    id="survey-suggestions"
                    data-ocid="survey.textarea"
                    placeholder="Share your ideas, pain points, or anything you'd love to see in a life management app…"
                    value={suggestions}
                    onChange={(e) => setSuggestions(e.target.value)}
                    className="rounded-xl border-border min-h-[120px] resize-none focus-visible:ring-primary"
                  />
                </div>

                {!isBackendReady && (
                  <p
                    data-ocid="survey.loading_state"
                    className="text-sm text-center text-muted-foreground flex items-center justify-center gap-2"
                  >
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Connecting to network…
                  </p>
                )}

                {/* Inline error */}
                {inlineError && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    data-ocid="survey.error_state"
                    className="flex items-start gap-3 rounded-xl border px-4 py-3 text-sm"
                    style={{
                      backgroundColor: "oklch(0.97 0.02 25)",
                      borderColor: "oklch(0.85 0.08 25)",
                      color: "oklch(0.45 0.15 25)",
                    }}
                  >
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{inlineError}</span>
                  </motion.div>
                )}

                <Button
                  type="submit"
                  data-ocid="survey.submit_button"
                  disabled={isPending || !isBackendReady}
                  className="w-full h-12 rounded-full text-base font-semibold shadow-teal hover:opacity-90 transition-opacity"
                  style={{
                    backgroundColor: "oklch(0.48 0.12 196)",
                    color: "white",
                  }}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting…
                    </>
                  ) : !isBackendReady ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading…
                    </>
                  ) : (
                    "Submit My Response →"
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
