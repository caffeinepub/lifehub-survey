import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@/hooks/useActor";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ClipboardList,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Shield,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import type { SurveyResponse } from "../backend.d";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "lifehub2024";

const FEATURE_LABELS: Record<string, string> = {
  health: "Health & Medicines",
  documents: "Documents & Certificates",
  appointments: "Appointments",
  bills: "Bills & Payments",
  tasks: "Tasks & Reminders",
};

function formatDate(nanos: bigint): string {
  const ms = Number(nanos / BigInt(1_000_000));
  return new Date(ms).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ResponseCard({
  response,
  index,
  onDelete,
}: {
  response: SurveyResponse;
  index: number;
  onDelete: (id: bigint) => Promise<void>;
}) {
  const [isPending, setIsPending] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    setIsPending(true);
    try {
      await onDelete(response.id);
      toast.success("Response deleted");
    } catch {
      toast.error("Failed to delete response");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <motion.div
      data-ocid={`admin.row.${index}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="bg-white rounded-2xl border border-border p-6 space-y-4"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-foreground">
              {response.name || (
                <span className="text-muted-foreground italic">Anonymous</span>
              )}
            </span>
            <Badge variant="secondary" className="text-xs">
              {response.ageGroup}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            {formatDate(response.submittedAt)}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          disabled={isPending}
          data-ocid={`admin.delete_button.${index}`}
          className={`shrink-0 transition-colors ${
            confirmDelete
              ? "text-destructive hover:text-destructive hover:bg-destructive/10"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
          <span className="ml-1.5 text-xs">
            {confirmDelete ? "Confirm?" : "Delete"}
          </span>
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Frequency
          </span>
          <Badge variant="outline" className="text-xs">
            {response.usageFrequency}
          </Badge>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Useful Features
          </p>
          <div className="flex flex-wrap gap-1.5">
            {response.selectedFeatures.map((f) => (
              <span
                key={f}
                className="px-2.5 py-1 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: "oklch(0.93 0.04 196)",
                  color: "oklch(0.35 0.1 196)",
                }}
              >
                {FEATURE_LABELS[f] ?? f}
              </span>
            ))}
          </div>
        </div>

        {response.suggestions && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              Suggestions
            </p>
            <p className="text-sm text-foreground leading-relaxed bg-muted/40 rounded-xl px-4 py-3">
              {response.suggestions}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function AdminPage() {
  const { actor, isFetching } = useActor();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [responses, setResponses] = useState<SurveyResponse[]>([]);
  const [responsesLoading, setResponsesLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const loadResponses = useCallback(async () => {
    if (!actor) return;
    setResponsesLoading(true);
    setLoadError("");
    try {
      const data = await actor.getResponsesWithPassword(
        ADMIN_USERNAME,
        ADMIN_PASSWORD,
      );
      setResponses(data);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : "Failed to load responses. Please try again.",
      );
    } finally {
      setResponsesLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    if (isLoggedIn && actor) {
      loadResponses();
    }
  }, [isLoggedIn, actor, loadResponses]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError("");
    await new Promise((r) => setTimeout(r, 300));
    if (username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
    } else {
      setLoginError("Invalid username or password");
    }
    setIsLoggingIn(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setResponses([]);
    setUsername("");
    setPassword("");
    setLoginError("");
    setLoadError("");
  };

  const handleDelete = async (id: bigint) => {
    if (!actor) throw new Error("Not connected");
    await actor.deleteResponseWithPassword(id, ADMIN_USERNAME, ADMIN_PASSWORD);
    setResponses((prev) => prev.filter((r) => r.id !== id));
  };

  const sorted = [...responses].sort((a, b) =>
    a.submittedAt > b.submittedAt ? -1 : 1,
  );

  return (
    <div className="min-h-screen mesh-bg">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            data-ocid="admin.link"
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-serif text-sm font-bold">L</span>
            </div>
            <span className="font-serif text-xl text-foreground">LifeHub</span>
          </Link>
          <div className="flex items-center gap-3">
            {isLoggedIn && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadResponses}
                  disabled={responsesLoading || isFetching}
                  data-ocid="admin.secondary_button"
                  className="text-muted-foreground gap-1.5"
                >
                  {responsesLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5" />
                  )}
                  Refresh
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  data-ocid="admin.secondary_button"
                  className="text-muted-foreground"
                >
                  <LogOut className="w-4 h-4 mr-1.5" />
                  Log out
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-6 py-12">
        {/* Login form -- always shown when not logged in */}
        {!isLoggedIn && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto py-16"
          >
            <div className="bg-white rounded-3xl border border-border p-10 shadow-sm">
              <div className="text-center mb-8">
                <div
                  className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: "oklch(0.93 0.04 196)" }}
                >
                  <Shield
                    className="w-8 h-8"
                    style={{ color: "oklch(0.48 0.12 196)" }}
                  />
                </div>
                <h1 className="font-serif text-3xl text-foreground mb-2">
                  Admin Access
                </h1>
                <p className="text-muted-foreground text-sm">
                  Enter your credentials to view survey responses.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="username"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="username"
                      data-ocid="admin.input"
                      type="text"
                      placeholder="Enter username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10 h-11 rounded-xl"
                      required
                      autoComplete="username"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      data-ocid="admin.textarea"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-11 rounded-xl"
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    data-ocid="admin.error_state"
                    className="flex items-center gap-2 text-sm rounded-xl px-4 py-3"
                    style={{
                      backgroundColor: "oklch(0.95 0.03 25)",
                      color: "oklch(0.45 0.15 25)",
                    }}
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    {loginError}
                  </motion.div>
                )}

                <Button
                  type="submit"
                  data-ocid="admin.submit_button"
                  disabled={isLoggingIn || !username || !password}
                  className="w-full h-12 rounded-full font-semibold mt-2"
                  style={{
                    backgroundColor: "oklch(0.48 0.12 196)",
                    color: "white",
                  }}
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing
                      in…
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        )}

        {/* Admin dashboard */}
        {isLoggedIn && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="font-serif text-3xl text-foreground mb-1">
                  Survey Responses
                </h1>
                <p className="text-muted-foreground text-sm">
                  All submitted survey entries, newest first.
                </p>
              </div>
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full border"
                style={{
                  backgroundColor: "oklch(0.93 0.04 196)",
                  borderColor: "oklch(0.85 0.06 196)",
                }}
              >
                <Users
                  className="w-4 h-4"
                  style={{ color: "oklch(0.48 0.12 196)" }}
                />
                <span
                  className="font-semibold text-sm"
                  style={{ color: "oklch(0.35 0.1 196)" }}
                >
                  {sorted.length}{" "}
                  {sorted.length === 1 ? "response" : "responses"}
                </span>
              </div>
            </div>

            {/* Load error */}
            {loadError && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                data-ocid="admin.error_state"
                className="flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 mb-6"
                style={{
                  backgroundColor: "oklch(0.97 0.02 25)",
                  borderColor: "oklch(0.88 0.07 25)",
                }}
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle
                    className="w-5 h-5 shrink-0"
                    style={{ color: "oklch(0.55 0.18 25)" }}
                  />
                  <p
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.42 0.15 25)" }}
                  >
                    {loadError}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadResponses}
                  data-ocid="admin.primary_button"
                  disabled={responsesLoading}
                  className="shrink-0 gap-1.5"
                  style={{
                    borderColor: "oklch(0.82 0.08 25)",
                    color: "oklch(0.45 0.15 25)",
                  }}
                >
                  {responsesLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5" />
                  )}
                  Retry
                </Button>
              </motion.div>
            )}

            {/* Loading skeletons */}
            {(responsesLoading || (isFetching && !actor)) && (
              <div className="space-y-4" data-ocid="admin.loading_state">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-40 w-full rounded-2xl" />
                ))}
              </div>
            )}

            {/* Empty state */}
            {!responsesLoading &&
              !isFetching &&
              !loadError &&
              sorted.length === 0 && (
                <div
                  data-ocid="admin.empty_state"
                  className="text-center py-20 bg-white rounded-2xl border border-border"
                >
                  <ClipboardList
                    className="w-12 h-12 mx-auto mb-4"
                    style={{ color: "oklch(0.75 0.04 196)" }}
                  />
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    No responses yet
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Survey responses will appear here once people start
                    submitting.
                  </p>
                </div>
              )}

            {/* Responses */}
            {!responsesLoading && sorted.length > 0 && (
              <div data-ocid="admin.table" className="space-y-4">
                {sorted.map((response, index) => (
                  <ResponseCard
                    key={response.id.toString()}
                    response={response}
                    index={index + 1}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
