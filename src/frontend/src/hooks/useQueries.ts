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
      if (!actor) throw new Error("Actor not available");
      return actor.submitSurvey(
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
