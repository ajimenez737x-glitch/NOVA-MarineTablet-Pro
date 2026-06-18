import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { Nav, CompassIcon } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { BeforeAfter } from "@/components/BeforeAfter";
import { FAQ } from "@/components/FAQ";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Compass, Sun, Battery, Shield, Cpu, Globe, Anchor } from "lucide-react";
import tabletDashboardImg from "@/assets/tablet_dashboard.png";
import captainImg from "@/assets/captain_yacht_v2.png";
import androidNovaImg from "@/assets/android_nova_v2.png";
import ctaImg from "@/assets/tablet_dashboard.png";
import sunlightNovaImg from "@/assets/sunlight_nova.png";
import ruggedTabletImg from "@/assets/rugged_tablet.png";
import tabletCasingImg from "@/assets/tablet_casing.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const services = [
  {
    title: "Pantalla Ultra Brillo",
    desc: "Una pantalla 2 veces más luminosa que la de un smartphone convencional. Legible bajo sol directo, incluso con guantes o mojada. Diseñada para exteriores extremos.",
    img: sunlightNovaImg,
  },
  {
    title: "Precisión GNSS Submétrica",
    desc: "GPS con precisión 5 veces mayor. Gracias a su multiconstelación y correcciones en tiempo real (RTK), obtendrás una exactitud de ±1.5-2 cm en mar y tierra.",
    img: tabletDashboardImg,
  },
  {
    title: "5x Más Autonomía",
    desc: "Diseñada para jornadas náuticas intensas y travesías de larga duración sin depender de enchufes ni cables inestables. Batería inteligente de alta densidad.",
    img: captainImg,
  },
  {
    title: "Estándar Militar Rugerizado",
    desc: "Certificación de estanqueidad IP68 y militar MIL-STD-810H. Totalmente resistente al agua, caídas en roca, vibraciones de motor, barro y salinidad.",
    img: ruggedTabletImg,
  },
];

const trust = [
  { k: "2x", v: "Brillo de pantalla bajo sol directo" },
  { k: "±1.5cm", v: "Precisión de posición GPS (GNSS RTK)" },
  { k: "5x", v: "Mayor capacidad de batería" },
  { k: "IP68", v: "Protección total al agua y golpes" },
];

const reasons = [
  ["01", "Visibilidad Extrema", "Pantalla de gran luminancia con tratamiento antirreflejos para navegar en exteriores soleados."],
  ["02", "Precisión Milimétrica", "Receptor GPS profesional compatible con satélites GPS, Galileo, GLONASS y BeiDou."],
  ["03", "Batería Inagotable", "Autonomía de larga duración para navegar con seguridad en travesías de varios días."],
  ["04", "Android Marine Edition", "Sistema operativo adaptado para náutica, libre de bloqueos, fluido y ágil."],
  ["05", "Chasis Militar", "Estructura rugerizada preparada para soportar caídas, oleaje, salitre y temperaturas extremas."],
  ["06", "Color Pantone Exclusivo", "Una estética sofisticada y exclusiva con chasis reforzado de altísima calidad."],
];

const testimonials = [
  {
    name: "Ray Armenteros",
    role: "Capitán de Yate Profesional | 35 años de experiencia",
    text: "Como regatista profesional y capitán de grandes esloras, he usado muchas tablets y la NOVA Marine Tablet PRO me ha sorprendido: comodidad total, seguridad, resistencia y precisión máxima. Es mi compañera indispensable en cada travesía.",
  },
  {
    name: "Manuel A.",
    role: "Navegante de recreo",
    text: "He cambiado infinidad de pantallas por caídas y agua. Esta tablet me sirve para todo: navegar, trabajar, casa y niños. Y lo mejor: cuesta mucho menos que un plotter náutico, que no bajan de 1.500 € por pantalla similar.",
  },
];

