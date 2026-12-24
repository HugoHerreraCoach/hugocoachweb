// src/components/dossier/Propuesta.tsx
// Propuesta comercial personalizada (?empresa=). Se lee en pantalla y se guarda como PDF: una hoja A4 por sección.

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BotonImprimir } from '@/components/dossier/BotonImprimir';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { Logos } from '@/components/ui/Logos';
import { Precio } from '@/components/ui/Precio';
import type { Tono } from '@/components/ui/Seccion';
import { INMERSION_DIAS, PRECIOS, VALOR_PROGRAMA_ACELERACION, VALOR_TOTAL_PROGRAMA_ACELERACION, formatUsd } from '@/lib/precios-servicios';

const problemas = [
    { titulo: 'Diriges poco y apagas incendios', texto: 'Pasas más tiempo resolviendo urgencias que haciendo crecer la empresa.' },
    { titulo: 'Los interesados se enfrían', texto: 'Inviertes en publicidad, pero tu equipo improvisa al atenderlos.' },
    { titulo: 'Dependes de uno o dos vendedores', texto: 'Si se van, tus ventas tiemblan.' },
];

const fases = [
    { titulo: 'Diagnóstico con tus jefes', texto: 'Revisamos tu proceso de ventas, definimos qué números medir, mejoramos tu propuesta de valor y preparamos a tus líderes.' },
    {
        titulo: `${INMERSION_DIAS} días en tu empresa`,
        texto: 'Días 1 y 2 con tus líderes de ventas. Días 3 y 4 con tus vendedores, con práctica y llamadas reales en vivo. Día 5, medición y plan de 90 días. Tu equipo queda con guiones, respuestas a objeciones y técnicas de cierre.',
    },
    { titulo: '3 meses de seguimiento', texto: 'Una sesión cada mes para analizar llamadas reales, corregir lo que se desvía y sostener el crecimiento.' },
];

const credenciales = [
    { valor: '+25', texto: 'personas en mi equipo' },
    { valor: '2', texto: 'libros publicados' },
    { valor: '+350', texto: 'lecciones en video' },
    { valor: '+10,000', texto: 'asistentes a eventos' },
    { valor: '5', texto: 'software creados' },
    { valor: '180+', texto: 'reseñas en Google' },
];

const pasos = ['Firmamos el contrato de servicio', 'Pagas el 50% inicial y confirmas tu fecha', 'Coordinamos los días con tu equipo', 'Empezamos la implementación y el seguimiento'];

/** Una hoja: en pantalla es una sección; en el PDF ocupa una página completa con su color. */
function Hoja({ tono, children, className = '' }: { tono: Tono; children: ReactNode; className?: string }) {
    return (
        <section data-tono={tono} className={`hoja bg-fondo py-16 text-texto lg:py-28 ${className}`}>
            <div className="contenido max-w-5xl">{children}</div>
        </section>
    );
}

