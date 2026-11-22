import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'L’assistant IA de Giovanni';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: 'Assistant',
    title: 'Une question ? Demandez à mon assistant',
  });
}
