// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import type { Multilingual } from "@/i18n";

export const SITE_TITLE: string | Multilingual = {
  en: "🐾 PAD — Domestic Animal Shelter",
  es: "🐾 PAD — Protectora de Animales Domésticos",
};

export const SITE_DESCRIPTION: string | Multilingual = {
  es: "En PAD, nos dedicamos al rescate y adopción de animales domésticos. Ayuda a cambiar la vida de perros y gatos que buscan un hogar amoroso.",
  en: "PAD is dedicated to rescuing and adopting domestic animals. Help change the life of dogs and cats who are searching for a loving home.",
};

export const X_ACCOUNT: string | Multilingual = "@protectora_pad";

export const routes = {
  en: {
    "nuestros-perros": "our-dogs",
    voluntariado: "volunteer",
    contacto: "contact",
  },
};

export const uiStrings = {
  back: {
    en: "Back",
    es: "Volver",
  },
  menu: {
    en: "Menu",
    es: "Menú",
  },
  language: {
    en: "Language",
    es: "Idioma",
  },
  contactHref: {
    en: "/en/contact",
    es: "/es/contacto",
  },
  warning: {
    en: "Hey!",
    es: "Aviso",
  },
  moreInfo: {
    en: "More info",
    es: "Más información",
  },
  donate: {
    en: "Donate",
    es: "Donar",
  },
  donateHref: {
    en: "/en/donations",
    es: "/es/donaciones",
  },
};

export const contactForm = {
  successMessage: {
    en: "Thank you for your message. We will get back to you soon.",
    es: "Gracias por tu mensaje. Te contactaremos pronto.",
  },
  errorMessage: {
    en: "Something went wrong. Please try again or write to us at padmijas@gmail.com.",
    es: "Algo salió mal. Por favor, inténtalo de nuevo o escríbenos a padmijas@gmail.com.",
  },
  nameLabel: {
    en: "Name",
    es: "Nombre",
  },
  namePlaceholder: {
    en: "Your name",
    es: "Tu nombre",
  },
  messageLabel: {
    en: "Message",
    es: "Mensaje",
  },
  messagePlaceholder: {
    en: "Your message",
    es: "Tu mensaje",
  },
  submitButton: {
    en: "Submit",
    es: "Enviar",
  },
  errorInvalidName: {
    en: "Please enter your name.",
    es: "Por favor, introduce tu nombre.",
  },
  errorInvalidEmail: {
    en: "Email is not valid.",
    es: "El correo electrónico no es válido.",
  },
  errorInvalidMessage: {
    en: "Your message is too short or too long.",
    es: "Tu mensaje es demasiado corto o demasiado largo.",
  },
  errorInvalidCaptcha: {
    en: "We could not verify that you are not a robot. Please try again or write to us at padmijas@gmail.com.",
    es: "No hemos podido verificar que no eres un robot. Inténtalo de nuevo o escríbenos a padmijas@gmail.com.",
  },
  errorInvalidDisclaimer: {
    en: "Please accept to continue.",
    es: "Debes aceptarlo para continuar.",
  },
  disclaimer: {
    en: "By submitting this form, you acknowledge and agree to the collection of your personal information.",
    es: "Al enviar este formulario de contacto, reconoces y aceptas la recopilación de tu información personal.",
  },
};

export const petCard = {
  isAdopted: {
    en: "Adopted",
    es: "Adoptado",
  },
  isReserved: {
    en: "Reserved",
    es: "Reservado",
  },
};

export const petStatus = {
  adopted: {
    en: "Adopted",
    es: "Adoptado",
  },
  reserved: {
    en: "Reserved",
    es: "Reservado",
  },
};

export const singleDog = {
  adoptmeButton: {
    en: "Adopt me",
    es: "Adóptame",
  },
  sizeLabel: {
    en: "Size",
    es: "Tamaño",
  },
  breedLabel: {
    en: "Breed",
    es: "Raza",
  },
  genderLabel: {
    en: "Sex",
    es: "Sexo",
  },
  male: {
    en: "Male",
    es: "Macho",
  },
  female: {
    en: "Female",
    es: "Hembra",
  },
  ageLabel: {
    en: "Age",
    es: "Edad",
  },
  born: {
    en: "born in",
    es: "nació en",
  },
  photosLabel: {
    en: "Photos of",
    es: "Fotos de",
  },
  photoLabel: {
    en: "See photo",
    es: "Ver foto",
  },
  shareLabel: {
    en: "Share",
    es: "Compartir",
  },
  sizes: {
    s: { en: "Small", es: "Pequeño" },
    m: { en: "Medium", es: "Mediano" },
    l: { en: "Large", es: "Grande" },
    xl: { en: "Extra large", es: "Muy grande" },
  },
  vaccinatedLabel: {
    en: "Vaccinated",
    es: "Vacunado",
  },
  microchippedLabel: {
    en: "Microchipped",
    es: "Microchip",
  },
  sterilizedLabel: {
    en: "Sterilized",
    es: "Esterilizado",
  },
};

export const dogList = {
  eyebrow: {
    en: "Looking for a home",
    es: "En busca de un hogar",
  },
  title: {
    en: "Our dogs",
    es: "Nuestros perros",
  },
  description: {
    en: "Visit us regularly and meet our new arrivals",
    es: "Visítanos regularmente y conoce a nuestros recién llegados peludos",
  },
  searchLabel: {
    en: "Search by name",
    es: "Buscar por nombre",
  },
  searchPlaceholder: {
    en: "Search by name…",
    es: "Buscar por nombre…",
  },
  searchButton: {
    en: "Search",
    es: "Buscar",
  },
  statusLabel: {
    en: "Status",
    es: "Estado",
  },
  inAdoption: {
    en: "In adoption",
    es: "En adopción",
  },
  all: {
    en: "All",
    es: "Todos",
  },
  emptyTitle: {
    en: "We're sorry!",
    es: "¡Lo sentimos!",
  },
  emptyDescription: {
    en: "Your search did not return any results.",
    es: "Tu búsqueda no ha devuelto resultados.",
  },
};

export const tablerIconMap = {
  supervised_user_circle: "tabler:user-circle",
  fire_truck: "tabler:truck",
  home: "tabler:home-heart",
  groups: "tabler:users-group",
  av_timer: "tabler:clock",
  fastfood: "tabler:bowl",
  sound_detection_dog_barking: "tabler:dog",
};
