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

const IMAGE_CONTROLS_OFF = { image: false } as const;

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
      // Streamdown renders links as <button> and images get a "Download image"
      // <button>. A linked image ([![alt](img)](url)) would nest the two, which
      // is invalid HTML and causes a hydration error, so drop the image controls.
      controls={IMAGE_CONTROLS_OFF}
      className={className}
    >
      {content}
    </Streamdown>
  );
}
