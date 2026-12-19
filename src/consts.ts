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
    en: "Animal shelter in Mijas Costa.",
    es: "Protectora de animales en Mijas Costa.",
  },
};

export const contactForm = {
  successTitle: { en: "Message sent!", es: "¡Mensaje enviado!" },
  successMessage: {
    en: "We'll reply by email as soon as we can.",
    es: "Te contestaremos por correo lo antes posible.",
  },
  successDogs: { en: "Meanwhile, see the dogs", es: "Mientras, mira los perros" },
  errorMessage: {
    en: "We couldn't send your message. Try again in a few minutes, or email us at padmijas@gmail.com.",
    es: "No hemos podido enviar tu mensaje. Inténtalo de nuevo en unos minutos o escríbenos a padmijas@gmail.com.",
  },
  nameLabel: {
    en: "Name",
    es: "Nombre",
  },
  namePlaceholder: {
    en: "Your name",
    es: "Cómo te llamas",
  },
  messageLabel: {
    en: "Message",
    es: "Mensaje",
  },
  messagePlaceholder: {
    en: "Tell us which dog you like, or how we can help.",
    es: "Cuéntanos qué perro te interesa o en qué podemos ayudarte.",
  },
  submitButton: {
    en: "Send message",
    es: "Enviar mensaje",
  },
  errorInvalidName: {
    en: "Enter your name.",
    es: "Escribe tu nombre.",
  },
  errorInvalidEmail: {
    en: "Check your email address: it should look like name@example.com.",
    es: "Revisa el correo: debe ser como nombre@ejemplo.com.",
  },
  errorInvalidMessage: {
    en: "Write a message of at least 3 characters.",
    es: "Escribe un mensaje de al menos 3 caracteres.",
  },
  errorTiming: {
    en: "We couldn't send it. Wait a few seconds and press Send again. If it keeps failing, email us at padmijas@gmail.com.",
    es: "No hemos podido enviarlo. Espera unos segundos y pulsa Enviar otra vez. Si sigue fallando, escríbenos a padmijas@gmail.com.",
  },
  errorInvalidDisclaimer: {
    en: "Accept the privacy policy to send your message.",
    es: "Acepta la política de privacidad para enviar el mensaje.",
  },
  disclaimer: {
    en: "I have read and accept the {link}privacy policy{/link}.",
    es: "He leído y acepto la {link}política de privacidad{/link}.",
  },
  privacyHref: {
    en: "/en/privacy-policy/",
    es: "/es/politica-de-privacidad/",
  },
  emailLabel: {
    en: "Email",
    es: "Correo electrónico",
  },
  emailPlaceholder: {
    en: "you@email.com",
    es: "tu@correo.com",
  },
  topicLabel: {
    en: "Topic (optional)",
    es: "Tema (opcional)",
  },
  topicNone: { en: "Choose one", es: "Elige uno" },
  /** The same keys as CONTACT_TOPICS in helpers/contact.ts */
  topics: {
    adoptar: { en: "Adopting", es: "Adoptar" },
    acogida: { en: "Fostering", es: "Casa de acogida" },
    voluntariado: { en: "Volunteering", es: "Voluntariado" },
    donaciones: { en: "Donations", es: "Donaciones" },
    otro: { en: "Something else", es: "Otra cosa" },
  },
};

