import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { site, type ServiceId } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  /** Origen del clic, para tracking (hero, service_card, sticky_bar, final_cta…). */
  source: string;
  service?: ServiceId;
  comuna?: string;
  variant?: "primary" | "dark" | "outline";
  size?: "sm" | "default" | "lg";
  /** Solo el ícono, en un botón circular (header). Requiere `label` accesible. */
  iconOnly?: boolean;
  /** Texto del botón; por defecto, el CTA principal de `site.hero`. */
  children?: React.ReactNode;
  /** Nombre accesible cuando es `iconOnly`. */
  label?: string;
  className?: string;
}

export function WhatsAppButton({
  source,
  service,
  comuna,
  variant = "primary",
  size = "default",
  iconOnly = false,
  children,
  label = site.hero.primaryCta,
  className,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl({ service, comuna, source });
  const linkProps = {
    href,
    target: "_blank",
    rel: "noopener noreferrer",
    "data-source": source,
    "data-service": service,
  } as const;

  if (iconOnly) {
    return (
      <Button asChild variant="icon-circle" className={className}>
        <a {...linkProps} aria-label={label}>
          <WhatsAppIcon className="size-6 text-whatsapp" />
        </a>
      </Button>
    );
  }

  return (
    <Button
      asChild
      variant={variant}
      size={size}
      // El ícono va en un círculo oscuro: el verde de WhatsApp no tiene contraste sobre el amarillo.
      className={cn("pl-2", size === "lg" && "pl-2.5", className)}
    >
      <a {...linkProps}>
        <span
          className={cn(
            "grid size-8 place-items-center rounded-full",
            variant === "dark" ? "bg-jdr-white/10" : "bg-jdr-black"
          )}
        >
          <WhatsAppIcon className="size-[18px] text-whatsapp" />
        </span>
        {children ?? label}
      </a>
    </Button>
  );
}
