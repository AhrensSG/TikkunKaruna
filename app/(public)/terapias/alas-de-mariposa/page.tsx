import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Heart,
  Sparkles,
  Shield,
} from "lucide-react";
import { SITE_URL } from "@/lib/site";

const BOOKING_URL = "/reservar/db49ba30-ec53-4ea1-b450-a8fe3cf80b92";
const PRICE_EUR = 190;
const DURATION = "4 h (4 sesiones)";

export const metadata: Metadata = {
  title: "Alas de Mariposa — Metamorfosis Energética",
  description:
    "Proceso online de bioreprogramación energética en 4 sesiones. Limpia, libera y reorganiza tu energía a nivel psíquico, emocional, físico y espiritual. 190 € · Reserva online.",
  alternates: { canonical: "/terapias/alas-de-mariposa" },
  keywords: [
    "metamorfosis energética",
    "bioreprogramación energética",
    "limpieza energética online",
    "sanación energética",
    "liberación emocional",
    "desbloqueo de chakras",
    "terapia energética online",
    "alas de mariposa",
    "TikkunKaruna",
  ],
  openGraph: {
    title: "Alas de Mariposa — Metamorfosis Energética | TikkunKaruna",
    description:
      "Un proceso online profundo para limpiar, liberar y reorganizar tu energía. 4 sesiones · 190 € · Reserva online.",
    url: `${SITE_URL}/terapias/alas-de-mariposa`,
    type: "website",
    images: [
      {
        url: "/alasdemariposa.webp",
        width: 1200,
        height: 630,
        alt: "Alas de Mariposa — Metamorfosis Energética en TikkunKaruna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alas de Mariposa — Metamorfosis Energética",
    description:
      "Proceso online de bioreprogramación energética en 4 sesiones. Limpia y reorganiza tu energía a todos los niveles.",
    images: ["/alasdemariposa.webp"],
  },
};

const sesiones = [
  {
    day: "Día 1",
    title: "Cuerpo psíquico",
    body: "Eliminación de energías externas (larvas, magias y otras cargas) y liberación de memorias y creencias que ya no te pertenecen.",
    Icon: Sparkles,
  },
  {
    day: "Día 2",
    title: "Cuerpo emocional",
    body: "Liberación de emociones atrapadas y heridas que siguen influyendo en tu presente, para recuperar ligereza y espacio interior.",
    Icon: Heart,
  },
  {
    day: "Día 3",
    title: "Cuerpo físico",
    body: "Trabajo sobre cómo se refleja la energía en tu cuerpo, soltando tensiones y bloqueos que se han manifestado a nivel físico.",
    Icon: Shield,
  },
  {
    day: "Día 4",
    title: "Cuerpo espiritual",
    body: "Liberación de karma, reconexión y cierre del proceso para que tu sistema recupere equilibrio, fuerza y dirección.",
    Icon: Sparkles,
  },
];

const paraTi = [
  "Sientes que algo te frena y no sabes qué es.",
  "Notas cargas, bloqueos o patrones que se repiten.",
  "Estás en una etapa de cambio y quieres renacer con más ligereza.",
];

const incluye = [
  "Testaje energético para detectar qué hay en cada uno de tus cuerpos energéticos.",
  "Liberación con la ayuda de la energía angelical.",
  "Desbloqueo de chakras y fortalecimiento del aura.",
  "Liberación de karma para recuperar equilibrio y fuerza.",
  "Acompañamiento cercano durante todo el proceso.",
];

const faqs = [
  {
    q: "¿Cómo se realiza la terapia Alas de Mariposa?",
    a: "Es un proceso 100% online. No necesitas desplazarte: puedes recibir la sesión desde tu casa, en un momento en que puedas estar tranquila y relajada.",
  },
  {
    q: "¿Cuántas sesiones incluye y cuánto dura?",
    a: "Incluye 4 sesiones (una por cada cuerpo energético) con una duración total de 4 horas. El proceso se trabaja en 4 días, uno por nivel: psíquico, emocional, físico y espiritual.",
  },
  {
    q: "¿Necesito preparar algo antes de la sesión?",
    a: "Sí: se recomienda que la persona que recibe la sesión esté relajada en el momento de recibirla. Busca un espacio tranquilo donde puedas estar a gusto y sin interrupciones.",
  },
  {
    q: "¿Para quién es esta terapia?",
    a: "Para quien siente que algo le frena sin saber qué es, nota cargas o patrones que se repiten, o está en una etapa de cambio y quiere renacer con más ligereza.",
  },
  {
    q: "¿Qué es la bioreprogramación energética?",
    a: "Es un método propio que Inma desarrolla desde hace más de 12 años. A través del testaje energético detecta qué hay en cada cuerpo energético y lo libera, trabajando también chakras, aura y karma.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Alas de Mariposa — Metamorfosis Energética",
      description:
        "Proceso online de bioreprogramación energética en 4 sesiones para limpiar, liberar y reorganizar la energía a nivel psíquico, emocional, físico y espiritual.",
      provider: {
        "@type": "Person",
        name: "Inma",
        worksFor: { "@type": "Organization", name: "TikkunKaruna", url: SITE_URL },
      },
      areaServed: "ES",
      availableChannel: { "@type": "ServiceChannel", serviceUrl: `${SITE_URL}${BOOKING_URL}` },
      offers: {
        "@type": "Offer",
        price: PRICE_EUR,
        priceCurrency: "EUR",
        url: `${SITE_URL}${BOOKING_URL}`,
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Terapias", item: `${SITE_URL}/terapias` },
        { "@type": "ListItem", position: 3, name: "Alas de Mariposa", item: `${SITE_URL}/terapias/alas-de-mariposa` },
      ],
    },
  ],
};

function CtaButton({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  const base =
    "inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-purple-950 font-semibold rounded-full transition-all duration-200 shadow-lg hover:shadow-gold-500/25 hover:-translate-y-0.5";
  const sizing = size === "lg" ? "px-10 py-4 text-base" : "px-8 py-3.5 text-sm";
  return (
    <Link href={BOOKING_URL} className={`${base} ${sizing} ${className}`}>
      <CalendarCheck size={size === "lg" ? 20 : 18} />
      Reservar mi sesión
      <ArrowRight size={size === "lg" ? 18 : 16} />
    </Link>
  );
}

export default function AlasDeMariposaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ── */}
      <section className="bg-purple-950 pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-[32rem] h-[32rem] rounded-full bg-purple-700/25 blur-3xl" />
          <div className="absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="section-label mb-4">✦ Terapia online · Bioreprogramación energética</p>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
                Alas de Mariposa
                <span className="block text-gradient-gold mt-2">Metamorfosis energética</span>
              </h1>
              <p className="text-purple-200 text-lg sm:text-xl leading-relaxed font-body mb-8 max-w-xl">
                Un proceso online profundo para limpiar, liberar y reorganizar tu energía a todos
                los niveles, igual que la mariposa se transforma antes de abrir sus alas.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-purple-100 text-sm">
                  <Clock size={16} className="text-gold-400" />
                  {DURATION}
                </div>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-purple-100 text-sm">
                  <span className="text-gold-400 font-semibold">{PRICE_EUR} €</span>
                  <span className="text-purple-300">· proceso completo</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-purple-100 text-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden />
                  100% online
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <CtaButton size="lg" />
                <p className="text-purple-400 text-sm">Plazas limitadas · Reserva segura</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold-500/20 to-purple-500/10 blur-2xl -z-10" aria-hidden />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-950/50">
                <Image
                  src="/alasdemariposa.webp"
                  alt="Alas de Mariposa — Metamorfosis energética, terapia online de bioreprogramación energética"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-5 py-4">
                    <p className="text-white font-heading text-xl">Un renacer con más ligereza</p>
                    <p className="text-purple-200 text-sm mt-1">4 sesiones · 4 cuerpos · 1 transformación</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Empatía / Es para ti ── */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="section-label mb-4">✦ ¿Es para ti?</p>
              <h2 className="font-heading text-4xl sm:text-5xl text-purple-950 leading-tight mb-6">
                Cuando algo te pide un{" "}
                <span className="text-gradient-gold">cambio real</span>
              </h2>
              <div className="gold-divider mb-8" style={{ margin: "0 0 2rem" }} />
              <p className="text-purple-700 text-lg leading-relaxed font-body mb-8">
                Hay momentos en los que, por más que lo intentes, algo te sigue frenando. No es falta
                de voluntad: muchas veces son cargas, memorias o patrones energéticos que llevan
                tiempo actuando en silencio. Este proceso está creado para ir a la raíz y liberar lo
                que ya no te corresponde.
              </p>
              <ul className="space-y-4">
                {paraTi.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={22} className="text-gold-500 mt-0.5 shrink-0" />
                    <span className="text-purple-800 text-base leading-relaxed font-body">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-purple-100 rounded-3xl p-8 sm:p-10 shadow-sm">
              <p className="section-label mb-4">✦ El método</p>
              <h3 className="font-heading text-3xl text-purple-950 mb-5">
                Bioreprogramación energética
              </h3>
              <p className="text-purple-700 leading-relaxed font-body mb-5">
                Es un método propio que creé para ayudar a las personas, reuniendo todo lo que
                aprendí en más de <strong className="text-purple-900">12 años</strong> de
                experiencia. Con el testaje detecto qué hay en cada uno de tus cuerpos energéticos y
                lo libero con la ayuda de la energía angelical.
              </p>
              <p className="text-purple-700 leading-relaxed font-body mb-8">
                Durante el proceso desbloqueo tus chakras, fortalezco tu aura y libero karma, para
                que tu sistema recupere su equilibrio y su fuerza.
              </p>
              <div className="border-t border-purple-100 pt-6">
                <CtaButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Qué incluye ── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">✦ Qué incluye</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-purple-950 mb-5">
              Un trabajo completo,{" "}
              <span className="text-gradient-gold">nivel por nivel</span>
            </h2>
            <div className="gold-divider mb-6" />
            <p className="text-purple-700 text-lg max-w-2xl mx-auto font-body">
              No es una sesión suelta: es un recorrido guiado por tus cuatro cuerpos energéticos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {incluye.map((item) => (
              <div key={item} className="flex items-start gap-4 bg-cream-50 border border-purple-100 rounded-2xl p-5">
                <CheckCircle2 size={22} className="text-gold-500 mt-0.5 shrink-0" />
                <p className="text-purple-800 leading-relaxed font-body">{item}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <CtaButton />
          </div>
        </div>
      </section>

      {/* ── Las 4 sesiones ── */}
      <section className="py-20 bg-purple-950 relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-purple-700/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">✦ El proceso</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-white mb-5">
              Las 4 sesiones de tu{" "}
              <span className="text-gradient-gold">metamorfosis</span>
            </h2>
            <div className="gold-divider mb-6" />
            <p className="text-purple-300 text-lg max-w-2xl mx-auto font-body">
              Cada día trabajamos un cuerpo energético distinto, en un orden pensado para limpiar,
              liberar y cerrar el proceso con equilibrio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sesiones.map(({ day, title, body, Icon }) => (
              <div
                key={day}
                className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/8 transition-colors duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/20 flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-gold-400 text-xs font-semibold tracking-[0.2em] uppercase mb-1">
                      {day}
                    </p>
                    <h3 className="font-heading text-2xl text-white mb-3">{title}</h3>
                    <p className="text-purple-200 leading-relaxed font-body">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <CtaButton size="lg" />
            <p className="text-purple-400 text-sm mt-4">Pago seguro · Reserva online en 2 minutos</p>
          </div>
        </div>
      </section>

      {/* ── Sobre Inma / confianza ── */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-purple-100 to-gold-100/30 -z-10" aria-hidden />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/inma%20perfil.jpeg"
                  alt="Inma, terapeuta holística de TikkunKaruna"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <p className="section-label mb-4">✦ Quién te acompaña</p>
              <h2 className="font-heading text-4xl sm:text-5xl text-purple-950 leading-tight mb-6">
                Más de 12 años acompañando{" "}
                <span className="text-gradient-gold">procesos reales</span>
              </h2>
              <div className="gold-divider mb-8" style={{ margin: "0 0 2rem" }} />
              <p className="text-purple-700 text-lg leading-relaxed font-body mb-5">
                Soy Inma, terapeuta holística y creadora de TikkunKaruna. Alas de Mariposa es un
                método propio que creé reuniendo todo lo que aprendí en estos 12 años de experiencia,
                con el propósito de ayudar a las personas en su proceso de transformación.
              </p>
              <p className="text-purple-700 text-lg leading-relaxed font-body mb-8">
                Mi trabajo es acompañarte con respeto y cercanía, sin juicios, para que puedas soltar
                lo que te pesa y recuperar tu propia fuerza.
              </p>
              <CtaButton />
            </div>
          </div>
        </div>
      </section>

      {/* ── Requisito + precio ── */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-cream-50 border border-purple-100 rounded-2xl p-8">
              <p className="section-label mb-3">✦ Antes de la sesión</p>
              <h3 className="font-heading text-2xl text-purple-950 mb-3">Requisito</h3>
              <p className="text-purple-700 leading-relaxed font-body">
                Se recomienda que la persona que reciba la sesión esté relajada en el momento de
                recibirla, en un espacio tranquilo y sin interrupciones.
              </p>
            </div>
            <div className="bg-purple-950 rounded-2xl p-8 text-white">
              <p className="section-label mb-3">✦ Inversión</p>
              <div className="flex items-end gap-3 mb-2">
                <span className="font-heading text-5xl text-gold-400">{PRICE_EUR} €</span>
                <span className="text-purple-300 mb-2">proceso completo</span>
              </div>
              <p className="text-purple-200 font-body mb-6">4 sesiones · 4 horas · 100% online</p>
              <Link
                href={BOOKING_URL}
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-purple-950 font-semibold px-7 py-3.5 rounded-full transition-all duration-200"
              >
                <CalendarCheck size={18} />
                Reservar ahora
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label mb-4">✦ Preguntas frecuentes</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-purple-950 mb-5">
              Resolvemos tus dudas
            </h2>
            <div className="gold-divider" />
          </div>

          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group bg-white border border-purple-100 rounded-2xl p-6 open:shadow-sm"
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-heading text-xl text-purple-950">
                  <span>{f.q}</span>
                  <span className="text-gold-500 text-2xl leading-none shrink-0 group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <p className="mt-4 text-purple-700 leading-relaxed font-body pr-8">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cierre CTA ── */}
      <section className="py-20 bg-purple-950 relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-transparent" />
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-gold-500/10 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label mb-4">✦ Empieza tu metamorfosis</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-white mb-6 leading-tight">
            Tu energía también puede{" "}
            <span className="text-gradient-gold">renacer</span>
          </h2>
          <p className="text-purple-200 text-lg leading-relaxed font-body mb-10 max-w-2xl mx-auto">
            Si sientes que es momento de soltar lo que te pesa y abrir un ciclo nuevo, este proceso
            es para ti. Reserva tu plaza y da el primer paso.
          </p>
          <CtaButton size="lg" />
          <p className="text-purple-400 text-sm mt-5">
            {DURATION} · {PRICE_EUR} € · 100% online · Pago seguro
          </p>
        </div>
      </section>

      {/* ── Mobile sticky CTA ── */}
      <div className="fixed bottom-0 inset-x-0 z-40 p-4 bg-white/95 backdrop-blur border-t border-purple-100 md:hidden">
        <Link
          href={BOOKING_URL}
          className="flex items-center justify-center gap-2 w-full bg-gold-500 hover:bg-gold-400 text-purple-950 font-semibold px-6 py-3.5 rounded-full transition-all duration-200"
        >
          <CalendarCheck size={18} />
          Reservar mi sesión · {PRICE_EUR} €
        </Link>
      </div>
      {/* Spacer so sticky CTA doesn't cover footer content on mobile */}
      <div className="h-20 md:hidden bg-cream-50" aria-hidden />
    </>
  );
}
