/*
 * Google reviews shown on the home page, first one first. A review without a
 * text in one language does not show in that language.
 */
type Review = { name: string; message: Partial<Record<"es" | "en", string>> };

const REVIEWS: Review[] = [
  {
    name: "Sofia Louise Martinez",
    message: {
      es: "Su gran profesionalidad, su trato cercano y su gran capacidad de ayuda e ilusión por mejorar la vida de los perros, aun cuando los recursos son escasos. Gracias por vuestra persistencia, hace mucho bien a muchos!",
      en: "Your great professionalism, your friendly approach and your great ability to help and enthusiasm to improve the lives of dogs, even when resources are scarce. Thank you for your persistence, it does a lot of good to many!",
    },
  },
  {
    name: "Margarita Pa P",
    message: {
      es: "Allí adopté a mi primera y maravillosa perra, que estuvo conmigo 17 años y medio.",
      en: "There I adopted my first wonderful dog, who was with me for 17 and a half years.",
    },
  },
  {
    name: "Bettina Sand Dørffer",
    message: {
      es: "Los perros tienen una segunda oportunidad y la gente es trabajadora y compasiva.",
      en: "The dogs get a second chance and the people are hard working and compassionate.",
    },
  },
  {
    name: "Sandy Wright",
    message: {
      es: "Organización trabajadora que ha cuidado y ayudado a muchos perros y gatos.",
      en: "Hard working organization who have cared for and helped so many dogs and cats.",
    },
  },
  {
    // The Spanish text in Directus was cut off, so it shows in English only
    name: "Patricia Rodriguez Garrote",
    message: {
      en: "We collaborate with this shelter. The animals are well cared for, the place always smells clean and disinfected. You can see the love they put into this service for their furry friends!!!",
    },
  },
];

export const getTestimonials = (lang: string) => {
  const key = lang === "en" ? "en" : "es";
  return REVIEWS.flatMap(({ name, message }) =>
    message[key] ? [{ name, message: message[key] }] : [],
  );
};
