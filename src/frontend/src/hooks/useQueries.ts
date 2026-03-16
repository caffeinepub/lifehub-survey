import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetResponseCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["responseCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getResponseCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useGetResponses() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["responses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getResponses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitSurvey() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string | null;
      ageGroup: string;
      selectedFeatures: string[];
      usageFrequency: string;
      suggestions: string;
    }) => {
      // Retry up to 10 times with 500ms delay if actor is not yet available
      let currentActor = actor;
      if (!currentActor) {
        for (let i = 0; i < 10; i++) {
          await new Promise((resolve) => setTimeout(resolve, 500));
          // Re-read actor from closure — it may have been set by the time we retry
          currentActor = actor;
          if (currentActor) break;
        }
      }
      if (!currentActor) {
        throw new Error(
          "The app is still connecting to the network. Please wait a moment and try again.",
        );
      }
      return currentActor.submitSurvey(
        data.name,
        data.ageGroup,
        data.selectedFeatures,
        data.usageFrequency,
        data.suggestions,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["responseCount"] });
    },
  });
}

export function useDeleteResponse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteResponse(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["responses"] });
      queryClient.invalidateQueries({ queryKey: ["responseCount"] });
    },
  });
}
