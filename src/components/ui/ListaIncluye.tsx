// src/components/ui/ListaIncluye.tsx
import { Check, X } from 'lucide-react';

interface ListaIncluyeProps {
    puntos: readonly string[];
    /** 'no' marca lo que no encaja. */
    tipo?: 'si' | 'no';
    className?: string;
}

export function ListaIncluye({ puntos, tipo = 'si', className = '' }: ListaIncluyeProps) {
    const Icono = tipo === 'si' ? Check : X;
    return (
        <ul className={`space-y-3.5 ${className}`}>
            {puntos.map((punto) => (
                <li key={punto} className="flex gap-3 text-base leading-snug lg:text-lg lg:leading-snug">
                    <Icono className={`mt-0.5 h-5 w-5 shrink-0 lg:h-6 lg:w-6 ${tipo === 'si' ? 'text-acento' : 'text-suave'}`} strokeWidth={3} aria-hidden="true" />
                    <span className={tipo === 'no' ? 'text-suave' : undefined}>{punto}</span>
                </li>
            ))}
        </ul>
    );
}
