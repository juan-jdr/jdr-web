import { Star } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { getReviews } from "@/lib/reviews/get-reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} de 5 estrellas`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={n <= rating ? "size-4 fill-jdr-yellow text-jdr-yellow" : "size-4 text-jdr-border"} />
      ))}
    </span>
  );
}

/** Sin reseñas reales la sección no se muestra en producción. */
export function Reviews() {
  const reviews = getReviews();
  if (reviews.length === 0) return null;
  const isSample = reviews.every((r) => r.source === "dev");
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section id="resenas" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-10 md:px-8 md:py-16">
      <Reveal className="flex flex-col items-start gap-4">
        <SectionHeading chip="Reseñas" title="Lo que dicen nuestros" bold="clientes" />
        <p className="flex items-center gap-2 text-lead">
          <Stars rating={Math.round(average)} />
          <strong className="font-bold">{average.toFixed(1).replace(".", ",")}</strong>
          <span className="text-jdr-muted">· {reviews.length} reseñas</span>
        </p>
        {isSample && <Chip variant="yellow">Reseñas de ejemplo: solo se ven en desarrollo</Chip>}
      </Reveal>

      <Stagger className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {reviews.map((r) => (
          <StaggerItem key={`${r.author}-${r.date}`} className="w-[82%] shrink-0 snap-center md:w-auto">
            <Card variant="white" className="h-full gap-4 p-6">
              <Stars rating={r.rating} />
              <p className="text-pretty text-lead">“{r.text}”</p>
              <p className="mt-auto font-bold">{r.author}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
