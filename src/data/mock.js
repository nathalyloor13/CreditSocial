export const DEMO_USER = { email: "demo@credit.social", password: "Demo123!", name: "Cristian Reyes", avatar: "CR" };

export const mockRequests = [
  { id: "RQ-001", owner: "Ana Torres", avatar: "AT", monto: 2500, plazo: 6, destino: "Expandir inventario de mi tienda de ropa",
    descripcion: "Necesito capital para comprar inventario para la temporada navideña. Tengo 3 años en el negocio y ventas comprobables.",
    reputacion: 4.8, ciudad: "Guayaquil", estado: "Activo", creditos: 3, tasa_propuesta: 2.2, garantia: "Inventario comercial" },
  { id: "RQ-002", owner: "Luis Peña", avatar: "LP", monto: 5000, plazo: 12, destino: "Compra de moto para servicio de delivery",
    descripcion: "Trabajo como delivery independiente. Necesito una moto propia para aumentar mis ingresos y dejar de alquilar.",
    reputacion: 4.5, ciudad: "Quito", estado: "En revisión", creditos: 2, tasa_propuesta: 2.5, garantia: "Vehículo" },
  { id: "RQ-003", owner: "María Silva", avatar: "MS", monto: 1500, plazo: 3, destino: "Capital de trabajo para feria artesanal",
    descripcion: "Artesana con 5 años de experiencia. Necesito materiales para producir artículos para feria internacional.",
    reputacion: 4.9, ciudad: "Cuenca", estado: "Activo", creditos: 5, tasa_propuesta: 1.8, garantia: "Sin garantía" },
  { id: "RQ-004", owner: "Roberto Chang", avatar: "RC", monto: 8000, plazo: 18, destino: "Equipamiento para taller mecánico",
    descripcion: "Necesito herramientas profesionales para expandir servicios de mi taller.",
    reputacion: 4.6, ciudad: "Guayaquil", estado: "Activo", creditos: 4, tasa_propuesta: 2.3, garantia: "Equipamiento" },
];

export const mockOffers = [
  { id: "OF-101", lender: "Cooperativa Andina", avatar: "CA", tasa: 1.9, min: 500, max: 10000, plazo: "3-24",
    condiciones: "Pago mensual fijo, sin penalidad por prepago", reputacion: 4.8, prestamos: 156, tipo: "Cooperativa" },
  { id: "OF-102", lender: "Juan Paredes", avatar: "JP", tasa: 2.1, min: 300, max: 5000, plazo: "3-12",
    condiciones: "Flexible en fechas de pago, preferencia emprendedores", reputacion: 4.6, prestamos: 23, tipo: "Prestamista Individual" },
  { id: "OF-103", lender: "Fondo Semilla", avatar: "FS", tasa: 1.5, min: 1000, max: 15000, plazo: "6-36",
    condiciones: "Para negocios establecidos, requiere plan de negocios", reputacion: 4.9, prestamos: 89, tipo: "Fondo de Inversión" },
];

export const mockMessages = [
  { id: 1, from: "Ana Torres", fromAvatar: "AT", text: "Hola, vi tu oferta. ¿Podemos hablar sobre la tasa?", time: "10:30 AM", isMe: false },
  { id: 2, from: "Yo", fromAvatar: "CM", text: "¡Claro! Estoy ofreciendo 2.1% mensual. ¿Qué plazo necesitas?", time: "10:35 AM", isMe: true },
  { id: 3, from: "Ana Torres", fromAvatar: "AT", text: "Me interesa 6 meses. ¿Puedes enviarme más detalles?", time: "10:38 AM", isMe: false },
  { id: 4, from: "Yo", fromAvatar: "CM", text: "Perfecto, te envío la propuesta formal por aquí", time: "10:40 AM", isMe: true },
];

export const mockNotifications = [
  { id: 1, type: "match", text: "Ana Torres está interesada en tu oferta", time: "Hace 5 min", unread: true },
  { id: 2, type: "message", text: "Nuevo mensaje de Luis Peña", time: "Hace 1 hora", unread: true },
  { id: 3, type: "review", text: "María Silva te dejó una reseña ⭐⭐⭐⭐⭐", time: "Hace 3 horas", unread: false },
];
