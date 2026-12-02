import { cn } from "@/lib/utils";

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-gold/40 bg-ivory/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-deep backdrop-blur",
        className
      )}
    >
      Demo Data
    </span>
  );
}
