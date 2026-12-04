import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const cardVariants = cva(
  "relative flex flex-col overflow-hidden rounded-card p-6 md:p-8",
  {
    variants: {
      variant: {
        white: "bg-jdr-white text-jdr-black shadow-soft",
        yellow: "bg-jdr-yellow text-jdr-black",
        dark: "bg-jdr-black text-jdr-white",
        tinted: "bg-jdr-yellow-soft text-jdr-black",
      },
      /** Para tarjetas que son un link o botón: pequeña elevación al pasar el mouse. */
      interactive: {
        true: "cursor-pointer transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black",
        false: "",
      },
    },
    defaultVariants: { variant: "white", interactive: false },
  }
)

function Card({
  className,
  variant,
  interactive,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof cardVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="card"
      data-variant={variant ?? "white"}
      className={cn(cardVariants({ variant, interactive }), className)}
      {...props}
    />
  )
}

export { Card, cardVariants }
