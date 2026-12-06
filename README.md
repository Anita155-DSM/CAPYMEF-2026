# CAPYMEF-2026

Sistema de gestión de la **Cámara de Pequeñas y Medianas Empresas de Formosa (CAPYMEF)**: sitio público, registro y padrón de socios, cuotas mensuales con pago por Mercado Pago, eventos, noticias y finanzas.

## Destacados del backend

- **1453 tests en 64 archivos** con Vitest y Supertest, sobre una base SQLite en memoria. Los tests nunca tocan la base real ni envían mails.
- **Webhook de Mercado Pago con firma HMAC-SHA256**, comparada en tiempo constante. Antes de acreditar una cuota se consulta el pago real a Mercado Pago y se verifica que esté aprobado, que sea en pesos, que el monto sea exacto y que corresponda a esa cuota.
- **Archivos privados en Cloudinary**: las constancias del registro y los comprobantes de gastos se suben como privados y solo se abren con una URL firmada que vence en pocos minutos.
- **Login protegido**: bloqueo temporal por intentos fallidos, registrado en la auditoría y avisado a los administradores; rate limiting por IP y por cuenta; tiempo de respuesta parejo, exista o no la cuenta.
- **Protección contra SSRF** al descargar los logos externos de los certificados: solo se aceptan dominios que resuelven a IPs públicas, y el control se hace en la misma resolución de DNS que usa la conexión.
- **Tareas programadas** en hora argentina: generación de cuotas el día 1, recordatorio por mail el día 7 y control diario de mora. Con 3 cuotas vencidas, un socio activo pasa a adherente, y vuelve a activo cuando se pone al día.
- **Cupos seguros ante inscripciones simultáneas**: la inscripción a un evento corre dentro de una transacción que bloquea la fila del evento, así que nunca se supera el cupo.

## Capturas

**Panel de administración**

![Panel de administración](docs/capturas/panel-admin.png)

**Panel del socio**

![Panel del socio](docs/capturas/panel-socio.png)

**Pago de cuota con Mercado Pago**

![Pago de cuota](docs/capturas/pago.png)

**Constancia**

![Constancia](docs/capturas/constancia.png)

### Documentos de ejemplo

PDFs generados por el sistema durante las pruebas, con datos ficticios:

- [Constancia de pago](docs/constancia/constancia-pago-2026-11.pdf), generada por el backend al acreditar una cuota.
- [Certificado de asistencia](docs/constancia/certificado-socio_activo.pdf), emitido a los inscriptos de una capacitación.

## Tecnologías

| Parte | Stack |
|---|---|
| Backend | Node.js, Express 5, Sequelize, PostgreSQL (Neon) |
| Frontend | React 19, Vite, Tailwind CSS 4, React Router 7 |
| Servicios externos | Mercado Pago (pagos), Cloudinary (archivos), SMTP (mails) |
| Tests | Vitest + Supertest (base SQLite en memoria) |

## Requisitos

