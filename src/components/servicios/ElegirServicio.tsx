'use client';

// src/components/servicios/ElegirServicio.tsx
// "¿Qué necesitas?": la persona toca una respuesta y ve al instante qué servicio le conviene y cuánto cuesta.

import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Precio } from '@/components/ui/Precio';
import { serviciosEmpresas } from '@/lib/servicios';

const necesidades = [
    { id: 'sesion-estrategica', texto: 'Un plan claro para mi negocio' },
    { id: 'full-day', texto: 'Un día de práctica con mi equipo' },
    { id: 'coaching-equipos', texto: 'Acompañar a mi equipo unas semanas' },
    { id: 'conferencia', texto: 'Un evento con toda mi empresa' },
    { id: 'aceleracion-comercial', texto: 'Cambiar cómo vende toda mi empresa' },
] as const;

export function ElegirServicio() {
    const [elegido, setElegido] = useState<string>('aceleracion-comercial');
    const servicio = serviciosEmpresas.find((s) => s.id === elegido);

    return (
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
            <fieldset>
                <legend className="sr-only">¿Qué necesitas?</legend>
                <div className="grid gap-2">
                    {necesidades.map((necesidad) => (
                        <label
                            key={necesidad.id}
                            className="flex min-h-14 cursor-pointer items-center gap-3.5 rounded-2xl bg-panel px-4 py-3 text-[1.0625rem] font-bold leading-tight tracking-tight ring-1 ring-inset ring-linea transition-colors hover:ring-suave has-checked:bg-marca has-checked:text-white has-checked:ring-marca has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-acento lg:min-h-20 lg:px-6 lg:text-xl"
                        >
                            <input
                                type="radio"
                                name="necesidad"
                                value={necesidad.id}
                                checked={elegido === necesidad.id}
                                onChange={() => setElegido(necesidad.id)}
                                className="peer sr-only"
                            />
                            <span
                                aria-hidden="true"
                                className="h-5 w-5 shrink-0 rounded-full border-2 border-suave peer-checked:border-[6px] peer-checked:border-white"
                            />
                            {necesidad.texto}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div aria-live="polite" className="overflow-hidden rounded-3xl bg-[#0a0b10] text-white">
                {servicio && (
                    <div key={servicio.id} data-tono="negro" className="cambia flex h-full flex-col p-6 lg:p-10">
                        <p className="text-[0.9375rem] font-semibold text-suave">Te conviene</p>
                        <p className="t-sub mt-1 lg:text-[2.5rem]">{servicio.nombre}</p>
                        <p className="mt-3 text-base leading-snug text-suave lg:text-lg">{servicio.resumen}</p>
                        <div className="mt-6 lg:mt-auto lg:pt-10">
                            <Precio monto={servicio.monto} className="text-5xl font-extrabold tracking-tighter lg:text-6xl" />
                            <p className="mt-1.5 text-[0.9375rem] text-suave">{servicio.unidad}</p>
                        </div>
                        <a
                            href={`#${servicio.id}`}
                            className="mt-6 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-7 text-[1.0625rem] font-bold tracking-tight text-black transition-transform active:scale-[0.97]"
                        >
                            Ver qué incluye
                            <ArrowDown className="h-5 w-5" aria-hidden="true" />
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
