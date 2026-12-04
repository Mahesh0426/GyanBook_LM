"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/shared/lib/api";

export type LlmUsage = {
  used: number;
  limit: number;
  remaining: number;
  resetsAt: string;
};

export const llmUsageKey = ["llm-usage"] as const;

/** Today's global LLM quota usage (shared by all accounts). */
export function useLlmUsage() {
  return useQuery({
    queryKey: llmUsageKey,
    queryFn: () => apiFetch<LlmUsage>("/api/usage"),
    staleTime: 10_000,
    refetchOnWindowFocus: true,
  });
}
