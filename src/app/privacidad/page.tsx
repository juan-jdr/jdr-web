import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo ${site.name} cuida los datos que usas al cotizar por WhatsApp.`,
  alternates: { canonical: "/privacidad" },
};

const updated = "diciembre de 2026";

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[720px] px-5 py-10 md:px-8 md:py-16">
      <Link href="/" className="inline-flex min-h-11 items-center text-jdr-muted hover:underline">
        Volver al inicio
      </Link>
      <h1 className="mt-4 text-title font-normal">
        Política de <strong className="font-bold">privacidad</strong>
      </h1>
      <p className="mt-3 text-jdr-muted">Última actualización: {updated}.</p>

      <div className="mt-8 flex flex-col gap-8 text-base leading-relaxed">
        <section>
          <h2 className="text-xl font-bold">Quiénes somos</h2>
          <p className="mt-2">
            Este sitio es de {site.name}, un servicio técnico a domicilio en Santiago y la Región Metropolitana. Nuestro
            canal de contacto es WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">Qué datos usamos</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>
              <strong>Lo que eliges en el cotizador:</strong> el servicio, tu comuna, la marca y el número de platos. Se
              guarda en tu propio dispositivo y se escribe en el mensaje de WhatsApp. En esta etapa no lo enviamos a ningún
              servidor nuestro.
            </li>
            <li>
              <strong>Un código de consulta</strong> (por ejemplo JDR-7K3P) que identifica tu cotización en el chat.
            </li>
            <li>
              <strong>Datos de campaña:</strong> si llegas desde un anuncio o un enlace con parámetros (utm, gclid, fbclid),
              los guardamos en tu dispositivo para saber qué anuncio funcionó.
            </li>
            <li>
              <strong>Estadísticas de uso:</strong> usamos Google Analytics para medir visitas y clics en los botones de
              WhatsApp. Google puede usar cookies para esto. No recibimos tu nombre ni tu teléfono por esta vía.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold">Las fotos y tu conversación</h2>
          <p className="mt-2">
            Las fotos de tu cocina no se suben a este sitio: las mandas directamente en el chat de WhatsApp. Lo que
            conversemos allí se rige también por la política de privacidad de WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">Para qué los usamos</h2>
          <p className="mt-2">
            Para responder tu cotización, coordinar la visita y mejorar la página. No vendemos tus datos.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">Tus derechos</h2>
          <p className="mt-2">
            Puedes pedirnos ver, corregir o eliminar los datos que tengamos sobre ti escribiéndonos por WhatsApp. Para
            borrar lo guardado en tu dispositivo, limpia los datos del sitio en la configuración de tu navegador. Puedes
            bloquear las cookies de análisis desde el mismo navegador.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">Cambios</h2>
          <p className="mt-2">Si cambiamos esta política, actualizaremos la fecha de esta página.</p>
        </section>
      </div>
    </main>
  );
}
