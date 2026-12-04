import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Texto en peso regular. */
  title: string;
  /** Texto en negrita, a continuación del título (regular + bold en la misma frase). */
  bold?: string;
  /** Chip pequeño sobre el título (en sentence case). */
  chip?: string;
  description?: string;
  align?: "left" | "center";
  /** `dark` para usar sobre tarjetas negras. */
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  title,
  bold,
  chip,
  description,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {chip && <Chip variant={dark ? "outline" : "default"} className={dark ? "border-white/20 text-white" : undefined}>{chip}</Chip>}
      <Tag className="max-w-[18ch] text-balance text-title font-normal md:max-w-[22ch]">
        {title}
        {bold && (
          <>
            {" "}
            <strong className="font-bold">{bold}</strong>
          </>
        )}
      </Tag>
      {description && (
        <p
          className={cn(
            "max-w-[40ch] text-pretty text-lead",
            dark ? "text-white/70" : "text-jdr-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
