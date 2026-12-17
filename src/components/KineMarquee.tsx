const ITEMS = [
  { name: "ATENCIÓN 1 A 1", sub: "55 MINUTOS REALES" },
  { name: "AGENDA CLINYX", sub: "SIN ESPERAS · RECORDATORIO 24H" },
  { name: "REEMBOLSO ISAPRE", sub: "BOLETA ELECTRÓNICA + FONASA" },
  { name: "LEY 20.584", sub: "FICHA CLÍNICA INMUTABLE" },
  { name: "BIOMECÁNICA", sub: "EVALUACIÓN FUNCIONAL MEDIDA" },
  { name: "RETORNO DEPORTIVO", sub: "RUNNING · PÁDEL · FÚTBOL" },
] as const;

export function KineMarquee() {
  return (
    <section
      aria-label="Estándares clínicos de KinePeak"
      className="border-b border-ghost bg-surface py-9 text-on-surface"
    >
      <div className="shell text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-outline">
          Kinesiología deportiva con respaldo clínico Clinyx
        </p>
      </div>

      <div
        className="relative mt-6 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="marquee-track items-center gap-14 px-7">
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="flex shrink-0 flex-col items-center">
              <span className="font-display text-lg font-semibold tracking-[0.12em] text-on-surface/80">
                {item.name}
              </span>
              <span className="mt-0.5 text-[10px] tracking-[0.16em] text-outline">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="shell mt-6 text-center">
        <p className="text-[11px] tracking-[0.18em] text-outline">
          RODILLA · HOMBRO · COLUMNA LUMBAR · TOBILLO · POST-OPERATORIO LCA · TENDINOPATÍAS
        </p>
      </div>
    </section>
  );
}
