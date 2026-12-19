/*
 * Frequently asked questions. The id is the anchor of each one:
 * /es/preguntas-frecuentes/#pregunta-coste opens "¿Cuánto cuesta adoptar?".
 * {fee} becomes ADOPTION_FEE.
 */
import { ADOPTION_FEE } from "@/content/settings";

type Text = Record<"es" | "en", string>;

const FAQS: Array<{ id: string; question: Text; answer: Text }> = [
  {
    id: "adoptar",
    question: { es: "¿Cómo puedo adoptar?", en: "How can I adopt?" },
    answer: {
      es: "Ven al refugio a conocer al perro que te interesa. Si decides adoptarlo, te pediremos tus datos y te enviaremos por correo un formulario con algunas preguntas. Si cumples los requisitos, lo reservamos, y cuando tenga todas sus vacunas y revisiones al día, se va contigo.",
      en: "Come to the shelter to meet the dog you're interested in. If you decide to adopt them, we'll ask for your details and email you a form with a few questions. If you meet the requirements, we reserve the dog, and once all their vaccines and check-ups are up to date, they go home with you.",
    },
  },
  {
    id: "coste",
    question: { es: "¿Cuánto cuesta adoptar?", en: "How much does adopting cost?" },
    answer: {
      es: "{fee} €. Cubre el microchip, el pasaporte, la vacuna de la rabia, la vacuna polivalente y la castración, que es obligatoria sin excepciones.\n\nNo ganamos dinero con la adopción: es lo que cuesta todo eso.",
      en: "€{fee}. It covers the microchip, the passport, the rabies vaccine, the multi-disease vaccine and neutering, which is compulsory with no exceptions.\n\nWe make no money from adoptions: that is what all of it costs.",
    },
  },
  {
    id: "cachorros",
    question: { es: "¿Tenéis cachorros en adopción?", en: "Do you have puppies for adoption?" },
    answer: {
      es: "A veces sí, pero suelen estar en casas de acogida y no en el refugio, por su seguridad. Si te interesa alguno, escríbenos y te explicamos cómo conocerlo.",
      en: "Sometimes, but they usually stay in foster homes rather than at the shelter, for their safety. If you're interested in one, write to us and we'll explain how to meet them.",
    },
  },
  {
    id: "donaciones",
    question: { es: "¿Qué donaciones necesitáis más?", en: "What donations do you need most?" },
    answer: {
      es: "Cualquier ayuda sirve. Lo que más usamos a diario es pienso, latas de comida y salchichas; arroz y macarrones; productos de limpieza como fregasuelos, lejía y detergente; y mantas y toallas para sus camas.",
      en: "Any help is welcome. What we use most every day is dry food, tins of food and sausages; rice and pasta; cleaning products such as floor cleaner, bleach and detergent; and blankets and towels for their beds.",
    },
  },
  {
    id: "voluntariado",
    question: { es: "¿Cómo puedo hacer voluntariado?", en: "How can I volunteer?" },
    answer: {
      es: "Ven en horario de visitas y rellena una ficha con tus datos de contacto. Desde ese día puedes pasear a los perros. No hay horario fijo: vienes cuando puedas, aunque pase un mes entre visita y visita.",
      en: "Come during visiting hours and fill in a form with your contact details. From that day on you can walk the dogs. There's no fixed schedule: come when you can, even if a month goes by between visits.",
    },
  },
];

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const getFaqs = (lang: string): Faq[] => {
  const key = lang === "en" ? "en" : "es";
  return FAQS.map(({ id, question, answer }) => ({
    id,
    question: question[key],
    answer: answer[key].replaceAll("{fee}", String(ADOPTION_FEE)),
  }));
};
