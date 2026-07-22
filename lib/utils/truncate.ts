export interface TruncateOptions {
  /** The string to truncate. */
  value: string;
  /** Maximum number of characters to keep. */
  maxLength: number;
}

export interface TruncateResult {
  /** The (possibly shortened) text, with trailing whitespace removed. */
  text: string;
  /** True when the input was longer than `maxLength` and got cut. */
  isTruncated: boolean;
}

/**
 * Truncate `value` to at most `maxLength` characters, breaking on the last
 * word boundary within the limit so words aren't cut in half.
 *
 * The ellipsis is intentionally NOT appended here — callers decide how to
 * render the "…" (inline, before a button, etc.).
 */
export function truncate({ value, maxLength }: TruncateOptions): TruncateResult {
  if (maxLength < 0) {
    throw new RangeError("truncate: maxLength must be non-negative");
  }

  if (value.length <= maxLength) {
    return { text: value, isTruncated: false };
  }

  const slice = value.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(" ");
  // Fall back to a hard cut if there's no space (e.g. one very long word).
  const cut = lastSpace > 0 ? slice.slice(0, lastSpace) : slice;

  return { text: cut.trimEnd(), isTruncated: true };
}
