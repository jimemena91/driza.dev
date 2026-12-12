// Datos editables del sitio. Cambiá acá el contacto, las redes y el detalle de cada producto.
export const SITE = {
  // Dirección principal del sitio (la que ve Google). Hoy driza.dev redirige a www.
  url: "https://www.driza.dev",
  /** Código de verificación de Google Search Console (la parte de content="..." de la etiqueta meta). Vacío: no se agrega. */
  googleVerification: "",
  email: "drizadev@gmail.com",
  /** Dirección del formulario (Formspree: https://formspree.io/f/xxxxxxxx). Vacía: el formulario abre WhatsApp o el correo, como antes. */
  formEndpoint: "",
  whatsapp: "5492634280009", // formato internacional, sin + ni espacios
  location: "Argentina",
  since: 2024, // año que aparece en el logo y en el pie
  // Solo se muestran las redes que tengan link.
  socials: {
    github: "https://github.com/jimemena91",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
}

export type ProductId = "link" | "tx" | "camp" | "bot" | "points" | "locus"

export type Product = {
  id: ProductId
  name: string
  title: string
  short: string
  description: string
  features: string[]
  stack?: string
  status: "En producción" | "En desarrollo"
  color: string // color de neón del producto
  href?: string
}

export const PRODUCTS: Product[] = [
  {
    id: "link",
    name: "DrizaLink",
    title: "Ventas online y punto de venta",
    short: "Checkout por WhatsApp y gestión comercial.",
    description:
      "Panel de gestión con punto de venta y tienda online propia para cada comercio. El cliente arma su pedido y lo cierra por WhatsApp.",
    features: [
      "Tienda pública con tu marca y temas de color",
      "Catálogo, categorías, clientes y pedidos",
      "Checkout directo a WhatsApp",
      "Varias tiendas desde un solo panel",
    ],
    stack: "Next.js · TypeScript · MySQL",
    status: "En producción",
    color: "#ff8a1f",
  },
  {
    id: "tx",
    name: "DrizaTx",
    title: "Turnos y colas de atención",
    short: "Ordena la atención al público sin fricción.",
    description:
      "Sistema de gestión de colas para lugares con mucha atención al público: emisión de turnos, puestos de atención y pantallas.",
    features: [
      "Terminal de autoservicio para sacar turno",
      "Panel de operador, supervisor y administrador",
      "Prioridades por servicio y cartelería digital",
      "Reportes de tiempos de espera y atención",
    ],
    stack: "NestJS · Next.js · MySQL",
    status: "En producción",
    color: "#a64dff",
    href: "https://github.com/jimemena91/drizatx_stack",
  },
  {
    id: "camp",
    name: "DrizaCamp",
    title: "Gestión de campings y clubes náuticos",
    short: "Ingresos, guardería, restaurante, cantina y caja.",
    description:
      "Ingresos, clientes y embarcaciones, guardería náutica, restaurante con app de mozos, cantina y cierre de caja, con reportes en el dashboard.",
    features: [
      "Ingresos, clientes, embarcaciones y guardería",
      "Restaurante con app de mozos y pantalla de cocina",
      "Cantina con stock y código de barras",
      "Cierre de caja con PIN, dashboard e informes en PDF",
    ],
    stack: "React · Node.js · MySQL",
    status: "En producción",
    color: "#2fd67b",
  },
  {
    id: "bot",
    name: "Dribot",
    title: "Bandeja de WhatsApp con respuestas automáticas",
    short: "Automatiza consultas y acompaña ventas.",
    description:
      "Bandeja unificada de conversaciones con contactos, respuestas rápidas y automatizaciones, pensada para negocios locales.",
    features: [
      "Todas las conversaciones en un solo lugar",
      "Respuestas por palabras clave y horarios",
      "Contactos con etiquetas e historial",
      "Integrado con el e-commerce del ecosistema",
    ],
    stack: "Next.js · TypeScript",
    status: "En desarrollo",
    color: "#1fc8ee",
  },
  {
    id: "points",
    name: "DrizaPoints",
    title: "Programa de puntos para fidelizar clientes",
    short: "Premia compras y fortalece la recompra.",
    description:
      "Plataforma de fidelización independiente del sistema de ventas: acreditaciones, canjes, recompensas y saldos de clientes.",
    features: [
      "Carga de tickets por QR fiscal u OCR",
      "Puntos con multiplicadores por medio de pago",
      "Detección de comprobantes duplicados",
      "Se integra con el sistema de ventas del comercio",
    ],
    stack: "NestJS · Prisma · PostgreSQL",
    status: "En desarrollo",
    color: "#ff3d5e",
  },
  {
    id: "locus",
    name: "Locus",
    title: "Reservas de turnos para canchas y espacios",
    short: "Calendario, cobros y cantina de tu complejo en un solo lugar.",
    description:
      "Sistema de reservas para complejos deportivos y cualquier espacio que se reserve por turno: calendario único, reservas desde el celular del jugador, señas y cobros, cantina y torneos.",
    features: [
      "Calendario único: nadie puede reservar un turno ya tomado",
      "Los jugadores reservan solos desde el celular",
      "Señas, cobros y cierre de caja sin planillas",
      "Cantina, cuentas corrientes y torneos en el mismo sistema",
    ],
    status: "En desarrollo",
    color: "#22e3cf",
  },
]

/** Link de WhatsApp con un mensaje ya escrito. */
export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}
