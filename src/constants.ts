import type { ImageMetadata } from "astro";

import bioDigestion from "@/assets/images/bio-digestion.webp";
import calendarApp from "@/assets/images/calendar-app.webp";
import esther from "@/assets/images/esther.webp";
import fastMoney from "@/assets/images/fast-money.webp";
import portrait from "@/assets/images/keyli-portrait.webp";

/**
 * Contenido editable del sitio.
 *
 * Enlaces pendientes de configurar:
 * - Los proyectos y los botones de WhatsApp/Telegram usan URLs de ejemplo.
 *   Sustitúyelas por las direcciones reales antes de publicar.
 * - El correo sí es el de contacto real de Keyli.
 */

export const site = {
  name: "Imagina Design",
  designer: "Keyli Lorena",
  role: "Diseñadora Web UX UI",
  title: "Keyli Lorena | Diseñadora Web UX UI",
  description:
    "Portafolio de Keyli Lorena, diseñadora de interfaces digitales especializada en crear sitios web limpios, modernos y centrados en el usuario.",
  locale: "es_ES",
  email: "keylilorenadesigner@gmail.com",
} as const;

export const navItems = [
  { id: "inicio", label: "Inicio", href: "#inicio" },
  { id: "proyectos", label: "Proyectos", href: "#proyectos" },
  { id: "servicios", label: "Servicios", href: "#servicios" },
  { id: "contacto", label: "Contacto", href: "#contacto" },
] as const;

export type NavItem = (typeof navItems)[number];

export const hero = {
  titleLead: "Hola, Soy",
  titleAccent: "Keyli",
  subtitleLead: "Diseñadora",
  subtitleRest: "Web UX UI",
  description:
    "Diseñadora de interfaces digitales especializada en crear sitios web limpios, modernos y centrados en el usuario. Mi enfoque combina la elegancia visual con la funcionalidad técnica para ayudar a las marcas a destacar y a sus usuarios a navegar sin esfuerzo.",
  primaryCta: { label: "Contáctame", href: "#contacto" },
  secondaryCta: { label: "Ver más", href: "#proyectos" },
  portrait: {
    src: portrait,
    alt: "Retrato de Keyli Lorena, diseñadora web UX UI",
  },
} as const;

export const sections = {
  projects: { lead: "Últimos", accent: "Proyectos" },
  services: { accent: "Servicios" },
} as const;

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  tag?: string;
  image: ImageMetadata;
  imageAlt: string;
  paragraphs: string[];
  link?: ProjectLink;
}

