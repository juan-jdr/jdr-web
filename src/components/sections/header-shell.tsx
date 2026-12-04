"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Header sticky que se achica al hacer scroll. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-compact={compact}
      className="group/header sticky top-0 z-40 bg-jdr-bg/85 backdrop-blur-md transition-[padding,box-shadow] duration-300 data-[compact=true]:shadow-[0_1px_0_var(--color-jdr-border)]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-3 transition-[padding] duration-300 group-data-[compact=true]/header:py-1.5 md:px-8">
        {children}
      </div>
    </header>
  );
}
