"use client";

import { SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLlmUsage } from "../hooks/use-llm-usage";

/** Small pill showing how many AI requests are left today. */
export function UsageBadge({ className }: { className?: string }) {
  const { data } = useLlmUsage();

  if (!data) {
    return null;
  }

  const exhausted = data.remaining === 0;

  return (
    <span
      title={`Shared daily limit across all accounts. Resets at ${new Date(
        data.resetsAt,
      ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`}
      className={cn(
        "hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex",
        exhausted
          ? "border-destructive/30 bg-destructive/5 text-destructive"
          : "bg-card text-muted-foreground",
        className,
      )}
    >
      <SparklesIcon className="size-3" />
      {data.remaining}/{data.limit} AI left today
    </span>
  );
}
