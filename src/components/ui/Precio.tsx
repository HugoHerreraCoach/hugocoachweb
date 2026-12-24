// src/components/ui/Precio.tsx
// Precio en dólares: "USD" pequeño junto al monto grande, para que nunca se confunda con soles.

import { formatMonto } from '@/lib/precios-servicios';

interface PrecioProps {
    monto: number;
    /** Tamaño, peso y color del monto. "USD" se ajusta solo (algo menos de la mitad). */
    className?: string;
}

export function Precio({ monto, className = '' }: PrecioProps) {
    return (
        <span className={`whitespace-nowrap tabular-nums ${className}`}>
            <span className="mr-[0.3em] text-[0.42em] font-bold tracking-wide text-suave">USD</span>
            {formatMonto(monto)}
        </span>
    );
}
