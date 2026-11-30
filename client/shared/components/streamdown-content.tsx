"use client";

import { useMemo } from "react";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";

type StreamdownContentProps = {
  content: string;
  mode?: "static" | "streaming";
  isAnimating?: boolean;
  className?: string;
};

// Renders markdown (including partial/streaming text) with code highlighting
export function StreamdownContent({
  content,
  mode = "static",
  isAnimating = false,
  className,
}: StreamdownContentProps) {
  const plugins = useMemo(() => ({ code }), []);

  return (
    <Streamdown
      mode={mode}
      isAnimating={isAnimating}
      plugins={plugins}
      className={className}
    >
      {content}
    </Streamdown>
  );
}
