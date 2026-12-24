// src/components/home/ProgramaHome.tsx
// El programa principal contado como historia en tres escenas. En pantalla, cada tarjeta se apila sobre la anterior.

import Image from 'next/image';
import { CtaButton } from '@/components/ui/CtaButton';
import { Precio } from '@/components/ui/Precio';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { CUPO_INMERSION } from '@/lib/servicios';
import { INMERSION_DIAS, PRECIOS } from '@/lib/precios-servicios';

const escenas = [
    {
        momento: 'Antes',
        titulo: 'Primero miro cómo vendes hoy.',
        texto: 'Reviso tu proceso, tus números y lo que dicen tus vendedores. El entrenamiento sale de ahí, no de una plantilla.',
        foto: '/images/casosdeexito/cctInmobiliaria.jpg',
        alt: 'Hugo Herrera conversando con los asesores de una inmobiliaria en su oficina',
        encuadre: 'object-[60%_40%]',
    },
    {
        momento: `${INMERSION_DIAS} días`,
        titulo: 'Practicamos con llamadas reales.',
        texto: 'Primero con tus jefes de ventas, después con tus vendedores. Guion en la mano y corrección al momento.',
        foto: '/images/casosdeexito/unialfaInmobiliaria.jpg',
        alt: 'Hugo Herrera entrenando a un equipo comercial alrededor de una mesa',
        encuadre: 'object-[60%_35%]',
    },
    {
        momento: '3 meses',
        titulo: 'Y no desaparezco el viernes.',
        texto: 'Nos reunimos cada mes para medir, corregir y sostener lo aprendido. Tus jefes aprenden a hacerlo sin mí.',
        foto: '/images/casosdeexito/dabconPeru.jpg',
        alt: 'Hugo Herrera explicando un punto a un equipo durante un taller de ventas',
        encuadre: 'object-[45%_30%]',
    },
];

export default function ProgramaHome() {
    return (
        <Seccion id="programa">
            <Encabezado
                titulo="Aceleración Comercial"
                texto="Mi programa completo para que todo tu equipo venda con el mismo método, no solo los dos o tres de siempre."
            />

            <ol className="mt-10 space-y-4 lg:mt-16 lg:space-y-6">
                {escenas.map((escena, indice) => (
                    <li
                        key={escena.titulo}
                        className="sticky overflow-hidden rounded-[2rem] bg-panel ring-1 ring-inset ring-linea lg:grid lg:grid-cols-2"
                        style={{ top: `calc(5rem + ${indice * 0.75}rem)` }}
                    >
                        <div className="relative aspect-[5/4] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-[30rem]">
                            <Image
                                src={escena.foto}
                                alt={escena.alt}
                                fill
                                sizes="(min-width: 1024px) 600px, 100vw"
                                className={`foto-asienta object-cover ${escena.encuadre}`}
                            />
                        </div>
                        <div className="flex flex-col p-6 pb-8 lg:justify-between lg:p-12">
                            <p className="w-fit rounded-full bg-marca px-4 py-1.5 text-[0.9375rem] font-bold text-white">{escena.momento}</p>
                            <div className="mt-5 lg:mt-0">
                                <h3 className="t-sub lg:text-[2.75rem]">{escena.titulo}</h3>
                                <p className="t-guia mt-3 text-suave">{escena.texto}</p>
                            </div>
                        </div>
                    </li>
                ))}
            </ol>

            <div className="aparece mt-14 lg:mt-24 lg:flex lg:items-end lg:justify-between lg:gap-16">
                <div className="max-w-2xl">
                    <p className="t-titulo">+10% en 90 días, o te devuelvo todo.</p>
                    <p className="t-guia mt-5 text-suave">
                        Medimos la facturación de tu equipo antes de empezar. Si no sube al menos 10% después de la inmersión, te devuelvo el 100% de lo que pagaste por el
                        programa. Va por contrato, con las condiciones claras.
                    </p>
                </div>
                <div className="mt-9 shrink-0 lg:mt-0 lg:text-right">
                    <Precio monto={PRECIOS.programaAceleracion} className="text-5xl font-extrabold tracking-tighter lg:text-6xl" />
                    <p className="mt-2 text-base text-suave">Todo incluido en el Perú. Máximo {CUPO_INMERSION.empresasPorMes} empresa por mes.</p>
                    <CtaButton href="/servicios/aceleracion-comercial" className="mt-6 w-full lg:w-auto">
                        Ver el programa
                    </CtaButton>
                </div>
            </div>
        </Seccion>
    );
}
