"use client";

import { useState } from "react";
import { truncate } from "@/lib/utils/truncate";

interface ExpandableTextProps {
  /** The full text to display. */
  text: string;
  /** Maximum characters to show before truncating. */
  maxLength: number;
  /**
   * When true, a "Read more"/"Read less" toggle is shown and the remaining
   * text animates open/closed. When false, the text is clipped with an
   * ellipsis and no toggle is rendered.
   */
  expandable?: boolean;
  /** Applied to the wrapping element so callers control typography. */
  className?: string;
}

export default function ExpandableText({
  text,
  maxLength,
  expandable = false,
  className,
}: ExpandableTextProps) {
  const { text: preview, isTruncated } = truncate({ value: text, maxLength });
  const [expanded, setExpanded] = useState(false);

  // Short enough that there's nothing to truncate — render as-is.
  if (!isTruncated) {
    return <p className={className}>{text}</p>;
  }

  // Hard clip with an ellipsis, no toggle (e.g. for a name).
  if (!expandable) {
    return <p className={className}>{preview}…</p>;
  }

  // The portion hidden behind "Read more" — it keeps the leading space that
  // `truncate` trimmed off the preview, so preview + remainder === text.
  const remainder = text.slice(preview.length);

  return (
    <div className={className}>
      <p>
        {preview}
        {!expanded && "… "}
        {/* grid 0fr -> 1fr lets the browser animate to auto height, no JS
            measurement needed. The inner element must clip its overflow. */}
        <span
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <span className="overflow-hidden">{remainder}</span>
        </span>
      </p>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="mt-1 font-medium text-neutral-900 hover:underline focus-visible:underline focus-visible:outline-none"
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </div>
  );
}
