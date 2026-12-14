interface Size {
  width: number;
  height: number;
}

/** Size of the photo that Directus returns for `width`, which never enlarges */
export function getZoomSize({ width, height }: Size, maxWidth: number): Size {
  if (width <= maxWidth) return { width, height };
  return { width: maxWidth, height: Math.round((height * maxWidth) / width) };
}
