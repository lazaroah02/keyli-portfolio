import type { ImageMetadata } from "astro";

import calendarApp from "@/assets/images/calendar-app.webp";
import calendarApp02 from "@/assets/images/calendar-app-02.webp";
import esther from "@/assets/images/esther.webp";
import esther02 from "@/assets/images/esther-02.webp";
import esther03 from "@/assets/images/esther-03.webp";
import esther04 from "@/assets/images/esther-04.webp";
import fastMoney from "@/assets/images/fast-money.webp";
import fastMoney02 from "@/assets/images/fast-money-02.webp";
import fastMoney03 from "@/assets/images/fast-money-03.webp";
import fastMoney04 from "@/assets/images/fast-money-04.webp";
import portrait from "@/assets/images/keyli-portrait.webp";
import laTheBuilder01 from "@/assets/images/la-the-builder-01.webp";
import laTheBuilder02 from "@/assets/images/la-the-builder-02.webp";
import laTheBuilder03 from "@/assets/images/la-the-builder-03.webp";
import socalDumpsters01 from "@/assets/images/socal-dumpsters-01.webp";
import socalDumpsters02 from "@/assets/images/socal-dumpsters-02.webp";
import socalDumpsters03 from "@/assets/images/socal-dumpsters-03.webp";
import socalDumpsters04 from "@/assets/images/socal-dumpsters-04.webp";

/**
 * Contenido editable del sitio.
 *
 * Enlaces pendientes de configurar:
 * - Los botones de WhatsApp/Telegram usan URLs de ejemplo.
 *   Sustitúyelas por las direcciones reales antes de publicar.
 * - Los proyectos y el correo usan las direcciones reales de cada marca.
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

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
  /** Ajuste de la imagen dentro del marco del slider. */
  fit?: "cover" | "contain";
}

export interface Project {
  id: string;
  title: string;
  tag?: string;
  images: ProjectImage[];
  paragraphs: string[];
  link?: ProjectLink;
}

