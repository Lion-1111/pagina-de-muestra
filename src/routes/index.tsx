import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Phone, MapPin, Clock, Star, Scale, Home, FileText, HeartHandshake, Quote, Mail } from "lucide-react";

const FOTO_EXTERIOR = "/WhatsApp%20Image%202026-12-07%20at%202.09.21%20PM.jpeg";
const FOTO_FACHADA = "/WhatsApp%20Image%202026-12-07%20at%202.09.53%20PM.jpeg";
const FOTO_BIBLIOTECA = "/WhatsApp%20Image%202026-12-07%20at%202.10.59%20PM.jpeg";

const portadaFotos = [
  {
    src: FOTO_EXTERIOR,
    alt: "Fachada exterior de Despacho Jurídico Zavala en Santiago de Querétaro",
  },
  {
    src: FOTO_FACHADA,
    alt: "Acceso principal y áreas jurídicas de Despacho Jurídico Zavala",
  },
  {
    src: FOTO_BIBLIOTECA,
    alt: "Biblioteca y códigos legales del Despacho Jurídico Zavala",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Despacho Jurídico Zavala | Servicios Jurídicos en Querétaro" },
      {
        name: "description",
        content:
          "Despacho Jurídico Zavala en Santiago de Querétaro, zona norte cerca de Juriquilla. Asesoría jurídica en general: Familiar, Civil, Mercantil y Laboral.",
      },
    ],
  }),
  component: Index,
});

const TEL = "442 380 7718";
const TEL_HREF = "tel:+524423807718";
const WA = "https://wa.me/524423807718";
const EMAIL = "despachojuridico.zavala@gmail.com";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Av.+de+la+Cascada+378,+76110+Santiago+de+Quer%C3%A9taro,+Qro.";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Av.+de+la+Cascada+378,+76110+Santiago+de+Quer%C3%A9taro,+Qro.&output=embed";

const servicios = [
  {
    icon: HeartHandshake,
    t: "Derecho Familiar",
    d: "Divorcios, guarda y custodia, pensión alimenticia, convivencias, patria potestad, concubinato, reconocimiento o desconocimiento de paternidad y juicios sucesorios.",
  },
  {
    icon: Home,
    t: "Derecho Civil",
    d: "Contratos en general, juicios de arrendamiento, juicios hipotecarios, asesoría a condominios y juicios de prescripción.",
  },
  {
    icon: FileText,
    t: "Derecho Mercantil",
    d: "Pagarés, cobro de facturas, recuperación de cartera vencida, contratos mercantiles y juicios mercantiles.",
  },
  {
    icon: Scale,
    t: "Derecho Laboral",
    d: "Asesoría en conflictos laborales, despidos injustificados, cálculo de finiquito y liquidación, conciliaciones ante el Centro de Conciliación Laboral de Querétaro y juicios laborales.",
  },
];

const opiniones = [
  {
    n: "Monserrat Galvan",
    t: "Excelente abogada, profesionalismo, empatía y dedicación. Agradezco mucho por su trabajo y apoyo en mi caso.",
  },
  {
    n: "Fernanda Carmona",
    t: "La abogada es profesional, me mantuvo informada de mi caso y todo salió bien.",
  },
  {
    n: "Karla Patricia López Herrera",
    t: "Excelente atención, siempre te mantiene informada acerca del proceso.",
  },
];

function BrandMark({ size = "md" }: { size?: "sm" | "md" }) {
  const cls = size === "sm" ? "h-8 w-8" : "h-11 w-11";
  const iconCls = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-accent/60 bg-primary text-accent shadow-md ${cls}`}
    >
      <Scale className={iconCls} strokeWidth={1.6} />
    </span>
  );
}

function Stars() {
  return (
    <span className="inline-flex gap-0.5 text-accent">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}

function Carrusel() {
  const [i, setI] = useState(0);
  const n = opiniones.length;
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(id);
  }, [i, n]);
  const o = opiniones[i] ?? opiniones[0]!;
  return (
    <div className="mx-auto max-w-3xl">
      <figure className="border border-border bg-card p-6 text-center sm:p-8 md:p-10">
        <Quote className="mx-auto h-7 w-7 text-accent sm:h-8 sm:w-8" strokeWidth={1.25} />
        <blockquote key={i} className="mt-4 min-h-[6rem] animate-in fade-in font-serif text-base leading-relaxed sm:min-h-[7rem] sm:text-lg md:text-xl">
          {o.t}
        </blockquote>
        <figcaption className="mt-4 flex flex-col items-center gap-1 text-sm">
          <span className="font-semibold">{o.n}</span>
          <Stars />
        </figcaption>
      </figure>
      <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4">
        <button
          aria-label="Anterior"
          onClick={() => setI((i - 1 + n) % n)}
          className="border border-border p-2.5 hover:border-accent hover:text-accent"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        {opiniones.map((_, k) => (
          <button
            key={k}
            aria-label={`Opinión ${k + 1}`}
            onClick={() => setI(k)}
            className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-accent" : "w-2 bg-border"}`}
          />
        ))}
        <button
          aria-label="Siguiente"
          onClick={() => setI((i + 1) % n)}
          className="border border-border p-2.5 hover:border-accent hover:text-accent"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

