// src/components/ui/Campo.tsx
// Campos de formulario: etiqueta siempre visible, 56 px de alto y letra de 17 px (iPhone no hace zoom al tocarlos).

import type { ComponentProps, ReactNode } from 'react';

interface Comun {
    etiqueta: string;
    name: string;
    error?: string;
    ayuda?: string;
}

const estilo = (error?: string) =>
    `w-full rounded-2xl border-2 bg-panel px-4 text-[1.0625rem] text-texto transition-colors placeholder:text-suave disabled:opacity-60 ${
        error ? 'border-[#d92d20]' : 'border-linea hover:border-suave focus:border-acento'
    }`;

const atributos = ({ name, error, ayuda }: Pick<Comun, 'name' | 'error' | 'ayuda'>) => ({
    id: name,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${name}-error` : ayuda ? `${name}-ayuda` : undefined,
});

function Marco({ etiqueta, name, error, ayuda, children }: Comun & { children: ReactNode }) {
    return (
        <div>
            <label htmlFor={name} className="mb-2 block text-base font-bold tracking-tight">
                {etiqueta}
            </label>
            {children}
            {error ? (
                <p id={`${name}-error`} className="mt-2 text-base font-semibold text-[#c4281c]">
                    {error}
                </p>
            ) : (
                ayuda && (
                    <p id={`${name}-ayuda`} className="mt-2 text-sm text-suave">
                        {ayuda}
                    </p>
                )
            )}
        </div>
    );
}

export function CampoTexto({ etiqueta, name, error, ayuda, ...props }: Comun & ComponentProps<'input'>) {
    return (
        <Marco etiqueta={etiqueta} name={name} error={error} ayuda={ayuda}>
            <input {...props} {...atributos({ name, error, ayuda })} className={`${estilo(error)} h-14`} />
        </Marco>
    );
}

export function CampoLista({ etiqueta, name, error, ayuda, children, ...props }: Comun & ComponentProps<'select'>) {
    return (
        <Marco etiqueta={etiqueta} name={name} error={error} ayuda={ayuda}>
            <select {...props} {...atributos({ name, error, ayuda })} className={`${estilo(error)} h-14`}>
                {children}
            </select>
        </Marco>
    );
}

export function CampoParrafo({ etiqueta, name, error, ayuda, ...props }: Comun & ComponentProps<'textarea'>) {
    return (
        <Marco etiqueta={etiqueta} name={name} error={error} ayuda={ayuda}>
            <textarea rows={5} {...props} {...atributos({ name, error, ayuda })} className={`${estilo(error)} py-3.5 leading-relaxed`} />
        </Marco>
    );
}

/** Botón de envío de los formularios: mismo aspecto que el botón principal de la web. */
export function BotonEnviar({ enviando, children }: { enviando: boolean; children: ReactNode }) {
    return (
        <button
            type="submit"
            disabled={enviando}
            className="min-h-14 w-full rounded-full bg-marca px-7 py-3 text-[1.0625rem] font-bold tracking-tight text-white transition-[background-color,scale] duration-200 hover:bg-marca-oscura active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
        >
            {enviando ? 'Enviando…' : children}
        </button>
    );
}
