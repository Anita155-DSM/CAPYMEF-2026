import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useReducedMotion } from "motion/react";
import { aliados } from "../data/aliados";
import ComoAsociarseModal from "./ComoAsociarseModal";
import { MotionReveal } from "./MotionReveal";

function TarjetaAliado({ aliado }) {
  return (
    <a
      href={aliado.href}
      target="_blank"
      rel="noreferrer"
      className={`h-32 w-full rounded-3xl shadow-sm flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:shadow-navy/10 hover:-translate-y-1.5 border group p-6 ${
        aliado.oscuro
          ? "bg-navy-soft border-navy-soft hover:border-primary/50"
          : "bg-white border-gray-100 hover:border-primary/30"
      }`}
    >
      <img
        src={aliado.logo}
        alt={aliado.nombre}
        loading="lazy"
        decoding="async"
        className={`max-h-full max-w-full object-contain transition-all duration-300 group-hover:scale-105 ${
          aliado.oscuro ? "opacity-100" : "opacity-80 group-hover:opacity-100"
        }`}
      />
    </a>
  );
}

export default function VinculacionSection() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);
  const touchInicioX = useRef(null);
  const reduce = useReducedMotion();

  const total = aliados.length;
  const anterior = () => setIndice((i) => (i - 1 + total) % total);
  const siguiente = () => setIndice((i) => (i + 1) % total);

  useEffect(() => {
    if (pausado || reduce) return undefined;
    const id = window.setInterval(() => {
      setIndice((i) => (i + 1) % total);
    }, 3500);
    return () => window.clearInterval(id);
  }, [pausado, reduce, total]);

  const alTocarInicio = (e) => {
    touchInicioX.current = e.touches[0].clientX;
    setPausado(true);
  };

  const alTocarFin = (e) => {
    if (touchInicioX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchInicioX.current;
      if (Math.abs(delta) > 40) {
        if (delta < 0) siguiente();
        else anterior();
      }
      touchInicioX.current = null;
    }
    setPausado(false);
  };

  return (
    <section
      id="vinculacion"
      className="w-full bg-linear-to-r from-surface to-[#E5F1F8] px-6 md:px-24 py-24 font-sans"
    >
      <MotionReveal className="flex flex-col items-center mb-16 text-center max-w-3xl mx-auto">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
          Red institucional
        </span>
        <h2 className="text-3xl md:text-[42px] font-extrabold text-navy-soft tracking-tight leading-tight">
          Vinculación Institucional
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Trabajamos en conjunto con organismos y entidades clave para potenciar el desarrollo de nuestras PyMEs, brindando respaldo y agilizando gestiones.
        </p>
      </MotionReveal>

      <div className="max-w-6xl mx-auto">
        {/* Vista móvil: carrusel suave con flechas, puntos e interacción táctil (sin scrollbar) */}
        <div
          className="md:hidden"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
          onTouchStart={alTocarInicio}
          onTouchEnd={alTocarFin}
        >
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${indice * 100}%)` }}
              >
                {aliados.map((a) => (
                  <div key={a.nombre} className="w-full shrink-0 px-1 py-1">
                    <TarjetaAliado aliado={a} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={anterior}
                aria-label="Entidad anterior"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-primary/20 bg-white text-primary shadow-xs transition-colors hover:bg-primary hover:text-white"
              >
                <FaChevronLeft className="text-xs" />
              </button>

              <div className="flex items-center gap-2">
                {aliados.map((a, i) => (
                  <button
                    key={a.nombre}
                    type="button"
                    onClick={() => setIndice(i)}
                    aria-label={`Ver ${a.nombre}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === indice ? "w-7 bg-primary" : "w-2 bg-primary/30 hover:bg-primary/60"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={siguiente}
                aria-label="Entidad siguiente"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-primary/20 bg-white text-primary shadow-xs transition-colors hover:bg-primary hover:text-white"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>
        </div>

        {/* Vista escritorio: grilla de 3 columnas */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {aliados.map((a, i) => (
            <MotionReveal key={a.nombre} delay={i * 0.08}>
              <TarjetaAliado aliado={a} />
            </MotionReveal>
          ))}
        </div>

        {/* Banner CTA final */}
        <MotionReveal delay={0.15} className="mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-navy via-sidebar to-primary px-8 py-12 sm:px-14 sm:py-14 text-white shadow-xl shadow-navy/20">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#67B7E8]/20 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#9DD5F7] mb-2">
                  Sumate a CAPYMEF
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                  ¿Listo para potenciar tu PyME junto a nuestra red empresaria?
                </h3>
                <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
                  Accedé a capacitaciones, representación gremial, beneficios exclusivos y gestión digital desde un solo lugar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setModalAbierto(true)}
                  className="group cursor-pointer rounded-full bg-white px-7 py-3.5 text-sm font-bold text-navy shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8F4F8] flex items-center gap-2.5"
                >
                  Quiero asociarme
                  <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <Link
                  to="/login"
                  className="rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  Ya soy socio
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>

      {modalAbierto && <ComoAsociarseModal onClose={() => setModalAbierto(false)} />}
    </section>
  );
}
