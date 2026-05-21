import { cn } from '../../lib/utils';
import type { HTMLAttributes } from 'react';

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-[0_18px_60px_-32px_rgba(79,70,229,0.6)]',
        className,
      )}
      {...props}
    />
  );
}
