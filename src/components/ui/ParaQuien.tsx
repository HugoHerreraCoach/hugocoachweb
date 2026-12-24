// src/components/ui/ParaQuien.tsx
// Filtro honesto: quién aprovecha el servicio y quién no. Ahorra llamadas que no van a servir.

import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { Encabezado, Seccion, type Tono } from '@/components/ui/Seccion';

interface ParaQuienProps {
    titulo: string;
    si: readonly string[];
    no: readonly string[];
    tono?: Tono;
}

export function ParaQuien({ titulo, si, no, tono = 'papel' }: ParaQuienProps) {
    return (
        <Seccion tono={tono}>
            <Encabezado titulo={titulo} />
            <div className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
                <div className="rounded-3xl bg-panel p-6 ring-2 ring-inset ring-marca lg:p-9">
                    <h3 className="mb-5 text-xl font-extrabold tracking-tight lg:text-2xl">Es para ti si</h3>
                    <ListaIncluye puntos={si} />
                </div>
                <div className="rounded-3xl p-6 ring-1 ring-inset ring-linea lg:p-9">
                    <h3 className="mb-5 text-xl font-extrabold tracking-tight lg:text-2xl">Mejor no agendes si</h3>
                    <ListaIncluye puntos={no} tipo="no" />
                </div>
            </div>
        </Seccion>
    );
}