- Node.js 20.19 o superior (lo exige Vite 8).
- Una base PostgreSQL: Neon o un Postgres local.
- Para probar pagos: una cuenta de prueba de Mercado Pago y [ngrok](https://ngrok.com/), que expone el backend a internet para recibir el webhook.

## Instalación

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Variables de entorno

Los archivos `.env` **nunca se suben al repositorio**: ya están en el `.gitignore`.

### Backend (`backend/.env`)

Copiá `backend/.env.example` como `backend/.env` y completá los valores. Ahí está explicada cada variable. Las principales:

| Grupo | Variables |
|---|---|
| Base de datos | `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_DATABASE`, `DB_PORT`, `DB_SSL` (`true` para Neon) |
| Sesiones | `JWT_SECRET` (32 caracteres o más) |
| Direcciones | `FRONTEND_URL`, `BACKEND_URL` |
| Mercado Pago | `MERCADOPAGO_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `MP_WEBHOOK_MODE`, `PAGO_RETORNO_VIA_BACKEND` |
| Mail | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` |
| Cloudinary | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |
| Registro | `TERMINOS_OBLIGATORIOS` |

Con `NODE_ENV=production`, el servidor no arranca si falta una variable obligatoria. En desarrollo solo muestra avisos.

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:3000/api
VITE_API_URL_UPLOADS=http://localhost:3000/uploads
VITE_MP_PUBLIC_KEY=        # clave pública de Mercado Pago
```

## Ejecución local

En dos terminales:

```bash
cd backend
npm run dev        # http://localhost:3000
```

```bash
cd frontend
npm run dev        # http://localhost:5173
```

Al arrancar, el backend crea las tablas que falten y carga las tarifas iniciales.

## Scripts útiles

| Dónde | Comando | Qué hace |
|---|---|---|
| backend | `npm test` | Corre los tests (nunca tocan la base real ni envían mails) |
| frontend | `npm run build` | Genera la versión de producción en `frontend/dist` |
| frontend | `npm run lint` | Revisa el código con ESLint |

## Estructura

```
backend/
  config/        base de datos, cron, mailer, CORS, verificación del .env
  controllers/   lógica de cada endpoint
  middlewares/   autenticación, roles, validaciones, auditoría
  models/        modelos de Sequelize
  routes/        rutas de la API (/api/...)
  services/      reglas de negocio (cuotas, pagos, notificaciones, Cloudinary)
  tests/         tests con Vitest
frontend/src/
  app/router/    rutas de la aplicación
  features/      módulos por área (area-socio, finanzas, padron, noticias, landing, ...)
  layouts/       layouts y componentes compartidos (sidebar, navbar, footer)
  services/      llamadas a la API
  shared/        UI y utilidades comunes
```

## API

Todas las rutas empiezan con `/api`:

`/auth` · `/admin` · `/noticias` · `/eventos` · `/cuotas` · `/pagos` · `/gastos` · `/tarifas` · `/notificaciones`

## Tareas automáticas (cron)

Se ejecutan en hora argentina:

| Cuándo | Qué hace |
|---|---|
| Día 1, 00:00 | Genera las cuotas del mes (vencen el día 10) |
| Día 7, 09:00 | Recordatorio a quienes todavía no pagaron (notificación y mail) |
| Todos los días, 00:05 | Marca como vencidas las cuotas impagas que ya vencieron |

Los tres procesos se pueden lanzar a mano desde el panel de administración, en Finanzas → Tarifas y período.

## Equipo

El sistema se desarrolló para la Cámara de Pequeñas y Medianas Empresas de Formosa como trabajo final de la Tecnicatura Superior en Desarrollo de Software Multiplataforma (Instituto Politécnico Formosa).

## Cómo lo desarrollé (backend)

El proyecto empezó con el relevamiento: entrevisté a las autoridades de la Cámara y, a partir de sus respuestas, definimos los requisitos y el documento base del sistema. Con eso decidí la arquitectura del backend: API REST con Express, base de datos relacional en PostgreSQL y Sequelize como ORM, autenticación con JWT y control de acceso por roles.

Durante el desarrollo usé Claude como asistente para planificar las tareas, diagnosticar errores y revisar el diseño de seguridad. Parte del código lo escribí a mano a partir de esas propuestas, adaptándolo al proyecto, y otra parte la implementé con Claude Code, de a una tarea por vez. Todo pasó por mi revisión antes de entrar al repo, con tests automáticos y mutation testing para comprobar que cada prueba detectara errores reales. Las decisiones de negocio (categorías, mora, padrón de votantes, pagos) salieron de lo que pidió la Cámara.

| Integrante | Rol |
|---|---|
| [Anahí Pérez](https://github.com/Anita155-DSM) | Backend y base de datos |
| [Eric Fariña](https://github.com/developeric) | Frontend |
| [Kiara Jarzinski](https://github.com/kiarajarzinski) | Frontend |

## Documentación adicional

- [backend/PRUEBAS-DE-SEGURIDAD.md](backend/PRUEBAS-DE-SEGURIDAD.md)
- [backend/docs/dependencias-seguridad.md](backend/docs/dependencias-seguridad.md)
- https://miro.com/app/board/uXjVHRcF_DE=/?share_link_id=684829229218
