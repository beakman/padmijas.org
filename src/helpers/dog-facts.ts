import type { Dog } from "../api/types/dog.ts";
import { singleDog } from "../consts.ts";
import { formatAge } from "./dog.ts";

type DogFacts = Pick<Dog, "gender" | "size"> & {
  birth_date?: Dog["birth_date"] | string | null;
};

/** "9 años · Hembra · Mediano". Leaves out what is not known. */
export function formatDogFacts(
  { birth_date, gender, size }: DogFacts,
  lang: string,
  now?: Date,
) {
  const translate = (text?: Record<string, string>) => text?.[lang] ?? text?.es;
  const sizes: Record<string, Record<string, string>> = singleDog.sizes;
  return [
    birth_date && formatAge(birth_date, lang, now),
    translate(gender === "male" ? singleDog.male : singleDog.female),
    translate(sizes[size]),
  ]
    .filter(Boolean)
    .join(" · ");
}
