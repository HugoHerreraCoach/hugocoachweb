// src/components/home/FaqHome.tsx
// Las dudas que frenan la compra. Precios y garantía salen de las constantes del sitio.

import { FaqLista, type PreguntaFaq } from '@/components/ui/FaqLista';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { EQUIPO, PRECIOS, formatUsd } from '@/lib/precios-servicios';

const preguntas: PreguntaFaq[] = [
    {
        pregunta: '¿La llamada gratis es con Hugo?',
        respuesta:
            'No. Te atiende un asesor de mi equipo: escucha tu caso, te dice qué servicio te conviene y cuánto cuesta. Conmigo trabajas directamente cuando empieza cualquiera de los servicios de pago.',
    },
    {
        pregunta: '¿Y si en un mes vuelven a lo de antes?',
        respuesta:
            'Es lo que pasa cuando solo hay una charla. Por eso entreno también a tus jefes de ventas y, en Aceleración Comercial, sigo contigo 3 meses: medimos, corregimos y el equipo llena un reporte cada semana.',
    },
    {
        pregunta: '¿Entiendes mi rubro?',
        respuesta:
            'He trabajado con inmobiliarias, financieras, redes de venta directa, comercios y entidades públicas. Aun así, siempre empiezo revisando cómo vendes tú: el guion se arma con tu producto y tus clientes.',
    },
    {
        pregunta: '¿Trabajas fuera de Cajamarca?',
        respuesta:
            'Sí. Voy a tu empresa en cualquier ciudad del Perú. El precio incluye honorarios, pasajes y hospedaje; en zonas de difícil acceso se cotiza aparte.',
    },
    {
        pregunta: '¿Y si mi equipo es pequeño?',
        respuesta: `El Coaching para Equipos es para grupos de ${EQUIPO.min} a ${EQUIPO.max} personas y cuesta ${formatUsd(PRECIOS.coachingEquipos)}, sin importar el tamaño.`,
    },
];

export default function FaqHome() {
    return (
        <Seccion>
            <div className="lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <Encabezado titulo="Lo que te estás preguntando." />
                <FaqLista preguntas={preguntas} className="mt-9 lg:mt-0" />
            </div>
        </Seccion>
    );
}
