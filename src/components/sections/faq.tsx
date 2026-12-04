import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/config/site";
import { isTodo } from "@/lib/todo";

export function Faq() {
  const items = site.faq.filter((f) => !isTodo(f.a));
  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="preguntas" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-10 md:px-8 md:py-16">
      <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <Reveal>
          <SectionHeading chip="Preguntas frecuentes" title="Lo que más" bold="nos preguntan" />
        </Reveal>
        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {items.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="rounded-card border-0 bg-jdr-white px-6 shadow-soft">
              <AccordionTrigger className="min-h-14 py-4 text-left text-lg font-bold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-jdr-muted">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
