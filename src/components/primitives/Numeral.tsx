export function Numeral({
  n,
  className = "",
  boxed = false,
}: {
  n: number;
  className?: string;
  /** Wraps the numeral in the same bordered-square mark as the UA monogram —
   * used only at the five chapter markers (Hero/About/Services/Work/Contact)
   * so the monogram and the section numbering read as one signature system. */
  boxed?: boolean;
}) {
  const label = String(n).padStart(2, "0");

  if (boxed) {
    return (
      <span
        className={`inline-flex h-8 w-8 items-center justify-center border-2 border-strong text-xs font-black tabular text-primary ${className}`}
      >
        {label}
      </span>
    );
  }

  return <span className={`tabular font-black text-accent ${className}`}>{label}</span>;
}
