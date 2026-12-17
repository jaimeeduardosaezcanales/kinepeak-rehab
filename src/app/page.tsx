import Image from "next/image";
import { ArrowRight, Check, MapPin, Minus, ShieldCheck, Stethoscope } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ClinicEstimator } from "@/components/ClinicEstimator";
import { InjuryZoneSelector } from "@/components/InjuryZoneSelector";
import { KineMarquee } from "@/components/KineMarquee";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CLINIC, TREATMENTS, formatClp } from "@/data/clinic";
import { SITE } from "@/lib/site";

const KINE_COMPARISON = [
  {
    axis: "Tiempo real con kinesiólogo",
    chain: "1 profesional atiende 3 a 4 pacientes en paralelo",
    ours: "Atención 1 a 1 exclusiva de 55 minutos por sesión",
  },
  {
    axis: "Tipo de tratamiento",
    chain: "Fisioterapia pasiva genérica (TENS / ultratermia)",
    ours: "Evaluación biomecánica + ejercicio terapéutico dosificado",
  },
  {
    axis: "Seguimiento clínico",
    chain: "Sin registro de métricas ni evolución entre sesiones",
    ours: "Ficha electrónica Clinyx Ley 20.584 con hitos medibles",
  },
  {
    axis: "Agendamiento y reembolso",
    chain: "Filas telefónicas y demora en boletas",
    ours: "Reserva online 24/7 + boleta electrónica reembolsable",
  },
] as const;

