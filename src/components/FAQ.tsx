import { useState } from "react";

const items = [
  {
    q: "¿Qué aplicaciones de navegación náutica son compatibles?",
    a: "NOVA ejecuta un Android personalizado que es 100% compatible con tus aplicaciones favoritas: Navionics, Orca, Windy, Savvy Navvy, C-MAP, PredictWind, y apps de regatas o pesca. Puedes descargarlas directamente desde Google Play Store.",
  },
  {
    q: "¿Se ve realmente bien bajo el sol directo?",
    a: "Sí. NOVA incorpora una pantalla de alto brillo que ofrece el doble de luminancia (2x) que un smartphone convencional. Cuenta con recubrimiento antirreflejos y tecnología táctil optimizada para funcionar con guantes o con la pantalla mojada.",
  },
  {
    q: "¿Qué tan preciso es el GPS integrado?",
    a: "Nuestra tablet cuenta con un receptor GPS GNSS submétrico de alta precisión y tecnología de multiconstelación (GPS, Galileo, GLONASS, BeiDou) y correcciones en tiempo real (RTK), logrando una precisión posicional y angular de ±1.5–2 cm, muy superior al GPS estándar de cualquier móvil.",
  },
  {
    q: "¿Es resistente a condiciones extremas de agua y golpes?",
    a: "Totalmente. Cuenta con certificación de estanqueidad IP68 (totalmente sumergible en agua) y cumple con el estándar militar MIL-STD-810H. Es resistente a caídas sobre roca, barro, vibraciones extremas de motor y salinidad marina sin necesidad de fundas adicionales.",
  },
  {
    q: "¿Qué incluye la oferta de lanzamiento de la prerreserva?",
    a: "La prerreserva te otorga 400 € de descuento directo sobre el precio final y el regalo exclusivo de nuestro Navigation Pack, que incluye soporte náutico premium para timón/consola, cargador rápido marino y cartas de navegación básicas listas para usar.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full items-center justify-between gap-6 py-7 text-left transition-colors"
              aria-expanded={isOpen}
            >
              <span className="font-display text-2xl leading-tight md:text-3xl">
                {it.q}
              </span>
              <span
                className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 ${
                  isOpen ? "rotate-45 bg-foreground text-background" : ""
                }`}
              >
                <span className="absolute h-px w-3.5 bg-current" />
                <span className="absolute h-3.5 w-px bg-current" />
              </span>
            </button>
            <div
              className="grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
              }}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 text-base leading-relaxed text-muted-foreground">
                  {it.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
