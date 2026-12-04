import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import NoticiaModal from "@/features/noticias/components/NoticiaModal";
import NoticiaHomeCard from "./NoticiaHomeCard";
import { MotionReveal } from "./MotionReveal";

function Contenido({ cargando, noticias, onSeleccionar }) {
  if (cargando) {
    return (
      <div className="text-center py-20">
        <div className="w-10 h-10 border-4 border-sidebar border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600 font-medium">Buscando las últimas novedades...</p>
      </div>
    );
  }

  if (noticias.length === 0) {
    return (
      <MotionReveal>
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 max-w-3xl mx-auto shadow-sm">
          <p className="text-gray-600 text-lg">Todavía no hay noticias publicadas.</p>
        </div>
      </MotionReveal>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
      {noticias.slice(0, 3).map((n, i) => (
        <MotionReveal key={n.id} delay={i * 0.1} className="flex">
          <NoticiaHomeCard noticia={n} onClick={() => onSeleccionar(n)} />
        </MotionReveal>
      ))}
    </div>
  );
}

export default function NovedadesSection({ noticias, cargando }) {
  const [seleccionada, setSeleccionada] = useState(null);

  return (
    <section id="novedades" className="w-full bg-surface px-6 sm:px-10 md:px-24 pt-24 pb-24 font-sans">
      <MotionReveal className="relative flex flex-col md:flex-row items-start md:items-end justify-between mb-14 max-w-7xl mx-auto gap-6">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
            Actualidad institucional
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-soft tracking-tight font-sans">
            Novedades de la Cámara
          </h2>
        </div>

        <Link
          to="/noticias"
          className="group self-start md:self-auto flex-shrink-0 bg-navy-soft text-white text-sm font-semibold rounded-full px-6 py-3 transition-all duration-300 hover:bg-primary shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2.5"
        >
          Ver todas
          <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </MotionReveal>

      <Contenido cargando={cargando} noticias={noticias} onSeleccionar={setSeleccionada} />

      {seleccionada && <NoticiaModal noticia={seleccionada} onClose={() => setSeleccionada(null)} />}
    </section>
  );
}
