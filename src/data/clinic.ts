export const CLINIC = {
  doctor: "Klgo. Matías Fuentes",
  specialty: "Kinesiología Deportiva & Rehabilitación Traumatológica",
  address: "Av. Alemania 420, Piso 2, Valdivia",
  tenantSlug: "kinepeak",
  abonoMontoClp: 15000,
} as const;

export interface TreatmentOption {
  id: string;
  name: string;
  category: string;
  durationMin: number;
  estimatedFromClp: number;
  summary: string;
}

export const TREATMENTS: TreatmentOption[] = [
  {
    id: "evaluacion-biomecanica",
    name: "Evaluación Biomecánica Inicial",
    category: "Diagnóstico",
    durationMin: 45,
    estimatedFromClp: 28000,
    summary: "Valoración funcional 1 a 1, pruebas de fuerza y movilidad, más plan de recuperación por etapas.",
  },
  {
    id: "rehab-postop",
    name: "Rehabilitación Post-Operatoria",
    category: "Traumatología",
    durationMin: 55,
    estimatedFromClp: 34000,
    summary: "Protocolos de ligamento cruzado (LCA), menisco, manguito rotador y estabilización articular.",
  },
  {
    id: "kine-deportiva",
    name: "Kinesiología Deportiva & Tendinopatías",
    category: "Deporte",
    durationMin: 55,
    estimatedFromClp: 32000,
    summary: "Manejo de carga progresiva, terapia manual y retorno seguro a running, pádel, fútbol o ciclismo.",
  },
  {
    id: "pack-retorno",
    name: "Pack 5 Sesiones Retorno Deportivo",
    category: "Programa",
    durationMin: 55,
    estimatedFromClp: 145000,
    summary: "5 sesiones individuales con seguimiento en ficha Clinyx y boleta reembolsable en Isapre / seguros.",
  },
];

export function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}
