import { useEffect, useState } from "react";
import Footer from "@/layouts/components/Footer";
import NavbarPublico from "@/layouts/components/NavbarPublico";
import NoticiaModal from "@/features/noticias/components/NoticiaModal";
import NoticiaHomeCard from "@/features/landing/components/NoticiaHomeCard";
import { obtenerNoticiasPublicas } from "../../services/noticiasService";

const NOTICIAS_POR_PAGINA = 6;

export default function NoticiasPublicas() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [noticiaSeleccionada, setNoticiaSeleccionada] = useState(null);
  const [paginaActual, setPaginaActual] = useState(1);

  const totalPaginas = Math.max(1, Math.ceil(noticias.length / NOTICIAS_POR_PAGINA));
  // Página derivada: si la lista se achica, nunca nos pasamos del total (sin efecto extra).
  const pagina = Math.min(paginaActual, totalPaginas);
  const noticiasVisibles = noticias.slice(
    (pagina - 1) * NOTICIAS_POR_PAGINA,
    pagina * NOTICIAS_POR_PAGINA
  );

  useEffect(() => {
    const cargarNoticias = async () => {
      try {
        const result = await obtenerNoticiasPublicas();
        if (result.exito) {
          setNoticias(Array.isArray(result.data) ? result.data : []);
          setPaginaActual(1);
        }
      } catch (error) {
        console.error("Error cargando la vista de noticias:", error);
      } finally {
        setCargando(false);
      }
    };

    cargarNoticias();
  }, []);

  // Animaciones de scroll
  useEffect(() => {
    if (cargando) return undefined;

    const elementos = document.querySelectorAll(".noticia-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elementos.forEach((elemento) => observer.observe(elemento));

    return () => observer.disconnect();
  }, [cargando, noticias, pagina]);

  if (cargando) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-surface">
        <div className="w-12 h-12 border-4 border-[#1b4f7a] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <header>
        <NavbarPublico />
      </header>

      <main className="bg-surface min-h-screen pt-28 pb-16 px-6 sm:px-10 md:px-24 font-sans animacion-modal">
        <div className="max-w-7xl mx-auto">

          {/* HEADER DE LA SECCIÓN DE NOTICIAS */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 noticia-reveal">
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-[2px] bg-[#1E8C93]"></div>
                <span className="text-[#1E8C93] font-bold tracking-widest text-xs uppercase">
                  Publicaciones
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#153448] tracking-tight font-sans">
                Todas las noticias
              </h1>
            </div>
          </div>

          {/* LISTADO DE TARJETAS (Idéntico a las del Home) */}
          {noticias.length === 0 ? (
            <div className="text-center text-gray-500 py-20 bg-white rounded-2xl shadow-sm border border-gray-200 noticia-reveal max-w-3xl mx-auto">
              <p className="text-lg">Todavía no hay noticias publicadas.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {noticiasVisibles.map((noticia, index) => (
                <div
                  key={noticia.id}
                  className={`noticia-reveal noticia-reveal-delay-${(index % 3) + 1} flex`}
                >
                  <NoticiaHomeCard
                    noticia={noticia}
                    onClick={() => setNoticiaSeleccionada(noticia)}
                  />
                </div>
              ))}
            </div>
          )}

          {noticias.length > 0 && (
            <nav className="mt-12 flex items-center justify-center gap-3" aria-label="Paginación de noticias">
              <button
                type="button"
                onClick={() => setPaginaActual(Math.max(1, pagina - 1))}
                disabled={pagina === 1}
                className="rounded-lg bg-surface px-4 py-2 text-sm font-bold text-[#1b4f7a] transition-colors hover:bg-[#1b4f7a] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface disabled:hover:text-[#1b4f7a]"
              >
                Anterior
              </button>
              <span className="rounded-lg bg-surface px-4 py-2 text-sm font-bold text-[#1b4f7a]">
                Página {pagina} de {totalPaginas}
              </span>
              <button
                type="button"
                onClick={() => setPaginaActual(Math.min(totalPaginas, pagina + 1))}
                disabled={pagina === totalPaginas}
                className="rounded-lg bg-surface px-4 py-2 text-sm font-bold text-[#1b4f7a] transition-colors hover:bg-[#1b4f7a] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface disabled:hover:text-[#1b4f7a]"
              >
                Siguiente
              </button>
            </nav>
          )}

        </div>
      </main>

      {/* RENDERIZAMOS EL MODAL */}
      {noticiaSeleccionada && (
        <NoticiaModal
          noticia={noticiaSeleccionada}
          onClose={() => setNoticiaSeleccionada(null)}
        />
      )}

      <Footer />
    </>
  );
}
