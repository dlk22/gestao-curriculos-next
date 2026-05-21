'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { getSavedCurriculos } from '../../../../../lib/storage';
import type { Curriculo } from '../../../../../types/curriculo';
import { Card } from '../../../../../components/ui/card';
import { Button } from '../../../../../components/ui/button';

export default function CurriculoDetalhesPage({ params }: { params: { id: string } }) {
  const [curriculo, setCurriculo] = useState<Curriculo | null>(null);

  useEffect(() => {
    const lista = getSavedCurriculos();
    const found = lista.find((item) => item.id === params.id) ?? null;
    setCurriculo(found);
  }, [params.id]);

  if (!curriculo) {
    return (
      <Card className="rounded-[2rem] border border-slate-800 bg-slate-950 p-10 text-center shadow-sm shadow-slate-950/50">
        <h1 className="text-2xl font-semibold text-slate-100">Currículo não encontrado</h1>
        <p className="mt-3 text-slate-400">Verifique se o candidato já foi cadastrado ou volte para a lista.</p>
        <Link href="/sistema/paginas/curriculos" className="mt-6 inline-flex items-center justify-center rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
          Voltar para lista
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-950 p-6 shadow-sm shadow-slate-950/50 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-brand-100">Detalhes do Currículo</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-100">{curriculo.nome}</h1>
          <p className="mt-1 text-slate-400">{curriculo.cargo}</p>
        </div>
        <Link href="/sistema/paginas/curriculos" className="inline-flex items-center gap-2 rounded-2xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700">
          <FaArrowLeft /> Voltar
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Card className="space-y-6 p-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-[2rem] bg-brand-100">
              <img src={curriculo.imagem} alt={curriculo.nome} className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Contato</p>
              <p className="mt-3 text-slate-100">{curriculo.email}</p>
              <p className="text-slate-100">{curriculo.telefone}</p>
            </div>
          </div>
          <div className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Perfil</p>
            <p className="text-slate-300">{curriculo.resumo}</p>
          </div>
          <div className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Habilidades</p>
            <div className="flex flex-wrap gap-2">
              {curriculo.habilidades.map((skill) => (
                <span key={skill} className="rounded-full bg-brand-900 px-3 py-1 text-xs font-semibold text-brand-100">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-slate-100">Experiências</h2>
            <div className="mt-5 space-y-4">
              {curriculo.experiencias.map((experience) => (
                <div key={experience.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-semibold text-slate-100">{experience.cargo}</p>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300 shadow-sm">{experience.periodo}</span>
                  </div>
                  <p className="text-sm text-slate-400">{experience.empresa}</p>
                  <p className="mt-3 text-slate-400">{experience.descricao}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold text-slate-100">Formações acadêmicas</h2>
            <div className="mt-5 space-y-4">
              {curriculo.formacoes.map((formacao) => (
                <div key={formacao.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-semibold text-slate-100">{formacao.curso}</p>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300 shadow-sm">{formacao.periodo}</span>
                  </div>
                  <p className="text-sm text-slate-400">{formacao.instituicao}</p>
                  <p className="mt-3 text-slate-400">{formacao.descricao}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
