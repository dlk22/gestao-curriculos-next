'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useFieldArray, useForm, Controller } from 'react-hook-form';
import InputMask from 'react-input-mask';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'sonner';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { curriculoSchema } from '../../../../../lib/validators';
import { getSavedCurriculos, saveCurriculos } from '../../../../../lib/storage';
import type { Curriculo } from '../../../../../types/curriculo';
import type { InferType } from 'yup';
import { Button } from '../../../../../components/ui/button';
import { Input } from '../../../../../components/ui/input';
import { Textarea } from '../../../../../components/ui/textarea';

type FormValues = InferType<typeof curriculoSchema>;

const initialValues: FormValues = {
  nome: '',
  cargo: '',
  email: '',
  telefone: '',
  cpf: '',
  resumo: '',
  habilidades: '',
  experiencias: [
    { empresa: '', cargo: '', periodo: '', descricao: '' },
  ],
  formacoes: [
    { instituicao: '', curso: '', periodo: '', descricao: '' },
  ],
};

export default function NovoCurriculoPage() {
  const router = useRouter();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormValues>({
    defaultValues: initialValues,
    resolver: yupResolver(curriculoSchema),
    mode: 'onBlur',
  });

  const experienciaArray = useFieldArray({ control, name: 'experiencias' });
  const formacaoArray = useFieldArray({ control, name: 'formacoes' });

  useEffect(() => {
    const saved = getSavedCurriculos();
    if (saved.length === 0) {
      saveCurriculos(saved);
    }
  }, []);

  const skillsPlaceholder = useMemo(() => 'Ex: liderança, Excel, comunicação', []);

  const onSubmit = async (values: FormValues) => {
    try {
      const current = getSavedCurriculos();
      const novo: Curriculo = {
        id: String(Date.now()),
        nome: values.nome,
        cargo: values.cargo,
        email: values.email,
        telefone: values.telefone,
        cpf: values.cpf,
        resumo: values.resumo,
        habilidades: values.habilidades.split(',').map((skill) => skill.trim()).filter(Boolean),
        experiencias: values.experiencias?.map((experience, index) => ({
          id: `exp-${Date.now()}-${index}`,
          ...experience,
        })) ?? [],
        formacoes: values.formacoes?.map((formation, index) => ({
          id: `for-${Date.now()}-${index}`,
          ...formation,
        })) ?? [],
        imagem: '/avatars/avatar-3.svg',
      };
      saveCurriculos([novo, ...current]);
      toast.success('Currículo cadastrado com sucesso!');
      router.push('/sistema/paginas/curriculos');
    } catch (error) {
      toast.error('Falha ao salvar. Verifique os dados e tente novamente.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-6 shadow-sm shadow-slate-950/50">
        <h1 className="text-3xl font-semibold text-slate-100">Cadastro de novo currículo</h1>
        <p className="mt-3 text-slate-400">Preencha os dados abaixo para criar um novo registro de candidato.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 rounded-[2rem] border border-slate-800 bg-slate-950 p-6 shadow-sm shadow-slate-950/50">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Nome</label>
            <Input {...register('nome')} placeholder="Nome completo" />
            {errors.nome && <p className="mt-2 text-sm text-red-600">{errors.nome.message}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Cargo desejado</label>
            <Input {...register('cargo')} placeholder="Ex: Desenvolvedor Front-end" />
            {errors.cargo && <p className="mt-2 text-sm text-red-600">{errors.cargo.message}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">E-mail</label>
            <Input {...register('email')} type="email" placeholder="juan@exemplo.com" />
            {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Telefone</label>
            <Controller
              control={control}
              name="telefone"
              render={({ field }) => (
                <InputMask
                  mask="(99) 99999-9999"
                  value={field.value}
                  onChange={field.onChange}
                  className="h-11 w-full rounded-xl border border-slate-800 bg-slate-900 px-4 text-sm text-slate-100 shadow-sm placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-900"
                  placeholder="(11) 99999-9999"
                />
              )}
            />
            {errors.telefone && <p className="mt-2 text-sm text-red-600">{errors.telefone.message}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">CPF</label>
            <Controller
              control={control}
              name="cpf"
              render={({ field }) => (
                <InputMask
                  mask="999.999.999-99"
                  value={field.value}
                  onChange={field.onChange}
                  className="h-11 w-full rounded-xl border border-slate-800 bg-slate-900 px-4 text-sm text-slate-100 shadow-sm placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-900"
                  placeholder="000.000.000-00"
                />
              )}
            />
            {errors.cpf && <p className="mt-2 text-sm text-red-600">{errors.cpf.message}</p>}
          </div>
          <div className="lg:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Resumo profissional</label>
            <Textarea {...register('resumo')} placeholder="Descreva sua experiência e diferencial profissional." />
            {errors.resumo && <p className="mt-2 text-sm text-red-600">{errors.resumo.message}</p>}
          </div>
          <div className="lg:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Habilidades</label>
            <Input {...register('habilidades')} placeholder={skillsPlaceholder} />
            {errors.habilidades && <p className="mt-2 text-sm text-red-600">{errors.habilidades.message}</p>}
          </div>
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-100">Experiências profissionais</h2>
              <p className="text-sm text-slate-400">Adicione uma ou mais experiências profissionais.</p>
            </div>
            <Button type="button" onClick={() => experienciaArray.append({ empresa: '', cargo: '', periodo: '', descricao: '' })}>
              <FaPlus className="mr-2" /> Adicionar
            </Button>
          </div>
          <div className="space-y-6">
            {experienciaArray.fields.map((field, index) => (
              <div key={field.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-slate-100">Experiência {index + 1}</h3>
                  <Button type="button" className="bg-red-600 hover:bg-red-700" onClick={() => experienciaArray.remove(index)}>
                    <FaTrash className="mr-2" /> Remover
                  </Button>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Empresa</label>
                    <Input {...register(`experiencias.${index}.empresa`)} placeholder="Nome da empresa" />
                    {errors.experiencias?.[index]?.empresa && (
                      <p className="mt-2 text-sm text-red-600">{errors.experiencias[index]?.empresa?.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Cargo</label>
                    <Input {...register(`experiencias.${index}.cargo`)} placeholder="Cargo ocupado" />
                    {errors.experiencias?.[index]?.cargo && (
                      <p className="mt-2 text-sm text-red-600">{errors.experiencias[index]?.cargo?.message}</p>
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-700">Período</label>
                    <Controller
                      control={control}
                      name={`experiencias.${index}.periodo` as const}
                      render={({ field }) => (
                        <InputMask
                          mask="99/9999 - 99/9999"
                          value={field.value}
                          onChange={field.onChange}
                          className="h-11 w-full rounded-xl border border-slate-800 bg-slate-900 px-4 text-sm text-slate-100 shadow-sm placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-900"
                          placeholder="MM/AAAA - MM/AAAA"
                        />
                      )}
                    />
                    {errors.experiencias?.[index]?.periodo && (
                      <p className="mt-2 text-sm text-red-600">{errors.experiencias[index]?.periodo?.message}</p>
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-700">Descrição</label>
                    <Textarea {...register(`experiencias.${index}.descricao`)} placeholder="Principais responsabilidades e resultados" />
                    {errors.experiencias?.[index]?.descricao && (
                      <p className="mt-2 text-sm text-red-600">{errors.experiencias[index]?.descricao?.message}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-100">Formações acadêmicas</h2>
              <p className="text-sm text-slate-400">Registre sua formação com campos dinâmicos.</p>
            </div>
            <Button type="button" onClick={() => formacaoArray.append({ instituicao: '', curso: '', periodo: '', descricao: '' })}>
              <FaPlus className="mr-2" /> Adicionar
            </Button>
          </div>
          <div className="space-y-6">
            {formacaoArray.fields.map((field, index) => (
              <div key={field.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-slate-100">Formação {index + 1}</h3>
                  <Button type="button" className="bg-red-600 hover:bg-red-700" onClick={() => formacaoArray.remove(index)}>
                    <FaTrash className="mr-2" /> Remover
                  </Button>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Instituição</label>
                    <Input {...register(`formacoes.${index}.instituicao`)} placeholder="Nome da instituição" />
                    {errors.formacoes?.[index]?.instituicao && (
                      <p className="mt-2 text-sm text-red-600">{errors.formacoes[index]?.instituicao?.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Curso</label>
                    <Input {...register(`formacoes.${index}.curso`)} placeholder="Nome do curso" />
                    {errors.formacoes?.[index]?.curso && (
                      <p className="mt-2 text-sm text-red-600">{errors.formacoes[index]?.curso?.message}</p>
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-700">Período</label>
                    <Controller
                      control={control}
                      name={`formacoes.${index}.periodo` as const}
                      render={({ field }) => (
                        <InputMask
                          mask="99/9999 - 99/9999"
                          value={field.value}
                          onChange={field.onChange}
                          className="h-11 w-full rounded-xl border border-slate-800 bg-slate-900 px-4 text-sm text-slate-100 shadow-sm placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-900"
                          placeholder="MM/AAAA - MM/AAAA"
                        />
                      )}
                    />
                    {errors.formacoes?.[index]?.periodo && (
                      <p className="mt-2 text-sm text-red-600">{errors.formacoes[index]?.periodo?.message}</p>
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-700">Descrição</label>
                    <Textarea {...register(`formacoes.${index}.descricao`)} placeholder="Principais disciplinas, projetos ou aprofundamentos" />
                    {errors.formacoes?.[index]?.descricao && (
                      <p className="mt-2 text-sm text-red-600">{errors.formacoes[index]?.descricao?.message}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button type="submit" disabled={isSubmitting || !isValid}>
            {isSubmitting ? 'Salvando...' : 'Salvar currículo'}
          </Button>
        </div>
      </form>
    </div>
  );
}
