import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface OptionButtonProps {
  selected?: boolean;
  onClick: () => void;
  children: ReactNode;
  hint?: string;
  className?: string;
}

/** Opción de un toque. Área táctil ≥ 56 px. */
export function OptionButton({ selected, onClick, children, hint, className }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex min-h-14 w-full items-center justify-between gap-3 rounded-3xl border px-5 py-3 text-left transition-[transform,background-color] duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black active:scale-[0.98] motion-reduce:active:scale-100",
        selected ? "border-jdr-black bg-jdr-black text-jdr-white" : "border-jdr-border bg-jdr-white text-jdr-black hover:bg-jdr-bg",
        className
      )}
    >
      <span className="flex flex-col">
        <span className="text-base font-bold">{children}</span>
        {hint && <span className={cn("text-sm", selected ? "text-white/70" : "text-jdr-muted")}>{hint}</span>}
      </span>
      {selected && <Check aria-hidden="true" className="size-5 shrink-0 text-jdr-yellow" />}
    </button>
  );
}
