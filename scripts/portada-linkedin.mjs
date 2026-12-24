// scripts/portada-linkedin.mjs
// Crea la portada del perfil de LinkedIn (docs/linkedin/portada.jpg).  Uso: node scripts/portada-linkedin.mjs
// LinkedIn pide 1584 × 396; se exporta al doble para que se vea nítida. La foto de perfil tapa la esquina inferior izquierda, más en el celular: ahí no va texto.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const foto = pathToFileURL(path.join(raiz, 'public/images/casosdeexito/unialfaInmobiliaria.jpg')).href;

const html = `<!doctype html><html lang="es"><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;800&display=block">
<style>
*{margin:0;box-sizing:border-box}
body{width:1584px;height:396px;overflow:hidden;background:#000;color:#fff;font-family:Montserrat;position:relative}
.foto{position:absolute;inset:0 0 0 auto;width:600px;background:url('${foto}') 100% 14%/cover}
.foto:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000 2%,rgba(0,0,0,.82) 28%,rgba(0,0,0,.12) 62%,transparent)}
.texto{position:absolute;left:520px;top:0;height:100%;display:flex;flex-direction:column;justify-content:center;z-index:2}
h1{font-weight:800;font-size:58px;line-height:1.02;letter-spacing:-.05em}
h1 span{display:block}
p{font-weight:600;font-size:27px;letter-spacing:-.02em;margin-top:22px;color:#dfe3ec}
i{display:block;width:96px;height:9px;border-radius:9px;background:#0a4afc;margin-bottom:26px}
</style>
<div class="foto"></div>
<div class="texto"><i></i><h1><span>La motivación se acaba.</span><span>El método se queda.</span></h1><p>Entreno a tu equipo de ventas en tu empresa.</p></div></html>`;

const temporal = mkdtempSync(path.join(tmpdir(), 'portada-linkedin-'));
try {
    const pagina = path.join(temporal, 'portada.html');
    const png = path.join(temporal, 'portada.png');
    writeFileSync(pagina, html);
    execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=1584,396', `--user-data-dir=${path.join(temporal, 'perfil')}`, '--virtual-time-budget=4000', `--screenshot=${png}`, pathToFileURL(pagina).href], { stdio: 'ignore' });
    await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(raiz, 'docs/linkedin/portada.jpg'));
} finally {
    rmSync(temporal, { recursive: true, force: true });
}
