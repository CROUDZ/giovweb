import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Parcours de Giovanni, développeur web';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: 'Parcours',
    title: 'Je code depuis mes 14 ans',
  });
}
