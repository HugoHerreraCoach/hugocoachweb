// src/components/ui/AvisoEquipoLlamada.tsx
// Aviso destacado junto a cada botón de agenda gratuita: aclara de forma visible
// que la reunión inicial la atiende un asesor del equipo (no Hugo directamente).

import { Users } from 'lucide-react';

export interface AvisoEquipoLlamadaProps {
    /** Superficie donde vive el aviso. */
    variant?: 'dark' | 'blue' | 'light';
    /** Alineación del bloque contenedor. */
    align?: 'left' | 'center';
    /** Versión compacta para tarjetas de servicio o bloques estrechos. */
    compact?: boolean;
    /** Encabezado resaltado (por defecto en primera persona). */
    titulo?: string;
    /** Texto descriptivo complementario. */
    detalle?: string;
    className?: string;
}

const DEFAULT_TITULO = 'Reunión con un asesor de mi equipo';
const DEFAULT_DETALLE =
    'te escucha, asesora tu caso y te recomienda la mejor opción para tu negocio. Con Hugo trabajas directamente al contratar un servicio.';
const DEFAULT_DETALLE_COMPACT =
    'te asesora según tu caso y te muestra la mejor opción. Con Hugo trabajas al contratar.';

const containerStyles = {
    dark: 'border-amber-400/45 bg-amber-400/10 text-amber-50',
    blue: 'border-white/35 bg-slate-950/35 text-white backdrop-blur-sm',
    light: 'border-2 border-amber-400 bg-amber-50 text-slate-900 shadow-sm',
} as const;

const iconWrapStyles = {
    dark: 'bg-amber-400/20 text-amber-300',
    blue: 'bg-amber-400/25 text-amber-300',
    light: 'bg-amber-200/80 text-amber-900',
} as const;

const titleStyles = {
    dark: 'text-amber-300',
    blue: 'text-amber-300',
    light: 'text-amber-900',
} as const;

const parentheticalStyles = {
    dark: 'text-white',
    blue: 'text-white',
    light: 'text-slate-900',
} as const;

const detailStyles = {
    dark: 'text-slate-100',
    blue: 'text-white/95',
    light: 'text-slate-800',
} as const;

export function AvisoEquipoLlamada({
    variant = 'dark',
    align = 'left',
    compact = false,
    titulo = DEFAULT_TITULO,
    detalle,
    className = '',
}: AvisoEquipoLlamadaProps) {
    const textoDetalle = detalle ?? (compact ? DEFAULT_DETALLE_COMPACT : DEFAULT_DETALLE);
    const alignmentClass = align === 'center' ? 'mx-auto text-left' : 'text-left';
    const sizeClass = compact
        ? 'gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm leading-snug'
        : 'max-w-xl gap-3 rounded-xl px-4 py-3 text-sm sm:text-[15px] leading-snug';

    return (
        <div
            role="note"
            className={`flex items-start border ${containerStyles[variant]} ${sizeClass} ${alignmentClass} ${className}`}
        >
            <span
                className={`mt-0.5 flex flex-shrink-0 items-center justify-center rounded-lg ${iconWrapStyles[variant]} ${
                    compact ? 'h-6 w-6' : 'h-7 w-7'
                }`}
                aria-hidden="true"
            >
                <Users className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            </span>
            <p className="min-w-0">
                <strong className={`font-bold ${titleStyles[variant]}`}>{titulo}</strong>{' '}
                <strong className={`font-semibold ${parentheticalStyles[variant]}`}>(no directamente con Hugo):</strong>{' '}
                <span className={detailStyles[variant]}>{textoDetalle}</span>
            </p>
        </div>
    );
}
