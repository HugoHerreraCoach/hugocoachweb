'use client';

// src/components/coaching/SemanasCoaching.tsx
// Las cuatro semanas del Coaching 1:1. Cada una parte de lo que le pasa al vendedor y termina en lo que arma.

import { useState } from 'react';
import { Pestanas } from '@/components/ui/Pestanas';

type Semana = '1' | '2' | '3' | '4';

const opciones = [
    { id: '1', etiqueta: 'Semana 1' },
    { id: '2', etiqueta: 'Semana 2' },
    { id: '3', etiqueta: 'Semana 3' },
    { id: '4', etiqueta: 'Semana 4' },
] as const satisfies readonly { id: Semana; etiqueta: string }[];

const semanas: Record<Semana, { pasa: string; hacemos: string; queda: string }> = {
    '1': {
        pasa: 'Un mes celebro y al siguiente me preocupo.',
        hacemos: 'Dibujamos tu proceso de venta completo, de principio a fin, y armamos tu propio sistema.',
        queda: 'El mapa de cómo vendes.',
    },
    '2': {
        pasa: 'Me dicen “lo voy a pensar” y me quedo sin respuesta.',
        hacemos: 'Escribimos tus guiones y practicamos las dudas más comunes de tus clientes hasta que te salgan solas.',
        queda: 'Tus guiones y tus respuestas.',
    },
    '3': {
        pasa: 'Empiezo con confianza y termina mandando el cliente.',
        hacemos: 'Trabajamos tu seguridad para llevar la conversación, defender tu precio y que te vean como el experto.',
        queda: 'Una forma de hablar que da confianza.',
    },
    '4': {
        pasa: 'Los que dicen “ahora no” se me pierden.',
        hacemos: 'Construimos tu seguimiento: qué escribir, cuándo y cuántas veces, sin sonar insistente.',
        queda: 'Un sistema para convertir un «no ahora» en un «sí después».',
    },
};

export function SemanasCoaching() {
    const [semana, setSemana] = useState<Semana>('1');
    const contenido = semanas[semana];

    return (
        <Pestanas opciones={opciones} activa={semana} onCambio={setSemana} nombre="Semanas del programa">
            <div className="mt-4 rounded-[2rem] bg-panel p-6 ring-1 ring-inset ring-linea lg:mt-6 lg:grid lg:grid-cols-2 lg:gap-16 lg:p-14">
                <div className="min-h-[7.25rem] lg:min-h-0">
                    <p className="text-base font-semibold text-suave">Si te pasa esto</p>
                    <p className="t-sub mt-2 lg:text-[2.75rem]">«{contenido.pasa}»</p>
                </div>
                <div className="mt-5 border-t border-linea pt-5 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
                    <p className="text-base font-semibold text-suave">Hacemos esto</p>
                    <p className="t-guia mt-2 min-h-[6.5rem] sm:min-h-0">{contenido.hacemos}</p>
                    <p className="mt-5 text-base font-bold leading-snug lg:mt-8 lg:text-lg">
                        <span className="font-semibold text-suave">Te queda: </span>
                        {contenido.queda}
                    </p>
                </div>
            </div>
        </Pestanas>
    );
}
