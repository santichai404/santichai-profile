import { cn } from "@/lib/utils";

export function Rule({
  label,
  count,
  className,
}: {
  label: string;
  count?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 sm:gap-4", className)}>
      <span aria-hidden="true" className="h-px w-5 shrink-0 bg-line" />
      <span className="label shrink-0 text-signal-ink">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      {count ? (
        <span className="label nums shrink-0 text-muted">{count}</span>
      ) : null}
      <span aria-hidden="true" className="h-px w-5 shrink-0 bg-line" />
    </div>
  );
}
