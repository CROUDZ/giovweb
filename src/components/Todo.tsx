import { cn } from '@/lib/utils';
import { isTodo } from '@/lib/todo';

// Affiche un texte, ou un encadré bien visible si c'est une information
// manquante (voir src/lib/todo.ts)
export function Text({
  children,
  as: Tag = 'p',
  className,
}: {
  children: string;
  as?: 'p' | 'span' | 'li';
  className?: string;
}) {
  if (!isTodo(children)) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag
      className={cn(
        className,
        'rounded-lg border-2 border-dashed border-[#b4231a] bg-[#fff1ee] px-3 py-2 font-mono text-sm text-[#8a1a12]'
      )}
    >
      {children}
    </Tag>
  );
}
