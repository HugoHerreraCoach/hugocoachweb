'use client';

// src/components/ui/AbrirPorEnlace.tsx
// Si la dirección trae #algo y ese algo es un acordeón, lo abre. Mantiene vivos los enlaces del menú y del pie.

import { useEffect } from 'react';

export function AbrirPorEnlace() {
    useEffect(() => {
        const abrir = () => {
            const id = decodeURIComponent(window.location.hash.slice(1));
            const destino = id ? document.getElementById(id) : null;
            if (destino instanceof HTMLDetailsElement) {
                destino.open = true;
                destino.scrollIntoView({ block: 'start' });
            }
        };
        // Los enlaces de Next cambian el # sin avisar con `hashchange`; por eso también se escucha el clic.
        const alTocarEnlace = (e: MouseEvent) => {
            if ((e.target as Element | null)?.closest?.('a[href*="#"]')) setTimeout(abrir, 120);
        };
        abrir();
        window.addEventListener('hashchange', abrir);
        document.addEventListener('click', alTocarEnlace);
        return () => {
            window.removeEventListener('hashchange', abrir);
            document.removeEventListener('click', alTocarEnlace);
        };
    }, []);
    return null;
}
