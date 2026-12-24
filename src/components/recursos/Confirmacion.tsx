'use client';

// src/components/recursos/Confirmacion.tsx
// Después de pedir una guía: confirma el correo y ofrece un solo paso siguiente, según quién la pidió.

import { useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import { MailCheck } from 'lucide-react';
import { CtaButton } from '@/components/ui/CtaButton';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { Seccion } from '@/components/ui/Seccion';
import { recursoPorId } from '@/lib/recursos';

const sinCambios = () => () => {};

/** Lee lo que guardó el formulario. En el servidor no existe, así que ahí queda vacío. */
const useGuardado = (clave: string) =>
    useSyncExternalStore(
        sinCambios,
        () => sessionStorage.getItem(clave) ?? '',
        () => '',
    );

export function Confirmacion() {
    const recurso = recursoPorId(useSearchParams().get('recurso'));
    const nombre = useGuardado('leadName');
    const correo = useGuardado('leadEmail');

    return (
        <>
            <Seccion className="py-16 lg:py-28">
                <MailCheck className="h-14 w-14 text-acento lg:h-20 lg:w-20" strokeWidth={1.75} aria-hidden="true" />
                <h1 className="t-heroe mt-6 max-w-4xl">{nombre ? `Listo, ${nombre}.` : 'Listo.'} Revisa tu correo.</h1>
                <p className="t-guia mt-6 max-w-2xl text-suave">
                    Enviamos <strong className="font-bold text-texto">{recurso?.titulo ?? 'tu guía'}</strong>
                    {correo && (
                        <>
                            {' '}
                            a <strong className="break-words font-bold text-texto">{correo}</strong>
                        </>
                    )}
                    . Si no la ves en 2 minutos, busca en Promociones o en Spam.
                </p>
            </Seccion>
            <Seccion tono="azul" className="py-16 lg:py-28">
                {recurso?.para === 'vendedores' ? (
                    <>
                        <h2 className="t-titulo max-w-3xl">Una guía te ayuda con una venta. Un método, con todas.</h2>
                        <p className="t-guia mt-5 max-w-2xl text-suave">Lobos de Ventas es mi programa para aprender el proceso completo a tu ritmo.</p>
                        <CtaButton href="https://lobosdeventas.hugoherreracoach.com/" variant="inverse" className="mt-8 w-full sm:w-auto">
                            Conocer Lobos de Ventas
                        </CtaButton>
                    </>
                ) : (
                    <>
                        <h2 className="t-titulo max-w-3xl">¿Lo revisamos con tu equipo?</h2>
                        <p className="t-guia mt-5 max-w-2xl text-suave">Cuéntanos cómo vende hoy tu equipo y te decimos qué servicio te conviene y cuánto cuesta.</p>
                        <CtaLlamada inverso className="mt-8" />
                    </>
                )}
            </Seccion>
        </>
    );
}
