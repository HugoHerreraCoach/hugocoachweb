// src/app/servicios/aceleracion-comercial/page.tsx

import type { Metadata } from 'next';
import Image from 'next/image';
import { HazLaCuenta } from '@/components/aceleracionComercial/HazLaCuenta';
import { RecorridoPrograma } from '@/components/aceleracionComercial/RecorridoPrograma';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import BarraLlamada from '@/components/ui/BarraLlamada';
import { CitaCliente, type Cita } from '@/components/ui/CitaCliente';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { HeroFoto } from '@/components/ui/HeroFoto';
import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { Logos } from '@/components/ui/Logos';
import { ParaQuien } from '@/components/ui/ParaQuien';
import { Precio } from '@/components/ui/Precio';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { fichaServicio, migas } from '@/lib/datos-estructurados';
import { metadatosPagina } from '@/lib/metadatos';
import { INMERSION_DIAS, PRECIOS } from '@/lib/precios-servicios';
import { CUPO_INMERSION } from '@/lib/servicios';

const descripcion =
    'Entreno a tus jefes de ventas y a tus vendedores en tu empresa durante 5 días y te acompaño 3 meses. Garantía por contrato: +10% de facturación o te devuelvo tu inversión.';

export const metadata: Metadata = metadatosPagina({
    ruta: '/servicios/aceleracion-comercial',
    titulo: 'Aceleración Comercial: 5 días en tu empresa | Hugo Herrera',
    descripcion,
    vistaPrevia: 'aceleracion-comercial',
});

const fichas = [
    fichaServicio({ nombre: 'Aceleración Comercial', descripcion, ruta: '/servicios/aceleracion-comercial', monto: PRECIOS.programaAceleracion }),
    migas(['Servicios', '/servicios'], ['Aceleración Comercial', '/servicios/aceleracion-comercial']),
];

const sintomas = [
    { titulo: 'Tus vendedores te preguntan todo.', texto: 'Pasas el día resolviendo sus dudas y no te queda tiempo para hacer crecer la empresa.' },
    { titulo: 'Pagas publicidad y los clientes se enfrían.', texto: 'Llegan interesados, pero cada vendedor hace el seguimiento como puede.' },
    { titulo: 'Dependes de uno o dos.', texto: 'Si tu mejor vendedor se va o tiene un mal mes, toda la empresa lo siente.' },
];

const garantia = [
    { cuando: 'Día 0', que: 'Acordamos por contrato cuánto factura hoy tu equipo.' },
    { cuando: '90 días', que: 'Tu equipo asiste a las jornadas y llena un reporte cada semana.' },
    { cuando: 'Al final', que: 'Comparamos. Si no subió al menos 10%, te devuelvo el 100%.' },
];

const incluye = [
    'Revisión previa de cómo vende tu empresa',
    `${INMERSION_DIAS} días en tu empresa con jefes y vendedores`,
    '4 reuniones de 2 horas con tus jefes de ventas',
    '3 meses de seguimiento, una reunión al mes',
    'Lobos de Ventas para todo tu equipo: más de 350 videos',
    'Diseño de un asistente de IA para tu WhatsApp',
    'ConexiGO, para registrar clientes y ventas mientras dura el programa',
];

const citas: Cita[] = [
    {
        texto: 'Implementar el sistema nos trajo un 30% más en ventas el primer mes. Por primera vez tenemos un método de trabajo que sí funciona.',
        nombre: 'Abey Díaz',
        rol: 'Gerente Comercial, Precisur',
        foto: '/images/empresas/abey.jpg',
    },
    {
        texto: 'Las ventas no son mi fuerte, pero con esta estructura duplicamos los resultados en 2 semanas. Mi equipo ahora tiene un guion de ventas que provoca resultados.',
        nombre: 'Isabel Belasquez',
        rol: 'Dueña, Belcan Inmobiliaria',
        foto: '/images/empresas/isabel.jpg',
    },
];

