'use client';

import Link from 'next/link';
import { AnimatedOpacity } from '@/components/ui/AnimatedOpacity';
import { AvisoEquipoLlamada } from '@/components/ui/AvisoEquipoLlamada';
import { CUPO_INMERSION, LLAMADA_GRATIS_URL } from '@/lib/servicios';

export function CtaFinalSection() {
  return (
    <section className="relative flex items-center justify-center w-full py-16 min-h-[60vh] lg:min-h-[70vh] text-white sm:py-28 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/empresas/ctaEmpresas.jpg')" }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-black/85"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto max-w-4xl px-5 text-center">
        <AnimatedOpacity>
          <h2 className="text-2xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-balance">
            Las excusas se acabaron.
          </h2>
          <p className="mt-4 lg:mt-6 text-lg lg:text-2xl leading-[1.4] text-slate-200 text-balance">
            Solo acepto <span className="font-bold text-white">{CUPO_INMERSION.empresasPorMes} empresa por mes</span> para garantizar resultados.
            {CUPO_INMERSION.proximaFecha
              ? ` Próxima fecha disponible: ${CUPO_INMERSION.proximaFecha}.`
              : ' Agenda tu llamada con un asesor de mi equipo para confirmar la próxima fecha disponible.'}
          </p>

          {/* Pulsing CTA button */}
          <div className="mt-8 lg:mt-12 relative inline-block">
            {/* Pulse ring */}
            <div className="absolute inset-0 rounded-lg bg-[#0a4afc] animate-ping opacity-20" />
            
            <Link
              href={LLAMADA_GRATIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 lg:gap-3 rounded-lg bg-gradient-to-b from-[#0a4afc] to-[#153eb5] px-6 lg:px-10 py-4 lg:py-5 text-base lg:text-2xl font-bold text-white shadow-2xl shadow-[#0a4afc]/30 transition-all duration-500 hover:from-[#153eb5] hover:to-[#0a4afc] hover:scale-105 hover:shadow-[#0a4afc]/50"
            >
              Agendar Evaluación con mi Equipo
              <span className="text-sm lg:text-base font-normal text-blue-200">(20 min)</span>
            </Link>
          </div>

          <AvisoEquipoLlamada
            align="center"
            className="mt-6"
            detalle="evalúa tu empresa, te asesora sobre la viabilidad del programa y te indica los pasos para trabajar directamente con Hugo."
          />
        </AnimatedOpacity>
      </div>
    </section>
  );
}
