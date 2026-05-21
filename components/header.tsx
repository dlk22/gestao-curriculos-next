'use client';

import { Nav } from './nav';
import { FaBriefcase, FaClipboardList } from 'react-icons/fa';

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-600 text-white shadow-lg shadow-brand-800/50">
            <FaBriefcase className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">Sistema de Currículos</p>
            <p className="text-xs text-slate-400">Gestão, filtragem e cadastro ágil</p>
          </div>
        </div>
        <nav className="hidden md:block">
          <Nav />
        </nav>
      </div>
    </header>
  );
}
