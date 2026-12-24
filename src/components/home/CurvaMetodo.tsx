'use client';

// src/components/home/CurvaMetodo.tsx
// La duda que más frena a quien contrata: "en un mes vuelven a lo de antes".
// La persona arrastra las semanas y ve la diferencia entre una charla suelta y un método con seguimiento.
// Es un dibujo explicativo, sin cifras, y así se dice en pantalla.

import { useEffect, useRef, useState, type CSSProperties } from 'react';

const SEMANAS = 12;

/** Alturas de 0 (abajo) a 1 (arriba), una por semana. Ilustran la idea; no son datos de clientes. */
const CHARLA = [0.62, 0.5, 0.38, 0.29, 0.23, 0.2, 0.17, 0.16, 0.15, 0.15, 0.14, 0.14];
const METODO = [0.6, 0.55, 0.57, 0.62, 0.66, 0.69, 0.73, 0.77, 0.8, 0.84, 0.88, 0.92];

const ANCHO = 360;
const ALTO = 230;
const MARGEN = { izquierda: 14, derecha: 18, arriba: 18, abajo: 16 };

const x = (i: number) => MARGEN.izquierda + (i / (SEMANAS - 1)) * (ANCHO - MARGEN.izquierda - MARGEN.derecha);
const y = (v: number) => ALTO - MARGEN.abajo - v * (ALTO - MARGEN.arriba - MARGEN.abajo);

/** Curva suave que pasa por todos los puntos. */
const trazo = (valores: number[]) =>
    valores
        .map((v, i) => {
            if (i === 0) return `M${x(0)} ${y(v)}`;
            const medio = (x(i - 1) + x(i)) / 2;
            return `C${medio} ${y(valores[i - 1])} ${medio} ${y(v)} ${x(i)} ${y(v)}`;
        })
        .join(' ');

interface Momento {
    hasta: number;
    charla: string;
    metodo: string;
}

const momentos: Momento[] = [
    { hasta: 1, charla: 'Todos salen motivados.', metodo: 'Todos salen motivados y con un guion en la mano.' },
    { hasta: 4, charla: 'Algunos usan lo que aprendieron.', metodo: 'Cada semana se ve quién avanza y quién necesita ayuda.' },
    { hasta: 8, charla: 'Cada uno vuelve a vender a su manera.', metodo: 'Corregimos juntos lo que no está funcionando.' },
    { hasta: 12, charla: '«Hugo, volvimos a lo de antes».', metodo: 'Tus jefes ya entrenan al equipo sin mí.' },
];

export default function CurvaMetodo() {
    const [semana, setSemana] = useState(1);
    const tocado = useRef(false);
    const caja = useRef<HTMLDivElement>(null);

    // La primera vez que se ve, la curva avanza sola una vez para enseñar cómo funciona.
    useEffect(() => {
        const elemento = caja.current;
        if (!elemento || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let reloj: ReturnType<typeof setInterval> | undefined;
        const observador = new IntersectionObserver(
            ([entrada]) => {
                if (!entrada.isIntersecting) return;
                observador.disconnect();
                reloj = setInterval(() => {
                    setSemana((actual) => {
                        if (tocado.current || actual >= SEMANAS) {
                            clearInterval(reloj);
                            return actual;
                        }
                        return actual + 1;
                    });
                }, 260);
            },
            { threshold: 0.6 },
        );
        observador.observe(elemento);
        return () => {
            observador.disconnect();
            clearInterval(reloj);
        };
    }, []);

    const momento = momentos.find((m) => semana <= m.hasta) ?? momentos[momentos.length - 1];
    const i = semana - 1;
    const avance = (i / (SEMANAS - 1)) * 100;

    return (
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
            <div ref={caja}>
                <p className="flex items-baseline justify-between font-extrabold tracking-tight" aria-hidden="true">
                    <span className="text-suave">Semana</span>
                    <span className="text-6xl tabular-nums leading-none tracking-tighter lg:text-8xl">{semana}</span>
                </p>

                <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} className="mt-2 w-full overflow-visible" aria-hidden="true">
                    <line x1={0} x2={ANCHO} y1={ALTO - 4} y2={ALTO - 4} stroke="var(--c-linea)" strokeWidth={1.5} />
                    <path d={trazo(CHARLA)} fill="none" stroke="var(--c-linea)" strokeWidth={4} strokeLinecap="round" />
                    <path d={trazo(METODO)} fill="none" stroke="#0a4afc" strokeOpacity={0.16} strokeWidth={4} strokeLinecap="round" />
                    <g
                        className="transition-[clip-path] duration-200 ease-out motion-reduce:transition-none"
                        style={{ clipPath: `inset(-20px ${100 - ((x(i) + 1) / ANCHO) * 100}% -20px 0)`, transformBox: 'view-box' } as CSSProperties}
                    >
                        <rect width={ANCHO} height={ALTO} fill="none" />
                        <path d={trazo(CHARLA)} fill="none" stroke="#7d8494" strokeWidth={5} strokeLinecap="round" />
                        <path d={trazo(METODO)} fill="none" stroke="#0a4afc" strokeWidth={8} strokeLinecap="round" />
                    </g>
                    {[
                        { valores: CHARLA, color: '#7d8494', r: 8 },
                        { valores: METODO, color: '#0a4afc', r: 11 },
                    ].map(({ valores, color, r }) => (
                        <circle
                            key={color}
                            r={r}
                            fill={color}
                            stroke="var(--c-fondo)"
                            strokeWidth={4}
                            className="transition-transform duration-200 ease-out motion-reduce:transition-none"
                            style={{ transform: `translate(${x(i)}px, ${y(valores[i])}px)` }}
                        />
                    ))}
                </svg>

                <label className="mt-3 block">
                    <span className="sr-only">Semanas después del entrenamiento</span>
                    <input
                        type="range"
                        min={1}
                        max={SEMANAS}
                        step={1}
                        value={semana}
                        onPointerDown={() => (tocado.current = true)}
                        onChange={(e) => {
                            tocado.current = true;
                            setSemana(Number(e.target.value));
                        }}
                        aria-valuetext={`Semana ${semana}. Con una charla suelta: ${momento.charla} Con un método: ${momento.metodo}`}
                        className="deslizador"
                        style={{ '--avance': `${avance}%` } as CSSProperties}
                    />
                </label>
                <p className="text-center text-sm text-suave">Arrastra para avanzar las semanas. Es un dibujo, no cifras de un cliente.</p>
            </div>

            <dl className="grid gap-3">
                <div className="rounded-3xl border border-linea p-5 lg:p-7">
                    <dt className="text-[0.9375rem] font-bold text-suave">Con una charla suelta</dt>
                    <dd key={momento.charla} className="cambia mt-1.5 min-h-[3.4rem] text-xl font-bold leading-snug tracking-tight lg:text-2xl">
                        {momento.charla}
                    </dd>
                </div>
                <div className="rounded-3xl bg-marca p-5 text-white lg:p-7">
                    <dt className="text-[0.9375rem] font-bold text-white/85">Con un método y seguimiento</dt>
                    <dd key={momento.metodo} className="cambia mt-1.5 min-h-[3.4rem] text-xl font-bold leading-snug tracking-tight lg:text-2xl">
                        {momento.metodo}
                    </dd>
                </div>
            </dl>
        </div>
    );
}
