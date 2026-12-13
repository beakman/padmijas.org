import type { Dog } from "../api/types/dog.ts";
import { singleDog } from "../consts.ts";
import { formatAge } from "./dog.ts";

type DogSummary = Pick<Dog, "name" | "gender" | "size"> & {
  status: string;
  birth_date?: Dog["birth_date"] | string | null;
};

const SIZES: Record<string, Record<string, string>> = singleDog.sizes;

const joinWords = (words: Array<string | undefined | false | null>) =>
  words.filter(Boolean).join(" ");

function getSpanish(dog: DogSummary, now?: Date) {
  const { name, status } = dog;
  const isMale = dog.gender === "male";
  const kind = isMale ? "perro" : "perra";
  const ending = isMale ? "o" : "a";
  const size = SIZES[dog.size]?.es.toLowerCase();
  const intro = joinWords([
    name,
    "es",
    isMale ? "un perro" : "una perra",
    dog.birth_date && `de ${formatAge(dog.birth_date, "es", now)}`,
    size && `${dog.birth_date ? "y" : "de"} tamaño ${size}`,
  ]);

  if (status === "adopted") {
    return {
      title: `${name}, ${kind} adoptad${ending} en Mijas (Málaga) | PAD`,
      socialTitle: `${name} ya tiene un hogar`,
      description: `${intro}. Ya tiene familia gracias a PAD, la protectora de Mijas Costa (Málaga). Conoce a los perros que todavía la buscan.`,
    };
  }
  const isReserved = status === "reserved";
  return {
    title: `${name}, ${kind} en adopción en Mijas (Málaga) | PAD`,
    socialTitle: isReserved
      ? `${name} está reservad${ending}`
      : `${name} busca un hogar lleno de amor`,
    description: `${intro}. ${isReserved ? `Ahora está reservad${ending}` : "Busca familia"} en PAD, la protectora de Mijas Costa (Málaga). Conócel${ending} y descubre cómo adoptar.`,
  };
}

function getEnglish(dog: DogSummary, now?: Date) {
  const { name, status } = dog;
  const size = SIZES[dog.size]?.en.toLowerCase();
  const intro = joinWords([
    name,
    "is",
    size && /^[aeiou]/.test(size) ? "an" : "a",
    size,
    dog.gender === "male" ? "male dog" : "female dog",
    dog.birth_date && `aged ${formatAge(dog.birth_date, "en", now)}`,
  ]);

  if (status === "adopted") {
    return {
      title: `${name}, dog adopted in Mijas (Málaga), Spain | PAD`,
      socialTitle: `${name} already has a home`,
      description: `${intro}, who found a family thanks to PAD, the animal shelter in Mijas Costa (Málaga), Spain. Meet the dogs still looking for one.`,
    };
  }
  const isReserved = status === "reserved";
  return {
    title: `${name}, dog for adoption in Mijas (Málaga), Spain | PAD`,
    socialTitle: isReserved
      ? `${name} is reserved`
      : `${name} is looking for a home full of love`,
    description: `${intro}, ${isReserved ? "currently reserved" : "looking for a family"} at PAD, the animal shelter in Mijas Costa (Málaga), Spain. Find out how to adopt.`,
  };
}

/**
 * Texts for search engines and social networks. Like the share image, they say
 * nothing about breed or health.
 * */
export const getDogSeo = (dog: DogSummary, lang: string, now?: Date) =>
  lang === "en" ? getEnglish(dog, now) : getSpanish(dog, now);
