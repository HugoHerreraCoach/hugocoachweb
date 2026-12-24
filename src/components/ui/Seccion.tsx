// src/components/ui/Seccion.tsx
// Bloque base de la web: declara su tono (negro, papel o azul) y todo lo de adentro hereda colores.

import type { ReactNode } from 'react';

export type Tono = 'negro' | 'papel' | 'azul';

interface SeccionProps {
    tono?: Tono;
    id?: string;
    className?: string;
    /** Sin el ancho máximo ni los márgenes laterales, para fotos a todo el ancho. */
    completa?: boolean;
    children: ReactNode;
}

export function Seccion({ tono = 'negro', id, className = '', completa = false, children }: SeccionProps) {
    return (
        <section id={id} data-tono={tono} className={`scroll-mt-16 bg-fondo text-texto lg:scroll-mt-[72px] ${className || 'py-16 lg:py-28'}`}>
            {completa ? children : <div className="contenido">{children}</div>}
        </section>
    );
}

interface EncabezadoProps {
    titulo: ReactNode;
    texto?: ReactNode;
    /** Nivel del título; en el hero de cada página va h1. */
    como?: 'h1' | 'h2';
    className?: string;
}

/** Título grande y, si hace falta, una frase. Nada más. */
export function Encabezado({ titulo, texto, como: Titulo = 'h2', className = '' }: EncabezadoProps) {
    return (
        <div className={`aparece max-w-4xl ${className}`}>
            <Titulo className={Titulo === 'h1' ? 't-heroe' : 't-titulo'}>{titulo}</Titulo>
            {texto && <p className="t-guia mt-5 max-w-2xl text-suave lg:mt-7">{texto}</p>}
        </div>
    );
}
