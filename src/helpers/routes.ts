/** The same page in each language: { es: "/es/contacto/", en: "/en/contact/" } */
export type AlternatePaths = Partial<Record<string, string>>;

// Pages made in code. Those from Directus know their own translations.
const PAGES: AlternatePaths[] = [
  { es: "/es/", en: "/en/" },
  { es: "/es/nuestros-perros/", en: "/en/our-dogs/" },
  { es: "/es/voluntariado/", en: "/en/volunteer/" },
  { es: "/es/contacto/", en: "/en/contact/" },
  { es: "/es/preguntas-frecuentes/", en: "/en/faq/" },
  { es: "/es/eventos/" },
];
const DOG_PROFILE = /^\/(?:es\/nuestros-perros|en\/our-dogs)\/([^/]+)\/$/;

/** One address for each page: "/es/contacto" and "/es/contacto/" are the same */
export const normalizePath = (pathname: string) =>
  pathname.endsWith("/") ? pathname : `${pathname}/`;

export function getAlternatePaths(pathname: string): AlternatePaths {
  const path = normalizePath(pathname);
  const slug = path.match(DOG_PROFILE)?.[1];
  if (slug) {
    return { es: `/es/nuestros-perros/${slug}/`, en: `/en/our-dogs/${slug}/` };
  }
  return PAGES.find((page) => Object.values(page).includes(path)) ?? {};
}
