export function SectionLabel({
  n,
  children,
  tone = "dark",
}: {
  n: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <p className={`flex items-center gap-4 text-[0.72rem] tracking-[0.3em] uppercase ${light ? "text-bark" : "text-hide"}`}>
      <span className={`font-display text-sm ${light ? "text-ink/55" : "text-bone/55"}`}>{n}</span>
      <span className={`h-px w-10 ${light ? "bg-bark/40" : "bg-hide/50"}`} aria-hidden />
      {children}
    </p>
  );
}
