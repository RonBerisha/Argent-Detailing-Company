type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Custom next/image loader.
 * Unsplash is served through imgix, which resizes at the edge and negotiates
 * AVIF/WebP via `auto=format`. Local `/public` assets are returned untouched.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 72));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }
  return src;
}
