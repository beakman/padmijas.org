const LANGS = ["es", "en"];
const DEFAULT_LANG = "es";
/** For visitors from abroad that speak neither of the two */
const INTERNATIONAL_LANG = "en";
/** The other languages of Spain */
const SPANISH_SPEAKERS = ["ca", "eu", "gl"];

/**
 * The language of the site for an Accept-Language header. Astro has
 * `preferredLocale`, but it does not see English in "en-GB".
 * */
export function getPreferredLang(acceptLanguage: string | null) {
  const spoken = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().toLowerCase().split(";");
      const weight = params
        .map((param) => param.trim())
        .find((param) => param.startsWith("q="));
      return {
        lang: tag.trim().split("-")[0],
        weight: weight ? Number(weight.slice(2)) : 1,
      };
    })
    .filter(({ lang, weight }) => lang && lang !== "*" && weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .map(({ lang }) => lang);

  const known = spoken.find((lang) => LANGS.includes(lang));
  if (known) return known;
  return spoken.length === 0 ||
    spoken.some((lang) => SPANISH_SPEAKERS.includes(lang))
    ? DEFAULT_LANG
    : INTERNATIONAL_LANG;
}
