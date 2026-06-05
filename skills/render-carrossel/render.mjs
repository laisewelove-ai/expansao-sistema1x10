#!/usr/bin/env node
/**
 * render.mjs — Render programático de carrossel (Sistema 1×10, E5).
 *
 * 100% local, custo zero, sem API key, sem Python, sem stack da Laise.
 * Lê um config.json (tokens do DI-003-<marca> + array de slides), injeta no
 * template.html e exporta slide-01.png .. slide-NN.png em 1080×1350 (4:5).
 *
 * Uso:
 *   npm i puppeteer            # uma vez, nesta pasta
 *   node render.mjs config.json ./saida
 *
 * Cross-ref: SOP-065 Parte B (caminho default do render programático do carrossel).
 *            SOP-066 (mesma abordagem HTML embutido → PNG via Puppeteer).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const LARGURA = 1080;
const ALTURA = 1350;

// ---------- args ----------
const [, , configArg, saidaArg] = process.argv;
if (!configArg) {
  console.error('Uso: node render.mjs <config.json> [pasta-saida]');
  process.exit(1);
}
const configPath = path.resolve(process.cwd(), configArg);
const saidaDir = path.resolve(process.cwd(), saidaArg || './saida');

if (!fs.existsSync(configPath)) {
  console.error(`config.json não encontrado: ${configPath}`);
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const templatePath = path.join(__dirname, 'template.html');
const templateRaw = fs.readFileSync(templatePath, 'utf8');

// ---------- tokens do DI-003 (com fallback NEUTRO, nunca cor de marca) ----------
// Se uma seção do DI-003 estiver vazia, cai num neutro sinalizado no console.
const t = config.tokens || {};
const avisos = [];
function tok(valor, fallback, nome) {
  if (valor === undefined || valor === null || valor === '') {
    avisos.push(`DI-003 sem ${nome} — usando fallback neutro "${fallback}".`);
    return fallback;
  }
  return valor;
}

const tokens = {
  COR_FUNDO: tok(t.corFundo, '#ffffff', 'paleta.corFundo'),
  COR_TEXTO: tok(t.corTexto, '#141414', 'paleta.corTexto'),
  COR_ACENTO: tok(t.corAcento, '#2f6f4f', 'paleta.corAcento'),
  COR_FUNDO_ACENTO: tok(t.corFundoAcento, '#f3f1ec', 'paleta.corFundoAcento'),
  FONTE_DISPLAY: tok(t.fonteDisplay, "'Georgia', serif", 'tipografia.fonteDisplay'),
  FONTE_CORPO: tok(t.fonteCorpo, "'Helvetica Neue', Arial, sans-serif", 'tipografia.fonteCorpo'),
  // bloco @font-face opcional; string vazia = usa fontes do sistema
  FONTE_FACE_CSS: t.fontFaceCss || '',
  MARCA: t.marca || config.marca || '',
};

// ---------- helpers ----------
function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Substitui literalmente (sem regex de grupo) para tokens com valores arbitrários.
function inject(html, mapa) {
  let out = html;
  for (const [chave, valor] of Object.entries(mapa)) {
    out = out.split(`__${chave}__`).join(valor);
  }
  return out;
}

function montarSlideHtml(slide, indice, total) {
  const tipo = ['hook', 'corpo', 'cta'].includes(slide.tipo) ? slide.tipo : 'corpo';
  const numero = String(indice + 1).padStart(2, '0');
  const totalStr = String(total).padStart(2, '0');
  const swipe = tipo === 'cta' ? '' : (indice + 1 < total ? 'arraste →' : '');

  return inject(templateRaw, {
    ...tokens,
    TIPO: tipo,
    NUMERO: numero,
    TOTAL: totalStr,
    KICKER: escapeHtml(slide.kicker || config.kicker || tokens.MARCA),
    HEADLINE: escapeHtml(slide.headline),
    SUBHEAD: escapeHtml(slide.subhead),
    CORPO: escapeHtml(slide.corpo),
    SWIPE_HINT: escapeHtml(swipe),
  });
}

// ---------- validação de entrada ----------
const slides = Array.isArray(config.slides) ? config.slides : [];
if (slides.length === 0) {
  console.error('config.slides vazio — nada a renderizar.');
  process.exit(1);
}
if (!slides.some((s) => s.tipo === 'hook')) {
  avisos.push('Nenhum slide tipo "hook" — o slide 1 deveria ser o hook.');
}
if (!slides.some((s) => s.tipo === 'cta')) {
  avisos.push('Nenhum slide tipo "cta" — o último slide deveria ser o CTA.');
}

// ---------- render ----------
fs.mkdirSync(saidaDir, { recursive: true });

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: LARGURA, height: ALTURA, deviceScaleFactor: 2 });

  const gerados = [];
  for (let i = 0; i < slides.length; i++) {
    const html = montarSlideHtml(slides[i], i, slides.length);
    await page.setContent(html, { waitUntil: 'networkidle0' });
    // garante fontes carregadas antes do screenshot
    await page.evaluateHandle('document.fonts.ready');

    const nome = `slide-${String(i + 1).padStart(2, '0')}.png`;
    const destino = path.join(saidaDir, nome);
    await page.screenshot({
      path: destino,
      clip: { x: 0, y: 0, width: LARGURA, height: ALTURA },
    });
    gerados.push(nome);
    console.log(`  ✓ ${nome}  (${slides[i].tipo || 'corpo'})`);
  }

  console.log(`\n${gerados.length} slide(s) renderizado(s) em: ${saidaDir}`);
} finally {
  await browser.close();
}

if (avisos.length) {
  console.log('\n⚠️  Avisos (sinalizados, não bloqueantes):');
  for (const a of avisos) console.log('   - ' + a);
}
