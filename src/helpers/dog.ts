import { formatDistanceStrict } from "date-fns";
import { es } from "date-fns/locale";

const DOGS_PATHS: Record<string, string> = {
  es: "/es/nuestros-perros/",
  en: "/en/our-dogs/",
};

export const getDogsPath = (lang: string) => DOGS_PATHS[lang] ?? DOGS_PATHS.es;

export const getDogPath = (slug: string, lang: string) =>
  `${getDogsPath(lang)}${slug}/`;

/**
 * Image for social networks. They keep a copy for each address, so the version
 * changes when the dog does (a new photo, reserved, adopted...).
 */
export function getDogShareImagePath(
  slug: string,
  lang: string,
  updatedAt?: string | Date | null,
) {
  const version = updatedAt ? new Date(updatedAt).getTime() : 0;
  return `/og/${lang}/${encodeURIComponent(slug)}.jpg?v=${version}`;
}

/** "9 años". Rounds down, like people do with ages. */
export function formatAge(
  birthDate: string | Date,
  lang: string,
  now = new Date(),
) {
  return formatDistanceStrict(new Date(birthDate), now, {
    locale: lang === "es" ? es : undefined,
    roundingMethod: "floor",
  });
}

/** "octubre de 2017" */
export function formatBirthMonth(birthDate: string | Date, lang: string) {
  return new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(birthDate));
}

export interface ShareLink {
  id: "whatsapp" | "facebook" | "x" | "linkedin" | "email";
  name: string;
  icon: string;
  href: string;
}

export function getShareLinks(text: string, url: string): ShareLink[] {
  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(url);

  return [
    {
      id: "whatsapp",
      name: "WhatsApp",
      icon: "tabler:brand-whatsapp",
      href: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    },
    {
      id: "facebook",
      name: "Facebook",
      icon: "tabler:brand-facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      id: "x",
      name: "X",
      icon: "tabler:brand-x",
      href: `https://x.com/intent/post?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      icon: "tabler:brand-linkedin",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      id: "email",
      name: "Email",
      icon: "tabler:mail",
      href: `mailto:?subject=${encodedText}&body=${encodedUrl}`,
    },
  ];
}

/** Picks items at random, so every dog gets its turn on the home page. */
export function pickRandom<T>(
  items: readonly T[],
  count: number,
  random: () => number = Math.random,
): T[] {
  if (count <= 0 || items.length === 0) return [];
  const index = Math.floor(random() * items.length);
  return [
    items[index],
    ...pickRandom(items.toSpliced(index, 1), count - 1, random),
  ];
}
