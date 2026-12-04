import Image from "next/image";

import { site } from "@/config/site";

/** Marquee solo con CSS. No se muestra mientras `site.brands` esté vacío. */
export function Brands() {
  const { brands } = site;
  if (brands.length === 0) return null;
  // Se repite la lista para que el bucle sea continuo.
  const loop = [...brands, ...brands];

  return (
    <section aria-label="Marcas con las que trabajamos" className="border-y border-jdr-border py-6">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-[jdr-marquee_28s_linear_infinite] items-center gap-12 pr-12 hover:[animation-play-state:paused]">
          {loop.map((b, i) => (
            <li key={`${b.name}-${i}`} aria-hidden={i >= brands.length} className="grayscale transition-[filter] duration-300 hover:grayscale-0">
              {b.logo ? (
                <Image src={b.logo} alt={b.name} width={112} height={40} className="h-8 w-auto" />
              ) : (
                <span className="text-xl font-bold text-jdr-muted">{b.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
