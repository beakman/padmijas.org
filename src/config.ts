import { ADDRESS_LINE } from "./helpers/address";
import type { FooterItemsProps, MenuItemProps } from "./types";

export const siteMeta = {
  name: "PAD Mijas",
  ogImage: "/og.png",
  ogImageAlt: "PAD, Protectora de Animales Domésticos de Mijas Costa",
  ogType: "website",
  twitterAccount: "@protectora_pad",
};

/** The menu of the header. The button "Adoptar" goes apart, see Navbar.astro */
export const mainMenu: MenuItemProps[] = [
  {
    name: { es: "Nuestros perros", en: "Our dogs" },
    href: { es: "/nuestros-perros/", en: "/our-dogs/" },
  },
  {
    name: { es: "Ayudar", en: "Help" },
    href: { es: "/voluntariado/", en: "/volunteer/" },
  },
  {
    name: { es: "Visítanos", en: "Visit us" },
    href: { es: "/contacto/", en: "/contact/" },
  },
];

/** Only in the menu of phones, under the main one */
export const moreMenu: MenuItemProps[] = [
  {
    name: { es: "Cómo adoptar", en: "How to adopt" },
    href: { es: "/quiero-adoptar/", en: "/i-want-to-adopt/" },
  },
  {
    name: { es: "Preguntas frecuentes", en: "FAQ" },
    href: { es: "/preguntas-frecuentes/", en: "/faq/" },
  },
  {
    name: { es: "Eventos", en: "Events" },
    // There is no English page of events
    href: { es: "/eventos/", en: "" },
  },
  {
    name: { es: "Donar", en: "Donate" },
    href: { es: "/donaciones/", en: "/donations/" },
  },
];

export const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/protectora_pad_mijascosta/",
    icon: "tabler:brand-instagram",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/PADmijas",
    icon: "tabler:brand-facebook",
  },
  {
    name: "X",
    href: "https://x.com/protectora_pad",
    icon: "tabler:brand-x",
  },
];

export const footerLinks: FooterItemsProps[] = [
  {
    section: { es: "Adoptar", en: "Adopt" },
    items: [
      {
        text: { es: "Nuestros perros", en: "Our dogs" },
        href: { es: "/nuestros-perros/", en: "/our-dogs/" },
        type: "link",
      },
      {
        text: { es: "Cómo adoptar", en: "How to adopt" },
        href: { es: "/quiero-adoptar/", en: "/i-want-to-adopt/" },
        type: "link",
      },
      {
        text: { es: "Visítanos", en: "Visit us" },
        href: { es: "/contacto/", en: "/contact/" },
        type: "link",
      },
    ],
  },
  {
    section: { es: "Enlaces de interés", en: "Links of interest" },
    items: [
      {
        text: { es: "Preguntas frecuentes", en: "FAQ" },
        href: { es: "/preguntas-frecuentes/", en: "/faq/" },
        type: "link",
      },
      {
        text: { es: "Eventos", en: "" },
        href: { es: "/eventos/", en: "" },
        type: "link",
      },
      {
        text: { es: "Donaciones", en: "Donations" },
        href: { es: "/donaciones/", en: "/donations/" },
        type: "link",
      },
      {
        text: { es: "Mapa del sitio", en: "Sitemap" },
        href: { es: "/sitemap.xml", en: "/sitemap.xml" },
        type: "link",
      },
    ],
  },
  {
    section: { es: "Legal", en: "Legal" },
    items: [
      {
        text: { es: "Política de privacidad", en: "Privacy Policy" },
        href: { es: "/politica-de-privacidad/", en: "/privacy-policy/" },
        type: "link",
      },
      {
        text: { es: "Accesibilidad", en: "Accessibility" },
        href: { es: "/accesibilidad/", en: "/accesibility/" },
        type: "link",
      },
    ],
  },
  {
    section: { es: "Contacto", en: "Contact" },
    items: [
      {
        text: { es: "padmijas@gmail.com", en: "padmijas@gmail.com" },
        href: { es: "mailto:padmijas@gmail.com", en: "mailto:padmijas@gmail.com" },
        type: "link",
      },
      {
        text: { es: ADDRESS_LINE, en: ADDRESS_LINE },
        type: "text",
      },
    ],
  },
];
