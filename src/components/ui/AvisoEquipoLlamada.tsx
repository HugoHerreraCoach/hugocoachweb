// src/components/ui/AvisoEquipoLlamada.tsx
// Aviso sobrio y fiel al ADN visual de la marca (obsidiana, azul #0a4afc/#4d8bff y blanco)
// junto a cada CTA de agenda gratuita para aclarar que atiende un asesor del equipo.

import { Users } from 'lucide-react';

export interface AvisoEquipoLlamadaProps {
    /** Superficie donde vive el aviso. */
    variant?: 'dark' | 'blue' | 'light';
    /** Alineación del bloque contenedor. */
    align?: 'left' | 'center';
    /** Versión editorial ligera para tarjetas de servicio o bloques estrechos (sin caja anidada). */
    compact?: boolean;
    /** Encabezado resaltado (por defecto en primera persona). */
    titulo?: string;
    /** Texto descriptivo complementario. */
    detalle?: string;
    className?: string;
}

const DEFAULT_TITULO = 'Te atiende un asesor de mi equipo';
const DEFAULT_DETALLE = 'evalúa tu caso y te orienta. Conmigo trabajas al iniciar.';
const DEFAULT_DETALLE_COMPACT = 'evalúa tu caso y te orienta.';

const containerStyles = {
    dark: 'border-slate-700/80 bg-[linear-gradient(180deg,rgba(15,23,42,0.92)_0%,rgba(2,6,23,0.96)_100%)] text-slate-200 shadow-[0_10px_28px_-16px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md backdrop-saturate-150',
    blue: 'border-white/25 bg-[#031347]/45 text-white shadow-[0_12px_28px_-16px_rgba(2,6,23,0.55),inset_0_1px_0_rgba(255,255,255,0.22)]',
    light: 'border-slate-300 bg-slate-100 text-slate-800 shadow-[0_8px_20px_-14px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]',
} as const;

const iconWrapStyles = {
    dark: 'border-[#4d8bff]/35 bg-[#0a4afc]/15 text-[#4d8bff]',
    blue: 'border-white/30 bg-white/15 text-white',
    light: 'border-slate-900 bg-slate-900 text-white',
} as const;

const compactIconStyles = {
    dark: 'text-[#4d8bff]',
    blue: 'text-white',
    light: 'text-slate-900',
} as const;

const titleStyles = {
    dark: 'text-white',
    blue: 'text-white',
    light: 'text-slate-950',
} as const;

const detailStyles = {
    dark: 'text-slate-300',
    blue: 'text-white/95',
    light: 'text-slate-700',
} as const;

const HAS_MAX_WIDTH = /(^|\s)max-w-/;

export function AvisoEquipoLlamada({
    variant = 'dark',
    align = 'left',
    compact = false,
    titulo,
    detalle,
    className = '',
}: AvisoEquipoLlamadaProps) {
    const textoTitulo = titulo?.trim().replace(/[\s:]+$/, '') || DEFAULT_TITULO;
    const textoDetalle = detalle?.trim() || (compact ? DEFAULT_DETALLE_COMPACT : DEFAULT_DETALLE);
    const hasCustomMaxWidth = HAS_MAX_WIDTH.test(className);
    const maxWidthClass = hasCustomMaxWidth ? '' : 'max-w-lg';

    if (compact) {
        const compactAlign = align === 'center' ? `mx-auto w-fit ${maxWidthClass} text-left` : 'text-left';

        return (
            <div
                role="note"
                className={`flex items-start gap-2 text-xs sm:text-sm leading-snug ${compactAlign} ${className}`}
            >
                <Users
                    className={`mt-0.5 h-4 w-4 flex-shrink-0 ${compactIconStyles[variant]}`}
                    aria-hidden="true"
                />
                <p className="min-w-0 text-pretty">
                    <strong className={`font-semibold ${titleStyles[variant]}`}>{textoTitulo}:</strong>{' '}
                    <span className={detailStyles[variant]}>{textoDetalle}</span>
                </p>
            </div>
        );
    }

    const alignmentClass = align === 'center' ? 'mx-auto text-left' : 'text-left';

    return (
        <div
            role="note"
            className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm leading-snug ${maxWidthClass} ${containerStyles[variant]} ${alignmentClass} ${className}`}
        >
            <span
                className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md border ${iconWrapStyles[variant]}`}
                aria-hidden="true"
            >
                <Users className="h-3.5 w-3.5" />
            </span>
            <p className="min-w-0 text-pretty">
                <strong className={`font-semibold ${titleStyles[variant]}`}>{textoTitulo}:</strong>{' '}
                <span className={detailStyles[variant]}>{textoDetalle}</span>
            </p>
        </div>
    );
}
