// src/app/servicios/page.tsx

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ElegirServicio } from '@/components/servicios/ElegirServicio';
import { FaqServicios } from '@/components/servicios/FaqServicios';
import { ListaServicios } from '@/components/servicios/ListaServicios';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import { VendedoresBand } from '@/components/servicios/VendedoresBand';
import BarraLlamada from '@/components/ui/BarraLlamada';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { fichaServicios } from '@/lib/datos-estructurados';
import { CONEXIPEMA_URL } from '@/lib/evento';
import { metadatosPagina } from '@/lib/metadatos';
import { CONEXIGO_URL } from '@/lib/servicios';

export const metadata: Metadata = metadatosPagina({
    ruta: '/servicios',
    titulo: 'Servicios y precios para empresas | Hugo Herrera',
    descripcion:
        'Sesión estratégica, taller full day, coaching para equipos, conferencia y Aceleración Comercial. Precios a la vista y todo incluido en el Perú.',
    vistaPrevia: 'servicios',
});

const otros = [
    { nombre: 'Eventos con Conexipema', texto: 'Mis eventos masivos de ventas y negocios.', href: CONEXIPEMA_URL },
    { nombre: 'ConexiGO', texto: 'El sistema donde tu equipo registra clientes y ventas.', href: CONEXIGO_URL },
    { nombre: 'Software a medida', texto: 'Programas hechos para tu operación.', href: '/servicios/desarrollo-software' },
];

export default function ServiciosPage() {
    return (
        <>
            <DatosEstructurados datos={fichaServicios} />
            <Seccion tono="papel" id="inicio" className="pb-16 pt-10 lg:pb-28 lg:pt-20">
                <h1 className="t-heroe sube max-w-4xl">¿Qué necesita tu equipo?</h1>
                <p className="t-guia sube mt-4 max-w-2xl text-suave [animation-delay:90ms] lg:mt-6">Toca una respuesta y mira qué te conviene y cuánto cuesta.</p>
                <div className="sube mt-8 [animation-delay:160ms] lg:mt-12">
                    <ElegirServicio />
                </div>
            </Seccion>

            <Seccion id="opciones">
                <Encabezado
                    titulo="Los cinco servicios, con precio."
                    texto="Incluyen honorarios, pasajes y hospedaje en el Perú. Las zonas de difícil acceso se cotizan. Recibes tu propuesta por escrito."
                />
                <div className="mt-9 lg:mt-14">
                    <ListaServicios />
                </div>
            </Seccion>

            <VendedoresBand />
            <FaqServicios />

            <Seccion className="pb-16 lg:pb-28">
                <h2 className="text-lg font-bold text-suave">También hago</h2>
                <ul className="mt-3 divide-y divide-linea border-y border-linea lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    {otros.map((otro) => (
                        <li key={otro.nombre}>
                            <Link
                                href={otro.href}
                                {...(otro.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className="group flex h-full items-center justify-between gap-4 py-4 lg:px-6 lg:py-7"
                            >
                                <span>
                                    <span className="block text-lg font-bold leading-tight tracking-tight">{otro.nombre}</span>
                                    <span className="mt-1 block text-[0.9375rem] leading-snug text-suave">{otro.texto}</span>
                                </span>
                                <ArrowRight className="h-5 w-5 shrink-0 text-acento transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Seccion>

            <LlamadaGratisCta />
            <BarraLlamada />
        </>
    );
}
