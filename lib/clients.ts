// Clientes que se muestran en cada sistema. Para sumar uno: subí su logo a
// public/clientes/ y agregá una línea acá. Sin `href`, el logo se muestra sin enlace.
import type { ProductId } from "@/lib/site"

export type Client = {
  name: string
  logo: string
  /** Tienda, web o Instagram del cliente. */
  href?: string
  /** En qué sistemas se muestra. */
  systems: ProductId[]
}

export const CLIENTS: Client[] = [
  { name: "Casa Martínez", logo: "/clientes/casa-martinez.webp", href: "https://www.casamartinezrivadavia.com.ar", systems: ["link", "tx"] },
  { name: "LK Distribuciones Eléctricas", logo: "/clientes/lk-distribuciones.webp", href: "https://lkdistribuciones.online/lk-distribuciones", systems: ["link", "bot"] },
  { name: "Electropaz", logo: "/clientes/electropaz.webp", href: "https://distribuidora.link.driza.dev/distribuidora", systems: ["link"] },
  { name: "Farmacia Cruz Verde", logo: "/clientes/cruz-verde.webp", systems: ["tx"] },
  { name: "Shell 2 Drugstore", logo: "/clientes/shell-2-drugstore.webp", href: "https://shell2.link.driza.dev/shell2", systems: ["link"] },
  { name: "El Biguá", logo: "/clientes/el-bigua.webp", systems: ["camp"] },
]

/** Título de la sección, por sistema. */
export const CLIENTS_TITLE: Partial<Record<ProductId, string>> = {
  link: "Visitá las tiendas de nuestros clientes",
}
