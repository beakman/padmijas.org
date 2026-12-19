import { ADDRESS, ADDRESS_LINE } from "@/helpers/address.ts";

/** What adopting a dog costs, in euros */
export const ADOPTION_FEE = 250;

/** The rating of the shelter on Google Maps, updated by hand */
export const GOOGLE_RATING = { score: 4.5, reviews: 240 };

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=P.A.D%20-%20Proteccion%20de%20Animales%20Domesticos%2C%20Mijas%20Costa";

export const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3205.9646757118107!2d-4.644343826634623!3d36.53084658284082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd72e21cc7b12561%3A0x1b6458cf08dfe4b!2sP.A.D%20-%20Proteccion%20de%20Animales%20Domesticos!5e0!3m2!1ses!2ses!4v1694367259717!5m2!1ses!2ses";

export const homeCopy = {
  welcome: { es: "Te damos la bienvenida a PAD", en: "Welcome to PAD" },
  // The words between the stars go in purple
  title: { es: "Adopta *un perro*", en: "Adopt *a dog*" },
  dogsToday: {
    es: "Hoy hay {count} en nuestro refugio.",
    en: "Today there are {count} at our shelter.",
  },
  dogsCount: {
    es: "{n} perros en adopción",
    en: "{n} dogs up for adoption",
  },
  seeDogs: { es: "Ver los perros", en: "See the dogs" },
  howToAdopt: { es: "Cómo adoptar", en: "How to adopt" },
  mosaicLabel: {
    es: "Algunos de los perros en adopción",
    en: "Some of the dogs up for adoption",
  },

  statsLabel: { es: "El refugio en cifras", en: "The shelter in numbers" },
  feeTitle: { es: "Lo que cuesta adoptar", en: "The adoption fee" },
  feeText: {
    es: "Incluye vacunas, desparasitación, castración, microchip y pasaporte.",
    en: "It includes vaccines, deworming, neutering, microchip and passport.",
  },
  waitingTitle: {
    es: "Llevan más de dos años esperando",
    en: "Have been waiting for more than two years",
  },
  // {one}: "una de ellas", "uno de ellos"
  waitingText: {
    es: "{name} es {one}: llegó en {month}, hace {days} días.",
    en: "{name} is one of them: arrived in {month}, {days} days ago.",
  },
  // Spanish needs the sex of the dog and of the group
  oneOfThemAllFemale: { es: "una de ellas", en: "one of them" },
  oneOfThemFemale: { es: "una de ellos", en: "one of them" },
  oneOfThemMale: { es: "uno de ellos", en: "one of them" },
  inAdoptionTitle: { es: "Perros en adopción", en: "Dogs up for adoption" },
  inAdoptionText: {
    es: "Todos viven en nuestro refugio y puedes venir a conocerlos.",
    en: "They all live at our shelter, and you can come and meet them.",
  },
  openDaysTitle: {
    es: "Días a la semana que abrimos",
    en: "Days a week we're open",
  },

  dogsEyebrow: { es: "Nuestros perros", en: "Our dogs" },
  dogsTitle: { es: "Te están esperando", en: "They're waiting for you" },
  allDogs: { es: "Ver todos los perros", en: "See all the dogs" },

  stepsEyebrow: { es: "Adoptar", en: "Adopt" },
  stepsTitle: { es: "Todo empieza con una visita", en: "It all starts with a visit" },
  stepsLead: {
    es: "No hace falta que lo tengas claro. Ven, pasea con ellos y pregúntanos lo que quieras.",
    en: "You don't need to have it all figured out. Come, walk with them and ask us anything.",
  },
  comeAndMeet: { es: "Ven a conocerlos", en: "Come and meet them" },
  step: { es: "Paso", en: "Step" },
  steps: [
    {
      title: { es: "Conócelo", en: "Meet them" },
      text: {
        es: "Mira quién está en adopción y ven a verlo. Abrimos todos los días de la semana.",
        en: "See who is up for adoption and come and see them. We're open every day of the week.",
      },
    },
    {
      title: { es: "Piénsalo bien", en: "Think it over" },
      text: {
        es: "Es un acto de amor, pero sobre todo de responsabilidad: son 10 o 15 años juntos.",
        en: "It's an act of love, but above all of responsibility: 10 or 15 years together.",
      },
    },
    {
      title: { es: "Escríbenos", en: "Write to us" },
      text: {
        es: "Por correo electrónico o con un mensaje privado en Facebook o Instagram.",
        en: "By email or with a private message on Facebook or Instagram.",
      },
    },
  ],

  reviewsLabel: { es: "Lo que dicen de nosotros", en: "What people say about us" },
  rating: {
    es: "{score} de 5 en Google, con {reviews} reseñas",
    en: "{score} out of 5 on Google, from {reviews} reviews",
  },

  helpEyebrow: { es: "Ayudar", en: "Help" },
  helpTitle: {
    es: "¿No puedes adoptar? También te necesitan",
    en: "Can't adopt? They still need you",
  },
  helpLead: {
    es: "Hay muchas formas de echar una mano. Todas cuentan.",
    en: "There are many ways to lend a hand. They all count.",
  },

  visitEyebrow: { es: "Visítanos", en: "Visit us" },
  visitTitle: { es: "Ven a conocerlos", en: "Come and meet them" },
  addressLabel: { es: "Dirección", en: "Address" },
  visitAddress: {
    es: `${ADDRESS_LINE}. Justo detrás del Hospital Veterinario RoyalVet.`,
    en: `${ADDRESS_LINE}. Just behind the RoyalVet Veterinary Hospital.`,
  },
  /** For /llms.txt */
  address: {
    es: `${ADDRESS_LINE} (${ADDRESS.region}), detrás del Hospital Veterinario RoyalVet`,
    en: `${ADDRESS_LINE} (${ADDRESS.region}), Spain, behind the RoyalVet Veterinary Hospital`,
  },
  directions: { es: "Cómo llegar", en: "Get directions" },
  writeToUs: { es: "Escríbenos", en: "Write to us" },
  mapTitle: { es: "Mapa del refugio", en: "Map of the shelter" },

  finalTitle: {
    es: "¿A quién vas a conocer primero?",
    en: "Who will you meet first?",
  },
  finalLead: { es: "Ven cuando quieras.", en: "Come whenever you like." },
  facesLabel: {
    es: "Algunos de los perros que te esperan",
    en: "Some of the dogs waiting for you",
  },
};