const specCards = [
  {
    icon: <Compass className="h-7 w-7 text-primary" />,
    title: "GPS GNSS Submétrico",
    detail: "±1,5 – 2 cm",
    desc: "Multiconstelación activa (GPS, Galileo, GLONASS, BeiDou) con correcciones RTK en tiempo real para una precisión de posición y ángulo profesional en alta mar.",
  },
  {
    icon: <Sun className="h-7 w-7 text-primary" />,
    title: "Pantalla Ultra Brillo",
    detail: "Brillo 2x",
    desc: "Pantalla de 10 pulgadas legible bajo el sol más intenso. Tratamiento antirreflejos, Wet-Touch para usar con manos mojadas y soporte para guantes.",
  },
  {
    icon: <Battery className="h-7 w-7 text-primary" />,
    title: "Batería de Alta Densidad",
    detail: "5x Más Capacidad",
    desc: "Autonomía de jornada extendida (+24 horas de navegación activa continua) diseñada para travesías largas y exigentes sin depender de enchufes.",
  },
  {
    icon: <Shield className="h-7 w-7 text-primary" />,
    title: "Certificación Militar",
    detail: "MIL-STD-810H + IP68",
    desc: "Chasis rugerizado anticaídas y estanqueidad militar total. Resistente a barro, golpes extremos del oleaje, vibraciones de motor y salinidad marina.",
  },
  {
    icon: <Cpu className="h-7 w-7 text-primary" />,
    title: "Android Marine Edition",
    detail: "Potencia Fluida",
    desc: "Procesador optimizado con sistema operativo Android náutico adaptado. Sin bloqueos, navegación fluida y compatible con Navionics, Orca y Windy.",
  },
  {
    icon: <Globe className="h-7 w-7 text-primary" />,
    title: "Antena & Cobertura",
    detail: "Global",
    desc: "Máxima sensibilidad de recepción satelital en mar abierto y zonas remotas. Conectividad 4G/5G y antenas internas reforzadas de gran alcance.",
  },
];

