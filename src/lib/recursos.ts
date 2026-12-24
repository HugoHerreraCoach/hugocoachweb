// src/lib/recursos.ts
// Las guías gratuitas: un solo lugar para la lista, cada página, la confirmación y el blog.

import type { Metadata } from 'next';
import { metadatosPagina } from '@/lib/metadatos';
import type { ResourceIdentifier } from '@/lib/types';

export interface Recurso {
    id: ResourceIdentifier;
    para: 'vendedores' | 'equipos';
    titulo: string;
    /** Una frase: qué resuelve. */
    texto: string;
    beneficios: string[];
    portada: { src: string; width: number; height: number };
}

export const recursos: Recurso[] = [
    {
        id: 'objeciones',
        para: 'vendedores',
        titulo: 'Mapa Definitivo de Objeciones',
        texto: 'Qué responder cuando el cliente pone una excusa y la venta se enfría.',
        beneficios: ['Descubre la duda real detrás de la excusa.', 'Mantén el control de la conversación.', 'Usa un guion probado para cerrar.'],
        portada: { src: '/images/recursos/objeciones.png', width: 700, height: 921 },
    },
    {
        id: 'preguntas',
        para: 'vendedores',
        titulo: '50 Preguntas para Calificar Clientes',
        texto: 'Separa a los curiosos de los que sí van a comprar en menos de 5 minutos.',
        beneficios: ['Deja de perseguir a quien no va a comprar.', 'Encuentra el problema que tu cliente quiere resolver.', 'Dedica tu tiempo a quien puede y quiere comprar.'],
        portada: { src: '/images/recursos/preguntas.png', width: 700, height: 848 },
    },
    {
        id: 'seguimiento',
        para: 'vendedores',
        titulo: 'Plantillas de Seguimiento por WhatsApp',
        texto: 'Qué escribir cada día, durante 7 días, sin sonar insistente.',
        beneficios: ['Ten listo el mensaje de cada día.', 'Aporta algo útil en cada contacto.', 'Recupera conversaciones que se quedaron en visto.'],
        portada: { src: '/images/recursos/seguimiento.jpg', width: 700, height: 990 },
    },
    {
        id: 'radiografia',
        para: 'equipos',
        titulo: 'Radiografía de tu Sistema Comercial',
        texto: 'Los 15 errores que frenan tus ventas y cuál corregir primero.',
        beneficios: ['Ve dónde se atasca tu proceso de ventas.', 'Identifica por dónde se te va el dinero.', 'Decide qué cambiar primero para crecer.'],
        portada: { src: '/images/recursos/radiografia.png', width: 700, height: 931 },
    },
    {
        id: 'capacitacion',
        para: 'equipos',
        titulo: 'Sistema de Capacitación de 30 Días',
        texto: 'El plan para que un vendedor nuevo aprenda sin que repitas lo mismo cada vez.',
        beneficios: ['Recibe a cada vendedor nuevo con un plan claro.', 'Acorta el tiempo que tarda en empezar a vender.', 'Logra que todo el equipo trabaje de la misma forma.'],
        portada: { src: '/images/recursos/capacitacion.jpg', width: 700, height: 989 },
    },
];

export const recursoPorId = (id: string | null): Recurso | undefined => recursos.find((recurso) => recurso.id === id);

export function metadatosRecurso(id: ResourceIdentifier): Metadata {
    const recurso = recursos.find((guia) => guia.id === id) as Recurso;
    return metadatosPagina({
        ruta: `/recursos/${id}`,
        titulo: `${recurso.titulo} | Guía gratis de Hugo Herrera`,
        descripcion: recurso.texto,
        vistaPrevia: `guia-${id}`,
    });
}
