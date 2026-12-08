import { cn } from "@/lib/utils";

/** Small monospace tags (tech stack, etc.). */
export function TagList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}
