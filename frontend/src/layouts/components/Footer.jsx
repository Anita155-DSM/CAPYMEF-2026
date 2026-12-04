import { FaEnvelope, FaFacebookF, FaLocationDot, FaPhone, FaXTwitter } from "react-icons/fa6";
import { useLocation, useNavigate } from "react-router-dom";
import { contacto } from "@/features/landing/data/contacto";

const URL_FACEBOOK = "https://www.facebook.com/camara.capymef/";
const URL_X = "https://x.com/capymef";

const enlacesNavegacion = [
  { id: "inicio", nombre: "Inicio" },
  { id: "novedades", nombre: "Novedades" },
  { id: "nosotros", nombre: "Sobre nosotros" },
  { id: "beneficios", nombre: "Beneficios" },
  { id: "informacion", nombre: "Información" },
  { id: "vinculacion", nombre: "Vinculación" },
];

const claseEnlace =
  "text-left text-base text-white/80 transition-colors hover:text-[#67B7E8] cursor-pointer";
const claseRed =
  "grid size-11 place-items-center rounded-full border border-white/15 bg-white/10 text-lg text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#67B7E8]/60 hover:bg-primary";

function Columna({ titulo, children }) {
  return (
    <div>
      <h3 className="text-lg font-bold tracking-tight text-white">{titulo}</h3>
      <div className="mb-6 mt-2.5 h-0.5 w-10 rounded-full bg-[#55b6e8]" />
      {children}
    </div>
  );
}

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  // Desde la Landing baja suave a la sección; desde otra página vuelve a "/" y luego baja.
  const irASeccion = (id) => {
    if (id === "inicio") {
      if (location.pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        navigate("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const bajar = () => {
      const elemento = document.getElementById(id);
      if (elemento) {
        const navOffset = 90;
        const top = elemento.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    };

    if (location.pathname === "/") {
      bajar();
    } else {
      navigate("/");
      setTimeout(bajar, 300);
    }
  };

  return (
    <section
      id="contacto"
      className="w-full bg-linear-to-b from-[#173E63] to-[#122F4D] font-sans text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12 lg:pt-16 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {/* 1. CONTACTO */}
          <Columna titulo="Contacto">
            <ul className="space-y-3.5 text-base text-white/85">
              <li className="flex items-center gap-3.5">
                <FaLocationDot className="w-4 shrink-0 text-[#55b6e8]" />
                <span>{contacto.direccionCorta}</span>
              </li>
              <li className="flex items-center gap-3.5">
                <FaPhone className="w-4 shrink-0 text-[#55b6e8]" />
                <a
                  href={`tel:${contacto.telefono.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-[#67B7E8]"
                >
                  {contacto.telefono}
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <FaEnvelope className="w-4 shrink-0 text-[#55b6e8]" />
                <a
                  href={`mailto:${contacto.correo}`}
                  className="break-all transition-colors hover:text-[#67B7E8]"
                >
                  {contacto.correo}
                </a>
              </li>
            </ul>
          </Columna>

          {/* 2. NAVEGACIÓN (2 columnas x 3 filas para equilibrar altura) */}
          <Columna titulo="Navegación">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5">
              {enlacesNavegacion.map((enlace) => (
                <li key={enlace.id}>
                  <button
                    type="button"
                    onClick={() => irASeccion(enlace.id)}
                    className={claseEnlace}
                  >
                    {enlace.nombre}
                  </button>
                </li>
              ))}
            </ul>
          </Columna>

          {/* 3. REDES SOCIALES */}
          <Columna titulo="Redes Sociales">
            <p className="mb-4 text-sm leading-relaxed text-white/75">
              Seguí nuestras novedades, capacitaciones y actividades institucionales.
            </p>
            <div className="flex gap-3.5">
              <a
                href={URL_FACEBOOK}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook de CAPyMEF"
                className={claseRed}
              >
                <FaFacebookF />
              </a>
              <a
                href={URL_X}
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter) de CAPyMEF"
                className={claseRed}
              >
                <FaXTwitter />
              </a>
            </div>
          </Columna>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/65">
          © {new Date().getFullYear()} CAPyMEF. Todos los derechos reservados.
        </div>
      </div>
    </section>
  );
}
