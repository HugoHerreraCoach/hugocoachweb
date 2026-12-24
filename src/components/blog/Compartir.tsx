'use client';

// src/components/blog/Compartir.tsx

import { useState } from 'react';
import { Check, Link2, Linkedin, MessageCircle } from 'lucide-react';

const estilo = 'inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-linea px-5 text-base font-bold tracking-tight transition-[border-color,scale] hover:border-texto active:scale-[0.97]';

export function Compartir({ titulo, url }: { titulo: string; url: string }) {
    const [copiado, setCopiado] = useState(false);

    const copiar = async () => {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    };

    return (
        <div className="flex flex-wrap gap-2.5">
            <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${titulo} ${url}`)}`} target="_blank" rel="noopener noreferrer" className={estilo}>
                <MessageCircle className="h-5 w-5 text-acento" aria-hidden="true" />
                Enviar por WhatsApp
            </a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className={estilo}>
                <Linkedin className="h-5 w-5 text-acento" aria-hidden="true" />
                LinkedIn
            </a>
            <button type="button" onClick={copiar} className={estilo}>
                {copiado ? <Check className="h-5 w-5 text-acento" aria-hidden="true" /> : <Link2 className="h-5 w-5 text-acento" aria-hidden="true" />}
                <span aria-live="polite">{copiado ? 'Enlace copiado' : 'Copiar enlace'}</span>
            </button>
        </div>
    );
}
