import { Camera } from "lucide-react";

/** Ilustración simple de una cocina con N platos. `null` = no sabe: se muestra una cámara. */
export function CooktopIcon({ burners, className }: { burners: 2 | 3 | 4 | null; className?: string }) {
  if (burners === null) {
    return (
      <span aria-hidden="true" className={`grid place-items-center rounded-2xl bg-jdr-yellow-soft ${className ?? "size-16"}`}>
        <Camera className="size-7" />
      </span>
    );
  }
  const layouts: Record<2 | 3 | 4, { cx: number; cy: number; r: number }[]> = {
    2: [
      { cx: 20, cy: 32, r: 11 },
      { cx: 44, cy: 32, r: 11 },
    ],
    3: [
      { cx: 22, cy: 32, r: 14 },
      { cx: 46, cy: 19, r: 8 },
      { cx: 46, cy: 45, r: 8 },
    ],
    4: [
      { cx: 20, cy: 20, r: 9 },
      { cx: 44, cy: 20, r: 9 },
      { cx: 20, cy: 44, r: 9 },
      { cx: 44, cy: 44, r: 9 },
    ],
  };
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className ?? "size-16"}>
      <rect width="64" height="64" rx="16" fill="#0A0A0A" />
      {layouts[burners].map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill="none" stroke="#F9BB0A" strokeWidth="3" />
      ))}
    </svg>
  );
}
