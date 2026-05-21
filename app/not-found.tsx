import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 rounded-[2rem] border border-slate-800 bg-slate-950 p-10 text-center shadow-sm shadow-slate-950/50">
      <h1 className="text-4xl font-semibold text-slate-100">Página não encontrada</h1>
      <p className="max-w-xl text-slate-400">A página que você está procurando não existe ou foi movida.</p>
      <Link href="/" className="rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
        Voltar para a home
      </Link>
    </div>
  );
}
