import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Les avis, tels quels';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: 'Avis', title: 'Les avis, tels quels' });
}
