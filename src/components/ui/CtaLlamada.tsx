// src/components/ui/CtaLlamada.tsx
// La acción principal de toda la web: la llamada gratis. Siempre dice quién atiende (un asesor del equipo, no Hugo).

import { CtaButton } from '@/components/ui/CtaButton';
import { LLAMADA_GRATIS_URL } from '@/lib/servicios';

interface CtaLlamadaProps {
    texto?: string;
    /** Aclara duración y quién atiende. */
    nota?: string;
    href?: string;
    centrado?: boolean;
    inverso?: boolean;
    className?: string;
}

export function CtaLlamada({
    texto = 'Agendar llamada gratis',
    nota = '20 minutos con un asesor de mi equipo.',
    href = LLAMADA_GRATIS_URL,
    centrado = false,
    inverso = false,
    className = '',
}: CtaLlamadaProps) {
    return (
        <div data-cta-llamada className={`flex flex-col gap-3 ${centrado ? 'items-center text-center' : 'sm:items-start'} ${className}`}>
            <CtaButton href={href} variant={inverso ? 'inverse' : 'primary'} className="w-full sm:w-auto sm:min-w-64">
                {texto}
            </CtaButton>
            <p className="text-center text-sm font-medium leading-snug text-suave sm:text-left">{nota}</p>
        </div>
    );
}
