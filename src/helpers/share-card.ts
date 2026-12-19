/*
 * The pieces of the images that social networks show: a card over the dog
 * pattern. Everything travels in the bundle, nothing is downloaded.
 * */
import sharp from "sharp";
import { satoriAstroOG } from "satori-astro";
import poppinsMedium from "@fontsource/poppins/files/poppins-latin-500-normal.woff?inline";
import poppinsBold from "@fontsource/poppins/files/poppins-latin-700-normal.woff?inline";
import background from "@/assets/images/og-background.png?inline";
import logo from "@/assets/images/logo.svg?raw";

const WIDTH = 1200;
const HEIGHT = 630;

// Same colors as the site: foreground, muted, card, primary and purple-500
export const INK = "#09090b";
export const MUTED = "#526884";
export const PAPER = "#ffffff";
export const YELLOW = "#fbeb21";
export const PURPLE = "#2B2A27";

export interface Element {
  type: string;
  props: Record<string, unknown>;
}
export type Style = Record<string, string | number>;

export const box = (
  style: Style,
  ...children: Array<Element | string | null>
) => ({
  type: "div",
  props: {
    style: { display: "flex", ...style },
    children: children.filter((child) => child !== null),
  },
});
export const image = (
  src: string,
  width: number,
  height: number,
  style?: Style,
) => ({
  type: "img",
  props: { src, width, height, style },
});

export const toDataUri = (type: string, data: Buffer) =>
  `data:${type};base64,${data.toString("base64")}`;
const fromDataUri = (uri: string) =>
  Buffer.from(uri.slice(uri.indexOf(",") + 1), "base64");

export const LOGO = toDataUri("image/svg+xml", Buffer.from(logo));
const FONTS = [
  { name: "Poppins", weight: 500 as const, data: fromDataUri(poppinsMedium) },
  { name: "Poppins", weight: 700 as const, data: fromDataUri(poppinsBold) },
];

/** The white card with its frame. `style` places what goes inside. */
const getCard = (style: Style, children: Array<Element | null>) =>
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
        width: "100%",
        height: "100%",
        borderRadius: 20,
        border: `3px solid ${INK}`,
        backgroundColor: PAPER,
        ...style,
      },
      ...children,
    ),
  );

/** Draws the card. Returns a sharp image, so that each one picks its format. */
export async function drawCard(
  style: Style,
  ...children: Array<Element | null>
) {
  const svg = await satoriAstroOG({
    width: WIDTH,
    height: HEIGHT,
    template: getCard(style, children),
  }).toSvg({ fonts: FONTS });
  return sharp(Buffer.from(svg));
}
