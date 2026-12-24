'use client';

// src/components/ui/Pestanas.tsx
// Selector con píldora que se desliza. Accesible: flechas del teclado, roles de pestaña y área táctil de 48 px.

import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface Opcion<T extends string> {
    id: T;
    etiqueta: string;
}

interface PestanasProps<T extends string> {
    opciones: readonly Opcion<T>[];
    activa: T;
    onCambio: (id: T) => void;
    /** Qué se elige; lo lee el lector de pantalla. */
    nombre: string;
    children: ReactNode;
    className?: string;
}

export function Pestanas<T extends string>({ opciones, activa, onCambio, nombre, children, className = '' }: PestanasProps<T>) {
    const base = useId();
    const botones = useRef<(HTMLButtonElement | null)[]>([]);
    const indice = Math.max(0, opciones.findIndex((opcion) => opcion.id === activa));

    const alTeclear = (e: KeyboardEvent) => {
        const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!paso) return;
        e.preventDefault();
        const siguiente = (indice + paso + opciones.length) % opciones.length;
        onCambio(opciones[siguiente].id);
        botones.current[siguiente]?.focus();
    };

    return (
        <div className={className}>
            <div
                role="tablist"
                aria-label={nombre}
                onKeyDown={alTeclear}
                className="relative grid rounded-full bg-panel p-1 ring-1 ring-inset ring-linea"
                style={{ gridTemplateColumns: `repeat(${opciones.length}, minmax(0, 1fr))` }}
            >
                <span
                    aria-hidden="true"
                    className="absolute inset-y-1 left-1 rounded-full bg-marca transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
                    style={{ width: `calc((100% - 0.5rem) / ${opciones.length})`, transform: `translateX(${indice * 100}%)` }}
                />
                {opciones.map((opcion, i) => {
                    const esActiva = opcion.id === activa;
                    return (
                        <button
                            key={opcion.id}
                            ref={(el) => {
                                botones.current[i] = el;
                            }}
                            type="button"
                            role="tab"
                            id={`${base}-${opcion.id}`}
                            aria-selected={esActiva}
                            aria-controls={`${base}-panel`}
                            tabIndex={esActiva ? 0 : -1}
                            onClick={() => onCambio(opcion.id)}
                            className={`relative z-10 min-h-12 rounded-full font-bold min-[360px]:px-1 tracking-tight transition-colors sm:text-base ${
                                opciones.length > 4 ? 'text-[min(0.8125rem,3.9vw)]' : 'text-[min(0.9375rem,4.2vw)]'
                            } ${
                                esActiva ? 'text-white' : 'text-suave hover:text-texto'
                            }`}
                        >
                            {opcion.etiqueta}
                        </button>
                    );
                })}
            </div>
            <div key={activa} id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-${activa}`} className="cambia">
                {children}
            </div>
        </div>
    );
}
