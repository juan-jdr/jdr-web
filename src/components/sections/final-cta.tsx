import { Card } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Reveal } from "@/components/motion/reveal";

export function FinalCta() {
  return (
    <section id="cta-final" className="mx-auto w-full max-w-[1200px] px-5 py-10 md:px-8 md:py-16">
      <Reveal>
        <Card variant="yellow" className="items-start gap-8 p-7 md:flex-row md:items-center md:justify-between md:p-14">
          <h2 className="max-w-[16ch] text-balance text-title font-normal">
            ¿Listo para arreglar tu <strong className="font-bold">cocina?</strong>
          </h2>
          <WhatsAppButton source="final_cta" variant="dark" size="lg" className="w-full justify-start sm:w-auto" />
        </Card>
      </Reveal>
    </section>
  );
}
