"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Sheet, SheetContent, SheetClose, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { ComunaPicker } from "@/components/quote/comuna-picker";
import { CooktopIcon } from "@/components/quote/cooktop-icon";
import { OptionButton } from "@/components/quote/option-button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { site, type QuoteNeedId } from "@/config/site";
import { generateRef, submitLead, type LeadData } from "@/lib/leads";
import { trackLead, trackQuoteStep } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type StepId = "need" | "comuna" | "brand" | "plates" | "summary";

interface Answers {
  need: QuoteNeedId | null;
  comuna: string;
  brand: string | null;
  /** undefined = aún no responde; null = "No sé" */
  plates: 2 | 3 | 4 | null | undefined;
}

const empty: Answers = { need: null, comuna: "", brand: null, plates: undefined };

const titles: Record<StepId, string> = {
  need: "¿Qué necesitas?",
  comuna: "¿En qué comuna estás?",
  brand: "¿De qué marca es?",
  plates: "¿Cuántos platos tiene?",
  summary: "Listo, solo falta la foto",
};

interface QuoteSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuoteSheet({ open, onOpenChange }: QuoteSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="max-h-[94dvh] gap-0 rounded-t-[32px] border-0 bg-jdr-bg p-0 md:inset-x-0 md:bottom-6 md:mx-auto md:max-w-xl md:rounded-b-[32px]"
      >
        {/* SheetContent solo monta su contenido abierto: cada apertura empieza de cero con un código nuevo. */}
        <QuoteFlow onClose={() => onOpenChange(false)} />
      </SheetContent>
    </Sheet>
  );
}

