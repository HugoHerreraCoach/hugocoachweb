// src/app/recursos/page.tsx

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import { Encabezado, Seccion, type Tono } from '@/components/ui/Seccion';
import { metadatosPagina } from '@/lib/metadatos';
import { recursos, type Recurso } from '@/lib/recursos';

export const metadata: Metadata = metadatosPagina({
    ruta: '/recursos',
    titulo: 'Guías de ventas gratis | Hugo Herrera',
    descripcion: 'Cinco guías gratuitas para vender mejor: objeciones, preguntas para calificar clientes, seguimiento por WhatsApp, diagnóstico comercial y capacitación.',
    vistaPrevia: 'recursos',
});

function Grupo({ titulo, tono, lista }: { titulo: string; tono: Tono; lista: Recurso[] }) {
    return (
        <Seccion tono={tono}>
            <h2 className="t-titulo aparece">{titulo}</h2>
            <ul className={`mt-8 grid gap-3 lg:mt-14 lg:gap-6 ${lista.length === 3 ? 'xl:grid-cols-3' : 'lg:grid-cols-2'}`}>
                {lista.map((recurso) => (
                    <li key={recurso.id}>
                        <Link
                            href={`/recursos/${recurso.id}`}
                            className="group grid h-full grid-cols-[6.5rem_1fr] items-center gap-5 rounded-[2rem] bg-panel p-4 ring-1 ring-inset ring-linea transition-[scale,box-shadow] duration-200 hover:ring-2 hover:ring-acento active:scale-[0.98] lg:p-6"
                        >
                            <Image
                                src={recurso.portada.src}
                                alt=""
                                width={recurso.portada.width}
                                height={recurso.portada.height}
                                sizes="104px"
                                className="h-auto w-full rounded-lg"
                            />
                            <span className="min-w-0">
                                <span className="block text-xl font-extrabold leading-tight tracking-tight text-balance">{recurso.titulo}</span>
                                <span className="mt-2 block text-base leading-snug text-suave">{recurso.texto}</span>
                                <span className="mt-3 inline-flex items-center gap-1.5 text-base font-bold text-acento">
                                    Recibir gratis
                                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </Seccion>
    );
}

export default function RecursosPage() {
    return (
        <>
            <Seccion className="pb-6 pt-14 lg:pb-10 lg:pt-28">
                <Encabezado como="h1" titulo="Guías gratis para vender mejor." texto="Las mismas herramientas que uso con los equipos que entreno. Elige una y te llega al correo." />
            </Seccion>
            <Grupo titulo="Si vendes" tono="negro" lista={recursos.filter((recurso) => recurso.para === 'vendedores')} />
            <Grupo titulo="Si diriges un equipo" tono="papel" lista={recursos.filter((recurso) => recurso.para === 'equipos')} />
            <LlamadaGratisCta titulo="¿Quieres que lo hagamos juntos?" />
        </>
    );
}
