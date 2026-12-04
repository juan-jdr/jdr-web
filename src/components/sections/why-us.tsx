import { BadgeCheck, House, ShieldCheck, Wrench } from "lucide-react";

import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { site } from "@/config/site";
import { isTodo } from "@/lib/todo";

const icons = [House, Wrench, BadgeCheck, ShieldCheck];

export function WhyUs() {
  // Los beneficios que aún son TODO no se muestran.
  const items = site.whyUs.map((b, i) => ({ ...b, Icon: icons[i % icons.length] })).filter((b) => !isTodo(b.description));
  if (items.length === 0) return null;

  return (
    <section id="por-que-jdr" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-10 md:px-8 md:py-16">
      <Reveal>
        <SectionHeading chip="Por qué JDR" title="Trabajo" bold="bien hecho" />
      </Reveal>
      <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 md:gap-4 lg:grid-cols-4">
        {items.map(({ title, description, Icon }) => (
          <StaggerItem key={title}>
            <Card variant="white" className="h-full gap-4 p-6">
              <span className="grid size-12 place-items-center rounded-full bg-jdr-yellow">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="text-heading font-bold">{title}</h3>
              <p className="text-jdr-muted">{description}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
