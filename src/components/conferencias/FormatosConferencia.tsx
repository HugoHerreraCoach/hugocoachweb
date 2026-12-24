'use client';

// src/components/conferencias/FormatosConferencia.tsx
// Conferencia, taller o los dos: se comparan tocando, con el precio siempre a la vista.
// Los enlaces /servicios/conferencias#full-day y #combo (menú y pie) abren su formato.

import { useEffect, useState } from 'react';
import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { Pestanas } from '@/components/ui/Pestanas';
import { Precio } from '@/components/ui/Precio';
import { comboConferenciaTaller, serviciosEmpresas, type ServicioEmpresa } from '@/lib/servicios';

type Formato = 'conferencia' | 'full-day' | 'combo';

const opciones = [
    { id: 'conferencia', etiqueta: 'Conferencia' },
    { id: 'full-day', etiqueta: 'Taller' },
    { id: 'combo', etiqueta: 'Los dos' },
] as const satisfies readonly { id: Formato; etiqueta: string }[];

const servicioDe = (id: Formato): ServicioEmpresa => (id === 'combo' ? comboConferenciaTaller : serviciosEmpresas.find((s) => s.id === id)!);

const esFormato = (valor: string): valor is Formato => opciones.some((opcion) => opcion.id === valor);

export function FormatosConferencia() {
    const [formato, setFormato] = useState<Formato>('conferencia');

    useEffect(() => {
        const leerEnlace = () => {
            const id = window.location.hash.slice(1);
            if (esFormato(id)) setFormato(id);
        };
        const alTocar = (e: MouseEvent) => {
            if ((e.target as Element | null)?.closest?.('a[href*="#"]')) setTimeout(leerEnlace, 120);
        };
        leerEnlace();
        window.addEventListener('hashchange', leerEnlace);
        document.addEventListener('click', alTocar);
        return () => {
            window.removeEventListener('hashchange', leerEnlace);
            document.removeEventListener('click', alTocar);
        };
    }, []);

    const servicio = servicioDe(formato);

    return (
        <Pestanas opciones={opciones} activa={formato} onCambio={setFormato} nombre="Formato" className="mx-auto max-w-5xl">
            <div className="mt-4 rounded-[2rem] bg-panel p-6 ring-1 ring-inset ring-linea lg:mt-6 lg:grid lg:grid-cols-2 lg:gap-14 lg:p-12">
                <div>
                    <h3 className="t-sub">{servicio.nombre}</h3>
                    <p className="mt-2 text-base leading-snug text-suave lg:text-lg">{servicio.para}</p>
                    <p className="mt-6">
                        <Precio monto={servicio.monto} className="text-6xl font-extrabold tracking-tighter lg:text-7xl" />
                    </p>
                    <p className="mt-1.5 font-bold">{servicio.unidad}</p>
                </div>
                <div className="mt-7 border-t border-linea pt-6 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
                    <ListaIncluye puntos={servicio.incluye} />
                    {servicio.nota && <p className="mt-6 text-[0.9375rem] leading-relaxed text-suave">{servicio.nota}</p>}
                </div>
            </div>
        </Pestanas>
    );
}
