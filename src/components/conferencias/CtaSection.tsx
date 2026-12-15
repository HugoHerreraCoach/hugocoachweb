// src/components/conferencias/CtaSection.tsx

import Link from 'next/link';
import Image from 'next/image';
import { CircleCheck } from 'lucide-react';
import { AvisoEquipoLlamada } from '@/components/ui/AvisoEquipoLlamada';
import { LLAMADA_GRATIS_URL } from '@/lib/servicios';

export const CtaSection = () => {
    return (
        <section className="relative w-full min-h-[91vh] flex justify-center items-center py-20 sm:py-28 text-white">
            {/* Imagen de Fondo */}
            <div className="absolute inset-0">
                <Image
                    src="/images/conferencias/conferenciasCta.jpg" 
                    alt="Equipo de ventas celebrando el éxito tras una conferencia de Hugo Herrera"
                    fill
                    className="object-cover"
                />
            </div>
            {/* Overlay Oscuro */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black/80" aria-hidden="true" />

            {/* Contenido */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
                <h2 className="text-4xl font-bold tracking-tight lg:text-5xl text-balance">
                    Empieza con una llamada gratis de 20 minutos con mi equipo.
                </h2>
                <p className="mt-6 text-xl lg:text-2xl leading-[1.4] text-slate-200 text-balance">
                    <strong className="font-bold text-amber-300">Un asesor de mi equipo</strong> habla contigo sobre tu empresa, te orienta y te recomienda el formato ideal. Te vas con:
                </p>

                {/* Entregables de la llamada */}
                <ul className="mt-8 inline-block max-w-2xl space-y-4 text-left">
                    <li className="flex items-start gap-x-4">
                        <CircleCheck className="h-6 w-6 text-[#0a4afc] mt-1 flex-shrink-0" />
                        <span className="text-xl lg:text-2xl leading-[1.4] text-slate-200">
                            <span className="font-semibold text-white">Qué falla:</span> la causa real de tus ventas flojas.
                        </span>
                    </li>
                    <li className="flex items-start gap-x-4">
                        <CircleCheck className="h-6 w-6 text-[#0a4afc] mt-1 flex-shrink-0" />
                        <span className="text-xl lg:text-2xl leading-[1.4] text-slate-200">
                            <span className="font-semibold text-white">Qué hacer:</span> los pasos para tu equipo.
                        </span>
                    </li>
                    <li className="flex items-start gap-x-4">
                        <CircleCheck className="h-6 w-6 text-[#0a4afc] mt-1 flex-shrink-0" />
                        <span className="text-xl lg:text-2xl leading-[1.4] text-slate-200">
                            <span className="font-semibold text-white">Cuánto cuesta:</span> el precio y qué puedes esperar.
                        </span>
                    </li>
                </ul>

                <div className="mt-10">
                    <Link
                        href={LLAMADA_GRATIS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-md bg-gradient-to-b from-[#0a4afc] to-[#153eb5] px-5 py-3 text-xl lg:text-2xl font-semibold leading-[1.2] text-white shadow-sm transition-colors duration-500 ease-in-out hover:from-[#153eb5] hover:to-[#0a4afc]"
                    >
                        Agendar llamada con mi equipo
                    </Link>
                    <AvisoEquipoLlamada align="center" className="mt-5" />
                </div>
            </div>
        </section>
    );
};