export const projects: Project[] = [
  {
    id: "fasstmoney",
    title: "FasstMoney",
    tag: "App Web",
    images: [
      {
        src: fastMoney,
        alt: "Interfaz de FasstMoney en modo oscuro con balance, acciones rápidas y gráficos financieros",
      },
      {
        src: fastMoney02,
        alt: "Pantalla de operaciones y conversión de divisas de FasstMoney",
      },
      {
        src: fastMoney03,
        alt: "Panel de transacciones de FasstMoney con estados y montos",
      },
      {
        src: fastMoney04,
        alt: "Vista administrativa de FasstMoney con métricas y gráficos",
      },
    ],
    paragraphs: [
      "Diseñé esta plataforma web para una casa de cambio y remesas con el objetivo de transmitir confianza, seguridad y modernidad en el sector financiero digital. Implementé un Dark Mode dominante con acentos en verde neón, una combinación que evoca tecnología, fluidez y acción, reduciendo la fatiga visual en pantallas.",
      "En UX/UI, prioricé la claridad en la gestión de activos: el dashboard principal presenta el balance total de forma destacada, botones de acción rápida (Intercambio, Enviar, Extraer, Depositar) y tarjetas segmentadas por divisas (USD, EUR, MXN). La tabla de transacciones utiliza iconos direccionales y etiquetas de estado (Completada, Cancelada, Rechazada) con colores semánticos para una lectura inmediata. Además, el panel de administración incluye gráficos estadísticos (monedas más usadas) y KPIs clave, facilitando la toma de decisiones. El resultado es una interfaz robusta y futurista que simplifica operaciones financieras complejas y optimiza la experiencia del usuario.",
    ],
    link: {
      label: "Visitar Sitio",
      url: "https://fasstmoney.com",
    },
  },
  {
    id: "calendario-la-resurreccion",
    title: "Calendario La Resurrección",
    tag: "App Móvil",
    images: [
      {
        src: calendarApp,
        alt: "Mockups de la aplicación Calendario La Resurrección sobre fondo gris oscuro",
      },
      {
        src: calendarApp02,
        alt: "Vista de la aplicación Calendario La Resurrección con la agenda de eventos",
        fit: "contain",
      },
    ],
    paragraphs: [
      "Diseñé esta aplicación móvil para gestionar y visualizar los eventos de una comunidad religiosa, con el reto de ofrecer una experiencia intuitiva, cálida y altamente legible. Utilicé una paleta de colores basada en blanco, grises claros y acentos en naranja/amarillo ocre, tonos que transmiten energía, calidez y cercanía, manteniendo una estética limpia y espiritual.",
      "En UX/UI, prioricé la facilidad de uso: la pantalla de bienvenida ofrece opciones claras (Iniciar Sesión, Crear Cuenta, Invitado) y la pantalla principal presenta un calendario mensual con puntos de color para identificar eventos por categoría. Al seleccionar un día, un bottom sheet deslizable muestra los detalles del evento (fecha, hora y grupo) sin perder el contexto. Además, integré una sección de administración con búsqueda y listas de usuarios/grupos, junto con una barra de navegación inferior clara. El resultado es una app funcional y acogedora que simplifica la organización comunitaria y mejora la comunicación de los eventos.",
    ],
    link: {
      label: "Visitar Sitio",
      url: "https://laresurreccioncalendar.pythonanywhere.com/",
    },
  },
  {
    id: "socal-dumpsters",
    title: "SoCal Dumpsters",
    tag: "Sitio Web",
    images: [
      {
        src: socalDumpsters01,
        alt: "Página de inicio de SoCal Dumpsters con el servicio de contenedores roll-off",
      },
      {
        src: socalDumpsters02,
        alt: "Sección de servicios de gestión de residuos de SoCal Dumpsters",
      },
      {
        src: socalDumpsters03,
        alt: "Galería de trabajos de SoCal Dumpsters",
      },
      {
        src: socalDumpsters04,
        alt: "Sección de contacto de SoCal Dumpsters",
      },
    ],
    paragraphs: [
      "Diseñé y desarrollé el sitio web de SOCAL DUMPSTERS LLC, una empresa local de alquiler de contenedores roll-off que ofrece soluciones de gestión de residuos en el sur de California. El objetivo era reflejar cercanía y profesionalismo, y facilitar que los clientes encontraran el servicio adecuado y solicitaran su contenedor sin fricción.",
      "En UX/UI, prioricé una navegación directa a los servicios, las zonas de cobertura y el contacto. La jerarquía visual destaca los beneficios del alquiler y los llamados a la acción, mientras que las secciones de información y prueba social refuerzan la confianza. El resultado es una presencia digital clara y funcional que ayuda a la empresa a captar más clientes en su región.",
    ],
    link: {
      label: "Visitar Sitio",
      url: "https://socal-dumpsters.com/",
    },
  },
  {
    id: "la-the-builder",
    title: "LA The Builder",
    tag: "Sitio Web",
    images: [
      {
        src: laTheBuilder01,
        alt: "Página de inicio de LA The Builder con sus servicios de construcción",
      },
      {
        src: laTheBuilder02,
        alt: "Galería de proyectos de construcción de LA The Builder",
        fit: "contain",
      },
      {
        src: laTheBuilder03,
        alt: "Sección de contacto de LA The Builder",
      },
    ],
    paragraphs: [
      "Desarrollé el catálogo online y la landing page de LA The Builder, una empresa de construcción en Los Ángeles. El sitio integra los feeds de Facebook, Instagram y TikTok para mostrar el trabajo real de la empresa en una vitrina viva y siempre actualizada.",
      "En UX/UI, aposté por una estructura sólida y directa que guía al visitante desde los servicios hasta la galería de proyectos y el contacto. La integración de contenido social aporta prueba social y dinamismo, mientras que la navegación simple facilita la exploración en cualquier dispositivo. El resultado aumentó la presencia digital de la empresa y le ayudó a atraer nuevos clientes.",
    ],
    link: {
      label: "Visitar Sitio",
      url: "https://la-thebuilder.com/",
    },
  },
  {
    id: "e-commerce-esther",
    title: "E-commerce “Esther”",
    tag: "App Web",
    images: [
      {
        src: esther,
        alt: "Tienda online Esther con estética clean & feminine y fotografías de moda",
      },
      {
        src: esther02,
        alt: "Catálogo de la tienda online Esther con productos destacados",
      },
      {
        src: esther03,
        alt: "Detalle de producto de la tienda online Esther",
      },
      {
        src: esther04,
        alt: "Sección editorial de la tienda online Esther con fotografías de moda",
      },
    ],
    paragraphs: [
      "Diseñé esta tienda online con el reto de transmitir la sofisticación de una boutique física a través de una estética Clean & Feminine. Usé una paleta base blanca con acentos en rosa para dar protagonismo a las fotografías, combinando tipografía serif (elegancia) y sans-serif (legibilidad).",
      "En UX/UI, prioricé una navegación intuitiva con búsqueda rápida, uso estratégico del whitespace y grids limpios. Integré CTAs claros, descuentos visibles y secciones persuasivas (“Recomendados” y “Día del Amor”) para impulsar la conversión. El resultado es una interfaz fluida que equilibra alta costura y funcionalidad e-commerce, guiando al usuario naturalmente desde la inspiración hasta la compra.",
    ],
    link: {
      label: "Visitar Sitio",
      url: "https://esther-store.pages.dev/",
    },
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
