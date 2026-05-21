'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { FaSearch, FaArrowRight } from 'react-icons/fa';
import { Card } from '../../../../components/ui/card';
import { getSavedCurriculos } from '../../../../lib/storage';
import type { Curriculo } from '../../../../types/curriculo';

export default function CurriculosPage() {
  const [curriculos, setCurriculos] = useState<Curriculo[]>([]);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    setCurriculos(getSavedCurriculos());
  }, []);

  useEffect(() => {
    const handler = window.setTimeout(() => setDebouncedQuery(query.trim()), 250);
    return () => window.clearTimeout(handler);
  }, [query]);

  const filtered = useMemo(() => {
    const lower = debouncedQuery.toLowerCase();
    if (!lower) return curriculos;
    return curriculos.filter((item) => item.nome.toLowerCase().includes(lower) || item.cargo.toLowerCase().includes(lower));
  }, [curriculos, debouncedQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-950 p-6 shadow-sm shadow-slate-950/50 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-brand-100">Lista de Currículos</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-100">Talentos disponíveis para contratação</h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative block w-full max-w-md">
            <span className="sr-only">Buscar por nome ou cargo</span>
            <FaSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome ou cargo"
              className="h-11 w-full rounded-2xl border border-slate-800 bg-slate-900 py-3 pl-11 pr-4 text-sm text-slate-100 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-900"
            />
          </label>
          <Link href="/sistema/paginas/curriculos/novo" className="inline-flex items-center justify-center rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
            Cadastrar novo
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.length === 0 ? (
          <Card className="p-8 text-slate-300">
            <p>Nenhum currículo encontrado. Tente outro termo de busca ou cadastre um novo currículo.</p>
          </Card>
        ) : (
          filtered.map((curriculo) => (
            <Card key={curriculo.id} className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">{curriculo.cargo}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-100">{curriculo.nome}</h2>
                </div>
                <span className="rounded-full bg-slate-900 px-4 py-2 text-sm text-slate-300">{curriculo.habilidades.slice(0, 3).join(', ')}</span>
              </div>
              <p className="mt-4 max-h-20 overflow-hidden text-slate-400">{curriculo.resumo}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/sistema/paginas/curriculos/${curriculo.id}`} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700">
                  Ver detalhes <FaArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
