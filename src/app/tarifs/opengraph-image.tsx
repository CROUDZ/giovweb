import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Prix et déroulé d’un projet';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: 'Prix',
    title: 'Des prix clairs, un devis gratuit',
  });
}