function Index() {
  const [slide, setSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const totalSlides = portadaFotos.length;

  useEffect(() => {
    const id = setInterval(() => setSlide((v) => (v + 1) % totalSlides), 5000);
    return () => clearInterval(id);
  }, [slide, totalSlides]);

  const prevSlide = () => setSlide((slide - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setSlide((slide + 1) % totalSlides);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 text-primary-foreground sm:px-6 sm:py-5">
          <a href="#" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
            <BrandMark size="sm" />
            <span className="truncate font-serif text-lg tracking-wide sm:text-xl">Despacho Jurídico Zavala</span>
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#servicios" className="hover:text-accent">Servicios</a>
            <a href="#despacho" className="hover:text-accent">El despacho</a>
            <a href="#opiniones" className="hover:text-accent">Opiniones</a>
            <a href="#contacto" className="hover:text-accent">Contacto</a>
          </nav>
          <a
            href={TEL_HREF}
            aria-label={`Llamar al ${TEL}`}
            className="flex shrink-0 items-center gap-2 border border-accent px-3 py-1.5 text-xs text-accent hover:bg-accent hover:text-accent-foreground sm:px-4 sm:py-2 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">{TEL}</span>
            <span className="sm:hidden">Llamar</span>
          </a>
        </div>
      </header>

      {/* Portada */}
      <section
        className="relative flex min-h-[72vh] items-center overflow-hidden sm:min-h-[75vh]"
        onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX;
          const diff = touchStartX - endX;
          if (Math.abs(diff) > 40) {
            if (diff > 0) nextSlide();
            else prevSlide();
          }
          setTouchStartX(null);
        }}
      >
        {portadaFotos.map((foto, idx) => (
          <img
            key={foto.src}
            src={foto.src}
            alt={foto.alt}
            aria-hidden={idx !== slide}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === slide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[oklch(0.16_0.04_258/0.78)] md:bg-transparent md:bg-hero-overlay" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-24 text-primary-foreground sm:px-6 sm:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-accent sm:mb-6 sm:text-xs sm:tracking-[0.3em]">
              Servicios Jurídicos · Santiago de Querétaro, Qro.
            </p>
            <h1 className="font-serif text-4xl leading-[1.08] sm:text-5xl md:text-7xl">Despacho Jurídico Zavala</h1>
            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-primary-foreground/90 sm:mt-6 sm:text-lg">
              Asesoría jurídica en general con atención profesional, empatía y comunicación clara en cada etapa de su caso.
            </p>
            <p className="mt-3 max-w-xl text-sm text-primary-foreground/80 sm:text-base sm:text-primary-foreground/75">
              Zona norte, cerca de Juriquilla. Atención personalizada con previa cita en materia Familiar, Civil, Mercantil y Laboral.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:flex sm:flex-wrap sm:gap-4">
              <a
                href={WA}
                target="_blank"
                rel="noreferrer"
                className="bg-accent px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wider text-accent-foreground hover:opacity-90 sm:px-7"
              >
                Agendar consulta
              </a>
              <a
                href={TEL_HREF}
                className="border border-primary-foreground/40 px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wider hover:border-accent hover:text-accent sm:px-7"
              >
                Llamar ahora
              </a>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 sm:mt-8">
              <div className="flex items-center gap-2.5 text-xs text-primary-foreground/85 sm:gap-3 sm:text-sm">
                <Stars />
                <span>
                  <strong className="text-primary-foreground">5.0</strong> · Reseñas de clientes en Google
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={prevSlide}
                  className="border border-primary-foreground/30 bg-primary/40 p-1.5 text-primary-foreground backdrop-blur-xs transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {portadaFotos.map((_, k) => (
                    <button
                      type="button"
                      key={k}
                      aria-label={`Ver foto ${k + 1}`}
                      onClick={() => setSlide(k)}
                      className={`h-2 rounded-full transition-all ${
                        k === slide ? "w-6 bg-accent" : "w-2 bg-primary-foreground/40 hover:bg-primary-foreground/70"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Siguiente foto"
                  onClick={nextSlide}
                  className="border border-primary-foreground/30 bg-primary/40 p-1.5 text-primary-foreground backdrop-blur-xs transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-accent sm:tracking-[0.3em]">Asesoría jurídica en general</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl">Áreas de atención legal</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Orientación y representación jurídica integral para particulares, familias y empresas en Querétaro.
          </p>
        </div>
        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          {servicios.map(({ icon: Icon, t, d }) => (
            <div key={t} className="bg-card p-6 transition-colors hover:bg-secondary sm:p-8">
              <Icon className="h-6 w-6 text-accent sm:h-7 sm:w-7" strokeWidth={1.5} />
              <h3 className="mt-4 font-serif text-xl sm:mt-5 sm:text-2xl">{t}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:mt-3">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* El despacho */}
      <section id="despacho" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3 px-1.5 sm:gap-4 sm:px-0">
            <div className="relative">
              <div className="absolute -left-1.5 -top-1.5 h-full w-full border border-accent/70 sm:-left-2.5 sm:-top-2.5" />
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-accent/30 bg-black/30 shadow-2xl">
                <img
                  src={FOTO_BIBLIOTECA}
                  alt="Códigos legales y biblioteca del Despacho Jurídico Zavala"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="relative mt-5 sm:mt-8">
              <div className="absolute -bottom-1.5 -right-1.5 h-full w-full border border-accent/70 sm:-bottom-2.5 sm:-right-2.5" />
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-accent/30 bg-black/30 shadow-2xl">
                <img
                  src={FOTO_FACHADA}
                  alt="Acceso principal y servicios de Zavala Servicios Jurídicos"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent sm:tracking-[0.3em]">Sobre el despacho</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl">Acompañamiento cercano y transparente</h2>
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/80 sm:mt-6 sm:text-base">
              En Despacho Jurídico Zavala brindamos asesoría jurídica general con trato directo, dedicación y seguimiento constante para que usted conozca en todo momento el avance de su proceso.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
              Atendemos en nuestras oficinas ubicadas en Av. de la Cascada 378, en la zona norte de Santiago de Querétaro, muy cerca de Juriquilla.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-primary-foreground/15 pt-6 sm:gap-6 sm:pt-8">
              <div>
                <p className="font-serif text-2xl text-accent sm:text-3xl md:text-4xl">5.0</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-primary-foreground/60 sm:text-xs">Calificación</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-accent sm:text-3xl md:text-4xl">Previa cita</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-primary-foreground/60 sm:text-xs">Atención directa</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-accent sm:text-3xl md:text-4xl">Zona Norte</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-primary-foreground/60 sm:text-xs">Cerca de Juriquilla</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Opiniones */}
      <section id="opiniones" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-accent sm:tracking-[0.3em]">Testimonios</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl">Lo que dicen nuestros clientes</h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Stars /> 5.0 de 5 · Opiniones en Google Maps
          </div>
        </div>
        <Carrusel />
        <div className="mt-8 flex flex-wrap justify-center gap-x-3 gap-y-1 text-center text-xs italic text-muted-foreground sm:mt-10 sm:text-sm">
          <span>"Profesionalismo, empatía y dedicación"</span>
          <span className="hidden sm:inline">·</span>
          <span>"Siempre te mantiene informada acerca del proceso"</span>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="border-t border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-14 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent sm:tracking-[0.3em]">Contacto</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl">Agende su consulta</h2>
            <p className="mt-4 max-w-md text-sm text-muted-foreground sm:text-base">
              Atendemos con previa cita. Escríbanos por WhatsApp o llámenos para orientarle sobre su asunto legal.
            </p>
            <ul className="mt-8 space-y-5 text-sm sm:mt-10 sm:space-y-6 sm:text-base">
              <li className="flex gap-3.5 sm:gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <a href={MAPS} target="_blank" rel="noreferrer" className="hover:underline">
                  Av. de la Cascada 378
                  <br />
                  Santiago de Querétaro, Qro. 76110
                  <br />
                  <span className="text-xs text-muted-foreground sm:text-sm">Zona norte, cerca de Juriquilla</span>
                </a>
              </li>
              <li className="flex gap-3.5 sm:gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <a href={TEL_HREF} className="hover:underline">
                    {TEL}
                  </a>
                  <p className="text-xs text-muted-foreground sm:text-sm">Teléfono y WhatsApp</p>
                </div>
              </li>
              <li className="flex gap-3.5 sm:gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <a href={`mailto:${EMAIL}`} className="break-all hover:underline">
                  {EMAIL}
                </a>
              </li>
              <li className="flex gap-3.5 sm:gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p>Lunes a jueves · 10:00 a 18:00 hrs</p>
                  <p>Viernes · 10:00 a 17:00 hrs</p>
                </div>
              </li>
            </ul>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:flex sm:flex-wrap sm:gap-4">
              <a
                href={WA}
                target="_blank"
                rel="noreferrer"
                className="bg-primary px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:opacity-90 sm:px-7"
              >
                Escribir por WhatsApp
              </a>
              <a
                href={MAPS}
                target="_blank"
                rel="noreferrer"
                className="border border-primary px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground sm:px-7"
              >
                Cómo llegar
              </a>
            </div>
          </div>
          <div className="min-h-[280px] overflow-hidden border border-border sm:min-h-[380px]">
            <iframe
              title="Ubicación del Despacho Jurídico Zavala"
              className="h-full min-h-[280px] w-full sm:min-h-[380px]"
              loading="lazy"
              src={MAPS_EMBED}
            />
          </div>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center text-xs sm:gap-4 sm:px-6 sm:text-sm md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <BrandMark size="sm" />
            <span className="font-serif text-base text-primary-foreground sm:text-lg">Despacho Jurídico Zavala</span>
          </div>
          <span>Asesoría jurídica en general · Santiago de Querétaro, Qro.</span>
        </div>
      </footer>
    </div>
  );
}