export default function ClinicHomePage() {
  return (
    <>
      <Navbar ctaLabel="Agendar evaluación" ctaHref="#agendar" />
      <main>
        {/* Hero Full-Bleed Clínico Deportivo */}
        <section className="relative flex min-h-[85svh] flex-col justify-between overflow-hidden border-b border-ghost bg-[#0f2422]">
          <Image
            src="/images/hero-kine.jpg"
            alt="Estudio de kinesiología deportiva y rehabilitación KinePeak con luz natural y equipamiento funcional"
            fill
            priority
            sizes="100vw"
            className="hero-kenburns object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0c1f1d]/90 via-[#0c1f1d]/68 to-[#0c1f1d]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0c1f1d]/85 via-transparent to-[#0c1f1d]/25"
          />

          <div className="shell relative z-10 flex flex-1 flex-col justify-center py-20 sm:py-24">
            <div className="max-w-3xl">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-md border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  Demo Salud · Impulsado por Clinyx
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/80">
                  {CLINIC.specialty} · {SITE.city}
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                Vuelve a entrenar sin dolor con kinesiología deportiva 1 a 1.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
                Dirigida por {CLINIC.doctor}. Evaluación biomecánica real, rehabilitación activa basada en evidencia y
                agenda directa conectada a Clinyx — sin compartir tu hora con otros pacientes.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#lesiones"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0c1f1d] transition-opacity hover:opacity-90"
                >
                  Evaluar mi lesión ahora <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE.whatsappHref(`Hola ${SITE.name}, quiero agendar una evaluación biomecánica en ${SITE.city}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Consultar por WhatsApp →
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-[#0c1f1d]/70 backdrop-blur-md">
            <div className="shell grid grid-cols-2 gap-6 py-5 lg:grid-cols-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">Sesiones 1 a 1 (55 min)</p>
                <p className="mt-0.5 text-xs text-white/70">Kinesiólogo dedicado solo a ti</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Reembolso Isapre / Fonasa</p>
                <p className="mt-0.5 text-xs text-white/70">Boleta electrónica al instante</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Agenda Clinyx 24/7</p>
                <p className="mt-0.5 text-xs text-white/70">Confirmación automática WhatsApp</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Ley 20.584 &amp; 21.719</p>
                <p className="mt-0.5 text-xs text-white/70">Ficha clínica inmutable y segura</p>
              </div>
            </div>
            <div className="flex justify-center pb-3">
              <a
                href="#especialidades"
                className="flex flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white"
              >
                <span>Scroll</span>
                <span className="h-5 w-px bg-white/35" />
              </a>
            </div>
          </div>
        </section>

        {/* Banner deslizante sutil */}
        <KineMarquee />

        {/* Especialidades y Aranceles */}
        <section id="especialidades" className="section-pad bg-bg">
          <div className="shell">
            <SectionHeader
              eyebrow="Programas y aranceles"
              title="Rehabilitación deportiva con valores claros desde la primera sesión"
              description="Sin costos ocultos ni sesiones de relleno. Cada sesión combina evaluación de progreso, terapia manual y entrenamiento terapéutico."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TREATMENTS.map((t) => (
                <Card key={t.id} interactive className="bg-surface">
                  <span className="type-label">{t.category}</span>
                  <h3 className="type-h3 mt-3 text-on-surface">{t.name}</h3>
                  <p className="mt-2 text-sm text-on-surface-variant">{t.summary}</p>
                  <p className="mt-5 font-mono text-xs font-semibold text-primary">
                    {formatClp(t.estimatedFromClp)} · {t.durationMin} min
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contraoferta vs Box genérico de cadena */}
        <section id="contraoferta" className="section-pad border-y border-ghost bg-surface">
          <div className="shell grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Diferencia clínica"
                title="Por qué recuperas más rápido que en un box de cadena"
                description="En centros masivos te conectan a una máquina 20 minutos mientras atienden a 3 personas más. Aquí trabajamos 55 minutos 1 a 1 con criterios objetivos de alta."
              />
              <div className="overflow-hidden rounded-2xl border border-ghost-strong bg-bg">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/rehab-eval.jpg"
                    alt="Kinesiólogo realizando evaluación biomecánica de rodilla 1 a 1 en KinePeak"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-ghost-strong bg-bg lg:col-span-7">
              <div className="grid grid-cols-12 border-b border-ghost-strong bg-surface px-5 py-3.5 text-xs font-medium uppercase tracking-wider text-outline">
                <div className="col-span-4">Criterio</div>
                <div className="col-span-4">Box genérico</div>
                <div className="col-span-4 text-primary">KinePeak 1 a 1</div>
              </div>
              <div className="divide-y divide-ghost">
                {KINE_COMPARISON.map((row) => (
                  <div key={row.axis} className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:gap-4">
                    <div className="text-sm font-medium text-on-surface sm:col-span-4">{row.axis}</div>
                    <div className="flex items-start gap-2 text-xs leading-relaxed text-on-surface-variant sm:col-span-4">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-outline" />
                      <span>{row.chain}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-on-surface sm:col-span-4">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{row.ours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pieza Distintiva: Selector de Lesión */}
        <section id="lesiones" className="section-pad bg-bg">
          <div className="shell">
            <SectionHeader
              eyebrow="Evaluador por zona"
              title="Selecciona tu zona de lesión y conoce tu ruta de recuperación"
              description="Protocolos diferenciados según articulación y deporte para volver a entrenar con seguridad."
            />
            <InjuryZoneSelector />
          </div>
        </section>

        {/* Reserva y Cotizador Clinyx */}
        <section id="agendar" className="section-pad border-y border-ghost bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Reserva & Cotizador Clinyx"
              title="Agenda tu evaluación biomecánica en menos de 2 minutos"
              description="Tus datos ingresan directo a nuestra agenda clínica Clinyx con confirmación y recordatorio automático por WhatsApp."
            />
            <ClinicEstimator />
          </div>
        </section>

        {/* Dirección y Cumplimiento */}
        <section id="ubicacion" className="section-pad bg-bg">
          <div className="shell grid gap-6 md:grid-cols-3">
            <Card className="bg-surface">
              <Stethoscope className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Dirección Clínica</h3>
              <p className="mt-2 text-sm text-on-surface-variant">{CLINIC.doctor} · Especialista en Deporte</p>
            </Card>
            <Card className="bg-surface">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Ubicación</h3>
              <p className="mt-2 text-sm text-on-surface-variant">
                {CLINIC.address}, {SITE.city}
              </p>
            </Card>
            <Card className="bg-surface">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Cumplimiento Legal</h3>
              <p className="mt-2 text-sm text-on-surface-variant">
                Ficha electrónica inmutable Ley 20.584 y consentimiento informado Ley 21.719 sobre Clinyx.
              </p>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
