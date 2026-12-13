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
import background from "@/assets/images/og-background.png?inline";
import dogPlaceholder from "@/assets/images/dog-placeholder.png?inline";
import logo from "@/assets/images/logo.svg?raw";
import { petStatus } from "@/consts";
import { getDogFacts } from "@/helpers/dog-facts.ts";
import { useTranslations, type Lang } from "@/i18n";

const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO_SIZE = 400;
const PHOTO_TIMEOUT_MS = 8000;
const JPEG_QUALITY = 85;

// Same colors as the site: foreground, muted, card, primary and purple-500
const INK = "#09090b";
const MUTED = "#526884";
const PAPER = "#ffffff";
const YELLOW = "#fbeb21";
const PURPLE = "#a855f7";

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

const LOGO = toDataUri("image/svg+xml", Buffer.from(logo));
const FONTS = [
  { name: "Poppins", weight: 500 as const, data: fromDataUri(poppinsMedium) },
  { name: "Poppins", weight: 700 as const, data: fromDataUri(poppinsBold) },
];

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

const getTemplate = (dog: Dog, lang: Lang, photo: string) =>
  box(
    {
      width: WIDTH,
      height: HEIGHT,
      padding: 48,
      backgroundImage: `url(${background})`,
      backgroundSize: `${WIDTH}px ${HEIGHT}px`,
      color: INK,
      fontFamily: "Poppins",
      fontWeight: 500,
    },
    box(
      {
        position: "relative",
        alignItems: "center",
        gap: 56,
        width: "100%",
        height: "100%",
        padding: "0 56px",
        borderRadius: 20,
        border: `3px solid ${INK}`,
        backgroundColor: PAPER,
      },
      getPhotoWithStatus(dog, lang, photo),
      getNameAndFacts(dog, lang),
      box(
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
      ),
    ),
  );

export async function renderDogShareImage(dog: Dog, lang: Lang) {
  const photo = await getPhoto(dog).catch((error) => {
    console.error(`Share image: no photo for ${dog.slug}:`, error);
    return null;
  });
  const svg = await satoriAstroOG({
    width: WIDTH,
    height: HEIGHT,
    template: getTemplate(dog, lang, photo ?? dogPlaceholder),
  }).toSvg({ fonts: FONTS });

  return {
    image: await sharp(Buffer.from(svg))
      .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
      .toBuffer(),
    // False when the photo exists but could not be loaded this time
    isComplete: photo !== null,
  };
}
