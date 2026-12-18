// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import type { Multilingual } from "@/i18n";

export const SITE_TITLE: Multilingual = {
  en: "Animal shelter in Mijas Costa (Málaga), Spain | PAD",
  es: "Protectora de animales en Mijas Costa (Málaga) | PAD",
};

export const SITE_DESCRIPTION: Multilingual = {
  es: "PAD es la Protectora de Animales Domésticos de Mijas Costa (Málaga). Adopta un perro, hazte voluntario, socio o casa de acogida y ayúdanos a darles un hogar.",
  en: "PAD is a non-profit animal shelter in Mijas Costa (Málaga), Spain. Adopt a dog, volunteer, foster or become a member and help us find them a home.",
};

export const OG_LOCALES: Record<string, string> = { es: "es_ES", en: "en_GB" };

/** For the titles of the pages from Directus: "Hazte socio | PAD Mijas Costa" */
export const TITLE_SUFFIX = " | PAD Mijas Costa";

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
    en: "/en/contact/",
    es: "/es/contacto/",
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
    en: "/en/donations/",
    es: "/es/donaciones/",
  },
  adopt: {
    en: "Adopt",
    es: "Adoptar",
  },
  adoptHref: {
    en: "/en/i-want-to-adopt/",
    es: "/es/quiero-adoptar/",
  },
  fosterHref: {
    en: "/en/volunteer/",
    es: "/es/casa-de-acogida/",
  },
  home: {
    en: "PAD, home page",
    es: "PAD, inicio",
  },
  mainNav: {
    en: "Main",
    es: "Principal",
  },
  closeMenu: {
    en: "Close the menu",
    es: "Cerrar el menú",
  },
  footerTagline: {
    en: "Animal shelter in Mijas. Thank you for helping us find them a home.",
    es: "Protectora de animales en Mijas. Gracias por ayudarnos a encontrarles casa.",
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

/** The card of a dog, in lists and on the home page */
export const dogCard = {
  noPhoto: {
    en: "Photo coming soon",
    es: "Pronto, su foto",
  },
  reservedFemale: {
    en: "Reserved",
    es: "Reservada",
  },
  reservedMale: {
    en: "Reserved",
    es: "Reservado",
  },
  adoptedFemale: {
    en: "Adopted",
    es: "Adoptada",
  },
  adoptedMale: {
    en: "Adopted",
    es: "Adoptado",
  },
  /** For screen readers: "Piper, perra de 3 años en adopción" */
  altFemale: {
    en: "{name}, female dog, {age}, up for adoption",
    es: "{name}, perra de {age} en adopción",
  },
  altMale: {
    en: "{name}, male dog, {age}, up for adoption",
    es: "{name}, perro de {age} en adopción",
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
  birthday: {
    en: "It's my birthday! I'm {age} years old today",
    es: "¡Hoy es mi cumpleaños! Cumplo {age} años",
  },
  firstBirthday: {
    en: "It's my birthday! I'm 1 year old today",
    es: "¡Hoy es mi cumpleaños! Cumplo 1 año",
  },
  photosLabel: {
    en: "Photos of",
    es: "Fotos de",
  },
  photoLabel: {
    en: "See photo",
    es: "Ver foto",
  },
  zoomLabel: {
    en: "Enlarge the photo",
    es: "Ampliar la foto",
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

/** The page of a dog. Spanish needs the sex of the dog in some of them */
export const dogProfile = {
  back: { es: "Nuestros perros", en: "Our dogs" },
  inAdoption: { es: "En adopción", en: "Up for adoption" },
  adopt: { es: "Quiero adoptar a {name}", en: "I want to adopt {name}" },
  meetFemale: { es: "Ven a conocerla", en: "Come and meet her" },
  meetMale: { es: "Ven a conocerlo", en: "Come and meet him" },
  fee: {
    es: "Adoptar cuesta {fee} € e incluye vacunas, desparasitación, castración, microchip y pasaporte.",
    en: "Adopting costs {fee} € and includes vaccines, deworming, neutering, microchip and passport.",
  },
  adoptedNote: {
    es: "{name} ya tiene familia. Mira quién sigue esperando.",
    en: "{name} already has a family. See who is still waiting.",
  },
  about: { es: "Así es {name}", en: "Meet {name}" },
  born: { es: "Nació", en: "Born" },
  shareFemale: {
    es: "Compártela, puede que alguien la esté buscando",
    en: "Share her, someone may be looking for her",
  },
  shareMale: {
    es: "Compártelo, puede que alguien lo esté buscando",
    en: "Share him, someone may be looking for him",
  },
  inPerson: { es: "En persona es mejor", en: "Better in person" },
  seeFemale: { es: "Ven a verla", en: "Come and see her" },
  seeMale: { es: "Ven a verlo", en: "Come and see him" },
  stepsEyebrow: { es: "Adoptar", en: "Adopt" },
  stepsTitle: { es: "Así se adopta a {name}", en: "How to adopt {name}" },
  meetStepFemale: { es: "Conócela", en: "Meet her" },
  meetStepMale: { es: "Conócelo", en: "Meet him" },
  meetStepTextFemale: {
    es: "Ven a verla al refugio y sal a pasear con ella. Abrimos todos los días de la semana.",
    en: "Come to the shelter and go for a walk with her. We are open every day of the week.",
  },
  meetStepTextMale: {
    es: "Ven a verlo al refugio y sal a pasear con él. Abrimos todos los días de la semana.",
    en: "Come to the shelter and go for a walk with him. We are open every day of the week.",
  },
  moreEyebrow: { es: "Nuestros perros", en: "Our dogs" },
  moreTitle: { es: "También te esperan", en: "They are waiting too" },
  allDogs: { es: "Ver todos los perros", en: "See all the dogs" },
  adoptShort: { es: "Adoptar", en: "Adopt" },
};

/** The names are those of the options of PhotoSwipe */
export const photoZoom = {
  closeTitle: {
    en: "Close",
    es: "Cerrar",
  },
  zoomTitle: {
    en: "Zoom",
    es: "Acercar o alejar",
  },
  arrowPrevTitle: {
    en: "Previous photo",
    es: "Foto anterior",
  },
  arrowNextTitle: {
    en: "Next photo",
    es: "Foto siguiente",
  },
  errorMsg: {
    en: "The photo could not be loaded",
    es: "No se ha podido cargar la foto",
  },
};

export const dogList = {
  eyebrow: {
    en: "Our dogs",
    es: "Nuestros perros",
  },
  title: {
    en: "Dogs up for adoption",
    es: "Perros en adopción",
  },
  description: {
    en: "They all live at our shelter, and you can come and meet them any day. Tell us about your home and your routine, and we will help you find the one that fits you best.",
    es: "Todos viven en nuestro refugio y puedes venir a conocerlos cualquier día. Cuéntanos cómo es tu casa y tu día a día, y te ayudamos a encontrar el que mejor encaja contigo.",
  },
  searchLabel: {
    en: "Search by name",
    es: "Buscar por nombre",
  },
  searchPlaceholder: {
    en: "Search by name",
    es: "Busca por nombre",
  },
  searchButton: {
    en: "Search",
    es: "Buscar",
  },
  count: {
    en: "{n} dogs up for adoption",
    es: "{n} perros en adopción",
  },
  emptyTitle: {
    en: "No dog has that name",
    es: "Ningún perro se llama así",
  },
  emptyDescription: {
    en: "Check the spelling, or see all the dogs.",
    es: "Revisa cómo lo has escrito, o mira todos los perros.",
  },
  seeAll: {
    en: "See all the dogs",
    es: "Ver todos los perros",
  },
  notSureTitle: {
    en: "Not sure which one?",
    es: "¿No sabes cuál?",
  },
  notSureText: {
    en: "Come to the shelter and we will help you find the one that fits your home and your pace.",
    es: "Ven al refugio y te ayudamos a encontrar el que encaja con tu casa y tu ritmo.",
  },
  notSureLink: {
    en: "Get directions",
    es: "Cómo llegar",
  },
  cantAdoptTitle: {
    en: "Can't adopt?",
    es: "¿No puedes adoptar?",
  },
  cantAdoptText: {
    en: "Become a foster home. Some time in your home changes everything.",
    es: "Hazte casa de acogida. Un tiempo en tu casa le cambia todo.",
  },
  cantAdoptLink: {
    en: "Learn more",
    es: "Saber más",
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

export const errorPage = {
  404: {
    eyebrow: { es: "Error 404", en: "Error 404" },
    title: {
      es: "No encontramos esta página",
      en: "We cannot find this page",
    },
    description: {
      es: "Puede que la dirección haya cambiado o que el perro que buscas ya tenga un hogar.",
      en: "The address may have changed, or the dog you are looking for may already have a home.",
    },
  },
  500: {
    eyebrow: { es: "Error 500", en: "Error 500" },
    title: { es: "Algo no ha ido bien", en: "Something went wrong" },
    description: {
      es: "Inténtalo de nuevo en unos minutos.",
      en: "Please try again in a few minutes.",
    },
  },
  dogs: { es: "Nuestros perros", en: "Our dogs" },
  home: { es: "Ir a la portada", en: "Go to the home page" },
};
