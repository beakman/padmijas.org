/*
 * The card that social networks show when somebody shares a dog. Everything it
 * needs travels in the bundle except the photo, which comes from Directus.
 * */
import sharp from "sharp";
import { satoriAstroOG } from "satori-astro";
import poppinsMedium from "@fontsource/poppins/files/poppins-latin-500-normal.woff?inline";
import poppinsBold from "@fontsource/poppins/files/poppins-latin-700-normal.woff?inline";
import type { Dog } from "@/api/types/dog";
import { getAssetURL } from "@/api/client";
import background from "@/assets/images/og-background.jpg?inline";
import logo from "@/assets/images/logo.svg?raw";
import { dogList, petStatus } from "@/consts";
import { formatDogFacts } from "@/helpers/dog-facts.ts";
import { useTranslations, type Lang } from "@/i18n";

const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO_SIZE = 480;
const PHOTO_TIMEOUT_MS = 8000;
const JPEG_QUALITY = 85;

// Same colors as the site: foreground, purple-500 and white
const INK = "#09090b";
const RESERVED = "#a855f7";
const PAPER = "#ffffff";

interface Element {
  type: string;
  props: Record<string, unknown>;
}
type Style = Record<string, string | number>;

const box = (style: Style, ...children: Array<Element | string | null>) => ({
  type: "div",
  props: {
    style: { display: "flex", ...style },
    children: children.filter((child) => child !== null),
  },
});
const image = (src: string, width: number, height: number, style?: Style) => ({
  type: "img",
  props: { src, width, height, style },
});

const toDataUri = (type: string, data: Buffer) =>
  `data:${type};base64,${data.toString("base64")}`;
const fromDataUri = (uri: string) =>
  Buffer.from(uri.slice(uri.indexOf(",") + 1), "base64");

const LOGO = toDataUri("image/svg+xml", Buffer.from(logo));
const FONTS = [
  { name: "Poppins", weight: 500 as const, data: fromDataUri(poppinsMedium) },
  { name: "Poppins", weight: 700 as const, data: fromDataUri(poppinsBold) },
];

async function getPhoto(dog: Dog) {
  if (!dog.profile_picture) return null;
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
  length <= 6 ? 120 : length <= 9 ? 100 : 76;

function getTemplate(dog: Dog, lang: Lang, photo: string | null) {
  const t = useTranslations(lang);
  const isReserved = dog.status === "reserved";
  const label =
    dog.status === "reserved" || dog.status === "adopted"
      ? t(petStatus[dog.status])
      : t(dogList.eyebrow);

  return box(
    {
      width: WIDTH,
      height: HEIGHT,
      padding: 64,
      alignItems: "center",
      justifyContent: "space-between",
      backgroundImage: `url(${background})`,
      backgroundSize: `${WIDTH}px ${HEIGHT}px`,
      color: INK,
      fontFamily: "Poppins",
      fontWeight: 500,
    },
    box(
      {
        flexDirection: "column",
        justifyContent: "space-between",
        width: photo ? 552 : WIDTH - 128,
        height: "100%",
      },
      box(
        { alignItems: "center", gap: 20, fontSize: 36, fontWeight: 700 },
        image(LOGO, 88, 88),
        "PAD",
      ),
      box(
        { flexDirection: "column" },
        box(
          {
            fontSize: getNameSize(dog.name),
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          },
          dog.name,
        ),
        box({ marginTop: 12, fontSize: 36 }, formatDogFacts(dog, lang)),
        box(
          {
            alignSelf: "flex-start",
            marginTop: 28,
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: isReserved ? RESERVED : INK,
            color: PAPER,
            fontSize: 30,
          },
          label,
        ),
      ),
      box({ fontSize: 28 }, "padmijas.org"),
    ),
    photo
      ? image(photo, PHOTO_SIZE, PHOTO_SIZE, {
          borderRadius: 999,
          border: `16px solid ${isReserved ? RESERVED : PAPER}`,
        })
      : null,
  );
}

export async function renderDogShareImage(dog: Dog, lang: Lang) {
  // Without the photo the card still has the name and the logo
  const photo = await getPhoto(dog).catch((error) => {
    console.error(`Share image: no photo for ${dog.slug}:`, error);
    return null;
  });
  const svg = await satoriAstroOG({
    width: WIDTH,
    height: HEIGHT,
    template: getTemplate(dog, lang, photo),
  }).toSvg({ fonts: FONTS });

  return {
    image: await sharp(Buffer.from(svg))
      .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
      .toBuffer(),
    isComplete: photo !== null || !dog.profile_picture,
  };
}