export const contactPage = {
  metaTitle: {
    es: "Contacto | PAD, protectora de animales de Mijas Costa",
    en: "Contact | PAD, animal shelter in Mijas Costa",
  },
  metaDescription: {
    es: "Escribe a PAD para adoptar, ser casa de acogida, colaborar o resolver cualquier duda, o ven a vernos al refugio de Mijas Costa.",
    en: "Write to PAD to adopt, foster, help or ask anything, or come and see us at the shelter in Mijas Costa.",
  },
  eyebrow: { es: "Contacto", en: "Contact" },
  title: { es: "Escríbenos", en: "Write to us" },
  lead: {
    es: "Te contestamos por correo.",
    en: "We'll reply by email.",
  },
  formLabel: { es: "Formulario de contacto", en: "Contact form" },
  otherWays: { es: "Otras formas de contactar", en: "Other ways to reach us" },
  comeTitle: { es: "Ven al refugio", en: "Come to the shelter" },
  hoursTitle: { es: "Horario de visitas", en: "Visiting hours" },
  findUsTitle: { es: "También nos encuentras en", en: "You can also find us on" },
  faqTitle: { es: "Quizá ya esté respondido", en: "It may already be answered" },
  faqAll: { es: "Ver todas las preguntas", en: "See all the questions" },
  faqHref: { es: "/es/preguntas-frecuentes/", en: "/en/faq/" },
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
    es: "Foto muy pronto",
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
    en: "Adopting costs €{fee} and includes vaccines, deworming, neutering, microchip and passport.",
  },
  adoptedNote: {
    es: "{name} ya tiene familia. Mira quién sigue esperando.",
    en: "{name} already has a family. See who is still waiting.",
  },
  about: { es: "Así es {name}", en: "Meet {name}" },
  born: { es: "Nació", en: "Born" },
  atShelterSince: { es: "En el refugio desde", en: "At the shelter since" },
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
    en: "Come to the shelter and go for a walk with her. We're open every day of the week.",
  },
  meetStepTextMale: {
    es: "Ven a verlo al refugio y sal a pasear con él. Abrimos todos los días de la semana.",
    en: "Come to the shelter and go for a walk with him. We're open every day of the week.",
  },
  moreEyebrow: { es: "Nuestros perros", en: "Our dogs" },
  moreTitle: { es: "También te esperan", en: "They're waiting too" },
  allDogs: { es: "Ver todos los perros", en: "See all the dogs" },
  adoptShort: { es: "Adoptar", en: "Adopt" },
  reservedTitleFemale: { es: "{name} está reservada", en: "{name} is reserved" },
  reservedTitleMale: { es: "{name} está reservado", en: "{name} is reserved" },
  reservedTextFemale: {
    es: "Una familia está en proceso de adoptarla. Si no sale adelante, volverá a estar disponible aquí.",
    en: "A family is in the process of adopting her. If it falls through, she'll be available here again.",
  },
  reservedTextMale: {
    es: "Una familia está en proceso de adoptarlo. Si no sale adelante, volverá a estar disponible aquí.",
    en: "A family is in the process of adopting him. If it falls through, he'll be available here again.",
  },
  otherDogs: { es: "Ver otros perros", en: "See other dogs" },
  close: { es: "Cerrar", en: "Close" },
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
    en: "They all live at the shelter. Come and meet them, and we'll help you choose.",
    es: "Todos viven en el refugio. Ven a conocerlos y te ayudamos a elegir.",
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
    en: "Come to the shelter and we'll help you choose.",
    es: "Ven al refugio y te ayudamos a elegir.",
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
    en: "Become a foster home.",
    es: "Hazte casa de acogida.",
  },
  cantAdoptLink: {
    en: "Become a foster home",
    es: "Ser casa de acogida",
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
      en: "We can't find this page",
    },
    description: {
      es: "Puede que la dirección haya cambiado o que el perro que buscas ya tenga un hogar.",
      en: "The address may have changed, or the dog you're looking for may already have a home.",
    },
  },
  500: {
    eyebrow: { es: "Error 500", en: "Error 500" },
    title: { es: "Algo no ha ido bien", en: "Something went wrong" },
    description: {
      es: "Inténtalo de nuevo en unos minutos.",
      en: "Try again in a few minutes.",
    },
  },
  dogs: { es: "Ver los perros", en: "See the dogs" },
  home: { es: "Ir a la portada", en: "Go to the home page" },
  retry: { es: "Volver a intentarlo", en: "Try again" },
  writeToUs: { es: "Si sigue pasando, escríbenos a", en: "If it keeps happening, write to us at" },
  waiting: { es: "Te están esperando", en: "They're waiting for you" },
  allDogs: { es: "Ver todos los perros", en: "See all the dogs" },
};

