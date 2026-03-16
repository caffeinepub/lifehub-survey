import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ClipboardList,
  Loader2,
  LogOut,
  Shield,
  Trash2,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { SurveyResponse } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useDeleteResponse,
  useGetResponses,
  useIsCallerAdmin,
} from "../hooks/useQueries";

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
}: { response: SurveyResponse; index: number }) {
  const { mutate: deleteResponse, isPending } = useDeleteResponse();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    deleteResponse(response.id, {
      onSuccess: () => toast.success("Response deleted"),
      onError: () => toast.error("Failed to delete response"),
    });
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
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;

  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: responses, isLoading: responsesLoading } = useGetResponses();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  const sorted = responses
    ? [...responses].sort((a, b) => (a.submittedAt > b.submittedAt ? -1 : 1))
    : [];

  return (
    <div className="min-h-screen mesh-bg">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-serif text-sm font-bold">L</span>
            </div>
            <span className="font-serif text-xl text-foreground">LifeHub</span>
          </Link>
          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-muted-foreground"
              >
                <LogOut className="w-4 h-4 mr-1.5" />
                Log out
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-6 py-12">
        {/* Loading actor */}
        {adminLoading && (
          <div
            className="flex items-center justify-center py-24"
            data-ocid="admin.loading_state"
          >
            <Loader2
              className="w-8 h-8 animate-spin"
              style={{ color: "oklch(0.48 0.12 196)" }}
            />
          </div>
        )}

        {/* Not authenticated */}
        {!adminLoading && !isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto text-center py-24"
          >
            <div
              className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6"
              style={{ backgroundColor: "oklch(0.93 0.04 196)" }}
            >
              <Shield
                className="w-8 h-8"
                style={{ color: "oklch(0.48 0.12 196)" }}
              />
            </div>
            <h1 className="font-serif text-3xl text-foreground mb-3">
              Admin Access
            </h1>
            <p className="text-muted-foreground mb-8">
              Sign in with Internet Identity to view survey responses.
            </p>
            <Button
              data-ocid="admin.login_button"
              onClick={() => login()}
              disabled={loginStatus === "logging-in"}
              className="w-full h-12 rounded-full font-semibold shadow-teal"
              style={{
                backgroundColor: "oklch(0.48 0.12 196)",
                color: "white",
              }}
            >
              {loginStatus === "logging-in" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in…
                </>
              ) : (
                "Sign in with Internet Identity"
              )}
            </Button>
          </motion.div>
        )}

        {/* Authenticated but not admin */}
        {!adminLoading && isAuthenticated && isAdmin === false && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto text-center py-24"
            data-ocid="admin.error_state"
          >
            <div
              className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6"
              style={{ backgroundColor: "oklch(0.93 0.05 35)" }}
            >
              <AlertTriangle
                className="w-8 h-8"
                style={{ color: "oklch(0.55 0.15 35)" }}
              />
            </div>
            <h1 className="font-serif text-3xl text-foreground mb-3">
              Access Denied
            </h1>
            <p className="text-muted-foreground">
              You don't have admin access to this survey.
            </p>
          </motion.div>
        )}

        {/* Admin dashboard */}
        {!adminLoading && isAuthenticated && isAdmin && (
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

            {/* Loading skeletons */}
            {responsesLoading && (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-40 w-full rounded-2xl" />
                ))}
              </div>
            )}

            {/* Empty state */}
            {!responsesLoading && sorted.length === 0 && (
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
