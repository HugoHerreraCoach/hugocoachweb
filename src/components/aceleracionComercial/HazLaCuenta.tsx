'use client';

// src/components/aceleracionComercial/HazLaCuenta.tsx
// La cuenta que haría el gerente antes de llamar: cuánto es un 10% más con sus propias ventas.
// Es aritmética sobre lo que la persona escribe, no una promesa. Si la inversión no le conviene, se lo decimos.

import { useState, type CSSProperties } from 'react';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { Precio } from '@/components/ui/Precio';
import { PRECIOS, formatUsd } from '@/lib/precios-servicios';

const PASOS = [5000, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000, 150000, 200000, 300000];
const GARANTIA = 0.1;
/** Si el aumento tarda más que esto en igualar la inversión, conviene un servicio más pequeño. */
const MESES_RAZONABLES = 6;

export function HazLaCuenta() {
    const [indice, setIndice] = useState(6);
    const ventas = PASOS[indice];
    const extra = ventas * GARANTIA;
    const meses = Math.ceil(PRECIOS.programaAceleracion / extra);
    const conviene = meses <= MESES_RAZONABLES;
    const avance = (indice / (PASOS.length - 1)) * 100;

    return (
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="lg:self-center">
                <label htmlFor="ventas-mes" className="text-base font-bold lg:text-lg">
                    Mi equipo factura al mes
                </label>
                <p aria-hidden="true">
                    <Precio monto={ventas} className="text-[3.25rem] font-extrabold leading-tight tracking-tighter lg:text-8xl" />
                </p>
                <input
                    id="ventas-mes"
                    type="range"
                    min={0}
                    max={PASOS.length - 1}
                    step={1}
                    value={indice}
                    onChange={(e) => setIndice(Number(e.target.value))}
                    aria-valuetext={`${formatUsd(ventas)} al mes`}
                    className="deslizador mt-2"
                    style={{ '--avance': `${avance}%` } as CSSProperties}
                />
                <p className="text-sm text-suave">Arrastra hasta tu número.</p>
            </div>

            <div className="flex flex-col rounded-[2rem] bg-[#0a0b10] p-6 text-white lg:p-10" data-tono="negro" aria-live="polite">
                <p className="text-base font-semibold text-suave">Un 10% más es</p>
                <p className="mt-1">
                    <Precio monto={extra} className="text-[2.75rem] font-extrabold leading-none tracking-tighter lg:text-7xl" />
                    <span className="ml-2 text-lg font-bold text-suave">cada mes</span>
                </p>
                <p className="mt-6 border-t border-linea pt-5 text-lg font-semibold leading-snug tracking-tight lg:text-xl">
                    {conviene
                        ? `En ${meses === 1 ? 'un mes' : `${meses} meses`}, ese aumento iguala los ${formatUsd(PRECIOS.programaAceleracion)} del programa.`
                        : `Ese aumento tardaría ${meses} meses en igualar los ${formatUsd(PRECIOS.programaAceleracion)} del programa. Hoy te conviene más empezar por algo menor.`}
                </p>
                {!conviene && (
                    <EnlaceFlecha href="/servicios#coaching-equipos" className="mt-3">
                        Ver Coaching para Equipos
                    </EnlaceFlecha>
                )}
                <p className="mt-5 text-sm leading-relaxed text-suave lg:mt-auto lg:pt-8">
                    Hablamos de facturación, no de ganancia. Es una cuenta para orientarte; tu garantía se calcula con las ventas reales que acordemos el día 0.
                </p>
            </div>
        </div>
    );
}