export const faqPage = {
  metaTitle: {
    es: "Preguntas frecuentes sobre adopción | PAD Mijas Costa",
    en: "Frequently asked questions about adoption | PAD Mijas Costa",
  },
  metaDescription: {
    es: "Resuelve tus dudas sobre adopción, voluntariado y cómo apoyar a la Protectora de Animales Domésticos (PAD) de Mijas Costa.",
    en: "Answers to your questions about adoption, volunteering and how to support PAD, the animal shelter of Mijas Costa.",
  },
  eyebrow: { es: "Preguntas frecuentes", en: "Frequently asked questions" },
  title: { es: "Despeja tus dudas", en: "Got questions?" },
  lead: {
    es: "Las dudas más habituales sobre adoptar y ayudar. Si la tuya no está aquí, escríbenos.",
    en: "The most common questions about adopting and helping. If yours isn't here, write to us.",
  },
  asideLabel: { es: "Si te queda alguna duda", en: "If you still have a question" },
  notHereTitle: { es: "¿No está tu pregunta?", en: "Can't find your question?" },
  notHereText: {
    es: "Escríbenos por correo o por mensaje privado en Instagram o Facebook, y te contestamos.",
    en: "Write to us by email or send a private message on Instagram or Facebook, and we'll reply.",
  },
  writeToUs: { es: "Escríbenos", en: "Write to us" },
  visitTitle: { es: "Pásate por el refugio", en: "Drop by the shelter" },
  visitText: {
    es: "Muchas dudas se resuelven en persona, mientras conoces a los perros.",
    en: "Many questions are answered in person, while you meet the dogs.",
  },
  endTitle: {
    es: "Ahora, ven a conocerlos",
    en: "Now come and meet them",
  },
  seeDogs: { es: "Ver los perros", en: "See the dogs" },
};

/** The pages of Directus at /es/{slug}/ */
export const genericPage = {
  contents: { es: "En esta página", en: "On this page" },
  updated: { es: "Actualizado el", en: "Updated on" },
};

/** /es/eventos/ and /en/events/ */
export const eventsPage = {
  metaTitle: {
    es: "Eventos solidarios en Mijas Costa (Málaga) | PAD",
    en: "Charity events in Mijas Costa (Málaga) | PAD",
  },
  metaDescription: {
    es: "Eventos solidarios de PAD, la protectora de animales de Mijas Costa: conciertos, mercadillos y jornadas para ayudar a nuestros perros a encontrar un hogar.",
    en: "Charity events of PAD, the animal shelter of Mijas Costa: concerts, charity markets and open days to help our dogs find a home.",
  },
  eyebrow: { es: "Eventos", en: "Events" },
  title: { es: "Eventos solidarios", en: "Charity events" },
  lead: {
    es: "Conciertos, mercadillos y jornadas a beneficio del refugio.",
    en: "Concerts, charity markets and open days for the shelter.",
  },
  upcoming: { es: "Próximos eventos", en: "Upcoming events" },
  past: { es: "Eventos anteriores", en: "Past events" },
  directions: { es: "Cómo llegar", en: "Get directions" },
  addToCalendar: { es: "Añadir al calendario", en: "Add to calendar" },
  emptyTitle: {
    es: "Ahora no hay ningún evento a la vista",
    en: "There are no events coming up right now",
  },
  emptyText: {
    es: "Los anunciamos en Instagram y Facebook en cuanto tienen fecha. Mientras tanto, puedes venir al refugio cualquier día a conocer a los perros.",
    en: "We announce them on Instagram and Facebook as soon as they have a date. In the meantime, you can come to the shelter any day to meet the dogs.",
  },
  followInstagram: { es: "Síguenos en Instagram", en: "Follow us on Instagram" },
  seeDogs: { es: "Ver los perros", en: "See the dogs" },
  endTitle: {
    es: "¿Quieres organizar algo a beneficio del refugio?",
    en: "Would you like to organise something for the shelter?",
  },
  writeToUs: { es: "Escríbenos", en: "Write to us" },
};

export const mapEmbed = {
  show: { es: "Ver mapa", en: "Show map" },
  note: { es: "Se carga desde Google Maps", en: "Loads from Google Maps" },
};
