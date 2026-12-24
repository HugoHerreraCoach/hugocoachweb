'use client';

// src/components/aceleracionComercial/RecorridoPrograma.tsx
// El programa por momentos: la persona toca cada etapa y ve qué pasa, con quién y qué queda.

import { useState } from 'react';
import Image from 'next/image';
import { Pestanas } from '@/components/ui/Pestanas';

type Momento = 'antes' | 'lideres' | 'vendedores' | 'cierre' | 'despues';

const opciones = [
    { id: 'antes', etiqueta: 'Antes' },
    { id: 'lideres', etiqueta: 'Día 1-2' },
    { id: 'vendedores', etiqueta: 'Día 3-4' },
    { id: 'cierre', etiqueta: 'Día 5' },
    { id: 'despues', etiqueta: 'Después' },
] as const satisfies readonly { id: Momento; etiqueta: string }[];

interface Contenido {
    titulo: string;
    texto: string;
    queda: string;
    foto: string;
    alt: string;
    encuadre: string;
}

const contenidos: Record<Momento, Contenido> = {
    antes: {
        titulo: 'Reviso cómo vendes hoy.',
        texto: 'Me siento contigo o con tu líder de ventas. Vemos tu proceso paso a paso y acordamos por escrito cuánto factura hoy tu equipo.',
        queda: 'Un punto de partida claro para medir la garantía.',
        foto: '/images/casosdeexito/cctInmobiliaria.jpg',
        alt: 'Hugo Herrera conversando con asesores de una inmobiliaria en su oficina',
        encuadre: 'object-[60%_40%]',
    },
    lideres: {
        titulo: 'Entreno a tus jefes de ventas.',
        texto: 'Ellos son los que se quedan cuando yo me voy. Aprenden a dirigir las reuniones, revisar números y corregir a su gente.',
        queda: 'Jefes que saben entrenar a su propio equipo.',
        foto: '/images/casosdeexito/dabconPeru.jpg',
        alt: 'Hugo Herrera explicando un punto a un equipo durante un taller de ventas',
        encuadre: 'object-[45%_30%]',
    },
    vendedores: {
        titulo: 'Tus vendedores llaman, yo corrijo.',
        texto: 'Nada de teoría en diapositivas. Practicamos el guion y hacemos llamadas reales, en vivo. Lo que falla se arregla ese mismo día.',
        queda: 'Un guion practicado con tu propio producto.',
        foto: '/images/casosdeexito/unialfaInmobiliaria.jpg',
        alt: 'Hugo Herrera entrenando a un equipo comercial alrededor de una mesa',
        encuadre: 'object-[60%_35%]',
    },
    cierre: {
        titulo: 'Medimos y armamos el plan.',
        texto: 'Revisamos lo que funcionó en la semana y definimos qué hace cada persona durante los próximos 90 días.',
        queda: 'Un plan de 90 días con responsables.',
        foto: '/images/casosdeexito/tallerAyni.jpg',
        alt: 'Hugo Herrera explicando el proceso de ventas en una pantalla',
        encuadre: 'object-center',
    },
    despues: {
        titulo: 'Sigo contigo tres meses.',
        texto: 'Una reunión al mes con tu equipo y cuatro reuniones de dos horas con tus jefes. Analizamos llamadas reales y corregimos lo que se desvía.',
        queda: 'Un equipo que ya no depende de mí para vender.',
        foto: '/images/historia/racser2.jpg',
        alt: 'Hugo Herrera en una reunión con un equipo de ventas',
        encuadre: 'object-center',
    },
};

export function RecorridoPrograma() {
    const [momento, setMomento] = useState<Momento>('antes');
    const contenido = contenidos[momento];

    return (
        <Pestanas opciones={opciones} activa={momento} onCambio={setMomento} nombre="Etapas del programa">
            <div className="mt-4 overflow-hidden rounded-[2rem] bg-panel ring-1 ring-inset ring-linea lg:mt-6 lg:grid lg:grid-cols-[1.1fr_1fr]">
                <div className="relative aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[32rem]">
                    <Image src={contenido.foto} alt={contenido.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className={`object-cover ${contenido.encuadre}`} />
                </div>
                <div className="flex min-h-[19rem] flex-col p-6 pb-7 lg:justify-center lg:p-14">
                    <h3 className="t-sub lg:text-[2.75rem]">{contenido.titulo}</h3>
                    <p className="t-guia mt-3 text-suave lg:mt-5">{contenido.texto}</p>
                    <p className="mt-auto border-t border-linea pt-4 text-base font-bold leading-snug lg:mt-10 lg:text-lg">
                        <span className="font-semibold text-suave">Te queda: </span>
                        {contenido.queda}
                    </p>
                </div>
            </div>
        </Pestanas>
    );
}
