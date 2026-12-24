// src/app/servicios/coaching/page.tsx

import type { Metadata } from 'next';
import { SemanasCoaching } from '@/components/coaching/SemanasCoaching';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import BarraLlamada from '@/components/ui/BarraLlamada';
import { CitaCliente, type Cita } from '@/components/ui/CitaCliente';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { FaqLista, type PreguntaFaq } from '@/components/ui/FaqLista';
import { HeroFoto } from '@/components/ui/HeroFoto';
import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { ParaQuien } from '@/components/ui/ParaQuien';
import { Precio } from '@/components/ui/Precio';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { fichaServicio, migas } from '@/lib/datos-estructurados';
import { metadatosPagina } from '@/lib/metadatos';
import { EQUIPO, PRECIOS, formatUsd } from '@/lib/precios-servicios';

const descripcion =
    `Cuatro semanas uno a uno con Hugo Herrera para vender con método y comisionar todos los meses. ${formatUsd(PRECIOS.coaching1a1)}, con garantía.`;

export const metadata: Metadata = metadatosPagina({
    ruta: '/servicios/coaching',
    titulo: 'Coaching de ventas 1:1 | Hugo Herrera',
    descripcion,
    vistaPrevia: 'coaching',
});

const fichas = [
    fichaServicio({ nombre: 'Coaching de ventas 1:1', descripcion, ruta: '/servicios/coaching', monto: PRECIOS.coaching1a1 }),
    migas(['Servicios', '/servicios'], ['Coaching de ventas 1:1', '/servicios/coaching']),
];

const NOTA = '20 minutos con un asesor de mi equipo. Las sesiones del programa sí son conmigo.';

const incluye = [
    '4 sesiones uno a uno conmigo, una por semana',
    'Las grabaciones de tus sesiones, para siempre',
    'WhatsApp directo conmigo durante las 4 semanas',
    '6 talleres grupales en vivo, durante 3 meses',
    'El libro digital Cerrador Experto, con 139 respuestas',
];

const citas: Cita[] = [
    {
        texto: 'La técnica que me enseñó para responder al “lo voy a pensar” fue brutal. La primera vez que la usé, cerré una venta de $1,500 que normalmente habría dejado ir. Solo con eso, el programa se pagó solo.',
        nombre: 'Arnold Gallardo',
        rol: 'Emprendedor digital',
        foto: '/images/coaching/arnold.jpg',
    },
    {
        texto: 'Yo siempre dudaba en cobrar lo que valía mi trabajo. Pude lanzar mi nuevo servicio premium y llené todas las plazas en la primera semana.',
        nombre: 'Sindy Castillo Vera',
        rol: 'Fundadora de Nails Art',
        foto: '/images/coaching/sindy.jpg',
    },
];

const preguntas: PreguntaFaq[] = [
    {
        pregunta: '¿La llamada gratis es con Hugo?',
        respuesta: 'No. Te atiende un asesor de mi equipo, que revisa tu caso y te dice si este programa es para ti. Cuando te inscribes, todas las sesiones son directamente conmigo.',
    },
    {
        pregunta: '¿Sirve si recién empiezo a vender?',
        respuesta: 'Está pensado para vendedores con experiencia que quieren vender más. No vemos lo básico: mejoramos lo que ya haces.',
    },
    {
        pregunta: 'Mi rubro es muy específico. ¿Funciona?',
        respuesta: 'Sí. El método parte de cómo decide un comprador y lo adaptamos a tu producto y a tus clientes en cada sesión.',
    },
    {
        pregunta: `¿Y si no recupero los ${formatUsd(PRECIOS.coaching1a1)}?`,
        respuesta: `Si después de las 4 semanas no generas al menos ${formatUsd(PRECIOS.coaching1a1)} en nuevas comisiones, sigo contigo gratis, con una sesión semanal, hasta que lo logres.`,
    },
    {
        pregunta: '¿En qué se diferencia de ver videos gratis?',
        respuesta: 'El video es igual para todos. Aquí revisamos tus conversaciones, tus clientes y tus números, y corregimos lo que tú haces.',
    },
];

