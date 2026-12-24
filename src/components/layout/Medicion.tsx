'use client';

// src/components/layout/Medicion.tsx
// Mide visitas y las acciones que importan: agendar y escribir por WhatsApp. No usa cookies ni guarda datos de la persona.
// Un solo oyente cubre todos los botones de la web, también los que se agreguen después.

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';
import { LLAMADA_GRATIS_URL, SESION_ESTRATEGICA_URL } from '@/lib/servicios';

function nombreDeAccion(href: string): string | null {
    if (href.startsWith(LLAMADA_GRATIS_URL)) return 'Agendar llamada gratis';
    if (href.startsWith(SESION_ESTRATEGICA_URL)) return 'Agendar Sesión Estratégica';
    // Con número es una conversación con el equipo; sin número es alguien compartiendo un artículo.
    if (href.startsWith('https://wa.me/') || (href.startsWith('https://api.whatsapp.com/') && href.includes('phone='))) return 'Escribir por WhatsApp';
    return null;
}

/** Quita lo que va después de "?" (la propuesta lleva ahí el nombre de la empresa). Solo deja las etiquetas de campaña. */
function sinDatosPrivados(evento: BeforeSendEvent): BeforeSendEvent {
    const url = new URL(evento.url);
    for (const clave of [...url.searchParams.keys()]) {
        if (!clave.startsWith('utm_')) url.searchParams.delete(clave);
    }
    return { ...evento, url: url.toString() };
}

export default function Medicion() {
    useEffect(() => {
        const alTocar = (e: MouseEvent) => {
            const enlace = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
            const accion = enlace && nombreDeAccion(enlace.href);
            if (accion) track(accion);
        };
        document.addEventListener('click', alTocar, true);
        return () => document.removeEventListener('click', alTocar, true);
    }, []);

    return <Analytics beforeSend={sinDatosPrivados} />;
}
