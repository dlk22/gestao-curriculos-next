'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '../lib/utils';

const links = [
  { href: '/', label: 'Home' },
  { href: '/sistema/paginas/curriculos', label: 'Currículos' },
  { href: '/sistema/paginas/curriculos/novo', label: 'Cadastro' },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-100">
      {links.map((link) => {
        const active = pathname === link.href || pathname?.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'rounded-full px-4 py-2 transition-colors hover:bg-slate-800',
              active ? 'bg-brand-600 text-white' : 'text-slate-300',
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
