import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const chipVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-pill border font-medium whitespace-nowrap select-none transition-[background-color,transform] duration-200 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-jdr-border bg-jdr-white text-jdr-black",
        tinted: "border-transparent bg-jdr-yellow-soft text-jdr-black",
        yellow: "border-transparent bg-jdr-yellow text-jdr-black",
        dark: "border-transparent bg-jdr-black text-jdr-white",
        outline: "border-jdr-black/15 bg-transparent text-jdr-black",
      },
      /** `interactive` mide ≥ 44 px de alto para ser un área táctil válida. */
      size: {
        static: "h-8 px-3.5 text-sm",
        interactive:
          "min-h-11 px-5 text-base cursor-pointer outline-none hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black active:scale-[0.97] motion-reduce:active:scale-100",
      },
    },
    defaultVariants: { variant: "default", size: "static" },
  }
)

function Chip({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof chipVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"
  return (
    <Comp
      data-slot="chip"
      className={cn(chipVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Chip, chipVariants }
