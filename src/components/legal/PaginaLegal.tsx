// src/components/legal/PaginaLegal.tsx
// Marco de lectura para privacidad y términos.

import type { ReactNode } from 'react';
import { Seccion } from '@/components/ui/Seccion';

interface PaginaLegalProps {
    titulo: string;
    actualizado: string;
    children: ReactNode;
}

export function PaginaLegal({ titulo, actualizado, children }: PaginaLegalProps) {
    return (
        <>
            <Seccion className="py-14 lg:py-24">
                <h1 className="t-titulo">{titulo}</h1>
                <p className="mt-4 text-base text-suave lg:text-lg">Última actualización: {actualizado}</p>
            </Seccion>
            <Seccion tono="papel" className="py-12 lg:py-20">
                <div className="lectura mx-auto max-w-[45rem]">{children}</div>
            </Seccion>
        </>
    );
}