export function Propuesta({ empresa }: { empresa: string }) {
    const hoy = new Date().toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Lima' });

    return (
        <>
            <style>{`
                @page { size: A4; margin: 0; }
                @media print {
                    html, body { background: #000 !important; }
                    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    nav, footer, header { display: none !important; }
                    .hoja { box-sizing: border-box; min-height: 297mm; padding: 18mm 0 !important; display: flex; flex-direction: column; justify-content: center; break-after: page; break-inside: avoid; }
                    .hoja:last-of-type { break-after: auto; }
                }
            `}</style>
            <BotonImprimir />

            <Hoja tono="negro" className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden lg:min-h-[calc(100svh-72px)]">
                <svg viewBox="0 0 400 240" preserveAspectRatio="none" fill="none" aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[42%] w-full">
                    <path d="M-6 226 C120 220 210 196 270 140 C320 94 360 50 410 8" stroke="#0a4afc" strokeWidth={10} vectorEffect="non-scaling-stroke" />
                </svg>
                <p className="text-xl font-extrabold tracking-tight">HUGO HERRERA</p>
                <h1 className="t-heroe mt-14 max-w-4xl lg:mt-20">Programa de Aceleración Comercial</h1>
                {empresa && (
                    <p className="t-guia mt-7 text-suave">
                        Preparado para <strong className="font-bold text-texto">{empresa}</strong>
                    </p>
                )}
                <p className="mt-3 text-base text-suave">{hoy}. Documento confidencial.</p>
            </Hoja>

            <Hoja tono="papel">
                <h2 className="t-titulo max-w-3xl">¿Tu equipo vende por talento o por sistema?</h2>
                <ul className="mt-10 lg:mt-14">
                    {problemas.map((problema) => (
                        <li key={problema.titulo} className="border-t-2 border-texto py-6">
                            <h3 className="t-sub">{problema.titulo}</h3>
                            <p className="t-guia mt-1.5 text-suave">{problema.texto}</p>
                        </li>
                    ))}
                </ul>
                <p className="t-guia mt-6 border-t-2 border-texto pt-8 font-bold">La solución no es motivar a tu equipo. Es darle un sistema que funcione con o sin motivación.</p>
            </Hoja>

            <Hoja tono="negro">
                <h2 className="t-titulo">Cómo lo hacemos.</h2>
                <ol className="mt-10 grid gap-3 lg:mt-14">
                    {fases.map((fase, i) => (
                        <li key={fase.titulo} className="grid grid-cols-[3rem_1fr] rounded-[2rem] bg-panel p-6 ring-1 ring-inset ring-linea lg:grid-cols-[6rem_1fr] lg:p-9">
                            <span className="text-4xl font-extrabold leading-none tracking-tighter text-acento lg:text-6xl">{i + 1}</span>
                            <div>
                                <h3 className="t-sub">{fase.titulo}</h3>
                                <p className="mt-2 text-base leading-relaxed text-suave lg:text-lg">{fase.texto}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Hoja>

            <Hoja tono="papel">
                <h2 className="t-titulo">Tu inversión.</h2>
                <table className="mt-9 w-full border-t-2 border-texto text-left lg:mt-12">
                    <caption className="sr-only">Qué incluye el programa y el precio de lista de cada parte</caption>
                    <tbody>
                        {VALOR_PROGRAMA_ACELERACION.map((item) => (
                            <tr key={item.label} className="border-b border-linea align-baseline">
                                <th scope="row" className="py-3.5 pr-4 text-base font-semibold leading-snug lg:text-lg">
                                    {item.label}
                                </th>
                                <td className="whitespace-nowrap py-3.5 text-right text-base tabular-nums text-suave lg:text-lg">{formatUsd(item.valor)}</td>
                            </tr>
                        ))}
                        <tr className="align-baseline">
                            <th scope="row" className="py-4 pr-4 text-base font-semibold text-suave lg:text-lg">
                                Precio de lista de cada parte, sumado
                            </th>
                            <td className="whitespace-nowrap py-4 text-right text-base font-semibold tabular-nums text-suave line-through lg:text-lg">{formatUsd(VALOR_TOTAL_PROGRAMA_ACELERACION)}</td>
                        </tr>
                    </tbody>
                </table>
                <div data-tono="azul" className="mt-6 rounded-[2rem] bg-fondo p-7 text-texto lg:p-12">
                    <p className="text-lg font-bold">Pagas</p>
                    <p className="mt-2">
                        <Precio monto={PRECIOS.programaAceleracion} className="text-[min(3.75rem,16vw)] font-extrabold leading-none tracking-tighter lg:text-8xl" />
                    </p>
                    <p className="mt-4 text-base text-suave lg:text-lg">Incluye viáticos, hospedaje y traslados. Sin costos ocultos.</p>
                </div>
            </Hoja>

            <Hoja tono="azul">
                <h2 className="t-heroe max-w-4xl">Vendes 10% más o te devuelvo todo.</h2>
                <p className="t-guia mt-8 max-w-3xl">
                    Te garantizo un aumento mínimo del <strong className="font-extrabold">10% en la facturación de tu equipo comercial, medido en los 90 días después de la inmersión</strong>. Si no lo logramos, te
                    devuelvo el <strong className="font-extrabold">100% de lo que pagaste por el programa</strong>.
                </p>
                <p className="mt-8 max-w-2xl text-base leading-relaxed text-suave lg:text-lg">
                    Firmado por contrato. Se mide sobre la facturación acordada el día 0. Aplica si tu equipo asiste a las jornadas y llena el reporte semanal.
                </p>
            </Hoja>

            <Hoja tono="negro">
                <div className="grid gap-9 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-12 print:grid-cols-[0.8fr_1.2fr] print:items-center">
                    <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-panel">
                        <Image src="/images/hugoHeader.png" alt="Hugo Herrera" fill sizes="(min-width: 768px) 380px, 100vw" loading="eager" className="object-cover object-[40%_30%]" />
                    </div>
                    <div>
                        <h2 className="t-titulo">Quién te acompaña.</h2>
                        <p className="t-guia mt-5 text-suave">
                            Soy Hugo Herrera, entrenador de ventas. A los 27 años dirijo una empresa de más de 25 personas, desarrollo mis propios sistemas de gestión y organizo eventos de ventas con miles de
                            asistentes. Enseño lo que aplico todos los días.
                        </p>
                    </div>
                </div>
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-linea pt-8 md:grid-cols-3 print:grid-cols-3">
                    {credenciales.map((item) => (
                        <div key={item.texto} className="flex flex-col-reverse">
                            <dt className="mt-1 text-base leading-snug text-suave">{item.texto}</dt>
                            <dd className="text-[min(2.25rem,9.5vw)] font-extrabold leading-none tracking-tighter lg:text-5xl">{item.valor}</dd>
                        </div>
                    ))}
                </dl>
                <Logos alAbrir className="mt-12" />
            </Hoja>

            <Hoja tono="papel">
                <h2 className="t-titulo">Cómo avanzamos.</h2>
                <ol className="mt-9 lg:mt-12">
                    {pasos.map((paso, i) => (
                        <li key={paso} className="grid grid-cols-[3rem_1fr] items-baseline border-t-2 border-texto py-5 lg:grid-cols-[5rem_1fr]">
                            <span className="text-3xl font-extrabold leading-none tracking-tighter text-acento lg:text-5xl">{i + 1}</span>
                            <span className="text-xl font-extrabold leading-tight tracking-tight lg:text-3xl">{paso}</span>
                        </li>
                    ))}
                </ol>
                <CtaLlamada nota="Un asesor de mi equipo resuelve tus dudas, coordina fechas y gestiona la firma." className="mt-8 print:hidden" />

                <div className="mt-14 border-t border-linea pt-8">
                    <h3 className="text-lg font-bold">Términos</h3>
                    <ListaIncluye
                        className="mt-4 text-suave [&_li]:text-base"
                        puntos={[
                            'Esta propuesta tiene una vigencia de 7 días calendario a partir de la fecha de emisión.',
                            'Los precios están expresados en dólares americanos (USD). El pago se realiza en dos partes: 50% al firmar el contrato y 50% al completar la Fase 2 (los 5 días en tu empresa).',
                            'La garantía de resultados aplica exclusivamente a empresas que superen la sesión de validación y cumplan con los requisitos acordados.',
                            'La información contenida en este documento es confidencial y está destinada únicamente al uso del destinatario.',
                        ]}
                    />
                    <p className="mt-8 flex flex-wrap gap-x-6 text-base font-bold text-acento">
                        <Link href="https://www.hugoherreracoach.com" className="inline-flex min-h-11 items-center">
                            hugoherreracoach.com
                        </Link>
                        <Link href="https://wa.me/51976163736" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
                            WhatsApp: +51 976 163 736
                        </Link>
                    </p>
                </div>
            </Hoja>
        </>
    );
}
