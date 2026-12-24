'use client';

// src/components/recursos/FormularioRecurso.tsx
// Nombre y correo a cambio de la guía. Guarda ambos para saludar en la página de confirmación.

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { BotonEnviar, CampoTexto } from '@/components/ui/Campo';
import type { ResourceIdentifier, SubscribePayload } from '@/lib/types';

export function FormularioRecurso({ recurso }: { recurso: ResourceIdentifier }) {
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');

    const enviar = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setEnviando(true);
        setError('');

        const datos = new FormData(e.currentTarget);
        const payload: SubscribePayload = {
            name: String(datos.get('name')).trim(),
            email: String(datos.get('email')).trim(),
            resource: recurso,
        };

        try {
            const respuesta = await fetch('/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const resultado = await respuesta.json();
            if (!respuesta.ok) throw new Error(resultado.message);

            track('Pedir guía', { guia: recurso });
            sessionStorage.setItem('leadName', payload.name);
            sessionStorage.setItem('leadEmail', payload.email);
            window.location.href = `/recursos/gracias?recurso=${recurso}`;
        } catch (fallo) {
            setError((fallo instanceof Error && fallo.message) || 'No pudimos enviarte la guía. Revisa tu conexión e inténtalo de nuevo.');
            setEnviando(false);
        }
    };

    return (
        <form onSubmit={enviar} className="grid gap-5">
            <CampoTexto etiqueta="Tu nombre" name="name" type="text" autoComplete="name" required disabled={enviando} />
            <CampoTexto etiqueta="Tu correo" name="email" type="email" inputMode="email" autoComplete="email" required disabled={enviando} />
            <div className="mt-1">
                <BotonEnviar enviando={enviando}>Enviar la guía a mi correo</BotonEnviar>
                {error && (
                    <p role="alert" className="mt-3 text-base font-semibold text-[#c4281c]">
                        {error}
                    </p>
                )}
                <p className="mt-3 text-center text-sm leading-snug text-suave">
                    Es gratis. Cuidamos tus datos según nuestra{' '}
                    <Link href="/politica-de-privacidad" className="font-semibold underline underline-offset-2">
                        Política de Privacidad
                    </Link>
                    .
                </p>
            </div>
        </form>
    );
}
