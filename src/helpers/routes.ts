/** The same page in each language: { es: "/es/contacto/", en: "/en/contact/" } */
export type AlternatePaths = Partial<Record<string, string>>;

// Pages made in code. Those from Directus know their own translations.
export const PAGES: AlternatePaths[] = [
  { es: "/es/", en: "/en/" },
  { es: "/es/nuestros-perros/", en: "/en/our-dogs/" },
  { es: "/es/voluntariado/", en: "/en/volunteer/" },
  { es: "/es/contacto/", en: "/en/contact/" },
  { es: "/es/preguntas-frecuentes/", en: "/en/faq/" },
  { es: "/es/eventos/" },
];
/** How the menu and the breadcrumbs call them, in the order of PAGES */
export const PAGE_NAMES: AlternatePaths[] = [
  { es: "Inicio", en: "Home" },
  { es: "Nuestros perros", en: "Our dogs" },
  { es: "Voluntariado", en: "Volunteer" },
  { es: "Contacto", en: "Contact" },
  { es: "Preguntas frecuentes", en: "FAQ" },
  { es: "Eventos solidarios" },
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

/** The addresses of a page from Directus */
export const getPageAlternates = (
  translations: Array<{ languages_code: string; slug: string }>,
): AlternatePaths =>
  Object.fromEntries(
    translations.map(({ languages_code, slug }) => [
      languages_code,
      `/${languages_code}/${slug}/`,
    ]),
  );

/** Home > section > page. The last one only when `name` is given. */
export function getBreadcrumbs(pathname: string, lang: string, name?: string) {
  const path = normalizePath(pathname);
  const sections = PAGES.flatMap((page, index) => {
    const sectionPath = page[lang];
    const sectionName = PAGE_NAMES[index][lang];
    return sectionPath && sectionName && path.startsWith(sectionPath)
      ? [{ name: sectionName, path: sectionPath }]
      : [];
  });
  const isSection = sections.some((section) => section.path === path);
  return isSection || !name ? sections : [...sections, { name, path }];
}
