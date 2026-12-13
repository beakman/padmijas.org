/*
 * What the pages say to search engines and AI assistants, in the vocabulary of
 * schema.org. Only facts that visitors can also read on the site.
 * */
export interface Breadcrumb {
  name: string;
  path: string;
}

export interface PageData {
  siteUrl: string;
  path: string;
  lang: string;
  title: string;
  description: string;
  image: string;
  /** https://schema.org/WebPage or one of its subtypes */
  type?: string;
  /** From the home to this page */
  breadcrumbs?: Breadcrumb[];
  mainEntity?: object;
}

const NAME = "Protectora de Animales Domésticos (PAD)";
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
// Keep it equal to `hours` in components/home/copy.ts
const OPENING_HOURS = [
  ["09:00", "14:00"],
  ["15:00", "18:00"],
];

const getOrganizationId = (siteUrl: string) =>
  new URL("/#organization", siteUrl).href;
const getWebsiteId = (siteUrl: string) => new URL("/#website", siteUrl).href;

export const getOrganization = (siteUrl: string, socialLinks: string[]) => ({
  "@type": ["AnimalShelter", "NGO"],
  "@id": getOrganizationId(siteUrl),
  name: NAME,
  alternateName: [
    "PAD",
    "PAD Mijas",
    "P.A.D. Protección de Animales Domésticos",
  ],
  description:
    "Protectora de animales sin ánimo de lucro de Mijas Costa (Málaga, España) dedicada al rescate y la adopción de animales domésticos.",
  url: siteUrl,
  logo: new URL("/logo.png", siteUrl).href,
  image: new URL("/og.png", siteUrl).href,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Camino de Acevedo, s/n",
    addressLocality: "Mijas Costa",
    addressRegion: "Málaga",
    addressCountry: "ES",
  },
  openingHoursSpecification: OPENING_HOURS.map(([opens, closes]) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: WEEKDAYS,
    opens,
    closes,
  })),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    url: new URL("/es/contacto/", siteUrl).href,
    availableLanguage: ["es", "en"],
  },
  sameAs: socialLinks,
});

export function getPageGraph(page: PageData, socialLinks: string[]) {
  const { siteUrl, breadcrumbs = [] } = page;
  const url = new URL(page.path, siteUrl).href;
  const organization = { "@id": getOrganizationId(siteUrl) };
  const hasBreadcrumbs = breadcrumbs.length > 1;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganization(siteUrl, socialLinks),
      {
        "@type": "WebSite",
        "@id": getWebsiteId(siteUrl),
        url: siteUrl,
        name: "PAD Mijas",
        alternateName: NAME,
        inLanguage: ["es", "en"],
        publisher: organization,
      },
      {
        "@type": page.type ?? "WebPage",
        "@id": url,
        url,
        name: page.title,
        description: page.description,
        inLanguage: page.lang,
        isPartOf: { "@id": getWebsiteId(siteUrl) },
        about: organization,
        primaryImageOfPage: { "@type": "ImageObject", url: page.image },
        ...(hasBreadcrumbs && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
        ...(page.mainEntity && { mainEntity: page.mainEntity }),
      },
      ...(hasBreadcrumbs
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: breadcrumbs.map(({ name, path }, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name,
                item: new URL(path, siteUrl).href,
              })),
            },
          ]
        : []),
    ],
  };
}

export const getQuestions = (
  faqs: Array<{ question: string; answer: string }>,
) =>
  faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }));

export const getItemList = (
  items: Array<{ name: string; path: string }>,
  siteUrl: string,
) => ({
  "@type": "ItemList",
  numberOfItems: items.length,
  itemListElement: items.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    url: new URL(path, siteUrl).href,
  })),
});

/** Texts come from the CMS: "</script>" inside one must not close the tag */
export const serializeJsonLd = (data: object) =>
  JSON.stringify(data).replaceAll("<", "\\u003c");
