"use client";

import { StreamdownContent } from "@/shared/components/streamdown-content";

export function MarkdownPreview({ content }: { content: string }) {
  return (
    <div className="max-h-[70vh] overflow-auto pr-2">
      <StreamdownContent content={content} mode="static" />
    </div>
  );
}
