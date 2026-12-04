"use client";

import { useEffect, useState } from "react";

import { WhatsAppButton } from "@/components/whatsapp-button";

/**
 * Barra fija inferior solo en mobile: aparece al salir del hero y se oculta
 * mientras el CTA final está visible.
 */
export function StickyWhatsAppBar() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const final = document.getElementById("cta-final");
    const observers: IntersectionObserver[] = [];
    if (hero) {
      const o = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting));
      o.observe(hero);
      observers.push(o);
    }
    if (final) {
      const o = new IntersectionObserver(([e]) => setFinalVisible(e.isIntersecting));
      o.observe(final);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const visible = !heroVisible && !finalVisible;

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-50 bg-jdr-black px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <WhatsAppButton source="sticky_bar" size="lg" className="w-full justify-start" />
    </div>
  );
}
