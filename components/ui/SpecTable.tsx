import { cn } from "@/lib/utils";

export type SpecRow = {
  label: string;
  value: React.ReactNode;
};

export function SpecTable({
  rows,
  className,
}: {
  rows: SpecRow[];
  className?: string;
}) {
  return (
    <dl className={cn("border-t border-line", className)}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[minmax(88px,28%)_1fr] gap-4 border-b border-line py-3.5"
        >
          <dt className="label pt-1 text-muted">{row.label}</dt>
          <dd className="text-sm leading-relaxed text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
