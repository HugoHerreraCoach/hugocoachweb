// src/components/recursos/PaginaRecurso.tsx
// Página de una guía: la portada, qué resuelve y el formulario, todo en la primera pantalla del celular.

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { FormularioRecurso } from '@/components/recursos/FormularioRecurso';
import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { Seccion } from '@/components/ui/Seccion';
import { recursoPorId } from '@/lib/recursos';
import type { ResourceIdentifier } from '@/lib/types';

export function PaginaRecurso({ id }: { id: ResourceIdentifier }) {
    const recurso = recursoPorId(id);
    if (!recurso) notFound();

    return (
        <Seccion tono="papel" className="py-8 lg:py-24">
            <div className="grid gap-x-20 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr]">
                <div className="grid grid-cols-[7rem_1fr] items-center gap-5 lg:col-start-2 lg:block">
                    <Image
                        src={recurso.portada.src}
                        alt={`Portada de ${recurso.titulo}`}
                        width={recurso.portada.width}
                        height={recurso.portada.height}
                        sizes="112px"
                        priority
                        fetchPriority="high"
                        className="h-auto w-full rounded-lg lg:hidden"
                    />
                    <div>
                        <p className="text-base font-bold text-acento lg:text-lg">Guía gratis</p>
                        <h1 className="mt-1 text-[1.75rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-4xl lg:mt-2 lg:text-6xl">{recurso.titulo}</h1>
                    </div>
                </div>
                <div className="hidden items-center justify-center rounded-[2.5rem] bg-black p-14 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:flex">
                    <Image
                        src={recurso.portada.src}
                        alt=""
                        width={recurso.portada.width}
                        height={recurso.portada.height}
                        sizes="420px"
                        className="h-auto w-full max-w-[26rem] rounded-xl"
                    />
                </div>
                <div className="lg:col-start-2">
                    <p className="t-guia mt-5 text-suave lg:mt-6">{recurso.texto}</p>
                    <div className="mt-7 lg:mt-10 lg:max-w-lg">
                        <FormularioRecurso recurso={recurso.id} />
                    </div>
                    <ListaIncluye puntos={recurso.beneficios} className="mt-10 border-t-2 border-texto pt-7" />
                </div>
            </div>
        </Seccion>
    );
}
