// src/components/ui/Logos.tsx
// Empresas que ya trabajaron con Hugo. Los logos son claros: solo sobre fondo negro.

import Image from 'next/image';

const logos = [
    { nombre: 'Century 21', src: '/images/empresas/century21Logo.png' },
    { nombre: 'Royal Prestige', src: '/images/empresas/royalLogo.png' },
    { nombre: 'Fuxion', src: '/images/empresas/fuxionLogo.png' },
    { nombre: 'Inclub', src: '/images/empresas/inclubLogo.png' },
    { nombre: 'Municipalidad de Cajamarca', src: '/images/empresas/municipalidadCajamarca.png' },
    { nombre: 'Top X', src: '/images/empresas/topXLogo.png' },
] as const;

interface LogosProps {
    className?: string;
    /** En páginas que se imprimen: los carga de entrada, porque al imprimir no hay desplazamiento que los pida. */
    alAbrir?: boolean;
}

export function Logos({ className = '', alAbrir = false }: LogosProps) {
    return (
        <ul className={`grid grid-cols-3 items-center gap-x-8 gap-y-7 lg:grid-cols-6 ${className}`} aria-label="Empresas que ya trabajaron conmigo">
            {logos.map((logo) => (
                <li key={logo.nombre} className="relative h-8 lg:h-9">
                    <Image src={logo.src} alt={logo.nombre} fill sizes="(min-width: 1024px) 150px, 30vw" loading={alAbrir ? 'eager' : 'lazy'} className="object-contain opacity-75" />
                </li>
            ))}
        </ul>
    );
}
