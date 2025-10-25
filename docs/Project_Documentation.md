# Documentación del Proyecto — Plataforma Crédito Social

Resumen breve

Plataforma web y móvil (prototipo UI) para facilitar el otorgamiento de créditos entre usuarios: solicitantes y otorgantes. El repositorio contiene una SPA React (Vite) con componentes y datos ficticios (sin base de datos). Este documento simula la documentación de un proyecto real hasta la puesta en funcionamiento de un prototipo.

Alcance

- Entregables: Documentación del proyecto, Avances del prototipo (UI sin DB funcionando localmente).
- No se contempla la formación de una empresa.
- Equipo asumido: 10 personas de desarrollo.
- Carga objetivo: Soportar 1000 usuarios simultáneos en la especificación de arquitectura.
- Grupo de trabajo mínimo en el dominio funcional: 2 roles principales — solicitante y otorgante.

Arquitectura (alto nivel)

- Frontend: React 19 + Vite, TailwindCSS (configuración presente), componentes en `src/components` y páginas en `src/pages`.
- Backend: No implementado en el prototipo (mock data en `src/data/mock.js`). El diseño asume una API REST o GraphQL en producción.
- Almacenamiento: En prototipo, datos en memoria (mock). Producción: base de datos relacional o NoSQL (p. ej. PostgreSQL o MongoDB) según requisitos.
- Infraestructura (visión para 1000 usuarios simultáneos):
  - Balanceador de carga (NGINX/ALB)
  - 2-3 instancias de la aplicación (containers) detrás del balanceador
  - CDN para activos estáticos
  - Base de datos gestionada con réplica de lectura si es necesario

Requisitos hardware/software/comunicaciones/equipo

- Hardware (producción sugerida):
  - Servidores de aplicación (nodo/docker) — 2-4 vCPU, 4-8 GB RAM por instancia (scalable)
  - Base de datos dedicada (4 vCPU, 8-16 GB RAM)
  - Storage para backups
  - Firewall / WAF

- Software:
  - Node.js (v18+), Vite, React, Tailwind
  - Contenerización con Docker
  - CI/CD (GitHub Actions o similar)

- Comunicaciones:
  - HTTPS obligatorio (Let's Encrypt o certs gestionados)
  - API pública autenticada (JWT/OAuth2)

- Recurso humano (roles y estimación para equipo de 10):
  - 1 Product Owner / Analista funcional
  - 1 Project Manager / Scrum Master
  - 4 Desarrolladores frontend
  - 2 Desarrolladores backend / integraciones
  - 1 DevOps / Infra
  - 1 QA / Tester

- Equipos y herramientas:
  - Workstations para desarrollo, repositorio Git, entorno de CI/CD, entorno de staging y producción.

Seguridad & privacidad

- Autenticación recomendada: JWT con refresh tokens.
- En producción: cifrado en reposo y tránsito, almacenamiento seguro de credenciales, control de acceso a API.
- Políticas de privacidad y tratamiento de datos personales a definir (cumplir normativas locales).

Prototipo: estado actual (prueba sin DB)

- Frontend: SPA React con páginas y componentes listos.
- Datos: `src/data/mock.js` contiene usuarios, solicitudes, ofertas y mensajes ficticios.
- Funcionalidad: UI para publicar solicitud (`src/pages/PublicarSolicitud.jsx`), panel de otorgante (`src/pages/PanelOtorgante.jsx`), listado de solicitudes, chat mock, etc.
- Persistencia: no hay persistencia—las acciones en la UI no guardan en una base de datos.

Evidencias en el repositorio

- `src/data/mock.js` — datos de ejemplo para el prototipo.
- `src/pages/PublicarSolicitud.jsx` — formulario UI para publicar solicitudes.
- `src/pages/PanelOtorgante.jsx` — panel con métricas y tabla de solicitudes.

Cómo ejecutar el prototipo (Windows PowerShell)

1) Instalar dependencias:

```powershell
# desde la raíz del proyecto
npm install
```

2) Ejecutar en modo desarrollo:

```powershell
npm run dev
```

3) Abrir el navegador en la URL que Vite muestre (por defecto http://localhost:5173).

Criterios de aceptación del prototipo

- La UI debe permitir navegar entre roles de solicitante y otorgante.
- Componentes principales visibles y usables (formularios, tablas, vistas de detalle).
- No se requiere almacenamiento persistente; la interacción con datos de ejemplo es suficiente.

Limitaciones y supuestos

- No hay backend implementado; todas las acciones están basadas en mocks.
- Se asume que el equipo de 10 personas colabora con control de versiones y CI/CD.
- Se propone PostgreSQL o MongoDB para la fase de producción.

## Supuestos de personal y dimensionamiento

- Equipo de desarrollo previsto: 10 personas.
  - Roles sugeridos (ejemplo): 1 Scrum Master / Project Manager, 2 Frontend, 2 Backend, 1 DevOps, 1 QA/Testing, 1 UX/UI, 1 Mobile (si aplica), 1 Data/Analítica.
  - Tiempo estimado de desarrollo (MVP funcional UI-only): 6–10 semanas con 10 desarrolladores en paralelo, considerando sprints de 2 semanas.

- Grupo de trabajo (presentación/entrega): 2 personas.
  - Este grupo estará a cargo de coordinar entregables, documentación, demo y comunicación con el evaluador.

- Capacidad y escalabilidad (requisito: soportar al menos 1000 usuarios simultáneos en la fase de despliegue):
  - Arquitectura propuesta para escalar: balanceador de carga (NGINX/Cloud LB) + múltiples réplicas del frontend (CDN para assets) y del backend (contenedores o funciones), base de datos gestionada con réplicas y caching (Redis) para reducir latencia.
  - Recursos estimados iniciales (nube pública): 2–4 instancias de aplicación pequeñas/medianas (por ejemplo, t3.small / B1) detrás de un balanceador, 1 instancia de Redis, DB gestionada (db.t3.micro a start), y CDN. Ajustar según pruebas de carga.
  - Observabilidad: métricas (Prometheus/Grafana), logging centralizado y alertas para detectar picos.

Notas:
- En el prototipo entregado (UI-only) la implementación es local y usa `localStorage` para persistencia de ejemplo; para cumplir el requisito de 1000 usuarios simultáneos en producción se requiere backend, DB y configuración de infraestructura adecuada.
- El documento incluye estimaciones y un plan de roles; se recomienda formalizar un plan de trabajo y un calendario si se pretende ejecutar la versión productiva con esa carga.

Siguientes pasos recomendados (priorizados)

1. Implementar API REST mínima para autenticación y CRUD de solicitudes.
2. Añadir persistencia con base de datos gestionada y migraciones.
3. Configurar CI/CD y despliegue a un entorno de staging.
4. Pruebas de carga (1000 usuarios simultáneos) y ajuste de la arquitectura.

Documentos relacionados y entregables producidos junto a este repo:
- `docs/Prototipo_Avances.md` (resumen de pantallas y estado del prototipo)

---

Documento generado automáticamente a partir del estado actual del repositorio. Si quieres, puedo generar un diagrama de arquitectura en texto o preparar un paquete ZIP con la documentación lista para entregar.
