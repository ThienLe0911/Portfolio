import { ImageResponse } from 'next/og';
import { OgCard, ogAlt } from './components/og/OgCard';

export const alt = ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(<OgCard />, size);
}
