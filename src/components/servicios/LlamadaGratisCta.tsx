// src/components/servicios/LlamadaGratisCta.tsx
// Cierre de página: una sola acción, la llamada gratis de 20 minutos.

import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { Seccion } from '@/components/ui/Seccion';
import { WHATSAPP_URL } from '@/lib/servicios';

interface LlamadaGratisCtaProps {
    titulo?: string;
    texto?: string;
    href?: string;
    boton?: string;
}

export function LlamadaGratisCta({
    titulo = 'Cuéntanos cómo vende tu equipo.',
    texto = 'En 20 minutos sabrás qué servicio te conviene y cuánto cuesta. Si no podemos ayudarte, también te lo decimos.',
    href,
    boton,
}: LlamadaGratisCtaProps) {
    return (
        <Seccion tono="azul" id="llamada" className="relative isolate overflow-hidden py-20 lg:py-36">
            <svg viewBox="0 0 400 200" preserveAspectRatio="none" fill="none" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full">
                <path d="M-6 196 C120 190 210 170 270 120 C320 78 360 40 410 6 V210 H-6 Z" fill="#0838c4" />
            </svg>
            <h2 className="t-heroe max-w-4xl">{titulo}</h2>
            <p className="t-guia mt-6 max-w-2xl text-suave">{texto}</p>
            <CtaLlamada inverso href={href} texto={boton} nota="Te atiende un asesor de mi equipo. Conmigo trabajas al empezar." className="mt-9" />
            <p className="mt-4 text-center sm:text-left">
                <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-base font-bold underline decoration-2 underline-offset-4"
                >
                    Prefiero escribir por WhatsApp
                </a>
            </p>
        </Seccion>
    );
}
