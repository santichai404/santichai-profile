import { cn } from "@/lib/utils";

export function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border border-line px-2 py-1",
        "font-mono text-[10px] tracking-[0.04em] text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
