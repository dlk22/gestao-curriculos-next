'use client';

import { FaGithub } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-400 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Sistema de Currículos. Desenvolvido em Next.js.</p>
        <a href="https://github.com/" className="inline-flex items-center gap-2 text-brand-200 hover:text-brand-100">
          <FaGithub /> Repositório
        </a>
      </div>
    </footer>
  );
}
