// src/components/coaching/SolutionSection.tsx

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AvisoEquipoLlamada } from '@/components/ui/AvisoEquipoLlamada';
import { LLAMADA_GRATIS_URL } from '@/lib/servicios';

export default function SolutionSection() {
    return (
        <section className="bg-slate-900 text-white py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4">
                <h2 className="text-3xl text-center mb-6 lg:mb-12 font-bold leading-[1.2] tracking-tight lg:text-5xl text-balance">
                    El carisma consigue amigos. El sistema construye imperios.
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-16 items-center">

                    {/* Columna de la Imagen */}
                    <div className="lg:col-span-2 flex justify-center">
                        <div className="relative w-[280px] h-[280px] lg:w-[350px] lg:h-[350px]">
                            <Image
                                src="/images/coaching/hugoEntrenamiento.jpg"
                                alt="Retrato de Hugo Herrera, coach de ventas"
                                width={720}
                                height={720}
                                className="rounded-full object-cover border-4 border-slate-700 shadow-2xl shadow-blue-500/10"
                                sizes="(max-width: 768px) 280px, 350px"
                            />
                        </div>
                    </div>

                    {/* Columna de Texto */}
                    <div className="lg:col-span-3 text-center lg:text-left">

                        <div className="mt-0 text-xl lg:text-2xl leading-[1.4] text-slate-300 space-y-6 text-balance">
                            <p>
                                He capacitado a más de 20,000 vendedores y el patrón es el mismo: el esfuerzo sin estructura solo produce agotamiento.
                                <br /> <br/>Yo no enseño trucos, instalo sistemas. Esa es la diferencia entre una comisión casual y un ingreso predecible.
                            </p>
                            <p>
                                Mi solución no es una sesión de teoría. Es un <strong className="text-white font-semibold">sprint de implementación de 4 semanas</strong> donde instalamos juntos tu <strong className="text-white font-semibold">Sistema de Comisiones Aceleradas.</strong><br /> <br/>
                                Es el atajo para dejar de depender de la suerte y empezar a fabricar resultados.
                            </p>
                        </div>

                        {/* Llamada a la Acción (CTA) */}
                        <div className="mt-10 flex flex-col items-center lg:items-start">
                            <Link
                                href={LLAMADA_GRATIS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-b from-[#0a4afc] to-[#153eb5] transition-colors duration-500 ease-in-out hover:from-[#153eb5] hover:to-[#0a4afc] px-8 py-3 text-xl font-semibold text-white shadow-lg"
                            >
                                AGENDAR CON MI EQUIPO
                                <ArrowRight className="h-5 w-5" />
                            </Link>
                            <AvisoEquipoLlamada
                                className="mt-4"
                                detalle="evalúa tu situación actual, te orienta y te indica cómo ingresar al programa de Coaching 1:1 con Hugo."
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}