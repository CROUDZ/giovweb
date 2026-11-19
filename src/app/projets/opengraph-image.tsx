import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Projets et études de cas de Giovanni';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: 'Projets',
    title: 'Des études de cas, pas des vitrines',
  });
}
