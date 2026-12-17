"use client";

import { useState } from "react";
import { Activity, ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";

const ZONES = [
  {
    id: "rodilla",
    label: "Rodilla (LCA / Menisco / Corredor)",
    sessions: "6 a 10 sesiones típicas",
    firstStep: "Evaluación Biomecánica + Test de Fuerza Isométrica",
    protocol: [
      "Control de inflamación y recuperación completa de rango articular",
      "Fortalecimiento progresivo de cuádriceps, isquiotibiales y cadera",
      "Pruebas funcionales objetivas antes de volver a correr o jugar",
    ],
  },
  {
    id: "hombro",
    label: "Hombro (Manguito Rotador / Pádel)",
    sessions: "5 a 8 sesiones típicas",
    firstStep: "Evaluación Escapular + Movilidad Glenohumeral",
    protocol: [
      "Terapia manual dirigida y descarga de musculatura sobrecargada",
      "Control motor escapular y fortalecimiento del manguito rotador",
      "Readaptación al gesto deportivo (saque, press o natación)",
    ],
  },
  {
    id: "columna",
    label: "Columna Lumbar & Cervical",
    sessions: "4 a 6 sesiones típicas",
    firstStep: "Evaluación Postural & Tolerancia a la Carga",
    protocol: [
      "Alivio de dolor agudo sin reposo absoluto innecesario",
      "Estabilización de core profundo y movilidad torácica/cadera",
      "Plan de ejercicios de 12 minutos para evitar recaídas laborales o deportivas",
    ],
  },
  {
    id: "tobillo",
    label: "Tobillo, Pie & Tendón de Aquiles",
    sessions: "4 a 8 sesiones típicas",
    firstStep: "Evaluación de Pisada, Dorsiflexión y Carga Tendínea",
    protocol: [
      "Recuperación acelerada de esguinces y estabilidad propioceptiva",
      "Protocolo excéntrico/isotónico para fascitis plantar y Aquiles",
      "Retorno progresivo a impactos, saltos y cambios de dirección",
    ],
  },
] as const;

export function InjuryZoneSelector() {
  const [selectedId, setSelectedId] = useState<string>(ZONES[0].id);
  const zone = ZONES.find((z) => z.id === selectedId) ?? ZONES[0];

  const waHref = SITE.whatsappHref(
    `Hola KinePeak, tengo molestias en "${zone.label}" y me gustaría agendar la "${zone.firstStep}".`
  );

  return (
    <div className="grid gap-8 rounded-2xl border border-ghost-strong bg-bg p-6 sm:p-8 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5">
        <p className="type-label mb-2">1. Selecciona tu zona de molestia o lesión</p>
        {ZONES.map((z) => {
          const active = z.id === zone.id;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => setSelectedId(z.id)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${
                active
                  ? "border-primary bg-primary font-medium text-on-primary"
                  : "border-ghost-strong bg-surface text-on-surface hover:border-primary"
              }`}
            >
              <span>{z.label}</span>
              <ArrowRight className={`h-4 w-4 shrink-0 ${active ? "opacity-100" : "opacity-40"}`} />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-ghost bg-surface p-6 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
              <Activity className="h-4 w-4" />
              Ruta clínica sugerida
            </span>
            <span className="rounded-md border border-ghost-strong bg-bg px-2.5 py-1 font-mono text-xs text-on-surface">
              {zone.sessions}
            </span>
          </div>

          <h3 className="type-h3 mt-4 text-on-surface">{zone.firstStep}</h3>
          <p className="mt-1.5 text-xs text-on-surface-variant">
            Atención individual de 55 min · Boleta reembolsable en Isapre y seguros complementarios
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-on-surface-variant">
            {zone.protocol.map((step) => (
              <li key={step} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-ghost pt-5">
          <a
            href="#agendar"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            Agendar evaluación en Clinyx <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-ghost-strong bg-bg px-4 text-sm font-medium text-on-surface hover:bg-raised"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
