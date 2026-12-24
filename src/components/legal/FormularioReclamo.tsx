'use client';

// src/components/legal/FormularioReclamo.tsx
// Hoja de reclamación. Al enviar entrega un código de seguimiento.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { BotonEnviar, CampoLista, CampoParrafo, CampoTexto } from '@/components/ui/Campo';
import { Seccion } from '@/components/ui/Seccion';
import type { z } from 'zod';
import { reclamoSchema, type ReclamoFormData } from '@/lib/schemas';

function Grupo({ numero, titulo, children }: { numero: number; titulo: string; children: ReactNode }) {
    return (
        <fieldset className="border-t-2 border-texto pt-7 lg:grid lg:grid-cols-[1fr_1.9fr] lg:gap-14 lg:pt-10">
            <legend className="sr-only">{titulo}</legend>
            <p className="t-sub mb-7 flex gap-3" aria-hidden="true">
                <span className="text-acento">{numero}</span>
                {titulo}
            </p>
            <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">{children}</div>
        </fieldset>
    );
}

export function FormularioReclamo() {
    const [codigo, setCodigo] = useState<string | null>(null);
    const [errorServidor, setErrorServidor] = useState<string | null>(null);
    const confirmacion = useRef<HTMLHeadingElement>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<z.input<typeof reclamoSchema>, unknown, ReclamoFormData>({ resolver: zodResolver(reclamoSchema), mode: 'onSubmit' });

    useEffect(() => {
        if (!codigo) return;
        window.scrollTo(0, 0);
        confirmacion.current?.focus();
    }, [codigo]);

    const enviar: SubmitHandler<ReclamoFormData> = async (datos) => {
        setErrorServidor(null);
        try {
            const respuesta = await fetch('/api/reclamacion', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos),
            });
            const resultado: { codigo?: string; message?: string } = await respuesta.json();
            if (!respuesta.ok || !resultado.codigo) throw new Error(resultado.message);
            setCodigo(resultado.codigo);
        } catch (fallo) {
            setErrorServidor((fallo instanceof Error && fallo.message) || 'No pudimos registrar tu reclamo. Revisa tu conexión e inténtalo de nuevo.');
        }
    };

    if (codigo) {
        return (
            <Seccion tono="papel" className="min-h-[70svh] py-16 lg:py-28">
                <CheckCircle2 className="h-14 w-14 text-acento lg:h-20 lg:w-20" strokeWidth={1.75} aria-hidden="true" />
                <h1 ref={confirmacion} tabIndex={-1} className="t-titulo mt-6 outline-none">
                    Recibimos tu reclamo.
                </h1>
                <p className="mt-8 text-base text-suave">Tu código de seguimiento</p>
                <p className="t-sub mt-1 break-all">{codigo}</p>
                <p className="t-guia mt-8 max-w-2xl text-suave">Te enviaremos una copia de la Hoja de Reclamación a tu correo. Te respondemos en el plazo legal de 15 días hábiles.</p>
                <EnlaceFlecha href="/" className="mt-6">
                    Volver al inicio
                </EnlaceFlecha>
            </Seccion>
        );
    }

    const cantidad = Object.keys(errors).length;

    return (
        <>
            <Seccion className="py-14 lg:py-24">
                <h1 className="t-titulo">Libro de Reclamaciones</h1>
                <p className="t-guia mt-5 max-w-3xl text-suave">Conforme a lo establecido en el Código de Protección y Defensa del Consumidor, esta institución cuenta con un Libro de Reclamaciones a tu disposición.</p>
            </Seccion>
            <Seccion tono="papel" className="py-12 lg:py-20">
                <form onSubmit={handleSubmit(enviar)} noValidate className="grid gap-14 lg:gap-20">
                    <Grupo numero={1} titulo="Tus datos">
                        <CampoTexto etiqueta="Nombres" autoComplete="given-name" {...register('nombres')} error={errors.nombres?.message} />
                        <CampoTexto etiqueta="Apellido paterno" autoComplete="family-name" {...register('apellidoPaterno')} error={errors.apellidoPaterno?.message} />
                        <CampoTexto etiqueta="Apellido materno" autoComplete="additional-name" {...register('apellidoMaterno')} error={errors.apellidoMaterno?.message} />
                        <CampoTexto etiqueta="Correo" type="email" inputMode="email" autoComplete="email" {...register('email')} error={errors.email?.message} />
                        <CampoLista etiqueta="Tipo de documento" defaultValue="" {...register('tipoDocumento')} error={errors.tipoDocumento?.message}>
                            <option value="">Elige uno</option>
                            <option value="DNI">DNI</option>
                            <option value="CE">Carné de Extranjería</option>
                            <option value="RUC">RUC</option>
                            <option value="Pasaporte">Pasaporte</option>
                        </CampoLista>
                        <CampoTexto etiqueta="Número de documento" autoComplete="off" {...register('numeroDocumento')} error={errors.numeroDocumento?.message} />
                        <CampoTexto etiqueta="Teléfono o celular" type="tel" inputMode="tel" autoComplete="tel" {...register('telefono')} error={errors.telefono?.message} />
                        <CampoTexto etiqueta="Domicilio" autoComplete="street-address" {...register('domicilio')} error={errors.domicilio?.message} />
                    </Grupo>

                    <Grupo numero={2} titulo="Qué contrataste">
                        <CampoLista etiqueta="Tipo" defaultValue="" {...register('tipoBien')} error={errors.tipoBien?.message}>
                            <option value="">Elige uno</option>
                            <option value="Producto">Producto (libro, curso u otro)</option>
                            <option value="Servicio">Servicio (asesoría u otro)</option>
                        </CampoLista>
                        <CampoTexto etiqueta="Monto reclamado en soles (opcional)" type="number" inputMode="decimal" step="0.01" min="0" placeholder="0.00" {...register('montoReclamado')} error={errors.montoReclamado?.message} />
                        <div className="md:col-span-2">
                            <CampoTexto etiqueta="Descripción del producto o servicio" placeholder="Ejemplo: asesoría comercial para empresas" {...register('descripcionBien')} error={errors.descripcionBien?.message} />
                        </div>
                    </Grupo>

                    <Grupo numero={3} titulo="Qué pasó">
                        <div className="md:col-span-2">
                            <CampoLista etiqueta="¿Es un reclamo o una queja?" defaultValue="" {...register('tipoReclamacion')} error={errors.tipoReclamacion?.message}>
                                <option value="">Elige uno</option>
                                <option value="Reclamo">Reclamo: por el producto o servicio</option>
                                <option value="Queja">Queja: por la atención que recibí</option>
                            </CampoLista>
                        </div>
                        <div className="md:col-span-2">
                            <CampoParrafo etiqueta="Cuéntanos qué sucedió" {...register('detalleReclamo')} error={errors.detalleReclamo?.message} />
                        </div>
                        <div className="md:col-span-2">
                            <CampoParrafo etiqueta="¿Qué solicitas?" placeholder="Ejemplo: devolución del dinero" {...register('pedidoConsumidor')} error={errors.pedidoConsumidor?.message} />
                        </div>
                    </Grupo>

                    <div className="lg:grid lg:grid-cols-[1fr_1.9fr] lg:gap-14">
                        <div className="lg:col-start-2">
                            {(errorServidor || cantidad > 0) && (
                                <p role="alert" className="mb-5 flex items-start gap-3 text-base font-semibold leading-snug text-[#c4281c]">
                                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                                    {errorServidor ?? (cantidad === 1 ? 'Falta corregir 1 campo.' : `Faltan corregir ${cantidad} campos.`)}
                                </p>
                            )}
                            <BotonEnviar enviando={isSubmitting}>Enviar reclamo</BotonEnviar>
                            <p className="mt-3 text-center text-sm text-suave">Recibes una copia en tu correo y respuesta en 15 días hábiles.</p>
                        </div>
                    </div>
                </form>
            </Seccion>
        </>
    );
}
