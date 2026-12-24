'use client';

// src/components/software/AntesDespues.tsx
// El mismo día de trabajo, hoy y con un sistema propio. La persona cambia de uno a otro y compara.

import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Pestanas } from '@/components/ui/Pestanas';

type Estado = 'hoy' | 'sistema';

const opciones = [
    { id: 'hoy', etiqueta: 'Hoy' },
    { id: 'sistema', etiqueta: 'Con tu sistema' },
] as const satisfies readonly { id: Estado; etiqueta: string }[];

const comparacion: Record<Estado, { tema: string; texto: string }[]> = {
    hoy: [
        { tema: 'Tu página web', texto: 'Se ve bien, pero trae curiosos.' },
        { tema: 'Tus clientes', texto: 'Están en un Excel y en mil chats de WhatsApp.' },
        { tema: 'El seguimiento', texto: 'Depende de la memoria de cada vendedor.' },
        { tema: 'Tu publicidad', texto: 'Trae interesados que se enfrían en el camino.' },
    ],
    sistema: [
        { tema: 'Tu página web', texto: 'Filtra curiosos y guía al que quiere comprar.' },
        { tema: 'Tus clientes', texto: 'Están en un solo lugar, con su historial.' },
        { tema: 'El seguimiento', texto: 'Queda registrado, sin depender de la memoria.' },
        { tema: 'Tu publicidad', texto: 'Cada interesado llega a un vendedor y no se pierde.' },
    ],
};

export function AntesDespues() {
    const [estado, setEstado] = useState<Estado>('hoy');
    const mejora = estado === 'sistema';
    const Icono = mejora ? Check : X;

    return (
        <Pestanas opciones={opciones} activa={estado} onCambio={setEstado} nombre="Comparar" className="mx-auto max-w-4xl">
            <dl className="mt-5 lg:mt-8">
                {comparacion[estado].map((fila) => (
                    <div key={fila.tema} className="grid grid-cols-[2.5rem_1fr] items-start border-t-2 border-texto py-5 lg:grid-cols-[4rem_16rem_1fr] lg:items-center lg:py-8">
                        <Icono className={`mt-0.5 h-7 w-7 lg:h-9 lg:w-9 ${mejora ? 'text-acento' : 'text-suave'}`} strokeWidth={3} aria-hidden="true" />
                        <dt className="text-base font-semibold text-suave lg:text-lg">{fila.tema}</dt>
                        <dd className="col-start-2 text-xl font-extrabold leading-tight tracking-tight lg:col-start-3 lg:text-3xl">{fila.texto}</dd>
                    </div>
                ))}
            </dl>
        </Pestanas>
    );
}
