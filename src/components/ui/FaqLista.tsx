// src/components/ui/FaqLista.tsx
// Preguntas con <details> nativo: funciona sin JavaScript y el texto queda en el HTML para los buscadores.

import { Plus } from 'lucide-react';

export interface PreguntaFaq {
    pregunta: string;
    respuesta: string;
}

interface FaqListaProps {
    preguntas: PreguntaFaq[];
    className?: string;
}

export function FaqLista({ preguntas, className = '' }: FaqListaProps) {
    return (
        <div className={`acordeon divide-y divide-linea border-y border-linea ${className}`}>
            {preguntas.map((item) => (
                <details key={item.pregunta} className="group">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-bold leading-snug tracking-tight lg:text-xl [&::-webkit-details-marker]:hidden">
                        {item.pregunta}
                        <Plus
                            className="h-6 w-6 shrink-0 text-acento transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </summary>
                    <p className="max-w-3xl pb-6 pr-8 text-base leading-relaxed text-suave lg:text-lg">{item.respuesta}</p>
                </details>
            ))}
        </div>
    );
}
