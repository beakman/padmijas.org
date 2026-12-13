/*
 * The card that social networks show when somebody shares a dog. Everything it
 * needs travels in the bundle except the photo, which comes from Directus.
 * */
import sharp from "sharp";
import type { Dog } from "@/api/types/dog";
import { getAssetURL } from "@/api/client";
import dogPlaceholder from "@/assets/images/dog-placeholder.png?inline";
import { petStatus } from "@/consts";
import { getDogFacts } from "@/helpers/dog-facts.ts";
import {
  box,
  drawCard,
  image,
  INK,
  LOGO,
  MUTED,
  PAPER,
  PURPLE,
  toDataUri,
  YELLOW,
} from "@/helpers/share-card.ts";
import { useTranslations, type Lang } from "@/i18n";

const PHOTO_SIZE = 400;
const PHOTO_TIMEOUT_MS = 8000;
const JPEG_QUALITY = 85;

// Tabler icons, the same ones that the dog list uses
const toIcon = (color: string, path: string) =>
  toDataUri(
    "image/svg+xml",
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`,
    ),
  );

const STATUS_STYLES = {
  reserved: {
    background: PURPLE,
    color: PAPER,
    icon: toIcon(PAPER, "M18 7v14l-6-4l-6 4V7a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4"),
  },
  adopted: {
    background: YELLOW,
    color: INK,
    icon: toIcon(INK, "m5 12l5 5L20 7"),
  },
};

async function getPhoto(dog: Dog) {
  if (!dog.profile_picture) return dogPlaceholder;
  // The size that the dog list uses, which Directus already has at hand
  const response = await fetch(getAssetURL(dog.profile_picture.id, "profile"), {
    signal: AbortSignal.timeout(PHOTO_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Directus answered ${response.status}`);
  // Satori cannot read every format that Directus may send
  const photo = await sharp(await response.arrayBuffer())
    .resize(PHOTO_SIZE, PHOTO_SIZE, { fit: "cover" })
    .jpeg({ quality: 95 })
    .toBuffer();
  return toDataUri("image/jpeg", photo);
}

/** Long names get a smaller letter so that they fit next to the photo */
const getNameSize = ({ length }: string) =>
  length <= 6 ? 108 : length <= 9 ? 90 : 68;

function getPhotoWithStatus(dog: Dog, lang: Lang, photo: string) {
  const t = useTranslations(lang);
  const status =
    dog.status === "reserved" || dog.status === "adopted" ? dog.status : null;
  const style = status && STATUS_STYLES[status];

  return box(
    {
      flexDirection: "column",
      alignItems: "center",
      width: PHOTO_SIZE,
      flexShrink: 0,
    },
    image(photo, PHOTO_SIZE, PHOTO_SIZE, {
      borderRadius: 999,
      border: style ? `12px solid ${style.background}` : `3px solid ${INK}`,
    }),
    style &&
      box(
        {
          alignItems: "center",
          gap: 8,
          height: 64,
          marginTop: -48,
          marginBottom: -16,
          padding: "0 28px 0 20px",
          borderRadius: 999,
          backgroundColor: style.background,
          color: style.color,
          fontSize: 30,
          fontWeight: 700,
        },
        image(style.icon, 36, 36),
        t(petStatus[status]).toUpperCase(),
      ),
  );
}

const getNameAndFacts = (dog: Dog, lang: Lang) =>
  box(
    { flexDirection: "column", flex: 1, minWidth: 0 },
    box(
      {
        fontSize: getNameSize(dog.name),
        fontWeight: 700,
        lineHeight: 1.15,
        letterSpacing: "-0.03em",
        wordBreak: "break-word",
      },
      dog.name,
    ),
    box(
      { flexDirection: "column", gap: 8, marginTop: 16, fontSize: 34 },
      ...getDogFacts(dog, lang).map(({ label, value }) =>
        box({}, box({ width: 170, color: MUTED }, label), value),
      ),
    ),
  );

const BRAND = box(
  {
    position: "absolute",
    right: 28,
    bottom: 24,
    alignItems: "center",
    gap: 16,
    fontSize: 34,
    fontWeight: 700,
  },
  image(LOGO, 60, 60),
  "PAD",
);

export async function renderDogShareImage(dog: Dog, lang: Lang) {
  const photo = await getPhoto(dog).catch((error) => {
    console.error(`Share image: no photo for ${dog.slug}:`, error);
    return null;
  });
  const card = await drawCard(
    { gap: 56, padding: "0 56px" },
    getPhotoWithStatus(dog, lang, photo ?? dogPlaceholder),
    getNameAndFacts(dog, lang),
    BRAND,
  );

  return {
    image: await card.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer(),
    // False when the photo exists but could not be loaded this time
    isComplete: photo !== null,
  };
}
