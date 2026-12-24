// src/components/ui/CtaButton.tsx
// Botón de la web. Uno primario por bloque; los demás, secundarios o enlaces de texto.

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface CtaButtonProps {
    href: string;
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'inverse';
    className?: string;
}

const base =
    'inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 py-3 text-center text-[1.0625rem] font-bold leading-tight tracking-tight transition-[background-color,border-color,scale] duration-200 active:scale-[0.97]';

const variants = {
    primary: 'bg-marca text-white hover:bg-marca-oscura',
    secondary: 'border-2 border-linea text-texto hover:border-texto',
    /** Para fondos azules. */
    inverse: 'bg-white text-black hover:bg-[#e3eaff]',
} as const;

const externo = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function CtaButton({ href, children, variant = 'primary', className = '' }: CtaButtonProps) {
    return (
        <Link href={href} {...externo(href)} className={`${base} ${variants[variant]} ${className}`}>
            {children}
        </Link>
    );
}

/** Enlace de texto con flecha: la acción secundaria de un bloque. */
export function EnlaceFlecha({ href, children, className = '' }: Omit<CtaButtonProps, 'variant'>) {
    return (
        <Link
            href={href}
            {...externo(href)}
            className={`group inline-flex min-h-11 items-center gap-1.5 text-[1.0625rem] font-bold tracking-tight text-acento ${className}`}
        >
            <span className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-current">{children}</span>
            <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
    );
}
