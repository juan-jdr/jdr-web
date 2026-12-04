import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { site } from "@/config/site";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-10 md:px-8 md:py-16">
      <Card variant="dark" className="gap-10 p-6 md:p-12">
        <Reveal>
          <SectionHeading tone="dark" chip="Cómo funciona" title="Tres pasos," bold="sin vueltas" />
        </Reveal>
        <Stagger className="grid gap-3 md:grid-cols-3 md:gap-5">
          {site.steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="flex h-full items-start gap-4 rounded-card bg-white/5 p-5 md:flex-col md:gap-6 md:p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-jdr-yellow text-xl font-bold text-jdr-black">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-heading font-bold">{step.title}</h3>
                  <p className="text-white/70">{step.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Card>
    </section>
  );
}