function Index() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleCanvasProgress = useCallback((progress: number) => {
    setScrollProgress(progress);
  }, []);

  // Fade out text in the first 40% of scroll, hide scroll indicator earlier
  const textOpacity = Math.max(0, 1 - scrollProgress * 2.5);
  const scrollIndicatorOpacity = Math.max(0, 1 - scrollProgress * 5);

  return (
    <div id="top" className="bg-background text-foreground">
      <Nav />

      {/* ─────────── HERO (scroll-driven frame animation) ─────────── */}
      <HeroCanvas onProgress={handleCanvasProgress}>
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-black/25 to-[#030d1c]" />

        {/* All existing hero content as overlay */}
        <div
          className="hero-overlay absolute inset-0 z-10"
          style={{ opacity: textOpacity }}
        >
          <div className="relative mx-auto flex h-full max-w-7xl flex-col px-6 pt-32 pb-16 md:px-10 md:pt-40">
            <p
              className="eyebrow text-primary animate-rise"
              style={{ animationDelay: "0.1s" }}
            >
              NOVA The Marine Tablet PRO
            </p>
            <h1
              className="font-display mt-6 max-w-5xl text-[44px] leading-[1.02] text-white md:text-[80px] lg:text-[96px] animate-rise"
              style={{ animationDelay: "0.3s" }}
            >
              La tablet que redefine
              <br />
              la <em className="italic" style={{ color: "var(--sand)" }}>
                navegación marina
              </em>
              .
            </h1>

            <div className="mt-auto flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <p
                className="max-w-md text-base leading-relaxed text-white/90 animate-rise md:text-lg"
                style={{ animationDelay: "0.55s" }}
              >
                Potencia profesional, GPS submétrico y pantalla ultra brillante visible en condiciones extremas. El estándar definitivo para profesionales y navegantes.
              </p>
              <div
                className="flex flex-wrap items-center gap-3 animate-rise"
                style={{ animationDelay: "0.75s" }}
              >
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-all hover:bg-[var(--sand)] hover:text-foreground"
                >
                  Prerreserva Oferta
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="#caracteristicas"
                  className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-xs font-semibold tracking-widest text-white uppercase transition-all hover:bg-white/10"
                >
                  Ver características
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Side badge */}
        <div
          className="absolute top-1/2 right-6 z-10 hidden -translate-y-1/2 rotate-90 origin-right md:block"
          style={{ opacity: textOpacity }}
        >
          <div className="flex items-center gap-3 text-white/85">
            <span className="eyebrow">★ Patente Registrada</span>
            <span className="h-px w-10 bg-white/60" />
            <span className="text-xs tracking-widest uppercase">
              Diseño Español
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <div className="flex flex-col items-center gap-3 text-white/70">
            <span className="h-12 w-px animate-pulse bg-white/60" />
          </div>
        </div>
      </HeroCanvas>

      {/* ─────────── TRUST STRIP ─────────── */}
      <section className="border-b border-border bg-[#030d1c]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
            {trust.map((t, i) => (
              <Reveal key={i} delay={(i % 3) as 0 | 1 | 2}>
                <div className="border-t border-foreground/15 pt-6">
                  <div className="font-display text-5xl leading-none text-primary md:text-6xl">
                    {t.k}
                  </div>
                  <p className="mt-4 max-w-[16ch] text-sm text-muted-foreground">
                    {t.v}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── PRESENTATION ─────────── */}
      <section
        id="concepto"
        className="bg-background py-24 md:py-40"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-5">
              <p className="eyebrow text-primary">
                — Una obra maestra de ingeniería
              </p>
              <h2 className="font-display mt-6 text-5xl leading-[0.98] md:text-7xl">
                Tecnología sin concesiones en alta mar.
              </h2>
            </Reveal>

            <div className="md:col-span-7">
              <Reveal>
                <div className="img-hover overflow-hidden rounded-lg border border-border shadow-2xl">
                  <img
                    src={tabletCasingImg}
                    alt="Chasis y botones físicos de la NOVA Marine Tablet PRO"
                    className="aspect-[5/4] w-full object-cover"
                    loading="lazy"
                    width={1280}
                    height={1600}
                  />
                </div>
              </Reveal>
              <Reveal delay={1}>
                <p className="mt-10 max-w-xl text-lg leading-relaxed text-foreground/85">
                  La <span className="font-medium text-primary">NOVA The Marine Tablet PRO</span> es mucho más que una herramienta náutica. Combina la robustez de un plotter profesional con la versatilidad de un dispositivo de alta gama para toda la familia.
                </p>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Desde su carcasa exclusiva de aleación patentada con una tonalidad Pantone única, hasta la selección rigurosa de cada componente... un dispositivo diseñado para regatas, pesca y travesías extremas que se adapta a tu día a día en casa o el trabajo.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── CARACTERÍSTICAS ─────────── */}
      <section
        id="caracteristicas"
        className="border-y border-border bg-secondary py-24 md:py-40"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-primary">— Características Pro</p>
                <h2 className="font-display mt-6 max-w-3xl text-5xl leading-[0.98] md:text-7xl">
                  Tres tablets en una: Navega, Trabaja, Disfruta.
                </h2>
              </div>
              <p className="max-w-sm text-base text-muted-foreground">
                Planifica rutas con precisión, mantén videollamadas de alta calidad o trabaja desde el mar. Olvídate de renovar el plotter y ahorra espacio con un solo dispositivo.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) as 0 | 1}>
                <div className="group block">
                  <div className="img-hover relative aspect-[4/5] rounded-lg border border-border shadow-lg overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      width={1280}
                      height={1600}
                    />
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/15" />
                  </div>
                  <div className="mt-7 flex items-start justify-between gap-6">
                    <div>
                      <h3 className="font-display text-3xl leading-tight md:text-4xl text-primary">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 grid gap-6 border-t border-slate-800 pt-10 text-sm text-muted-foreground md:grid-cols-3">
            <span>· Conectividad Global GNSS Submétrica</span>
            <span>· Pantalla Antirreflejos con Wet-Touch</span>
            <span>· Homologación de Resistencia Militar MIL-STD-810H</span>
          </Reveal>
        </div>
      </section>

      {/* ─────────── PANTALLA COMPARATIVA ─────────── */}
      <section id="pantalla" className="bg-background py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-primary">
                  — Legibilidad en Luz Solar Directa
                </p>
                <h2 className="font-display mt-6 max-w-3xl text-5xl leading-[0.98] md:text-7xl">
                  Una pantalla 2x más luminosa.
                  <br />
                  <em className="italic" style={{ color: "var(--sand)" }}>
                    Legible donde otras fallan.
                  </em>
                </h2>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1} className="mt-14 md:mt-20 max-w-4xl mx-auto rounded-lg overflow-hidden border border-border shadow-2xl">
            <BeforeAfter />
            <p className="mt-5 text-center text-xs tracking-widest text-muted-foreground uppercase">
              Arrastra el control deslizante para comparar la visibilidad
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─────────── ESPECIFICACIONES TÉCNICAS (REDiseño visual) ─────────── */}
      <section id="especificaciones" className="border-y border-border bg-secondary py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="eyebrow text-primary">— Ficha técnica</p>
            <h2 className="font-display mt-6 text-5xl leading-[0.98] md:text-7xl">
              Ficha Técnica Profesional.
            </h2>
            <p className="mt-6 text-base text-muted-foreground">
              Diseñada para capitanes y regatistas que exigen la máxima precisión, visibilidad y resistencia en condiciones extremas.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {specCards.map((spec, i) => (
              <Reveal
                key={spec.title}
                delay={(i % 3) as 0 | 1 | 2}
                className="bg-card/40 border border-slate-900 p-8 rounded-xl backdrop-blur-sm hover:border-slate-800 transition-all duration-300 shadow-xl group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#0a1529] rounded-lg border border-border group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                    {spec.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-foreground group-hover:text-primary transition-colors duration-300">
                      {spec.title}
                    </h3>
                    <span className="text-xs font-semibold eyebrow text-primary mt-1 block">
                      {spec.detail}
                    </span>
                  </div>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  {spec.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── TESTIMONIOS ─────────── */}
      <section id="testimonios" className="overflow-hidden bg-secondary py-24 md:py-40 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="eyebrow text-primary">— Testimonios de Navegantes</p>
            <h2 className="font-display mt-6 max-w-3xl text-5xl leading-[0.98] md:text-7xl">
              Calidad y resistencia avaladas en alta mar.
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16 md:mt-20 overflow-hidden">
          {/* Duplicated 4 times to fill screen width and loop seamlessly */}
          <div className="flex w-max animate-marquee gap-6 pl-6 md:gap-8 md:pl-10">
            {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <figure
                key={i}
                className="w-[85vw] max-w-xl shrink-0 border border-slate-800 bg-[#0c162b] p-8 md:w-[480px] md:p-10 rounded-lg shadow-2xl"
              >
                <div
                  className="font-display text-6xl leading-none text-primary"
                  aria-hidden
                >
                  “
                </div>
                <blockquote className="-mt-3 text-base md:text-lg font-medium leading-relaxed text-slate-50">
                  {t.text}
                </blockquote>
                <figcaption className="mt-8 flex flex-col justify-start border-t border-slate-800 pt-5 gap-1">
                  <span className="text-sm font-semibold text-primary">{t.name}</span>
                  <span className="text-xs text-slate-300">{t.role}</span>
                  <span
                    className="text-xs tracking-widest mt-1 text-primary"
                  >
                    ★ ★ ★ ★ ★
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── ANDROID OS & EUROPEAN PATENT ─────────── */}
      <section className="bg-background py-24 md:py-40">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center md:gap-20 md:px-10">
          <Reveal>
            <p className="eyebrow text-primary">— Potencia de software</p>
            <h2 className="font-display mt-6 text-5xl leading-[0.98] md:text-7xl">
              Android NOVA Marine Edition.
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              Desarrollada con patente europea registrada y diseño premium. Incorpora un Android específico para uso náutico: resistente a ralentizaciones, extremadamente fluido y optimizado para el consumo energético de la antena GPS GNSS.
            </p>
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-sm">
              {[
                "Diseño europeo con patente propia",
                "Lanzamiento inminente en 64 países",
                "Compatible con mapas globales",
                "Certificado militar antichoque",
                "Actualizaciones vía satélite/OTA",
                "Soporte profesional 24/7",
              ].map((c) => (
                <li key={c} className="flex items-center gap-3">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--sand)" }}
                  />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={1}>
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-card border border-border shadow-xl flex items-center justify-center p-8">
              <img
                src={androidNovaImg}
                alt="Android NOVA Marine Edition Seal"
                className="h-auto max-h-[85%] w-auto object-contain transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── FAQ ─────────── */}
      <section id="faq" className="bg-secondary border-y border-border py-24 md:py-40">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-16 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="eyebrow text-primary">— Preguntas Frecuentes</p>
              <h2 className="font-display mt-6 text-5xl leading-[0.98] md:text-6xl">
                Resolvemos tus dudas.
              </h2>
              <p className="mt-8 max-w-xs text-sm text-muted-foreground">
                Si deseas conocer más especificaciones o realizar una consulta personalizada, ponte en contacto con nosotros.
              </p>
            </Reveal>
            <div className="md:col-span-8">
              <FAQ />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── CTA PRE-RESERVA ─────────── */}
      <section
        id="contacto"
        className="relative overflow-hidden bg-foreground py-32 text-background md:py-48"
      >
        <img
          src={ctaImg}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020813]/85 via-[#020813]/70 to-[#020813]/95" />
        
        {/* Subtle ice blue glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 h-[60%] -translate-y-1/2 blur-3xl"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 50%, rgba(14,165,233,0.15), transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-5xl px-6 text-center md:px-10">
          <Reveal>
            <p className="eyebrow" style={{ color: "var(--sand)" }}>— Oferta exclusiva de lanzamiento</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display mt-8 text-5xl leading-[0.98] md:text-8xl text-foreground">
              Prerreserva hoy y ahorra
              <br />
              <em className="italic text-primary">
                400 € Directos.
              </em>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mx-auto mt-8 max-w-xl text-base md:text-lg text-foreground/80 leading-relaxed">
              Consigue tu NOVA The Marine Tablet PRO con descuento de prerreserva y llévate de regalo el **Navigation Pack** (soporte náutico a consola + cartas de navegación listas para usar).
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://wa.me/34688631200?text=Hola,%20quiero%20reservar%20mi%20NOVA%20Marine%20Tablet%20PRO%20con%20descuento%20y%20el%20Navigation%20Pack%20de%20regalo."
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Prerreserva por WhatsApp
              </a>
              <a
                href="tel:+34688631200"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-background/40 px-8 py-4 text-xs font-medium tracking-widest text-foreground uppercase transition-colors hover:bg-foreground/10 sm:w-auto"
              >
                Llamar ahora
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── FOOTER ─────────── */}
      <footer className="bg-background pt-20 pb-10">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-12 border-b border-slate-900 pb-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 font-display text-3xl tracking-tight text-foreground">
                <CompassIcon className="h-9 w-9 text-primary animate-pulse" />
                NOVA <span style={{ color: "var(--sand)" }}>Marine</span>
              </div>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                La tablet náutica que redefine los estándares de la navegación. Tecnología europea patentada y diseñada para profesionales del mar.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="eyebrow text-primary">Contacto</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a href="tel:+34688631200" className="link-underline">
                    +34 688 63 12 00
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@novamarinestablet.com"
                    className="link-underline"
                  >
                    info@novamarinestablet.com
                  </a>
                </li>
                <li className="text-muted-foreground">Barcelona - Valencia - Vigo, España</li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="eyebrow text-primary">Garantía</p>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li>3 años de garantía</li>
                <li>Soporte Técnico Oficial</li>
                <li>Homologación CE & FCC</li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="eyebrow text-primary">Síguenos</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a href="#" className="link-underline">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="link-underline">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="link-underline">
                    YouTube Marine
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
            <span>
              © {new Date().getFullYear()} NOVA Marine. Todos los derechos reservados. Diseño e innovación con patente propia registrada.
            </span>
            <div className="flex gap-6">
              <a href="#" className="link-underline">
                Aviso legal
              </a>
              <a href="#" className="link-underline">
                Privacidad
              </a>
              <a href="#" className="link-underline">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/34688631200?text=Hola,%20estoy%20interesado%20en%20recibir%20información%20sobre%20NOVA%20Marine%20Tablet%20PRO."
        aria-label="WhatsApp"
        className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background shadow-2xl transition-transform hover:scale-105 md:right-8 md:bottom-8"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .17 5.33.17 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.66a11.9 11.9 0 005.74 1.46h.01c6.56 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.6h-.01a9.7 9.7 0 01-4.95-1.35l-.36-.21-3.75.98 1-3.65-.23-.37a9.7 9.7 0 01-1.5-5.1c0-5.36 4.37-9.73 9.74-9.73 2.6 0 5.04 1.01 6.88 2.85a9.66 9.66 0 012.85 6.88c0 5.37-4.37 9.73-9.73 9.73zm5.34-7.28c-.29-.15-1.74-.86-2-.96-.27-.1-.47-.15-.66.15-.2.29-.76.95-.93 1.15-.17.2-.34.22-.63.07-.29-.14-1.24-.46-2.36-1.45-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.5.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.18-.24-.57-.49-.5-.66-.5l-.57-.01c-.2 0-.52.07-.79.37-.27.29-1.03 1-1.03 2.45 0 1.44 1.06 2.84 1.2 3.04.15.2 2.08 3.17 5.04 4.45.7.3 1.25.48 1.68.62.7.22 1.34.19 1.84.12.56-.08 1.74-.71 1.98-1.4.24-.69.24-1.27.17-1.4-.07-.13-.27-.2-.56-.34z" />
        </svg>
      </a>
    </div>
  );
}
