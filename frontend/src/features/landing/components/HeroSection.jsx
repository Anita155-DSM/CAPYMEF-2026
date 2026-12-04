import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FaArrowRight, FaChevronDown } from "react-icons/fa6";
import { slidesHero, INTERVALO_HERO_MS } from "../data/hero";
import ComoAsociarseModal from "./ComoAsociarseModal";

const PILARES_HERO = [
  { dato: "+80 años", texto: "Trayectoria en Formosa" },
  { dato: "+100", texto: "PyMEs asociadas" },
  { dato: "CAME", texto: "Vicepresidencia Región NEA" },
];

export default function HeroSection() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [activa, setActiva] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiva((prev) => (prev + 1) % slidesHero.length);
    }, INTERVALO_HERO_MS);
    return () => window.clearInterval(id);
  }, [activa]);

  const irABeneficios = () => {
    const el = document.getElementById("beneficios");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const irANovedades = () => {
    const el = document.getElementById("novedades");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const animacionEntrada = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section id="inicio" className="w-full font-sans">
      <div className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-navy">
        {/* Slides con transición suave y efecto Ken Burns */}
        {slidesHero.map((slide, i) => {
          const esActiva = i === activa;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 bg-cover bg-no-repeat transition-opacity duration-1000 ease-in-out ${
                esActiva ? "opacity-100 z-0 hero-slide-active" : "opacity-0 -z-10"
              }`}
              style={{ backgroundImage: `url("${slide.src}")`, backgroundPosition: slide.posicion }}
            />
          );
        })}

        {/* Capas de degradado direccional para mayor profundidad y contraste */}
        <div
          className="absolute inset-0 z-0 bg-linear-to-r from-[#0B1E33]/88 via-[#132A46]/62 to-[#132A46]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-0 bg-linear-to-t from-[#0B1E33]/75 via-transparent to-[#0B1E33]/35"
          aria-hidden="true"
        />

        {/* Halo decorativo sutil */}
        <div
          className="pointer-events-none absolute -left-24 top-1/4 z-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        />

        {/* Degradado inferior para fundir con Novedades */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-linear-to-b from-transparent to-surface sm:h-12"
          aria-hidden="true"
        />

        {/* Contenido principal */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-28 pb-24 flex flex-col items-start">
          <motion.div
            {...animacionEntrada(0.05)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md mb-6 shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#67B7E8] animate-pulse" />
            <span className="text-white/95 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
              Impulsando el desarrollo comercial
            </span>
          </motion.div>

          <motion.h1
            {...animacionEntrada(0.15)}
            className="text-4xl sm:text-5xl md:text-[62px] lg:text-[68px] text-white font-extrabold tracking-tight leading-[1.08] max-w-4xl drop-shadow-lg"
          >
            Cámara de Pequeñas <br className="hidden sm:block" />
            y Medianas Empresas <br className="hidden sm:block" />
            de{" "}
            <span className="bg-linear-to-r from-[#7CC8F8] via-[#B4E0FC] to-white bg-clip-text text-transparent">
              Formosa
            </span>
          </motion.h1>

          <motion.div
            {...animacionEntrada(0.25)}
            className="mt-7 border-l-4 border-[#67B7E8] pl-5"
          >
            <p className="text-base sm:text-lg md:text-xl text-white/90 font-medium max-w-2xl leading-relaxed drop-shadow-md">
              Sumate a CAPYMEF. Accedé a beneficios exclusivos, capacitaciones
              y herramientas digitales para hacer crecer tu negocio.
            </p>
          </motion.div>

          <motion.div
            {...animacionEntrada(0.35)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => setModalAbierto(true)}
              className="group cursor-pointer bg-primary hover:bg-primary-dark text-white text-[15px] sm:text-[17px] font-bold py-3.5 px-8 rounded-full transition-all duration-300 flex items-center gap-3 shadow-xl shadow-primary/30 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-primary/40"
            >
              Quiero asociarme
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={irABeneficios}
              className="cursor-pointer rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white text-[15px] sm:text-[16px] font-semibold py-3.5 px-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
            >
              Conocé los beneficios
            </button>
          </motion.div>

          {/* Franja glassmorphism de pilares institucionales */}
          <motion.div
            {...animacionEntrada(0.48)}
            className="mt-10 sm:mt-12 grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-2xl"
          >
            {PILARES_HERO.map((pilar) => (
              <div
                key={pilar.dato}
                className="rounded-xl sm:rounded-2xl border border-white/15 bg-white/10 px-2.5 py-2.5 sm:px-4 sm:py-3 backdrop-blur-md transition-colors duration-300 hover:bg-white/15"
              >
                <p className="text-sm sm:text-xl font-extrabold text-white leading-tight">{pilar.dato}</p>
                <p className="text-[10px] sm:text-xs text-white/80 font-medium mt-0.5 leading-snug">{pilar.texto}</p>
              </div>
            ))}
          </motion.div>

          {modalAbierto && <ComoAsociarseModal onClose={() => setModalAbierto(false)} />}
        </div>

        {/* Indicadores interactivos del carrusel */}
        <div className="absolute bottom-8 right-6 sm:right-12 z-20 flex items-center gap-2">
          {slidesHero.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiva(i)}
              aria-label={`Ver imagen ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === activa ? "w-8 bg-[#67B7E8]" : "w-2 bg-white/45 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        {/* Indicador animado para scrollear */}
        <button
          type="button"
          onClick={irANovedades}
          aria-label="Desplazar hacia novedades"
          className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1 text-white/75 hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Explorar</span>
          <FaChevronDown className="text-xs animate-bounce" />
        </button>
      </div>
    </section>
  );
}
