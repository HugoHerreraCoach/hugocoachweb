// src/components/home/OtrasFormas.tsx
// Las otras cuatro puertas de entrada, con precio a la vista. Quien contrata para su empresa busca primero el precio.

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { Precio } from '@/components/ui/Precio';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { serviciosEmpresas } from '@/lib/servicios';

const otros = serviciosEmpresas.filter((servicio) => !servicio.estrella);

export default function OtrasFormas() {
    return (
        <Seccion tono="papel" id="servicios">
            <Encabezado titulo="¿Prefieres empezar por algo más corto?" />

            <ul className="mt-9 border-t-2 border-texto lg:mt-14">
                {otros.map((servicio) => (
                    <li key={servicio.id} className="aparece border-b border-linea">
                        <Link
                            href={servicio.detalleHref}
                            className="group grid grid-cols-[1fr_auto] items-center gap-x-4 py-5 transition-colors lg:grid-cols-[1.1fr_1fr_auto_auto] lg:gap-x-10 lg:py-8"
                        >
                            <h3 className="text-xl font-extrabold leading-tight tracking-tight transition-colors group-hover:text-acento lg:text-3xl">{servicio.nombre}</h3>
                            <Precio monto={servicio.monto} className="text-right text-2xl font-extrabold tracking-tighter lg:order-3 lg:text-4xl" />
                            <p className="col-span-2 mt-1 text-base leading-snug text-suave lg:order-2 lg:col-span-1 lg:mt-0 lg:text-lg">{servicio.corto}</p>
                            <ArrowRight
                                className="hidden h-7 w-7 text-suave transition-transform group-hover:translate-x-1.5 group-hover:text-acento lg:order-4 lg:block"
                                aria-hidden="true"
                            />
                        </Link>
                    </li>
                ))}
            </ul>

            <EnlaceFlecha href="/servicios" className="mt-7">
                Ayúdame a elegir
            </EnlaceFlecha>
        </Seccion>
    );
}
