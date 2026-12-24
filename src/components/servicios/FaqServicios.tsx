// src/components/servicios/FaqServicios.tsx
// Dudas de quien compara servicios. Todo sale del catálogo y de las constantes de precios.

import { FaqLista, type PreguntaFaq } from '@/components/ui/FaqLista';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import {
    EQUIPO,
    FULL_DAY_MAX_PERSONAS,
    PRECIOS,
    SESION_ENTRENAMIENTO_MAX_PERSONAS,
    formatUsd,
} from '@/lib/precios-servicios';
import { TODO_INCLUIDO, serviciosEmpresas } from '@/lib/servicios';

const programa = serviciosEmpresas.find((s) => s.id === 'aceleracion-comercial');

const preguntas: PreguntaFaq[] = [
    {
        pregunta: '¿La llamada gratis de 20 minutos es con Hugo?',
        respuesta: `No. Te atiende un asesor de mi equipo: escucha tu caso y te dice qué servicio te conviene y cuánto cuesta. Si prefieres empezar directamente conmigo desde la primera reunión, el servicio de entrada es la Sesión Estratégica de 2 horas (${formatUsd(PRECIOS.sesionEstrategica)}).`,
    },
    {
        pregunta: '¿Cuál me conviene si no sé por dónde empezar?',
        respuesta: `Agenda la llamada gratis de 20 minutos con un asesor de mi equipo: te escucha y te recomienda un servicio. Si prefieres armar un plan directamente conmigo antes de decidir, la Sesión Estratégica (${formatUsd(PRECIOS.sesionEstrategica)}, 2 horas por videollamada) es el primer paso.`,
    },
    {
        pregunta: '¿Para qué sirve la Sesión Estratégica?',
        respuesta: `Son 2 horas en vivo conmigo, por videollamada. Puede ser una consultoría para el dueño o gerente de un negocio (revisamos cómo vendes y te llevas un plan con pasos) o un entrenamiento rápido para tu equipo, de hasta ${SESION_ENTRENAMIENTO_MAX_PERSONAS} personas. Lo defines al agendar o en la llamada gratis.`,
    },
    {
        pregunta: '¿Qué significa "todo incluido"?',
        respuesta: `${TODO_INCLUIDO} En el Taller Full Day, tú pones la sala y los equipos.`,
    },
    {
        pregunta: '¿Es presencial o por videollamada?',
        respuesta: `La Sesión Estratégica es virtual, por videollamada (presencial solo si estás en Cajamarca). El Coaching para Equipos son 4 sesiones por videollamada. El Taller Full Day, la Conferencia y la Aceleración Comercial son en tu empresa o en tu ciudad. La Conferencia también existe en versión virtual (${formatUsd(PRECIOS.conferenciaVirtual)}).`,
    },
    {
        pregunta: '¿El precio cambia según el tamaño del equipo?',
        respuesta: `En el Coaching para Equipos no: es fijo para ${EQUIPO.min} a ${EQUIPO.max} personas (${formatUsd(PRECIOS.coachingEquipos)}). El Taller Full Day es para hasta ${FULL_DAY_MAX_PERSONAS} personas; si son más, lo cotizamos. El entrenamiento rápido de la Sesión Estratégica es para hasta ${SESION_ENTRENAMIENTO_MAX_PERSONAS}.`,
    },
    {
        pregunta: '¿Cómo funciona la garantía?',
        respuesta: `Solo aplica a la Aceleración Comercial. ${programa?.garantia ?? ''} Las condiciones van por contrato.`,
    },
];

export function FaqServicios() {
    return (
        <Seccion>
            <div className="lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <Encabezado titulo="Antes de elegir." />
                <FaqLista preguntas={preguntas} className="mt-9 lg:mt-0" />
            </div>
        </Seccion>
    );
}
