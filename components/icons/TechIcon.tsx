import { Code2, Database, Terminal, Webhook, type LucideIcon } from "lucide-react";
import { techMarks } from "./techMarks";

// Skills with no freely licensed brand mark, or that are not a product.
const generic: Record<string, LucideIcon> = {
  "REST API": Webhook,
  MSSQL: Database,
  SQL: Database,
  "VS Code": Code2,
  "Visual Studio": Terminal,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const mark = techMarks[name];
  if (mark) {
    return (
      <svg viewBox="0 0 24 24" fill={mark.color} aria-hidden="true" className={className}>
        <path d={mark.path} />
      </svg>
    );
  }
  const Icon = generic[name] ?? Code2;
  return <Icon aria-hidden="true" className={className} />;
}
