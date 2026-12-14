import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt =
  'Giovanni, développeur web : l’IA accélère, je garde le volant';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: 'Développeur web à Toulouse',
    title: 'Un site qui vous amène des clients.',
  });
}
