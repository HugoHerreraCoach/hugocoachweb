// src/components/ui/HeroFoto.tsx
// Primera pantalla de las páginas de servicio: foto real a todo el ancho y el mensaje encima, sobre negro.

import Image from 'next/image';
import type { ReactNode } from 'react';

interface HeroFotoProps {
    titulo: ReactNode;
    texto: ReactNode;
    foto: string;
    alt: string;
    /** Clase object-position para que la persona no quede cortada. */
    encuadre?: string;
    /** Botón y notas. */
    children: ReactNode;
}

export function HeroFoto({ titulo, texto, foto, alt, encuadre = 'object-center', children }: HeroFotoProps) {
    return (
        <section id="inicio" data-tono="negro" className="relative isolate overflow-hidden bg-fondo text-texto lg:flex lg:min-h-[min(48rem,calc(100dvh-72px))] lg:items-center">
            <div className="relative -z-10 h-[17rem] w-full sm:h-[24rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%]">
                <Image src={foto} alt={alt} fill priority fetchPriority="high" sizes="(min-width: 1024px) 62vw, 100vw" className={`object-cover ${encuadre}`} />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-black from-2% via-black/35 via-45% to-transparent lg:bg-gradient-to-r lg:from-black lg:via-black/60 lg:to-black/10"
                    aria-hidden="true"
                />
            </div>
            <div className="contenido relative -mt-16 pb-14 lg:mt-0 lg:py-20">
                <div className="lg:max-w-[42rem]">
                    <h1 className="t-heroe sube">{titulo}</h1>
                    <p className="t-guia sube mt-5 max-w-xl text-suave [animation-delay:90ms] lg:mt-7 lg:text-white/85">{texto}</p>
                    <div className="sube mt-7 [animation-delay:180ms] lg:mt-10">{children}</div>
                </div>
            </div>
        </section>
    );
}
