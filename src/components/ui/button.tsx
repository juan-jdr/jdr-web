import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-pill border border-transparent text-base font-semibold whitespace-nowrap select-none outline-none transition-[transform,background-color,box-shadow,filter] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        /** CTA principal: amarillo JDR */
        primary:
          "bg-jdr-yellow text-jdr-black hover:brightness-95 hover:shadow-soft",
        /** Sobre fondos claros o amarillos */
        dark: "bg-jdr-black text-jdr-white hover:bg-jdr-black/85",
        ghost:
          "bg-transparent text-jdr-black hover:bg-jdr-black/5 aria-expanded:bg-jdr-black/5",
        outline:
          "border-jdr-border bg-jdr-white text-jdr-black hover:bg-jdr-bg",
        /** Botón circular con flecha, sobre tarjetas claras o amarillas */
        "icon-circle":
          "rounded-full bg-jdr-black text-jdr-white hover:bg-jdr-black/85 [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
        /** Botón circular con flecha, sobre tarjetas oscuras */
        "icon-circle-inverse":
          "rounded-full bg-jdr-yellow text-jdr-black hover:brightness-95 [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
      },
      size: {
        // Todas las áreas táctiles miden 44 px o más
        sm: "h-11 px-5 text-sm",
        default: "h-12 px-6",
        lg: "h-14 px-7 text-lg",
        icon: "size-12 p-0",
        "icon-sm": "size-11 p-0",
        "icon-lg": "size-14 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "primary",
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"
  // Los botones circulares son siempre cuadrados, salvo que se pida otro tamaño.
  const resolvedSize =
    size ?? (variant?.startsWith("icon-circle") ? "icon" : "default")

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={resolvedSize}
      className={cn(buttonVariants({ variant, size: resolvedSize, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
