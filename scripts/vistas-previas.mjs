// scripts/vistas-previas.mjs
// Crea las imágenes que aparecen al compartir un enlace por WhatsApp, LinkedIn o Facebook (public/images/compartir).
// Si cambia el titular de una página, cambia aquí su texto y ejecuta:  node scripts/vistas-previas.mjs [nombre]
// Usa el Chrome instalado en la Mac y sharp, que ya viene con Next. Solo fotos reales de Hugo y sus clientes.

import { execFile } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const destino = path.join(raiz, 'public/images/compartir');
const ejecutar = promisify(execFile);

/** `foto` llena el lado derecho; `portada` muestra la guía; sin ninguna de las dos aparece Hugo con la línea azul. */
const vistas = {
    inicio: { titulo: 'Haz que tu equipo venda todos los meses.' },
    servicios: { titulo: '¿Qué necesita tu equipo?', texto: 'Cinco servicios, con precio.' },
    'aceleracion-comercial': { titulo: 'Cinco días en tu empresa.', texto: 'Garantía de +10% o te devuelvo todo.', foto: 'casosdeexito/cctInmobiliaria.jpg', encuadre: '60% 40%' },
    conferencias: { titulo: 'Menos aplausos. Más ventas.', texto: 'Conferencias y talleres para empresas.', foto: 'conferencias/conferenciasHeader.jpg', encuadre: '50% 40%' },
    coaching: { titulo: 'Comisiona todos los meses.', texto: 'Coaching de ventas uno a uno.' },
    software: { titulo: 'Tu proceso de ventas, hecho software.' },
    casos: { titulo: 'Resultados, no promesas.', texto: '4.9 en Google, con más de 180 reseñas.', foto: 'casosdeexito/dabconPeru.jpg', encuadre: '45% 30%' },
    historia: { titulo: 'Cinco fracasos y un método.', texto: 'La historia de Hugo Herrera.', foto: 'historia/scaryBurger.jpg', encuadre: '50% 50%' },
    blog: { titulo: 'Lee 3 minutos. Vende mejor hoy.', texto: 'El blog de ventas de Hugo Herrera.' },
    recursos: { titulo: 'Guías gratis para vender mejor.', portada: 'recursos/radiografia.png' },
    'guia-objeciones': { titulo: 'Mapa Definitivo de Objeciones', texto: 'Guía gratis', portada: 'recursos/objeciones.png' },
    'guia-preguntas': { titulo: '50 Preguntas para Calificar Clientes', texto: 'Guía gratis', portada: 'recursos/preguntas.png' },
    'guia-seguimiento': { titulo: 'Plantillas de Seguimiento por WhatsApp', texto: 'Guía gratis', portada: 'recursos/seguimiento.jpg' },
    'guia-radiografia': { titulo: 'Radiografía de tu Sistema Comercial', texto: 'Guía gratis', portada: 'recursos/radiografia.png' },
    'guia-capacitacion': { titulo: 'Sistema de Capacitación de 30 Días', texto: 'Guía gratis', portada: 'recursos/capacitacion.jpg' },
    propuesta: { titulo: 'Propuesta comercial.', texto: 'Programa de Aceleración Comercial.' },
};

const imagen = (archivo) => pathToFileURL(path.join(raiz, 'public/images', archivo)).href;

const linea = `<svg class="linea" viewBox="0 0 640 630" preserveAspectRatio="none" fill="none"><path d="M410 380 C520 270 604 122 660 10" stroke="#0a4afc" stroke-width="15" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;

function lado({ foto, encuadre, portada }) {
    if (foto) return `<div class="foto" style="background-image:url('${imagen(foto)}');background-position:${encuadre}"></div>`;
    if (portada) return `${linea}<img class="portada" src="${imagen(portada)}">`;
    return `${linea}<img class="hugo" src="${imagen('hugoHeader.png')}"><div class="piso"></div>`;
}

const pagina = (vista) => `<!doctype html><html lang="es"><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;800&display=block">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#000;color:#fff;font-family:Montserrat;position:relative}
.texto{position:absolute;inset:0 auto 0 64px;width:650px;display:flex;flex-direction:column;justify-content:center;z-index:3;padding-bottom:34px}
h1{font-weight:800;letter-spacing:-.05em;line-height:.98;font-size:${vista.titulo.length > 34 ? 76 : 88}px;text-wrap:balance}
p{font-weight:500;font-size:33px;line-height:1.25;letter-spacing:-.02em;color:#c9cedb;margin-top:26px}
.marca{position:absolute;left:66px;bottom:46px;font-weight:800;font-size:25px;letter-spacing:-.03em;z-index:3}
.linea{position:absolute;right:0;top:0;width:520px;height:630px}
.hugo{position:absolute;right:28px;top:34px;width:470px;z-index:2}
.piso{position:absolute;inset:auto 0 0 40%;height:190px;background:linear-gradient(transparent,#000);z-index:2}
.foto{position:absolute;inset:0 0 0 auto;width:610px;background-size:cover}
.foto:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000,rgba(0,0,0,.25) 38%,transparent)}
.portada{position:absolute;right:84px;top:50%;height:500px;translate:0 -50%;border-radius:14px;z-index:2;box-shadow:0 30px 80px #000}
</style>
${lado(vista)}
<div class="texto"><h1>${vista.titulo}</h1>${vista.texto ? `<p>${vista.texto}</p>` : ''}</div>
<div class="marca">HUGO HERRERA</div></html>`;

const solo = process.argv[2];
if (solo && !vistas[solo]) throw new Error(`No existe la vista "${solo}". Opciones: ${Object.keys(vistas).join(', ')}`);

mkdirSync(destino, { recursive: true });
const temporal = mkdtempSync(path.join(tmpdir(), 'vistas-previas-'));
try {
    for (const [nombre, vista] of Object.entries(vistas)) {
        if (solo && solo !== nombre) continue;
        const html = path.join(temporal, `${nombre}.html`);
        const png = path.join(temporal, `${nombre}.png`);
        writeFileSync(html, pagina(vista));
        await ejecutar(CHROME, ['--headless=new', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', `--user-data-dir=${path.join(temporal, 'perfil')}`, '--virtual-time-budget=4000', `--screenshot=${png}`, pathToFileURL(html).href]);
        const jpg = await sharp(readFileSync(png)).jpeg({ quality: 82, mozjpeg: true }).toBuffer({ resolveWithObject: true });
        if (jpg.info.width !== 1200 || jpg.info.height !== 630) throw new Error(`${nombre}: salió de ${jpg.info.width}x${jpg.info.height}`);
        writeFileSync(path.join(destino, `${nombre}.jpg`), jpg.data);
        console.log(`${nombre}.jpg  ${Math.round(jpg.info.size / 1024)} KB`);
    }
} finally {
    rmSync(temporal, { recursive: true, force: true });
}
