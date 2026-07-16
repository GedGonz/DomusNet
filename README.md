# domusNet

Sistema web para la **gestión de comunidades residenciales**: administración de viviendas y residentes, registro de comprobantes de pago y automatización de cuentas por cobrar (cuotas de administración, seguridad, mantenimiento, etc.).

El proyecto se compone de dos aplicaciones:

- **`domusNet`** — API REST en Spring Boot (Java 17) con arquitectura hexagonal.
- **`domusNet-Front`** — SPA en Angular 20 + TailwindCSS.

---

## Tabla de contenido

- [Arquitectura](#arquitectura)
- [Stack tecnológico](#stack-tecnológico)
- [Módulos funcionales](#módulos-funcionales)
- [Capturas de pantalla](#capturas-de-pantalla)
- [Cómo ejecutar](#cómo-ejecutar)
- [Estructura del repositorio](#estructura-del-repositorio)

---

## Arquitectura

El backend sigue una **arquitectura hexagonal (puertos y adaptadores)** organizada en capas:

| Capa | Responsabilidad |
|------|-----------------|
| `web` | Controladores REST, seguridad (JWT), CORS y utilidades de respuesta |
| `application` | Casos de uso / orquestación entre dominio e infraestructura |
| `domain` | DTOs, mappers (MapStruct), servicios, contratos de repositorio y cron |
| `infrastructure` | Entidades JPA, adaptadores y repositorios Spring Data |

La autenticación se realiza mediante **JWT**; todas las APIs de negocio requieren usuario autenticado (`@PreAuthorize("isAuthenticated()")`). El almacenamiento de archivos adjuntos (comprobantes) se apoya en **Cloudinary**.

---

## Stack tecnológico

**Backend**
- Java 17 · Spring Boot (Web, Data JPA, Security, Validation)
- PostgreSQL
- MapStruct (mapeo DTO ↔ entidad)
- Auth0 `java-jwt` (tokens JWT)
- Cloudinary (adjuntos de comprobantes)
- Gradle

**Frontend**
- Angular 20 (standalone components, guards, routing)
- TailwindCSS 4
- ApexCharts / amCharts (gráficos)
- FullCalendar, Swiper, ngx-datatable

---

## Módulos funcionales

- **Residencias** — conjuntos/edificios administrados.
- **Tipos de vivienda** — categorías con porcentaje de descuento aplicable.
- **Viviendas** — unidades habitacionales y sus residentes.
- **Personas** — propietarios/residentes.
- **Parámetros** — conceptos monetarios recurrentes (administración, seguridad, limpieza, etc.).
- **Comprobantes** — registro de pagos con distribución automática (`process_voucher`) y manejo de saldo a favor (`balance_favor`).
- **Cuentas por cobrar** — deudas por vivienda con estados (Pagado / Parcial / Pendiente / Vencido) y **generación mensual automática** vía cron (`0 0 0 1 * ?`, primer día de cada mes).

---

## Capturas de pantalla

### Inicio de sesión
Autenticación mediante JWT con la identidad de marca de domusNet.

![Inicio de sesión](screenshots/01-login-page.png)

### Panel de parámetros
Listado de conceptos monetarios del sistema (administración, seguridad, limpieza, fondo de reserva, etc.) con navegación lateral por módulos.

![Panel de parámetros](screenshots/02-dashboard-after-login.png)

### Tipos de vivienda
Gestión de categorías de vivienda con su porcentaje de descuento y estado.

![Tipos de vivienda](screenshots/13-type-homes-complete.png)

### Comprobantes
Listado de comprobantes de pago con referencia, concepto, monto, vivienda, tipo y período.

![Listado de comprobantes](screenshots/06-vouchers-page.png)

### Nuevo comprobante
Formulario de registro con información básica, fechas de período, vivienda asociada y adjunto opcional del comprobante.

![Nuevo comprobante](screenshots/07-new-voucher-form.png)

### Nueva cuenta por cobrar
Formulario con cálculo automático de saldo pendiente (total − pagado) y resumen dinámico de la cuenta.

![Nueva cuenta por cobrar](screenshots/05-form-filled-complete.png)

### Cuentas por cobrar generadas
Resultado de la generación mensual automática: una cuenta por cada parámetro activo, por vivienda, con su estado de pago.

![Cuentas por cobrar generadas](screenshots/10-accounts-generated-success.png)

---

## Cómo ejecutar

### Requisitos
- Java 17+
- Node.js 20+ y npm
- PostgreSQL

### Backend (`domusNet`)

Copia `domusNet/.env.example` a `domusNet/.env` y completa los valores reales. Las variables disponibles son:

```dotenv
# Base de datos
DB_URL=jdbc:postgresql://localhost:5432/domus
DB_USERNAME=postgres
DB_PASSWORD=change-me

# Cloudinary
CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
CLOUDINARY_FOLDER=vouchers

# JWT
SECURITY_JWT_SECRET=<secret-aleatorio-largo>
SECURITY_JWT_USER_GENERATOR=AUTH0JWT-BACKEND
```

> El `.env` está en `.gitignore` y no debe versionarse. Las credenciales de BD usan valores por defecto en `application.properties` (`${DB_PASSWORD:postgres}`), por lo que puedes sobrescribirlas vía `.env` sin tocar el código.

Luego arranca:

```bash
cd domusNet
./gradlew bootRun
```

La API queda disponible en `http://localhost:8080/api`.

### Frontend (`domusNet-Front`)

```bash
cd domusNet-Front
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200`.

---

## Estructura del repositorio

```
domus/
├── domusNet/            # Backend Spring Boot (API REST, JWT, JPA)
├── domusNet-Front/      # Frontend Angular + TailwindCSS
├── screenshots/         # Capturas de la aplicación
├── docs/                # Documentación interna de desarrollo
├── seed_master_data.sql # Datos maestros de ejemplo
└── README.md
```

---

## Nota sobre el uso de inteligencia artificial

Durante el desarrollo de este proyecto se utilizaron herramientas de inteligencia artificial como **apoyo** para agilizar la construcción: generación de código repetitivo, revisión, refactorizaciones puntuales y documentación.