export default function CoachingPage() {
    return (
        <>
            <DatosEstructurados datos={fichas} />
            <HeroFoto
                titulo="Comisiona todos los meses, no solo en los buenos."
                texto="Cuatro semanas conmigo, uno a uno, para que dejes de improvisar y vendas con tu propio método."
                foto="/images/home/productos/coaching-1a1.webp"
                alt="Hugo Herrera tomando notas junto a una clienta durante una sesión de coaching"
                encuadre="object-[50%_25%]"
            >
                <CtaLlamada nota={NOTA} />
            </HeroFoto>

            <Seccion tono="papel">
                <Encabezado titulo="Cada semana arreglamos una cosa." className="mb-8 lg:mb-14" />
                <SemanasCoaching />
            </Seccion>

            <Seccion id="inversion">
                <div className="lg:grid lg:grid-cols-2 lg:gap-20">
                    <div>
                        <Encabezado titulo="Lo que recibes." />
                        <p className="mt-7 lg:mt-12">
                            <Precio monto={PRECIOS.coaching1a1} className="text-6xl font-extrabold tracking-tighter lg:text-8xl" />
                        </p>
                        <p className="mt-3 max-w-md text-base leading-relaxed text-suave">Máximo 4 vendedores por mes, para atender a cada uno de forma personal.</p>
                        <CtaLlamada nota={NOTA} className="mt-8 hidden lg:flex" />
                    </div>
                    <div>
                        <ListaIncluye puntos={incluye} className="mt-9 rounded-[2rem] bg-panel p-6 ring-1 ring-inset ring-linea lg:mt-0 lg:p-10" />
                        <EnlaceFlecha href="/servicios#coaching-equipos" className="mt-4">
                            {`¿Son ${EQUIPO.min} a ${EQUIPO.max} vendedores? Mira el coaching para equipos`}
                        </EnlaceFlecha>
                    </div>
                    <CtaLlamada nota={NOTA} className="mt-6 lg:hidden" />
                </div>
            </Seccion>

            <Seccion tono="azul" id="garantia">
                <h2 className="t-heroe max-w-5xl">Si no ganas más, sigo contigo gratis.</h2>
                <p className="t-guia mt-6 max-w-2xl text-suave lg:text-2xl lg:leading-snug">
                    Si después de las 4 semanas no generas al menos {formatUsd(PRECIOS.coaching1a1)} en nuevas comisiones, te doy una sesión semanal sin costo hasta que lo logres.
                </p>
            </Seccion>

            <Seccion>
                <Encabezado titulo="Les pasaba lo mismo que a ti." />
                <div className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
                    {citas.map((cita) => (
                        <CitaCliente key={cita.nombre} cita={cita} />
                    ))}
                </div>
                <p className="mt-5 text-sm text-suave">Casos destacados. El resultado depende de cada vendedor y de cómo aplica el método.</p>
            </Seccion>

            <ParaQuien
                titulo="Trabajo con quien quiere trabajar."
                si={['Ya vendes y quieres vender más.', 'Estás listo para dejar de improvisar.', 'Tratas tus comisiones como un negocio.']}
                no={['Buscas motivación y no un plan.', 'Crees que ya lo sabes todo sobre ventas.', 'No tienes tiempo para practicar entre sesiones.']}
            />

            <Seccion>
                <div className="lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                    <Encabezado titulo="Lo que suelen preguntar." />
                    <FaqLista preguntas={preguntas} className="mt-9 lg:mt-0" />
                </div>
            </Seccion>

            <LlamadaGratisCta titulo="El próximo mes puede ser distinto." texto="En 20 minutos un asesor de mi equipo revisa tu caso y te dice si el Coaching 1:1 es para ti." />
            <BarraLlamada />
        </>
    );
}
