import Link from 'next/link';
import { FaRocket, FaSearch, FaClipboardCheck, FaShieldAlt } from 'react-icons/fa';
import { Card } from '../components/ui/card';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 rounded-[2rem] border border-slate-800 bg-slate-950 p-8 shadow-sm shadow-slate-950/50 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-brand-100">
            Cadastro e gestão de currículos
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
            Transforme a seleção de talentos com uma interface simples e poderosa.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-400">
            Uma aplicação construída em Next.js com Tailwind, formulários dinâmicos, validação avançada e uma experiência responsiva para desktop e mobile.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/sistema/paginas/curriculos" className="inline-flex items-center justify-center rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
              Ver currículos
            </Link>
            <Link href="/sistema/paginas/curriculos/novo" className="inline-flex items-center justify-center rounded-2xl border border-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800">
              Cadastrar novo
            </Link>
          </div>
        </div>
        <div className="rounded-[1.75rem] bg-brand-50 p-6 shadow-inner shadow-brand-100/50">
          <div className="space-y-6">
            <div className="rounded-3xl border border-brand-700 bg-slate-950 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-brand-100">Resumo de benefícios</p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-100">Tudo pronto para melhorar seu fluxo de RH</h2>
              <p className="mt-3 text-slate-400">Interface limpa, busca em tempo real e gestão de currículos com validação robusta.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: FaRocket, title: 'Rápido', subtitle: 'Performance nativa com Next.js e renderização moderna.' },
                { icon: FaSearch, title: 'Filtro ativo', subtitle: 'Busca inteligente por nome ou cargo em tempo real.' },
                { icon: FaClipboardCheck, title: 'Validação', subtitle: 'Formulário dinâmico com Yup e feedback instantâneo.' },
                { icon: FaShieldAlt, title: 'Seguro', subtitle: 'Experiência estável com dados salvos no localStorage.' },
              ].map((item) => (
                <Card key={item.title} className="border-brand-700 bg-slate-900 p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-white">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-100">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-400">{item.subtitle}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'Arquitetura modular',
            text: 'Componentes reutilizáveis e organização clara para escalabilidade e manutenção.',
          },
          {
            title: 'Formulários adaptáveis',
            text: 'Campos dinâmicos para experiências e formações com validação de cada item inserido.',
          },
          {
            title: 'Visual responsivo',
            text: 'Design limpo que se adapta bem ao celular, tablet e desktop.',
          },
        ].map((item) => (
          <Card key={item.title} className="p-8 border-slate-800 bg-slate-950">
            <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
            <p className="mt-3 text-slate-400">{item.text}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
