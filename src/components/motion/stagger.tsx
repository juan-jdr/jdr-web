"use client";

import { motion, stagger, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface StaggerProps {
  children: ReactNode;
  className?: string;
  /** Pausa entre hijos, en segundos. */
  gap?: number;
}

/** Contenedor que anima a sus `StaggerItem` en cascada al entrar en viewport. */
export function Stagger({ children, className, gap = 0.08 }: StaggerProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { delayChildren: stagger(reduce ? 0 : gap) } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Hijo directo de `Stagger` (o de un descendiente suyo). */
export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-reveal
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
