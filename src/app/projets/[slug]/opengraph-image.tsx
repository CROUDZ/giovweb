import { getProject, projects } from '@/content/projets';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Étude de cas d’un projet de Giovanni';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  return ogImage({
    eyebrow: `Étude de cas · ${project?.kind ?? 'Projet'}`,
    title: project?.name ?? 'Projet',
  });
}
