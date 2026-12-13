/*
 * Share image of a dog: /og/es/amanda.jpg. Made on request, like the profile, so
 * a new dog has its image without a new release.
 * */
import type { APIRoute } from "astro";
import { getDogBySlug } from "@/api/dogs";
import type { Dog } from "@/api/types/dog";
import { renderDogShareImage } from "@/helpers/share-image.ts";
import { LOCALES, type Lang } from "@/i18n";

export const prerender = false;

const ONE_DAY = "public, max-age=86400";
const FALLBACK_IMAGE = "/og.png";

const notFound = () =>
  new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });

async function findDog(slug: string, lang: Lang): Promise<Dog | null> {
  try {
    const dog = await getDogBySlug(slug, lang);
    return dog && dog.status !== "draft" ? dog : null;
  } catch (error) {
    console.error(`Share image: error fetching ${slug}:`, error);
    return null;
  }
}

export const GET: APIRoute = async ({ params, redirect }) => {
  const { lang, slug } = params;
  if (!slug || !lang || !Object.hasOwn(LOCALES, lang)) return notFound();

  const dog = await findDog(slug, lang);
  if (!dog) return notFound();

  try {
    const { image, isComplete } = await renderDogShareImage(dog, lang);
    return new Response(new Uint8Array(image), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": isComplete ? ONE_DAY : "no-store",
      },
    });
  } catch (error) {
    console.error(`Share image: error drawing ${slug}:`, error);
    return redirect(FALLBACK_IMAGE);
  }
};