export default function AceleracionComercialPage() {
    return (
        <>
            <DatosEstructurados datos={fichas} />
            <HeroFoto
                titulo="Cinco días en tu empresa. Un equipo que vende distinto."
                texto="Entreno a tus jefes y a tus vendedores con llamadas reales, y sigo contigo 3 meses. Si tu equipo no factura al menos 10% más, te devuelvo tu inversión."
                foto="/images/casosdeexito/unialfaInmobiliaria.jpg"
                alt="Hugo Herrera entrenando a un equipo comercial alrededor de una mesa de trabajo"
                encuadre="object-[70%_35%]"
            >
                <CtaLlamada nota={`20 minutos con un asesor de mi equipo. Máximo ${CUPO_INMERSION.empresasPorMes} empresa por mes.`} />
            </HeroFoto>

            <Seccion tono="papel">
                <Encabezado titulo="¿Te suena?" />
                <ol className="mt-8 lg:mt-14">
                    {sintomas.map((sintoma) => (
                        <li key={sintoma.titulo} className="aparece border-t-2 border-texto py-7 lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16 lg:py-12">
                            <h3 className="t-sub lg:text-5xl">{sintoma.titulo}</h3>
                            <p className="t-guia mt-3 text-suave lg:mt-0">{sintoma.texto}</p>
                        </li>
                    ))}
                </ol>
                <p className="aparece t-guia mt-2 max-w-3xl font-bold lg:text-2xl">No les falta ganas. Les falta una forma de vender que todos sigan.</p>
            </Seccion>

            <Seccion id="programa">
                <Encabezado titulo="Así se ve el programa." texto="Toca cada etapa." />
                <div className="mt-8 lg:mt-12">
                    <RecorridoPrograma />
                </div>
            </Seccion>

            <Seccion tono="papel" id="cuenta">
                <Encabezado titulo="Haz la cuenta con tus ventas." />
                <div className="mt-9 lg:mt-14">
                    <HazLaCuenta />
                </div>
            </Seccion>

            <Seccion tono="azul" id="garantia">
                <h2 className="t-heroe max-w-5xl">+10% en 90 días, o te devuelvo el 100%.</h2>
                <ol className="mt-10 grid gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-10">
                    {garantia.map((paso) => (
                        <li key={paso.cuando} className="border-t-2 border-white pt-4 lg:pt-6">
                            <h3 className="text-2xl font-extrabold tracking-tight lg:text-3xl">{paso.cuando}</h3>
                            <p className="mt-2 text-lg leading-snug text-suave lg:text-xl">{paso.que}</p>
                        </li>
                    ))}
                </ol>
            </Seccion>

            <Seccion id="inversion">
                <div className="lg:grid lg:grid-cols-2 lg:gap-20">
                    <div>
                        <Encabezado titulo="Todo esto, un solo precio." />
                        <p className="mt-7 lg:mt-12">
                            <Precio monto={PRECIOS.programaAceleracion} className="text-6xl font-extrabold tracking-tighter lg:text-8xl" />
                        </p>
                        <p className="mt-3 max-w-md text-base leading-relaxed text-suave">
                            Incluye honorarios, pasajes y hospedaje en el Perú; las zonas de difícil acceso se cotizan. Pagas 50% al firmar y 50% al completar los {INMERSION_DIAS} días.
                        </p>
                        <CtaLlamada className="mt-8 hidden lg:flex" />
                    </div>
                    <ListaIncluye puntos={incluye} className="mt-9 rounded-[2rem] bg-panel p-6 ring-1 ring-inset ring-linea lg:mt-0 lg:p-10" />
                    <CtaLlamada className="mt-7 lg:hidden" />
                </div>
            </Seccion>

            <Seccion className="pb-16 lg:pb-28">
                <Encabezado titulo="Lo que pasó en otras empresas." />
                <div className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
                    {citas.map((cita) => (
                        <CitaCliente key={cita.nombre} cita={cita} />
                    ))}
                </div>
                <p className="mt-5 text-sm text-suave">Casos destacados. El resultado depende de cada empresa y de cómo aplica el método.</p>
                <Logos className="mt-12 lg:mt-16" />
                <EnlaceFlecha href="/casos-de-exito" className="mt-9">
                    Ver todos los casos
                </EnlaceFlecha>
            </Seccion>

            <Seccion tono="papel" completa className="overflow-hidden">
                <div className="lg:grid lg:grid-cols-2 lg:items-stretch">
                    <div className="relative aspect-square lg:aspect-auto lg:min-h-[40rem]">
                        <Image
                            src="/images/blog/hugo-perfil-cuadrado.jpg"
                            alt="Hugo Herrera"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover object-top"
                        />
                    </div>
                    <div className="px-5 py-12 md:px-10 lg:flex lg:flex-col lg:justify-center lg:px-20 lg:py-24">
                        <h2 className="t-titulo">Yo también pago planilla.</h2>
                        <p className="t-guia mt-5 text-suave">
                            Tengo 27 años y dirijo una empresa de más de 25 personas. Sé lo que es llegar a fin de mes con metas por cumplir. Lo que enseño en tu empresa lo uso primero en la
                            mía.
                        </p>
                        <p className="t-guia mt-4 text-suave">Escribí dos libros, Cerrador Experto y Líder Experto, y he desarrollado los sistemas con los que trabaja mi propio equipo.</p>
                        <EnlaceFlecha href="/mi-historia" className="mt-5 self-start">
                            Leer mi historia
                        </EnlaceFlecha>
                    </div>
                </div>
            </Seccion>

            <ParaQuien
                tono="negro"
                titulo="No es para todas las empresas."
                si={['Tu producto ya se vende.', 'Tienes un equipo de ventas, aunque sea pequeño.', 'Estás dispuesto a dejarte guiar y a que tus jefes participen.']}
                no={['Buscas resultados sin que tu equipo trabaje.', 'Tu producto todavía no tiene demanda.', 'Quieres una consultoría gratuita directamente conmigo.']}
            />

            <LlamadaGratisCta titulo="Solo entro a una empresa por mes." texto="En la llamada vemos si el programa te conviene y qué fecha está disponible. Si no es para ti, también te lo decimos." />
            <BarraLlamada />
        </>
    );
}
