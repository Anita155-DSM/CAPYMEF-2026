import FlipCard from "@/shared/ui/FlipCard";
import { categoriasSocio } from "../data/categorias";
import { MotionReveal } from "./MotionReveal";

export default function BeneficiosSection() {
  return (
    <section
      id="beneficios"
      className="relative w-full overflow-hidden bg-linear-to-r from-[#E5F1F8] to-surface px-6 md:px-24 py-24 font-sans"
    >
      <div
        className="pointer-events-none absolute -left-28 bottom-10 h-80 w-80 rounded-full bg-teal/10 blur-3xl"
        aria-hidden="true"
      />

      <MotionReveal className="relative z-10 flex flex-col items-start mb-16 max-w-6xl mx-auto">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
          Membresías
        </span>
        <h2 className="text-3xl md:text-[42px] font-extrabold text-navy-soft tracking-tight leading-tight">
          Formas de ser socio
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Conocé las diferentes categorías societarias y elegí la que mejor se adapte al tamaño y objetivos de tu PyME.
        </p>
      </MotionReveal>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 justify-items-center gap-8 lg:gap-10">
        {categoriasSocio.map((c, i) => (
          <MotionReveal key={c.nombre} delay={i * 0.12} className="flex justify-center w-full">
            <FlipCard
              width={352}
              height={400}
              radius={24}
              background="#ffffff"
              color="#132A46"
              shadowColor="#132A46"
              shadowOpacity={0.15}
              ariaLabel={`${c.nombre}. Tocar para ver el detalle`}
              front={
                <div className="h-full flex flex-col items-center text-center p-8 border border-gray-100 rounded-3xl relative overflow-hidden">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary to-teal"
                    aria-hidden="true"
                  />
                  <div className="w-16 h-16 bg-surface-blue rounded-2xl flex items-center justify-center text-teal mb-6 shrink-0 shadow-xs">
                    {c.icono}
                  </div>
                  <h3 className="text-2xl font-extrabold text-navy-soft mb-6">{c.nombre}</h3>
                  <p className="text-gray-500 text-[15px] leading-relaxed grow">{c.resumen}</p>
                  <div className="bg-surface-blue/80 text-teal text-[11px] font-bold uppercase tracking-widest px-4 py-2 rounded-full w-max mt-4">
                    {c.etiqueta}
                  </div>
                  <span className="mt-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                    Tocá para ver más
                  </span>
                </div>
              }
              back={
                <div className="relative h-full flex flex-col items-center justify-center text-center p-6 sm:p-7 border border-primary/20 rounded-3xl bg-linear-to-b from-white to-surface-blue/40 overflow-hidden">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary to-teal"
                    aria-hidden="true"
                  />
                  <p className="text-[#2c4c5e] text-lg sm:text-[19px] font-medium leading-[1.7]">
                    {c.descripcion}
                  </p>
                </div>
              }
            />
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
