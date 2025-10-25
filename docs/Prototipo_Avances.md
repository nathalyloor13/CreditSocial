# Avances del Prototipo — Plataforma Crédito Social

Resumen del estado del prototipo UI

- Interfaz desarrollada con React + Vite.
- Páginas principales implementadas en `src/pages/`.
- Componentes reutilizables en `src/components/`.
- Datos de ejemplo en `src/data/mock.js`.

Pantallas y funcionalidades (estado):

- Home: Navegación y exploración de solicitudes — Implementado.
- Publicar solicitud: Formulario UI — Implementado (no persiste).
- Panel otorgante: Métricas y tabla de solicitudes — Implementado.
- Detalle de solicitud: Layout presente — Implementado.
- Login: UI presente (mock) — Implementado.
- Mensajes: UI con mensajes mock — Implementado.

Integraciones pendientes

- Backend/API para autenticación y persistencia.
- Servicios de pago / verificación de garantías.
- Notificaciones push.

Pruebas realizadas

- Navegación entre páginas.
- Renderizado de datos mock.

Pasos para replicar el prototipo localmente

1. npm install
2. npm run dev
3. Abrir http://localhost:5173

Siguientes tareas recomendadas

- Añadir rutas protegidas y flujo de login real.
- Implementar endpoints mínimos y conectar con mocks.
- Añadir pruebas unitarias para componentes críticos.

## Supuestos de equipo y presentación

- Equipo de desarrollo estimado: 10 personas (detalles y roles sugeridos en la documentación principal).
- Grupo de trabajo responsable de la entrega: 2 personas (encargados de demo, documentación y coordinación).

## Soporte para 1000 usuarios simultáneos (nota)

- El prototipo actual es UI-only y no tiene backend centralizado; el soporte para 1000 usuarios simultáneos requiere:
  - Backend escalable con balanceo de carga y réplicas.
  - Base de datos gestionada con réplicas y cache (Redis).
  - CDN para assets estáticos y optimización del frontend.
  - Pruebas de carga (JMeter, k6) para validar la configuración.

- Para la entrega de la prueba, se documenta la estrategia de escalado y el equipo necesario. Si deseas, puedo generar un plan de tareas por rol y duración estimada por sprint.

---

Generado automáticamente. Puedo expandir cada sección con capturas de pantalla o una guía de usuario si lo quieres.
