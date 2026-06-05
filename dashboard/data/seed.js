/* ============================================================================
 * data/seed.js — PONTO DE DEPÓSITO do Sistema 1×10 (agentes → Flow)
 * ----------------------------------------------------------------------------
 * Este arquivo é o ÚNICO ponto que os agentes do pipeline tocam para colocar
 * conteúdo na dash. O index.html NÃO precisa ser editado.
 *
 * Como funciona:
 *   - index.html carrega <script src="data/seed.js"> no <head> (opcional,
 *     file://-friendly: se este arquivo sumir, a dash segue com o template).
 *   - seedThemes() usa window.WEWIKI_1X10_SEED se for um array não-vazio;
 *     senão cai nos placeholders internos.
 *
 * Para DEPOSITAR: preencha o array WEWIKI_1X10_SEED abaixo com um objeto por
 * tema. Use o builder novoTema() (em data/deposito.js, carregado antes? não —
 * para manter 1 só arquivo o builder está REPLICADO no fim deste arquivo) para
 * não precisar decorar o schema: copie, ajuste os campos e dê push no array.
 *
 * FORMATO de um tema (ver dashboard/README.md e data/README.md):
 *   {
 *     id, date('YYYY-MM-DD'), title, pStep('e0'..'e10'), source, brand,
 *     research:  { summary, content, contentIsHtml },          // E1
 *     interview: { answered, answers:[a1,a2,a3,a4,a5] },        // E2
 *     derivados: [ { id,type,label,angle,headline,hook,content,
 *                    slides:[], status, agent } ],              // E5
 *     caderno:   { url },                                       // E6
 *     ana:       { h24, h72, d7:{reach,engage,best,notes} }     // E10
 *   }
 *
 * Mapeamento etapa → campo:
 *   E1  → research        E2  → interview      E5  → derivados[]
 *   E6  → caderno.url     E10 → ana
 * ============================================================================ */

// CARIMBO DE VERSÃO — a dash trata o seed.js como FONTE DE VERDADE (sem Supabase).
// SEMPRE que depositar/alterar algo abaixo, troque este valor (qualquer string nova —
// a data-hora do depósito é ideal). A dash compara com o cache do navegador; mudou →
// ela descarta o cache e re-hidrata deste arquivo no próximo F5. Sem trocar isto, o
// aluno daria F5 e veria o conteúdo antigo preso no localStorage.
window.WEWIKI_1X10_SEED_VERSION = '2026-06-04T00:00:00';

// Array de depósito. VAZIO = a dash usa o template interno (4 placeholders).
// Substitua por [ novoTema('2026-06-04','Meu tema'), ... ] ao depositar.
window.WEWIKI_1X10_SEED = [];


/* ----------------------------------------------------------------------------
 * BUILDER (referência para quem deposita) — monta um tema VÁLIDO já zerado na
 * forma certa. O agente copia, preenche e empurra:
 *
 *   const t = novoTema('2026-06-04', 'Como precificar projetos');
 *   t.pStep = 'e5';
 *   t.research = { summary:'...', content:'<p>...</p>', contentIsHtml:true };
 *   t.derivados.push({ id:'dr-yt1', type:'youtube', label:'Roteiro YT',
 *                      angle:'', headline:'...', hook:'...', content:'...',
 *                      slides:[], status:'pending', agent:'Cop' });
 *   window.WEWIKI_1X10_SEED.push(t);
 * -------------------------------------------------------------------------- */
function novoTema(date, title) {
  return {
    id: 'th-' + date + '-' + Math.random().toString(36).slice(2, 5),
    date: date,                 // 'YYYY-MM-DD'
    title: title || '',
    pStep: 'e0',                // etapa atual do pipeline: 'e0'..'e10'
    source: 'weagency',         // origem do tema
    brand: 'emp',               // slug da marca (chave de BRANDS no index.html)
    research:  { summary: '', content: '', contentIsHtml: false },   // E1
    interview: { answered: false, answers: ['', '', '', '', ''] },   // E2
    derivados: [],              // E5 — itens de copy/derivados (ver acima)
    caderno:   { url: '' },     // E6 — caderno secreto (Charta)
    ana: { h24: null, h72: null, d7: { reach: '', engage: '', best: '', notes: '' } } // E10
  };
}

// Builder de um derivado solto, caso seja útil para o agente:
function novoDerivado(type, label) {
  return {
    id: 'dr-' + (type || 'x') + '-' + Math.random().toString(36).slice(2, 5),
    type: type || 'post',       // ex.: 'youtube','carrossel','reels','post'
    label: label || '',
    angle: '',
    headline: '',
    hook: '',
    content: '',
    slides: [],                 // [{...}] para carrossel/stories
    status: 'pending',          // 'pending'|'aprovado'|'publicado'
    agent: ''                   // qual agente gerou (ex.: 'Cop')
  };
}

// Expõe os builders no escopo global para uso/inspeção no console.
window.novoTema = novoTema;
window.novoDerivado = novoDerivado;
