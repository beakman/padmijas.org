/*
 * Makes the light versions of the photos of the home page and of the logo of
 * the Ministry. Pages are made on request, and Astro would convert these images
 * again in every visit. Run `pnpm images` after changing one of the originals.
 * */
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const IMAGES = [
  {
    input: "hero-bg.jpg",
    output: "home/hero",
    widths: [640, 1024, 1600, 2560],
  },
  { input: "hero-bg-2.jpg", output: "home/volunteers", widths: [1920] },
  { input: "logo-ministerio.png", output: "home/ministry", widths: [800] },
];
const getPath = (name) =>
  fileURLToPath(new URL(`../src/assets/images/${name}`, import.meta.url));

for (const { input, output, widths } of IMAGES) {
  for (const width of widths) {
    const file = getPath(`${output}-${width}.webp`);
    const { size } = await sharp(getPath(input))
      .resize({ width, withoutEnlargement: true })
      .webp()
      .toFile(file);
    console.info(`${file} ${Math.round(size / 1024)} KB`);
  }
}