function QuoteFlow({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [answers, setAnswers] = useState<Answers>(empty);
  const [stepIndex, setStepIndex] = useState(0);
  const [ref] = useState(() => generateRef());
  const [direction, setDirection] = useState<1 | -1>(1);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const need = site.quote.needs.find((n) => n.id === answers.need);
  const steps = useMemo<StepId[]>(() => {
    const list: StepId[] = ["need", "comuna", "brand"];
    if (!need || need.asksPlates) list.push("plates");
    list.push("summary");
    return list;
  }, [need]);

  const step = steps[stepIndex] ?? "summary";
  const totalQuestions = steps.length - 1;
  const isSummary = step === "summary";

  // Mueve el foco al título al cambiar de paso (lectores de pantalla y teclado).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  // Un evento por paso visto: sirve para ver dónde abandonan.
  useEffect(() => {
    trackQuoteStep(step, stepIndex);
  }, [step, stepIndex]);

  const go = (delta: 1 | -1) => {
    setDirection(delta);
    setStepIndex((i) => Math.max(0, Math.min(steps.length - 1, i + delta)));
  };

  const answer = (patch: Partial<Answers>) => {
    setAnswers((a) => ({ ...a, ...patch }));
    go(1);
  };

  const lead: LeadData | null = need
    ? {
        ref,
        need: need.id,
        needLabel: need.label,
        comuna: answers.comuna,
        brand: answers.brand && answers.brand !== site.quote.unknownBrand ? answers.brand : null,
        plates: need.asksPlates && typeof answers.plates === "number" ? answers.plates : null,
      }
    : null;

  const finish = () => {
    if (!lead) return;
    const { url } = submitLead(lead);
    trackLead({ need: lead.need, comuna: lead.comuna, ref: lead.ref });
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url; // pop-up bloqueado (p. ej. navegador interno de Instagram)
    onClose();
  };

  const progress = isSummary ? 100 : (stepIndex / totalQuestions) * 100;

  return (
    <>
        <div className="flex items-center gap-3 px-4 pt-4">
          {stepIndex > 0 ? (
            <Button variant="ghost" size="icon-sm" onClick={() => go(-1)} aria-label="Volver al paso anterior">
              <ArrowLeft />
            </Button>
          ) : (
            <span className="size-11" aria-hidden="true" />
          )}
          <div
            role="progressbar"
            aria-label="Progreso del cotizador"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="h-2 flex-1 overflow-hidden rounded-pill bg-jdr-border"
          >
            <div
              className="h-full rounded-pill bg-jdr-yellow transition-[width] duration-300 ease-out motion-reduce:transition-none"
              style={{ width: `${Math.max(progress, 6)}%` }}
            />
          </div>
          <SheetClose asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Cerrar cotizador">
              <X />
            </Button>
          </SheetClose>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={reduce ? false : { opacity: 0, x: 24 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -24 * direction }}
              transition={{ duration: reduce ? 0 : 0.22, ease: "easeOut" }}
              className="flex flex-col gap-5"
            >
              <header className="flex flex-col gap-2">
                <SheetDescription asChild>
                  <p className="text-sm text-jdr-muted">{isSummary ? "Último paso" : `Paso ${stepIndex + 1} de ${totalQuestions}`}</p>
                </SheetDescription>
                <SheetTitle ref={headingRef} tabIndex={-1} className="text-title font-normal outline-none">
                  {titles[step]}
                </SheetTitle>
              </header>

              {step === "need" && (
                <div className="flex flex-col gap-2">
                  {site.quote.needs.map((n) => (
                    <OptionButton key={n.id} hint={n.hint} selected={answers.need === n.id} onClick={() => answer({ need: n.id })}>
                      {n.label}
                    </OptionButton>
                  ))}
                </div>
              )}

              {step === "comuna" && <ComunaPicker value={answers.comuna} onSelect={(comuna) => answer({ comuna })} />}

              {step === "brand" && (
                <div className="flex flex-wrap gap-2" role="group" aria-label="Marcas">
                  {site.quote.brands.map((b) => (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={answers.brand === b}
                      onClick={() => answer({ brand: b })}
                      className={cn(
                        "min-h-12 rounded-pill border px-6 text-base font-bold outline-none transition-[transform,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black active:scale-[0.97] motion-reduce:active:scale-100",
                        answers.brand === b ? "border-jdr-black bg-jdr-black text-jdr-white" : "border-jdr-border bg-jdr-white hover:bg-jdr-bg"
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              )}

              {step === "plates" && (
                <div className="grid grid-cols-2 gap-3" role="group" aria-label="Número de platos">
                  {site.quote.plates.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      aria-pressed={answers.plates === p.value}
                      onClick={() => answer({ plates: p.value })}
                      className={cn(
                        "flex min-h-32 flex-col items-center justify-center gap-3 rounded-3xl border p-4 text-center outline-none transition-[transform,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jdr-black active:scale-[0.98] motion-reduce:active:scale-100",
                        answers.plates === p.value ? "border-jdr-black bg-jdr-yellow-soft" : "border-jdr-border bg-jdr-white hover:bg-jdr-bg"
                      )}
                    >
                      <CooktopIcon burners={p.value} className="size-14" />
                      <span className="text-base font-bold">{p.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === "summary" && lead && (
                <>
                  <dl className="flex flex-col gap-2 rounded-card bg-jdr-white p-5">
                    <SummaryRow label="Necesitas" value={lead.needLabel} />
                    <SummaryRow label="Comuna" value={lead.comuna} />
                    <SummaryRow label="Marca" value={lead.brand ?? "Por confirmar"} />
                    {need?.asksPlates && <SummaryRow label="Platos" value={lead.plates ? String(lead.plates) : "Por confirmar"} />}
                  </dl>
                  <p className="rounded-card bg-jdr-yellow-soft p-4 text-base">
                    <strong className="font-bold">Mándanos la foto en el chat.</strong> {site.quote.photoNote}
                  </p>
                  <Button size="lg" className="w-full justify-start pl-2.5" onClick={finish}>
                    <span className="grid size-8 place-items-center rounded-full bg-jdr-black">
                      <WhatsAppIcon className="size-[18px] text-whatsapp" />
                    </span>
                    Abrir WhatsApp
                  </Button>
                  <p className="text-center text-sm text-jdr-muted">
                    Tu código: <Chip variant="outline">{lead.ref}</Chip>
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
    </>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-jdr-muted">{label}</dt>
      <dd className="text-right font-bold">{value}</dd>
    </div>
  );
}
