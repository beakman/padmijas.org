/*
 * Share image of the pages that do not have their own
 * */
import type { APIRoute } from "astro";
import { box, drawCard, image, LOGO, MUTED } from "@/helpers/share-card.ts";

const LOGO_SIZE = 320;

export const GET: APIRoute = async () => {
  const card = await drawCard(
    { gap: 64, padding: "0 72px" },
    image(LOGO, LOGO_SIZE, LOGO_SIZE),
    box(
      { flexDirection: "column", flex: 1, minWidth: 0 },
      box(
        {
          fontSize: 140,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: "-0.03em",
        },
        "PAD",
      ),
      box(
        { marginTop: 20, fontSize: 44, fontWeight: 700, lineHeight: 1.2 },
        "Protectora de Animales Domésticos",
      ),
      box({ marginTop: 20, fontSize: 34, color: MUTED }, "Mijas Costa, Málaga"),
    ),
  );
  const png = await card.png({ palette: true }).toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
