import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Comment je travaille : ingénierie assistée par IA';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: 'Comment je travaille',
    title: 'Ingénierie assistée par IA, pas « vibe coding »',
  });
}
