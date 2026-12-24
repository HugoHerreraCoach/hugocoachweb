'use client';

// src/components/historia/Intentos.tsx
// Los cuatro primeros negocios, uno por toque. La persona los pasa igual que Hugo los vivió: otro intento, y otro.

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, RotateCcw } from 'lucide-react';

const intentos = [
    {
        foto: '/images/historia/scaryBurger.jpg',
        alt: 'Puesto de hamburguesas Scary Burger, en la cochera de una casa',
        titulo: 'Scary Burger',
        texto: 'Una hamburguesería en la cochera de un amigo.',
    },
    {
        foto: '/images/historia/mathematics.jpg',
        alt: 'Volante de clases particulares: diez soles la hora',
        titulo: 'Clases de matemáticas',
        texto: 'Y de física. Diez soles la hora.',
    },
    {
        foto: '/images/historia/enfoqueMagico.jpg',
        alt: 'Hugo Herrera en su estudio fotográfico Enfoque Mágico',
        titulo: 'Enfoque Mágico',
        texto: 'Un estudio de fotografía y video para eventos.',
    },
    {
        foto: '/images/historia/emprendimientos.jpg',
        alt: 'Varias fotos de otros emprendimientos de Hugo Herrera',
        titulo: 'Y todo lo demás',
        texto: 'Una lista de intentos que nunca despegaron.',
    },
] as const;

export function Intentos() {
    const [actual, setActual] = useState(0);
    const intento = intentos[actual];
    const ultimo = actual === intentos.length - 1;

    return (
        <div className="lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-panel lg:aspect-[3/2]">
                {intentos.map((item, i) => (
                    <Image
                        key={item.foto}
                        src={item.foto}
                        alt={i === actual ? item.alt : ''}
                        aria-hidden={i !== actual}
                        fill
                        sizes="(min-width: 1024px) 680px, 100vw"
                        className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${i === actual ? 'opacity-100' : 'opacity-0'}`}
                    />
                ))}
            </div>
            <div className="mt-6 lg:mt-0">
                <div aria-live="polite">
                    <div key={actual} className="cambia">
                        <p className="text-7xl font-extrabold leading-none tracking-tighter text-acento lg:text-9xl">{actual + 1}</p>
                        <h3 className="t-sub mt-3 lg:text-4xl">{intento.titulo}</h3>
                        <p className="t-guia mt-2 min-h-[3.2rem] text-suave">{intento.texto}</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => setActual(ultimo ? 0 : actual + 1)}
                    className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-linea px-7 text-[1.0625rem] font-bold tracking-tight transition-[border-color,scale] hover:border-texto active:scale-[0.97] sm:w-auto"
                >
                    {ultimo ? 'Ver de nuevo' : 'Siguiente intento'}
                    {ultimo ? <RotateCcw className="h-5 w-5" aria-hidden="true" /> : <ArrowRight className="h-5 w-5" aria-hidden="true" />}
                </button>
            </div>
        </div>
    );
}
