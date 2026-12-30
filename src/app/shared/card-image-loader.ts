import { ImageLoaderConfig } from '@angular/common';

const WIDTHS = [120, 240, 400];

/** Traduce l'`imageId` di una carta nell'indirizzo dell'immagine su OpenRift. */
export function cardImageLoader({ src, width = 400 }: ImageLoaderConfig): string {
  const available = WIDTHS.find((candidate) => candidate >= width);
  return `https://openrift.app/media/cards/${src}-${available ? `${available}w` : 'full'}.webp`;
}
