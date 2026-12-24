// src/components/servicios/ListaServicios.tsx
// Los cinco servicios, uno por fila. Al abrir una fila se ve todo lo que incluye y su botón.
// Los `id` son los destinos de los enlaces del menú y del pie: no cambiarlos.

import { Plus } from 'lucide-react';
import { CtaButton, EnlaceFlecha } from '@/components/ui/CtaButton';
import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { Precio } from '@/components/ui/Precio';
import { AbrirPorEnlace } from '@/components/ui/AbrirPorEnlace';
import { LLAMADA_GRATIS_URL, serviciosEmpresas, type ServicioEmpresa } from '@/lib/servicios';

const conPagina = (servicio: ServicioEmpresa) => !servicio.detalleHref.startsWith('/servicios#');

export function ListaServicios() {
    return (
        <div className="acordeon border-t-2 border-texto">
            <AbrirPorEnlace />
            {serviciosEmpresas.map((servicio) => (
                <details key={servicio.id} id={servicio.id} open={servicio.estrella} className="group scroll-mt-20 border-b border-linea lg:scroll-mt-24">
                    <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 py-5 lg:grid-cols-[1.2fr_1fr_auto_auto] lg:gap-x-10 lg:py-8 [&::-webkit-details-marker]:hidden">
                        <span className="text-xl font-extrabold leading-tight tracking-tight lg:text-3xl">{servicio.nombre}</span>
                        <Precio monto={servicio.monto} className="text-right text-2xl font-extrabold tracking-tighter lg:order-3 lg:text-4xl" />
                        <span className="mt-1 text-base leading-snug text-suave lg:order-2 lg:mt-0 lg:text-lg">{servicio.corto}</span>
                        <Plus
                            className="ml-auto h-6 w-6 text-acento transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none lg:order-4 lg:h-8 lg:w-8"
                            aria-hidden="true"
                        />
                    </summary>
                    <div className="grid gap-7 pb-9 pt-1 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-14">
                        <div>
                            <ListaIncluye puntos={servicio.incluye} />
                            {servicio.bono && <p className="mt-5 rounded-2xl bg-panel p-4 text-[0.9375rem] leading-snug ring-1 ring-inset ring-linea">{servicio.bono}</p>}
                        </div>
                        <div className="flex flex-col items-start gap-4">
                            <p className="font-bold">{servicio.unidad}</p>
                            {servicio.nota && <p className="text-[0.9375rem] leading-relaxed text-suave">{servicio.nota}</p>}
                            {servicio.estrella && (
                                <p className="text-[0.9375rem] leading-relaxed text-suave">Garantía por contrato: +10% de facturación en 90 días o te devuelvo el 100%. {servicio.escasez}</p>
                            )}
                            {conPagina(servicio) ? (
                                <CtaButton href={servicio.detalleHref} className="w-full sm:w-auto">
                                    Ver todo el detalle
                                </CtaButton>
                            ) : (
                                <>
                                    <CtaButton href={servicio.ctaHref} className="w-full sm:w-auto">
                                        {servicio.ctaHref === LLAMADA_GRATIS_URL ? 'Agendar llamada gratis' : 'Agendar sesión con Hugo'}
                                    </CtaButton>
                                    <p className="text-sm text-suave">
                                        {servicio.ctaHref === LLAMADA_GRATIS_URL ? '20 minutos con un asesor de mi equipo.' : `Servicio de pago (${servicio.precio}), directamente conmigo.`}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </details>
            ))}
            <EnlaceFlecha href="/servicios/conferencias#combo" className="mt-6">
                ¿Conferencia y taller en el mismo viaje? Mira el combo
            </EnlaceFlecha>
        </div>
    );
}
