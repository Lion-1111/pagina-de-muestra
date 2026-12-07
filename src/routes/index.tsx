import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Phone, MapPin, Clock, Star, Scale, Home, FileText, HeartHandshake, Quote, Mail } from "lucide-react";

const FOTO_EXTERIOR = "/WhatsApp%20Image%202026-12-07%20at%202.09.21%20PM.jpeg";
const FOTO_FACHADA = "/WhatsApp%20Image%202026-12-07%20at%202.09.53%20PM.jpeg";
const FOTO_BIBLIOTECA = "/WhatsApp%20Image%202026-12-07%20at%202.10.59%20PM.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Despacho Jurídico Zavala | Servicios Jurídicos en Querétaro" },
      {
        name: "description",
        content:
          "Despacho Jurídico Zavala en Santiago de Querétaro, zona norte cerca de Juriquilla. Asesoría jurídica en general: Familiar, Civil, Mercantil y Laboral.",
      },
      { property: "og:title", content: "Despacho Jurídico Zavala — Santiago de Querétaro" },
      {
        property: "og:description",
        content:
          "Asesoría jurídica en general en zona norte de Querétaro. Atención profesional, empatía y seguimiento cercano en cada caso.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
      <figure className="border border-border bg-card p-8 text-center md:p-10">
        <Quote className="mx-auto h-8 w-8 text-accent" strokeWidth={1.25} />
        <blockquote key={i} className="mt-4 min-h-[7rem] animate-in fade-in font-serif text-lg leading-relaxed md:text-xl">
          {o.t}
        </blockquote>
        <figcaption className="mt-4 flex flex-col items-center gap-1 text-sm">
          <span className="font-semibold">{o.n}</span>
          <Stars />
        </figcaption>
      </figure>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          aria-label="Anterior"
          onClick={() => setI((i - 1 + n) % n)}
          className="border border-border p-2 hover:border-accent hover:text-accent"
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
          className="border border-border p-2 hover:border-accent hover:text-accent"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-primary-foreground">
          <a href="#" className="group flex items-center gap-3">
            <BrandMark />
            <span className="font-serif text-xl tracking-wide">Despacho Jurídico Zavala</span>
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#servicios" className="hover:text-accent">Servicios</a>
            <a href="#despacho" className="hover:text-accent">El despacho</a>
            <a href="#opiniones" className="hover:text-accent">Opiniones</a>
            <a href="#contacto" className="hover:text-accent">Contacto</a>
          </nav>
          <a
            href={TEL_HREF}
            className="hidden items-center gap-2 border border-accent px-4 py-2 text-sm text-accent hover:bg-accent hover:text-accent-foreground sm:flex"
          >
            <Phone className="h-4 w-4" /> {TEL}
          </a>
        </div>
      </header>

      {/* Portada */}
      <section className="relative flex min-h-[75vh] items-center overflow-hidden">
        <img
          src={FOTO_EXTERIOR}
          alt="Fachada exterior de Despacho Jurídico Zavala en Santiago de Querétaro"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-28 text-primary-foreground">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-accent">
              Servicios Jurídicos · Santiago de Querétaro, Qro.
            </p>
            <h1 className="font-serif text-5xl leading-[1.05] md:text-7xl">Despacho Jurídico Zavala</h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-primary-foreground/90">
              Asesoría jurídica en general con atención profesional, empatía y comunicación clara en cada etapa de su caso.
            </p>
            <p className="mt-3 max-w-xl text-base text-primary-foreground/75">
              Zona norte, cerca de Juriquilla. Atención personalizada con previa cita en materia Familiar, Civil, Mercantil y Laboral.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={WA}
                target="_blank"
                rel="noreferrer"
                className="bg-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-accent-foreground hover:opacity-90"
              >
                Agendar consulta
              </a>
              <a
                href={TEL_HREF}
                className="border border-primary-foreground/40 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider hover:border-accent hover:text-accent"
              >
                Llamar ahora
              </a>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-primary-foreground/80">
              <Stars />
              <span>
                <strong className="text-primary-foreground">5.0</strong> · Reseñas de clientes en Google
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Asesoría jurídica en general</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Áreas de atención legal</h2>
          <p className="mt-3 text-muted-foreground">
            Orientación y representación jurídica integral para particulares, familias y empresas en Querétaro.
          </p>
        </div>
        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          {servicios.map(({ icon: Icon, t, d }) => (
            <div key={t} className="bg-card p-8 transition-colors hover:bg-secondary">
              <Icon className="h-7 w-7 text-accent" strokeWidth={1.5} />
              <h3 className="mt-5 font-serif text-2xl">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* El despacho */}
      <section id="despacho" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <div className="absolute -left-2.5 -top-2.5 h-full w-full border border-accent/70" />
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-accent/30 bg-black/30 shadow-2xl">
                <img
                  src={FOTO_BIBLIOTECA}
                  alt="Códigos legales y biblioteca del Despacho Jurídico Zavala"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="relative sm:mt-8">
              <div className="absolute -right-2.5 -bottom-2.5 h-full w-full border border-accent/70" />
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
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Sobre el despacho</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Acompañamiento cercano y transparente</h2>
            <p className="mt-6 leading-relaxed text-primary-foreground/80">
              En Despacho Jurídico Zavala brindamos asesoría jurídica general con trato directo, dedicación y seguimiento constante para que usted conozca en todo momento el avance de su proceso.
            </p>
            <p className="mt-4 leading-relaxed text-primary-foreground/80">
              Atendemos en nuestras oficinas ubicadas en Av. de la Cascada 378, en la zona norte de Santiago de Querétaro, muy cerca de Juriquilla.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-primary-foreground/15 pt-8">
              <div>
                <p className="font-serif text-3xl text-accent md:text-4xl">5.0</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-primary-foreground/60">Calificación</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-accent md:text-4xl">Previa cita</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-primary-foreground/60">Atención directa</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-accent md:text-4xl">Zona Norte</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-primary-foreground/60">Cerca de Juriquilla</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Opiniones */}
      <section id="opiniones" className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Testimonios</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Lo que dicen nuestros clientes</h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Stars /> 5.0 de 5 · Opiniones en Google Maps
          </div>
        </div>
        <Carrusel />
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm italic text-muted-foreground">
          <span>"Profesionalismo, empatía y dedicación"</span>
          <span>·</span>
          <span>"Siempre te mantiene informada acerca del proceso"</span>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="border-t border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Contacto</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Agende su consulta</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Atendemos con previa cita. Escríbanos por WhatsApp o llámenos para orientarle sobre su asunto legal.
            </p>
            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <a href={MAPS} target="_blank" rel="noreferrer" className="hover:underline">
                  Av. de la Cascada 378
                  <br />
                  Santiago de Querétaro, Qro. 76110
                  <br />
                  <span className="text-sm text-muted-foreground">Zona norte, cerca de Juriquilla</span>
                </a>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <a href={TEL_HREF} className="hover:underline">
                    {TEL}
                  </a>
                  <p className="text-sm text-muted-foreground">Teléfono y WhatsApp</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <a href={`mailto:${EMAIL}`} className="hover:underline">
                  {EMAIL}
                </a>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p>Lunes a jueves · 10:00 a 18:00 hrs</p>
                  <p>Viernes · 10:00 a 17:00 hrs</p>
                </div>
              </li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={WA}
                target="_blank"
                rel="noreferrer"
                className="bg-primary px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:opacity-90"
              >
                Escribir por WhatsApp
              </a>
              <a
                href={MAPS}
                target="_blank"
                rel="noreferrer"
                className="border border-primary px-7 py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground"
              >
                Cómo llegar
              </a>
            </div>
          </div>
          <div className="min-h-[380px] overflow-hidden border border-border">
            <iframe
              title="Ubicación del Despacho Jurídico Zavala"
              className="h-full min-h-[380px] w-full"
              loading="lazy"
              src={MAPS_EMBED}
            />
          </div>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm md:flex-row">
          <div className="flex items-center gap-3">
            <BrandMark size="sm" />
            <span className="font-serif text-lg text-primary-foreground">Despacho Jurídico Zavala</span>
          </div>
          <span>Asesoría jurídica en general · Santiago de Querétaro, Qro.</span>
        </div>
      </footer>
    </div>
  );
}
