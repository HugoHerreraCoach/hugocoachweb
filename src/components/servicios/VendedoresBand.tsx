// src/components/servicios/VendedoresBand.tsx
// Segunda puerta: vendedores que compran por su cuenta. Se usa en la home y en /servicios.

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Precio } from '@/components/ui/Precio';
import { Encabezado, Seccion, type Tono } from '@/components/ui/Seccion';
import { serviciosVendedores } from '@/lib/servicios';

export function VendedoresBand({ tono = 'papel' }: { tono?: Tono }) {
    return (
        <Seccion tono={tono} id="vendedores">
            <Encabezado titulo="¿Vendes por tu cuenta?" texto="No esperes a que tu empresa te entrene. Empieza por donde quieras." />
            <ul className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-3 lg:gap-5">
                {serviciosVendedores.map((servicio) => (
                    <li key={servicio.id} className="aparece">
                        <Link
                            href={servicio.href}
                            target={servicio.isExternal ? '_blank' : undefined}
                            rel={servicio.isExternal ? 'noopener noreferrer' : undefined}
                            className="group flex h-full items-center gap-4 overflow-hidden rounded-3xl bg-panel p-3 ring-1 ring-inset ring-linea transition-shadow hover:ring-2 hover:ring-marca lg:flex-col lg:items-stretch lg:gap-0 lg:p-0"
                        >
                            <span className="relative block h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#0a0b10] lg:h-64 lg:w-full lg:rounded-none">
                                <Image
                                    src={servicio.imagen.src}
                                    alt={servicio.imagen.alt}
                                    fill
                                    sizes="(min-width: 1024px) 380px, 100px"
                                    className={
                                        servicio.imagen.ajuste === 'contain'
                                            ? 'object-contain p-1.5 lg:p-6'
                                            : 'object-cover object-[50%_35%]'
                                    }
                                />
                            </span>
                            <span className="flex min-w-0 flex-1 flex-col lg:p-7">
                                <span className="text-lg font-extrabold leading-tight tracking-tight lg:text-2xl">{servicio.nombre}</span>
                                <span className="mt-1 text-[0.9375rem] leading-snug text-suave lg:mt-2 lg:grow lg:text-base">{servicio.resumen}</span>
                                <span className="mt-2 flex items-center justify-between lg:mt-6">
                                    <Precio monto={servicio.monto} className="text-xl font-extrabold tracking-tighter lg:text-3xl" />
                                    <ArrowRight className="mr-1 h-5 w-5 text-acento transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </Seccion>
    );
}
