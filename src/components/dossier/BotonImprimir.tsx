'use client';

import { Download } from 'lucide-react';

/** Abre la impresión del navegador, donde se guarda la propuesta como PDF. */
export function BotonImprimir() {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="fixed bottom-5 right-5 z-40 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-marca px-6 text-[1.0625rem] font-bold tracking-tight text-white shadow-[0_8px_30px_rgb(0_0_0/0.35)] ring-2 ring-white transition-[background-color,scale] hover:bg-marca-oscura active:scale-[0.97] print:hidden"
        >
            <Download className="h-5 w-5" aria-hidden="true" />
            Guardar PDF
        </button>
    );
}
