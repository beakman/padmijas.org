import type { Dog } from "../api/types/dog.ts";
import { singleDog } from "../consts.ts";
import { formatAge } from "./dog.ts";

type DogFacts = Pick<Dog, "gender" | "size"> & {
  birth_date?: Dog["birth_date"] | string | null;
};

export interface DogFact {
  label: string;
  value: string;
}

/**
 * What introduces a dog at a glance: age, sex and size. Breed and health stay
 * out on purpose, a dog should not be chosen or ruled out because of them.
 * */
export function getDogFacts(
  { birth_date, gender, size }: DogFacts,
  lang: string,
  now?: Date,
): DogFact[] {
  const translate = (text?: Record<string, string>) =>
    text?.[lang] ?? text?.es ?? "";
  const sizes: Record<string, Record<string, string>> = singleDog.sizes;
  return [
    {
      label: translate(singleDog.ageLabel),
      value: birth_date ? formatAge(birth_date, lang, now) : "",
    },
    {
      label: translate(singleDog.genderLabel),
      value: translate(gender === "male" ? singleDog.male : singleDog.female),
    },
    { label: translate(singleDog.sizeLabel), value: translate(sizes[size]) },
  ].filter(({ value }) => value);
}

/** "9 años · Hembra · Mediano". Leaves out what is not known. */
export function formatDogFacts(dog: DogFacts, lang: string, now?: Date) {
  return getDogFacts(dog, lang, now)
    .map(({ value }) => value)
    .join(" · ");
}