export const projects: Project[] = [
  {
    id: "fast-money",
    title: "Fast Money",
    tag: "App Web",
    image: fastMoney,
    imageAlt:
      "Interfaz de Fast Money en modo oscuro con balance, acciones rápidas y gráficos financieros",
    paragraphs: [
      "Diseñé esta plataforma web para una casa de cambio y remesas con el objetivo de transmitir confianza, seguridad y modernidad en el sector financiero digital. Implementé un Dark Mode dominante con acentos en verde neón, una combinación que evoca tecnología, fluidez y acción, reduciendo la fatiga visual en pantallas.",
      "En UX/UI, prioricé la claridad en la gestión de activos: el dashboard principal presenta el balance total de forma destacada, botones de acción rápida (Intercambio, Enviar, Extraer, Depositar) y tarjetas segmentadas por divisas (USD, EUR, MXN). La tabla de transacciones utiliza iconos direccionales y etiquetas de estado (Completada, Cancelada, Rechazada) con colores semánticos para una lectura inmediata. Además, el panel de administración incluye gráficos estadísticos (monedas más usadas) y KPIs clave, facilitando la toma de decisiones. El resultado es una interfaz robusta y futurista que simplifica operaciones financieras complejas y optimiza la experiencia del usuario.",
    ],
    // TODO: reemplazar por la URL real del proyecto.
    link: {
      label: "Visitar Sitio",
      url: "https://fasstmoney.com",
    },
  },
  {
    id: "calendario-la-resurreccion",
    title: "Calendario La Resurrección",
    tag: "App Móvil",
    image: calendarApp,
    imageAlt:
      "Mockups de la aplicación Calendario La Resurrección sobre fondo gris oscuro",
    paragraphs: [
      "Diseñé esta aplicación móvil para gestionar y visualizar los eventos de una comunidad religiosa, con el reto de ofrecer una experiencia intuitiva, cálida y altamente legible. Utilicé una paleta de colores basada en blanco, grises claros y acentos en naranja/amarillo ocre, tonos que transmiten energía, calidez y cercanía, manteniendo una estética limpia y espiritual.",
      "En UX/UI, prioricé la facilidad de uso: la pantalla de bienvenida ofrece opciones claras (Iniciar Sesión, Crear Cuenta, Invitado) y la pantalla principal presenta un calendario mensual con puntos de color para identificar eventos por categoría. Al seleccionar un día, un bottom sheet deslizable muestra los detalles del evento (fecha, hora y grupo) sin perder el contexto. Además, integré una sección de administración con búsqueda y listas de usuarios/grupos, junto con una barra de navegación inferior clara. El resultado es una app funcional y acogedora que simplifica la organización comunitaria y mejora la comunicación de los eventos.",
    ],
    // TODO: reemplazar por la URL real del proyecto.
    link: {
      label: "Visitar Sitio",
      url: "https://example.com/proyectos/calendario",
    },
  },
  {
    id: "e-commerce-esther",
    title: "E-commerce “Esther”",
    tag: "App Web",
    image: esther,
    imageAlt:
      "Tienda online Esther con estética clean & feminine y fotografías de moda",
    paragraphs: [
      "Diseñé esta tienda online con el reto de transmitir la sofisticación de una boutique física a través de una estética Clean & Feminine. Usé una paleta base blanca con acentos en rosa para dar protagonismo a las fotografías, combinando tipografía serif (elegancia) y sans-serif (legibilidad).",
      "En UX/UI, prioricé una navegación intuitiva con búsqueda rápida, uso estratégico del whitespace y grids limpios. Integré CTAs claros, descuentos visibles y secciones persuasivas (“Recomendados” y “Día del Amor”) para impulsar la conversión. El resultado es una interfaz fluida que equilibra alta costura y funcionalidad e-commerce, guiando al usuario naturalmente desde la inspiración hasta la compra.",
    ],
    // TODO: reemplazar por la URL real del proyecto.
    link: {
      label: "Visitar Sitio",
      url: "https://example.com/proyectos/esther",
    },
  },
  {
    id: "bio-digestion",
    title: "Bio Digestión",
    tag: "App Web",
    image: bioDigestion,
    imageAlt:
      "Dashboard de Bio Digestión con indicadores, tablas y gráficos sobre fondo claro",
    paragraphs: [
      "Diseñé este sistema de gestión de biogás para transformar datos técnicos complejos en una interfaz clara e intuitiva. Usé una paleta verde y blanca (reflejando sostenibilidad) con un diseño Clean y colores estratégicos para categorizar módulos de cálculo (VAN, TIR). En UX/UI, prioricé un dashboard con navegación lateral fija, tablas limpias y KPIs en tarjetas independientes para editar/calcular sin perder contexto, sumado a gráficos de proyección visual. El resultado es una herramienta amigable que reduce la carga cognitiva y facilita el análisis de datos.",
    ],
  },
];

export const projectsCta = {
  label: "Contáctame",
  // TODO: apuntar a una galería de proyectos cuando exista.
  href: "#contacto",
} as const;

export interface Service {
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    title: "Creación de identidad de marca y rebranding",
    description:
      "Construyo identidades visuales desde cero o transformo marcas existentes (rebranding) para conectar de forma auténtica con su público objetivo.",
  },
  {
    title: "Diseño de experiencia y identidad de usuario",
    description:
      "Creación de interfaces digitales intuitivas, funcionales y centradas en el usuario, abarcando desde la arquitectura de la información hasta el diseño visual final.",
  },
  {
    title: "Diseño Gráfico y Editorial",
    description:
      "Diseño piezas gráficas de alto impacto, como posters, videos para redes sociales y material publicitario, manteniendo la coherencia estética de la marca, para llevar su negocio al siguiente nivel.",
  },
];

export const contact = {
  heading: "Contáctame",
  phoneLabel: "Teléfono",
  emailLabel: "Gmail",
  // TODO: reemplazar por el número y usuario reales de WhatsApp / Telegram.
  whatsapp: {
    label: "WhatsApp",
    url: "https://wa.link/glffvr",
  },
  telegram: {
    label: "Telegram",
    url: "https://t.me/keylilorena",
  },
  email: {
    label: "Email",
    url: `mailto:${site.email}`,
  },
} as const;
