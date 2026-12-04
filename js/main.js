/* =========================================================
   Clínica Cobra — interações
   ========================================================= */
(() => {
'use strict';

const WA = '5561995012445';
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const UN = (id, w = 1100) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

/* ---------------- Dados ---------------- */
const DOCS = [
  { n: 'Dr. Rafael Rosa Canedo', a: 'Cirurgia do joelho', r: 'CRM-DF 14631 · RQE 8647', g: ['joelho'], img: 'rafael' },
  { n: 'Dr. Guilherme Henrique Franco', a: 'Cirurgia do ombro e cotovelo', r: 'CRM-DF 22094 · RQE 17440', g: ['ombro'], img: 'guilherme' },
  { n: 'Dr. Mateus Bergamo Lomaz', a: 'Cirurgia da coluna vertebral', r: 'CRM-DF 30158 · RQE 21309', g: ['coluna'], img: 'mateus' },
  { n: 'Dr. Vitor Cesar de Sousa Neri', a: 'Cirurgia do joelho', r: 'CRM-DF 22598 · RQE 18913', g: ['joelho'], img: 'vitor' },
  { n: 'Dr. Vinicius Dias Carvalho', a: 'Cirurgia do ombro e do joelho', r: 'CRM-DF 12293 · RQE 6493', g: ['ombro', 'joelho'], img: 'vinicius' },
  { n: 'Dr. Rubens Theodoro', a: 'Cirurgia do pé e tornozelo', r: 'CRM-DF 16580 · RQE 16012', g: ['pe'], img: 'rubens' },
  { n: 'Dr. Renato Simionatto e Silva', a: 'Coluna vertebral e ortopedia geral', r: 'CRM-DF 10768 · RQE 4767', g: ['coluna', 'geral'], img: 'renato' },
  { n: 'Dr. Paulo Emiliano Bezerra Junior', a: 'Cirurgia do joelho · Mestre em Ortopedia', r: 'CRM-DF 11057', g: ['joelho'], img: 'paulo' },
  { n: 'Dr. Narcélio Mendes Ferreira Filho', a: 'Cirurgia da coluna vertebral', r: 'CRM-DF 17990 · RQE 14843', g: ['coluna'], img: 'narcelio' },
  { n: 'Dr. Marcelo Farinha', a: 'Cirurgia do quadril', r: 'CRM-DF 11508 · RQE 5949', g: ['quadril'], img: 'marcelo' },
  { n: 'Dr. José Carlos Mizuno', a: 'Ortopedia geral', r: 'CRM-DF 5092 · RQE 3043', g: ['geral'], img: 'mizuno' },
  { n: 'Dr. Gustavo Maia Barbosa', a: 'Cirurgia da mão e microcirurgia', r: 'CRM-DF 17357 · RQE 14676', g: ['mao'], img: 'gustavo' },
  { n: 'Dr. Domingos Savio de Sousa Neri', a: 'Cirurgia do joelho · Responsável técnico', r: 'CRM-DF 4661 · RQE 1549', g: ['joelho'], img: 'domingos' },
  { n: 'Dr. Cláudio Ferreira C. Vieira', a: 'Ortopedia geral', r: 'CRM-DF 8859 · RQE 2452', g: ['geral'], img: null },
  { n: 'Dr. Afonso Henriques P. de A. Fernandes', a: 'Ortopedia geral', r: 'CRM-DF 4708 · RQE 1927', g: ['geral'], img: 'afonso' },
];
const docImg = d => `assets/img/equipe/${d.img}.webp`;
const initials = n => n.replace(/^Dr\.?\s*/, '').split(' ').filter(w => w.length > 2)[0][0] + n.split(' ').slice(-1)[0][0];

const REGIONS = {
  ombro:   { title: 'Ombro e cotovelo', form: 'Ombro e cotovelo', q: 'Dói levantar o braço acima da cabeça?', list: ['Lesões do manguito rotador', 'Bursites e tendinites', 'Luxação e instabilidade', 'Epicondilite (cotovelo de tenista)'], label: 'elevação do braço' },
  coluna:  { title: 'Coluna', form: 'Coluna', q: 'A dor nas costas desce para a perna?', list: ['Hérnia de disco', 'Lombalgia e cervicalgia', 'Dor ciática', 'Escoliose e desvios'], label: 'flexão do tronco' },
  quadril: { title: 'Quadril', form: 'Quadril', q: 'Sente dor na virilha ao calçar o sapato?', list: ['Artrose do quadril', 'Impacto femoroacetabular', 'Bursite trocantérica', 'Prótese de quadril'], label: 'flexão do quadril' },
  mao:     { title: 'Mão e punho', form: 'Mão e punho', q: 'Acorda com as mãos formigando?', list: ['Síndrome do túnel do carpo', 'Dedo em gatilho', 'Fraturas do punho', 'Lesões de tendões e nervos'], label: 'extensão do punho' },
  joelho:  { title: 'Joelho', form: 'Joelho', q: 'O joelho trava ou estala ao agachar?', list: ['Lesão do ligamento cruzado', 'Lesões de menisco', 'Artrose (osteoartrite)', 'Entorses e distensões'], label: 'flexão do joelho' },
  pe:      { title: 'Pé e tornozelo', form: 'Pé e tornozelo', q: 'A dor no pé piora com o impacto?', list: ['Entorse de tornozelo', 'Fascite plantar', 'Joanete (hálux valgo)', 'Fratura por estresse'], label: 'flexão plantar' },
};

const PLANS = ['AFFEGO','Amil','ASSEFAZ','BACEN','Bradesco Operadora de Planos (empresarial)','Bradesco Operadora de Planos (individual)','BRB','CAEME-GO','Caixa','CAMED','Capesaúde','Care Plus','Casembrapa','CASSI','CBMDF','Codevasf','Conab','Eletronorte','FAPES BNDES','Fascal','GEAP','INAS GDF Saúde','Interlife','Notre Dame','Omint / Skill','Petrobras','PF Saúde (Polícia Federal)','Plan Assiste / MPDFT','Plan Assiste / MPF','Plan Assiste / MPM','Plan Assiste / MPT','PLAS/JMU','Pró-Saúde Câmara dos Deputados','Proasa','Saúde Bradesco (empresa)','Saúde Bradesco (individual)','Seguros Unimed','Serpro','SIS','STF-Med','STJ','STM','TJDFT','TRE','TRF','TRT','TST Saúde','Unafisco','Unimed Nacional','Unimed Nacional Local'];

const TREATS = [
  { deg: 30, title: 'Consulta em ortopedia geral e subespecialidades', img: '1631217868264-e5b90bb7e133', alt: 'Médica conversando com uma paciente no consultório',
    text: 'Exame físico detalhado, leitura dos exames de imagem e um plano claro. É na consulta que se decide se o caminho é fisioterapia, medicação, procedimento ou cirurgia.',
    for: 'qualquer dor ou limitação nova, lesões do esporte, fraturas e pedidos de segunda opinião.' },
  { deg: 75, title: 'Terapia por ondas de choque (ortotripsia)', img: '1772122028843-9139d23af4fb', alt: 'Aplicação de aparelho de terapia no braço de um paciente',
    text: 'Ondas acústicas aplicadas sobre a região dolorida estimulam a regeneração natural dos tecidos. Sem cortes e sem anestesia geral, em sessões feitas no próprio consultório.',
    for: 'fascite plantar, tendinites crônicas, epicondilite e calcificações no ombro.' },
  { deg: 120, title: 'Infiltrações e bloqueios guiados por ecografia', img: '1649751361457-01d3a696c7e6', alt: 'Especialista examinando o joelho de um paciente deitado',
    text: 'O ultrassom mostra em tempo real o caminho da agulha, para que o medicamento chegue exatamente à estrutura inflamada, com mais precisão e mais conforto.',
    for: 'bursites, artrose, tendinopatias e dores na coluna que não melhoraram com o tratamento inicial.' },
  { deg: 165, title: 'Cirurgias ortopédicas especializadas', img: '1766315746079-215ff5115e9f', alt: 'Cirurgiões operando com auxílio de microscópio',
    text: 'Procedimentos de cada subespecialidade, do joelho à microcirurgia da mão, conduzidos pelo cirurgião que acompanha o caso desde a primeira consulta.',
    for: 'lesões que não respondem ao tratamento conservador ou que exigem reparo, como rupturas ligamentares, fraturas e artrose avançada.' },
];

/* ---------------- Aviso e header ---------------- */
const notice = $('#notice');
if (sessionStorage.getItem('cobra-notice') === '1') notice.classList.add('is-gone');
$('.notice__close').addEventListener('click', () => { notice.classList.add('is-gone'); sessionStorage.setItem('cobra-notice', '1'); });

const header = $('.header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

const burger = $('.burger'), nav = $('.nav');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open); nav.classList.toggle('is-open', open);
});
$$('a', nav).forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }));

/* =========================================================
   FIGURA ARTICULADA (cinemática direta)
   ========================================================= */
const NS = 'http://www.w3.org/2000/svg';
const mk = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const R = d => d * Math.PI / 180;
const up = (a, l) => [Math.sin(R(a)) * l, -Math.cos(R(a)) * l];
const dn = (a, l) => [Math.sin(R(a)) * l, Math.cos(R(a)) * l];
const add = (p, v) => [p[0] + v[0], p[1] + v[1]];

const BASE = { tL: 3, tU: 0, tH: 6, nU: 10, nF: 18, nH: 16, fU: -12, fF: -4, fH: -4, nT: 3, nS: -2, nFt: 92, fT: -6, fS: -7, fFt: 88 };
const POSES = {
  neutro:  {},
  ombro:   { nU: 166, nF: 172, nH: 176, fU: 38, fF: 60, fH: 60 },
  coluna:  { tL: 26, tU: 44, tH: 58, nU: 32, nF: 36, nH: 38, fU: 22, fF: 30, fH: 30, nT: -10, nS: -6, fT: -14, fS: -9 },
  quadril: { nT: 86, nS: 4, nFt: 102, fT: -3, fS: -4, nU: -34, nF: -12, nH: -10, fU: 32, fF: 54, fH: 54, tL: 0 },
  mao:     { nU: 24, nF: 96, nH: 141, fU: 14, fF: 70, fH: 72 },
  joelho:  { tL: 34, tU: 28, tH: 12, nT: 70, nS: -30, nFt: 92, fT: 64, fS: -34, fFt: 88, nU: 80, nF: 86, nH: 88, fU: 74, fF: 82, fH: 84 },
  pe:      { nFt: 40, fFt: 42, nS: 4, fS: -2, nT: -2, fT: -8, nU: 58, nF: 72, nH: 76, fU: 50, fF: 64, fH: 66 },
};
const poseOf = k => Object.assign({}, BASE, POSES[k] || {});

const svg = $('#figure');
const gFar = $('#fig-far'), gBody = $('#fig-body'), gNear = $('#fig-near'), gMeasure = $('#fig-measure'), gHot = $('#fig-hot');
gFar.classList.add('far'); gMeasure.classList.add('measure');

function bone(parent, w) {
  const g = mk('g', {}, parent);
  return { o: mk('line', { class: 'bone-o', 'stroke-width': w }, g), i: mk('line', { class: 'bone-i', 'stroke-width': Math.max(3, w * .36) }, g) };
}
const setBone = (b, p, q) => { for (const l of [b.o, b.i]) { l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]); } };
const joint = (parent, r) => mk('circle', { class: 'joint', r }, parent);
const setJ = (c, p) => { c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); };

// Volume do corpo (silhueta suave por trás do esqueleto)
const gFF = $('#fig-flesh-far'), gFl = $('#fig-flesh');
const fl = (parent, w) => mk('line', { 'stroke-width': w }, parent);
const FL = {
  fU: fl(gFF, 24), fF: fl(gFF, 20), fH: fl(gFF, 13), fT: fl(gFF, 34), fS: fl(gFF, 26), fFt: fl(gFF, 14),
  nT: fl(gFl, 36), nS: fl(gFl, 27), nFt: fl(gFl, 15), tL: fl(gFl, 50), tU: fl(gFl, 54), neck: fl(gFl, 20),
  nU: fl(gFl, 25), nF: fl(gFl, 21), nH: fl(gFl, 14),
  head: mk('circle', { r: 29 }, gFl),
};
const setL = (l, p, q) => { l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]); };

// Ordem de desenho: membros distantes, perna próxima + tronco, braço próximo
const F = {
  fU: bone(gFar, 11), fF: bone(gFar, 10), fH: bone(gFar, 8), fT: bone(gFar, 12), fS: bone(gFar, 11), fFt: bone(gFar, 9),
  jfE: joint(gFar, 5), jfW: joint(gFar, 4), jfK: joint(gFar, 6), jfA: joint(gFar, 5),
};
Object.assign(F, {
  nT: bone(gBody, 14), nS: bone(gBody, 13), nFt: bone(gBody, 10),
  tL: bone(gBody, 15), tU: bone(gBody, 15), neck: bone(gBody, 9),
  head: mk('circle', { class: 'head', r: 22 }, gBody),
  jP: joint(gBody, 8), jM: joint(gBody, 6), jN: joint(gBody, 5), jK: joint(gBody, 7), jA: joint(gBody, 6),
  nU: bone(gNear, 13), nF: bone(gNear, 12), nH: bone(gNear, 9),
  jS: joint(gNear, 8), jE: joint(gNear, 6), jW: joint(gNear, 5),
});

function solve(p) {
  const P = [0, 0];
  const M = add(P, up(p.tL, 64)), N = add(M, up(p.tU, 64));
  const neckTop = add(N, up(p.tH, 16)), H = add(N, up(p.tH, 40));
  const S = add(N, dn(p.tU, 7));
  const E = add(S, dn(p.nU, 72)), W = add(E, dn(p.nF, 62)), Hd = add(W, dn(p.nH, 24));
  const Ef = add(S, dn(p.fU, 72)), Wf = add(Ef, dn(p.fF, 62)), Hf = add(Wf, dn(p.fH, 24));
  const K = add(P, dn(p.nT, 96)), A = add(K, dn(p.nS, 92));
  const toe = add(A, dn(p.nFt, 36)), heel = add(A, dn(p.nFt + 180, 9));
  const Kf = add(P, dn(p.fT, 96)), Af = add(Kf, dn(p.fS, 92));
  const toeF = add(Af, dn(p.fFt, 36)), heelF = add(Af, dn(p.fFt + 180, 9));
  const pts = { P, M, N, neckTop, H, S, E, W, Hd, Ef, Wf, Hf, K, A, toe, heel, Kf, Af, toeF, heelF };
  // apoia no chão e centraliza sobre os pés
  const ground = Math.max(toe[1], heel[1], toeF[1], heelF[1], A[1] + 6, Af[1] + 6);
  const dy = 532 - ground;
  const dx = 214 - (P[0] * .45 + (A[0] + Af[0]) / 2 * .55);
  for (const k in pts) pts[k] = [pts[k][0] + dx, pts[k][1] + dy];
  return pts;
}

/* Hotspots */
const HOT_AT = { ombro: 'S', coluna: 'M', quadril: 'P', mao: 'W', joelho: 'K', pe: 'A' };
const hots = {};
for (const k of Object.keys(HOT_AT)) {
  const g = mk('g', { class: 'hot', tabindex: 0, role: 'button', 'aria-label': `Ver ${REGIONS[k].title}`, 'data-region': k }, gHot);
  mk('circle', { class: 'glow', r: 48, fill: 'url(#glow)' }, g);
  mk('circle', { class: 'ring', r: 11 }, g);
  mk('circle', { class: 'dot', r: 5.5 }, g);
  mk('circle', { class: 'hit', r: 24 }, g);
  g.addEventListener('click', () => { stopCycle(); selectRegion(k); });
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stopCycle(); selectRegion(k); } });
  hots[k] = g;
}

/* Medida angular (goniometria) */
const mArc = mk('path', {}, gMeasure), mL1 = mk('line', {}, gMeasure), mL2 = mk('line', {}, gMeasure);
const mTxt = mk('text', { 'text-anchor': 'middle' }, gMeasure), mLbl = mk('text', { class: 'lbl', 'text-anchor': 'middle' }, gMeasure);
const unit = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
function measureFor(k, s) {
  switch (k) {
    case 'ombro':   return { c: s.S, a: unit(sub(s.M, s.N)), b: unit(sub(s.E, s.S)) };
    case 'coluna':  return { c: s.P, a: [0, -1], b: unit(sub(s.N, s.P)) };
    case 'quadril': return { c: s.P, a: unit(sub(s.P, s.M)), b: unit(sub(s.K, s.P)) };
    case 'mao':     return { c: s.W, a: unit(sub(s.W, s.E)), b: unit(sub(s.Hd, s.W)) };
    case 'joelho':  return { c: s.K, a: unit(sub(s.K, s.P)), b: unit(sub(s.A, s.K)) };
    case 'pe': { const sh = unit(sub(s.A, s.K)); return { c: s.A, a: [-sh[1], sh[0]].map(v => v) , b: unit(sub(s.toe, s.A)) }; }
  }
}
function drawMeasure(k, s, alpha) {
  gMeasure.style.opacity = alpha;
  if (!k) return;
  const m = measureFor(k, s);
  if (k === 'pe') { // perpendicular voltada para frente
    if (m.a[0] < 0) m.a = [-m.a[0], -m.a[1]];
  }
  const r = 34, c = m.c;
  const deg = Math.round(Math.acos(Math.max(-1, Math.min(1, m.a[0] * m.b[0] + m.a[1] * m.b[1]))) * 180 / Math.PI);
  const p1 = [c[0] + m.a[0] * r, c[1] + m.a[1] * r], p2 = [c[0] + m.b[0] * r, c[1] + m.b[1] * r];
  const cross = m.a[0] * m.b[1] - m.a[1] * m.b[0];
  mArc.setAttribute('d', `M${c[0]} ${c[1]} L${p1[0]} ${p1[1]} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${p2[0]} ${p2[1]} Z`);
  const e1 = [c[0] + m.a[0] * 62, c[1] + m.a[1] * 62], e2 = [c[0] + m.b[0] * 62, c[1] + m.b[1] * 62];
  mL1.setAttribute('x1', c[0]); mL1.setAttribute('y1', c[1]); mL1.setAttribute('x2', e1[0]); mL1.setAttribute('y2', e1[1]);
  mL2.setAttribute('x1', c[0]); mL2.setAttribute('y1', c[1]); mL2.setAttribute('x2', e2[0]); mL2.setAttribute('y2', e2[1]);
  // rótulo do lado de fora, longe do corpo
  let bis = unit([m.a[0] + m.b[0], m.a[1] + m.b[1]]);
  if (!isFinite(bis[0]) || (bis[0] === 0 && bis[1] === 0)) bis = [1, 0];
  if (k === 'coluna') bis = [-bis[0], -bis[1]];
  let tx = c[0] + bis[0] * 78, ty = c[1] + bis[1] * 70 + 6;
  tx = Math.max(cam.x + 50, Math.min(cam.x + cam.w - 50, tx)); ty = Math.max(cam.y + 30, Math.min(cam.y + cam.h - 24, ty));
  mTxt.setAttribute('x', tx); mTxt.setAttribute('y', ty);
  mTxt.textContent = deg + '°';
  mLbl.setAttribute('x', tx); mLbl.setAttribute('y', ty + 16);
  mLbl.textContent = REGIONS[k].label;
}

const cam = { x: 0, y: 0, w: 0, h: 0 };
function render(p, k, alpha) {
  const s = solve(p);
  setL(FL.fU, s.S, s.Ef); setL(FL.fF, s.Ef, s.Wf); setL(FL.fH, s.Wf, s.Hf);
  setL(FL.fT, s.P, s.Kf); setL(FL.fS, s.Kf, s.Af); setL(FL.fFt, s.heelF, s.toeF);
  setL(FL.nT, s.P, s.K); setL(FL.nS, s.K, s.A); setL(FL.nFt, s.heel, s.toe);
  setL(FL.tL, s.P, s.M); setL(FL.tU, s.M, s.N); setL(FL.neck, s.N, s.neckTop);
  setL(FL.nU, s.S, s.E); setL(FL.nF, s.E, s.W); setL(FL.nH, s.W, s.Hd);
  setJ(FL.head, s.H);
  setBone(F.fU, s.S, s.Ef); setBone(F.fF, s.Ef, s.Wf); setBone(F.fH, s.Wf, s.Hf);
  setBone(F.fT, s.P, s.Kf); setBone(F.fS, s.Kf, s.Af); setBone(F.fFt, s.heelF, s.toeF);
  setJ(F.jfE, s.Ef); setJ(F.jfW, s.Wf); setJ(F.jfK, s.Kf); setJ(F.jfA, s.Af);
  setBone(F.nT, s.P, s.K); setBone(F.nS, s.K, s.A); setBone(F.nFt, s.heel, s.toe);
  setBone(F.tL, s.P, s.M); setBone(F.tU, s.M, s.N); setBone(F.neck, s.N, s.neckTop);
  setJ(F.head, s.H);
  setJ(F.jP, s.P); setJ(F.jM, s.M); setJ(F.jN, s.N); setJ(F.jK, s.K); setJ(F.jA, s.A);
  setBone(F.nU, s.S, s.E); setBone(F.nF, s.E, s.W); setBone(F.nH, s.W, s.Hd);
  setJ(F.jS, s.S); setJ(F.jE, s.E); setJ(F.jW, s.W);
  for (const key in hots) { const pt = s[HOT_AT[key]]; hots[key].setAttribute('transform', `translate(${pt[0]} ${pt[1]})`); }
  const sh = $('#fig-shadow'); sh.setAttribute('cx', (s.A[0] + s.Af[0]) / 2 + 6);
  // enquadramento: a "câmera" acompanha a postura para a figura ocupar o palco
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity;
  for (const key in s) { x0 = Math.min(x0, s[key][0]); x1 = Math.max(x1, s[key][0]); y0 = Math.min(y0, s[key][1]); }
  x0 -= 22; x1 += 22; y0 -= 34; const y1 = 548;
  const H = Math.max(y1 - y0 + 40, (x1 - x0 + 60) * 580 / 440, 360), W = H * 440 / 580;
  const tgt = { x: (x0 + x1) / 2 - W / 2, y: y1 + 14 - H, w: W, h: H };
  const f = cam.w ? (REDUCED ? 1 : .07) : 1;
  for (const key in tgt) cam[key] += (tgt[key] - cam[key]) * f;
  svg.setAttribute('viewBox', `${cam.x.toFixed(2)} ${cam.y.toFixed(2)} ${cam.w.toFixed(2)} ${cam.h.toFixed(2)}`);
  drawMeasure(k, s, alpha);
}

/* Animação */
let cur = poseOf('neutro'), from = cur, to = cur, t0 = 0, dur = 1100, activeKey = null, measureAlpha = 0;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function setPose(k) {
  from = { ...cur }; to = poseOf(k); t0 = performance.now(); dur = REDUCED ? 1 : 1100;
}
let visible = true, raf = 0;
function frame(now) {
  const t = Math.min(1, (now - t0) / dur), e = ease(t);
  for (const key in to) cur[key] = from[key] + (to[key] - from[key]) * e;
  const p = { ...cur };
  if (!REDUCED) { // respiração sutil
    const b = Math.sin(now / 1100);
    p.tU += b * 1.2; p.tH += b * 1.6; p.nU += b * 1.5; p.fU -= b * 1.5;
  }
  measureAlpha = t < .55 ? Math.max(0, measureAlpha - .08) : Math.min(1, measureAlpha + .06);
  render(p, activeKey, measureAlpha);
  if (visible) raf = requestAnimationFrame(frame);
}
new IntersectionObserver(([en]) => {
  visible = en.isIntersecting;
  if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
}).observe(svg);

/* Painel da região */
const panel = $('#region-panel');
const P_ = n => $(`[data-p="${n}"]`, panel);
function fillPanel(k) {
  const r = REGIONS[k];
  const docs = DOCS.filter(d => d.g.includes(k));
  P_('title').textContent = r.title;
  P_('q').textContent = r.q;
  P_('list').innerHTML = r.list.map(i => `<li>${i}</li>`).join('');
  P_('count').textContent = docs.length === 1 ? '1 especialista dedicado à região' : `${docs.length} especialistas dedicados à região`;
  P_('faces').innerHTML = docs.slice(0, 5).map(d => d.img ? `<img src="${docImg(d)}" alt="${d.n}" title="${d.n}">` : `<span title="${d.n}">${initials(d.n)}</span>`).join('');
  P_('cta').dataset.region = k;
  P_('cta').textContent = `Agendar: ${r.title.toLowerCase()}`;
  P_('link').dataset.filter = k;
}
P_('link').addEventListener('click', () => applyFilter(P_('link').dataset.filter || 'all'));

let swapT;
function selectRegion(k) {
  if (k === activeKey) return;
  activeKey = k; setPose(k);
  $$('.regions button').forEach(b => b.setAttribute('aria-selected', b.dataset.region === k));
  for (const key in hots) hots[key].classList.toggle('is-active', key === k);
  clearTimeout(swapT);
  panel.classList.add('is-swapping');
  swapT = setTimeout(() => { fillPanel(k); panel.classList.remove('is-swapping'); }, REDUCED ? 0 : 220);
}
$$('.regions button').forEach(b => b.addEventListener('click', () => { stopCycle(); selectRegion(b.dataset.region); }));

// Ciclo automático até a primeira interação
const CYCLE = ['joelho', 'ombro', 'coluna', 'mao', 'quadril', 'pe'];
let ci = 0, cycleT = null;
function stopCycle() { clearInterval(cycleT); cycleT = null; }
selectRegion('joelho');
if (!REDUCED) cycleT = setInterval(() => { if (!visible) return; ci = (ci + 1) % CYCLE.length; selectRegion(CYCLE[ci]); }, 4200);
raf = requestAnimationFrame(frame);

/* =========================================================
   PERGUNTAS — trilho arrastável
   ========================================================= */
const track = $('#track');
$$('.arrow').forEach(b => b.addEventListener('click', () => {
  const card = $('.qcard', track); const step = card.getBoundingClientRect().width + 20;
  track.scrollBy({ left: step * Number(b.dataset.dir), behavior: REDUCED ? 'auto' : 'smooth' });
}));
let drag = null;
track.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse') return;
  drag = { x: e.clientX, s: track.scrollLeft, moved: false };
});
window.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 5) { drag.moved = true; track.classList.add('is-drag'); }
  track.scrollLeft = drag.s - dx;
});
window.addEventListener('pointerup', () => {
  if (!drag) return;
  const moved = drag.moved; drag = null;
  track.classList.remove('is-drag');
  if (moved) track.addEventListener('click', ev => ev.stopPropagation(), { capture: true, once: true });
});
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') track.scrollBy({ left: 300, behavior: 'smooth' });
  if (e.key === 'ArrowLeft') track.scrollBy({ left: -300, behavior: 'smooth' });
});

/* =========================================================
   TRATAMENTOS — goniômetro
   ========================================================= */
const gSvg = $('.gonio__svg'), gArm = $('#gonio-arm'), gFill = $('#gonio-fill'), gDeg = $('#gonio-deg'), gTicks = $('#gonio-ticks');
const C = [180, 180], RAD = 160;
for (let d = 0; d <= 180; d += 5) {
  const major = TREATS.some(t => t.deg === d), ten = d % 30 === 0;
  const r1 = major ? 128 : ten ? 138 : 143, r2 = 150;
  const a = R(d);
  mk('line', { x1: C[0] - Math.cos(a) * r1, y1: C[1] - Math.sin(a) * r1, x2: C[0] - Math.cos(a) * r2, y2: C[1] - Math.sin(a) * r2, class: major ? 'major' : '' , stroke: '#B9BDBD', 'stroke-width': major ? 2 : 1 }, gTicks);
  if (d % 90 === 0) mk('text', { x: C[0] - Math.cos(a) * 116, y: C[1] - Math.sin(a) * 116 + 4, 'text-anchor': 'middle' }, gTicks).textContent = d + '°';
}
let gTheta = 0, gStep = -1, gAnim = 0;
function drawGonio(th) {
  gArm.setAttribute('transform', `rotate(${th} 180 180)`);
  const a = R(th), x = C[0] - Math.cos(a) * RAD, y = C[1] - Math.sin(a) * RAD;
  gFill.setAttribute('d', th < .5 ? 'M20 180 A160 160 0 0 1 20 180' : `M20 180 A160 160 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`);
  gDeg.textContent = Math.round(th) + '°';
}
const show = $('#treat-show');
TREATS.forEach(t => { const i = new Image(); i.src = UN(t.img); });
function setTreat(i) {
  if (i === gStep) return; gStep = i;
  $$('.gonio__stops button').forEach(b => b.setAttribute('aria-selected', Number(b.dataset.step) === i));
  const t = TREATS[i];
  show.classList.add('is-swapping');
  setTimeout(() => {
    $('#treat-img').src = UN(t.img); $('#treat-img').alt = t.alt;
    $('#treat-step').textContent = `Etapa ${i + 1} de 4`;
    $('#treat-title').textContent = t.title;
    $('#treat-text').textContent = t.text;
    $('#treat-for').innerHTML = `Indicada para <b>${t.for}</b>`;
    show.classList.remove('is-swapping');
  }, REDUCED ? 0 : 260);
}
function animateGonio(target) {
  cancelAnimationFrame(gAnim);
  const start = gTheta, s0 = performance.now(), d = REDUCED ? 1 : 700;
  const tick = now => {
    const t = Math.min(1, (now - s0) / d); gTheta = start + (target - start) * ease(t); drawGonio(gTheta);
    if (t < 1) gAnim = requestAnimationFrame(tick);
  };
  gAnim = requestAnimationFrame(tick);
}
const nearestStep = th => TREATS.reduce((best, t, i) => Math.abs(t.deg - th) < Math.abs(TREATS[best].deg - th) ? i : best, 0);
function goStep(i) { setTreat(i); animateGonio(TREATS[i].deg); }
$$('.gonio__stops button').forEach(b => b.addEventListener('click', () => goStep(Number(b.dataset.step))));
$('.gonio__stops').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); const n = Math.min(3, gStep + 1); goStep(n); $$('.gonio__stops button')[n].focus(); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); const n = Math.max(0, gStep - 1); goStep(n); $$('.gonio__stops button')[n].focus(); }
});
function svgPoint(e) {
  const pt = gSvg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  return pt.matrixTransform(gSvg.getScreenCTM().inverse());
}
let gDrag = false;
gSvg.addEventListener('pointerdown', e => { gDrag = true; gSvg.setPointerCapture(e.pointerId); cancelAnimationFrame(gAnim); moveG(e); });
gSvg.addEventListener('pointermove', e => { if (gDrag) moveG(e); });
gSvg.addEventListener('pointerup', () => { if (!gDrag) return; gDrag = false; goStep(nearestStep(gTheta)); });
function moveG(e) {
  const p = svgPoint(e); let th = Math.atan2(C[1] - p.y, C[0] - p.x) * 180 / Math.PI;
  if (th < 0) th = p.x < C[0] ? 0 : 180;
  gTheta = Math.max(0, Math.min(180, th)); drawGonio(gTheta); setTreat(nearestStep(gTheta));
}
drawGonio(0);
// a agulha gira quando a seção aparece
new IntersectionObserver(([en], obs) => { if (en.isIntersecting) { goStep(0); obs.disconnect(); } }, { threshold: .4 }).observe($('#gonio'));
setTreat(0);

/* =========================================================
   ESPECIALISTAS
   ========================================================= */
const roster = $('#roster');
roster.innerHTML = DOCS.map(d => `
  <li class="doc" data-g="${d.g.join(' ')}" ${d.img ? `data-img="${docImg(d)}"` : ''}>
    ${d.img ? `<img class="doc__pic" src="${docImg(d)}" alt="" loading="lazy">` : `<span class="doc__mono" aria-hidden="true">${initials(d.n)}</span>`}
    <span class="doc__name">${d.n}</span>
    <span class="doc__area">${d.a}</span>
    <span class="doc__reg">${d.r}</span>
    <button class="doc__btn" type="button" data-open-form data-region="${d.g[0]}" data-doc="${d.n}">Agendar</button>
  </li>`).join('');

$$('#filters button').forEach(b => {
  const f = b.dataset.f;
  if (f !== 'all') b.insertAdjacentHTML('beforeend', ` <i>${DOCS.filter(d => d.g.includes(f)).length}</i>`);
  b.addEventListener('click', () => applyFilter(f));
});
function applyFilter(f) {
  $$('#filters button').forEach(b => b.classList.toggle('is-on', b.dataset.f === f));
  $$('.doc', roster).forEach((li, i) => {
    const on = f === 'all' || li.dataset.g.split(' ').includes(f);
    li.classList.toggle('is-hidden', !on);
    if (on && !REDUCED) li.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 25, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
  });
}

// Foto que acompanha o cursor
const peek = $('#peek'), peekImg = $('img', peek);
const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
if (fine) {
  let px = 0, py = 0, tx = 0, ty = 0, pr = 0;
  roster.addEventListener('pointerover', e => {
    const li = e.target.closest('.doc'); if (!li || !li.dataset.img) { peek.classList.remove('is-on'); return; }
    if (peekImg.getAttribute('src') !== li.dataset.img) peekImg.src = li.dataset.img;
    peek.classList.add('is-on');
  });
  roster.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
  roster.addEventListener('pointermove', e => { tx = e.clientX + 150; ty = e.clientY; if (!pr) pr = requestAnimationFrame(loop); });
  const loop = () => {
    px += (tx - px) * .18; py += (ty - py) * .18;
    peek.style.left = px + 'px'; peek.style.top = py + 'px';
    pr = Math.abs(tx - px) + Math.abs(ty - py) > .5 ? requestAnimationFrame(loop) : 0;
  };
}

/* =========================================================
   CONVÊNIOS
   ========================================================= */
const planList = $('#plan-list'), planQ = $('#plan-q'), planRes = $('#plan-result');
planList.innerHTML = PLANS.map(p => `<li data-k="${norm(p)}">${p}</li>`).join('');
const planMore = $('#plan-more');
planMore.addEventListener('click', () => {
  const open = planList.classList.toggle('is-open');
  planMore.setAttribute('aria-expanded', open);
  planMore.textContent = open ? 'Recolher a lista' : `Ver todos os ${PLANS.length} convênios`;
});
planMore.textContent = `Ver todos os ${PLANS.length} convênios`;
$('#plan-options').innerHTML = PLANS.map(p => `<option value="${p}">`).join('');
const DEFAULT_RES = `<b>${PLANS.length} convênios</b> aceitos, além de consultas particulares.`;
planRes.innerHTML = DEFAULT_RES;
planQ.addEventListener('input', () => {
  const q = norm(planQ.value.trim());
  planRes.classList.remove('is-miss');
  if (!q) { planList.classList.remove('is-filtering'); $$('li', planList).forEach(li => li.classList.remove('is-match')); planRes.innerHTML = DEFAULT_RES; return; }
  planList.classList.add('is-filtering');
  const hits = $$('li', planList).filter(li => { const m = li.dataset.k.includes(q); li.classList.toggle('is-match', m); return m; });
  if ('particular'.startsWith(q) && q.length > 3) planRes.innerHTML = '<b>Sim, atendemos particular.</b> Consultas e procedimentos podem ser agendados sem convênio.';
  else if (hits.length) planRes.innerHTML = `<b>Aceito.</b> ${hits.length === 1 ? hits[0].textContent + ' está' : hits.length + ' planos correspondem e estão'} na lista de convênios da clínica.`;
  else { planRes.classList.add('is-miss'); planRes.innerHTML = `<b>Não encontramos “${planQ.value.trim().replace(/</g, '')}”.</b> Confirme com a recepção pelo WhatsApp antes de agendar.`; }
});

/* =========================================================
   FORMULÁRIO DE PRÉ-ATENDIMENTO
   ========================================================= */
const modal = $('#modal'), form = $('#form'), steps = $$('.step', form);
const btnNext = $('#next'), btnPrev = $('#prev'), navSteps = $('#nav-steps'), done = $('#done');
const spineCount = $('#spine-count');
let step = 0, lastFocus = null, lastUrl = '';

/* Passos numerados */
const stepItems = $$('#steps li');
function paintSteps(all) {
  stepItems.forEach((li, i) => {
    const isDone = all || i < step, isCur = !all && i === step;
    li.classList.toggle('is-done', isDone);
    li.classList.toggle('is-current', isCur);
    li.querySelector('.steps__n').textContent = isDone ? '✓' : i + 1;
    if (isCur) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  spineCount.textContent = all ? 'Concluído' : `Etapa ${step + 1} de 4 · ${stepItems[step].querySelector('.steps__t').textContent}`;
}
paintSteps();

function goTo(n, back) {
  steps[step].classList.remove('is-active', 'is-back');
  step = n;
  steps[step].classList.add('is-active');
  steps[step].classList.toggle('is-back', !!back);
  btnPrev.disabled = step === 0;
  btnNext.textContent = step === 3 ? 'Enviar pelo WhatsApp' : 'Continuar';
  if (step === 3) buildSummary();
  $$('.err', form).forEach(e => e.classList.remove('is-on'));
  paintSteps();
  const first = $('legend', steps[step]); $('.sheet__main').scrollTop = 0;
  if (first) { first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: true }); }
}
const val = n => { const el = form.elements[n]; return el ? (el.value || '').trim() : ''; };
const err = (k, on) => $(`[data-err="${k}"]`, form).classList.toggle('is-on', on);

function validate() {
  if (step === 0) { const ok = !!val('regiao'); err('regiao', !ok); return ok; }
  if (step === 1) { const ok = !!val('tempo') && !!val('motivo'); err('tempo', !ok); return ok; }
  if (step === 2) {
    const conv = val('pagamento') === 'Convênio';
    const ok = !!val('periodo') && (!conv || val('plano').length > 1);
    $('#f-plano').classList.toggle('is-bad', conv && val('plano').length < 2);
    err('pagamento', !ok); return ok;
  }
  if (step === 3) {
    const nome = val('nome').length >= 3, tel = val('tel').replace(/\D/g, '').length >= 10;
    $('#f-nome').classList.toggle('is-bad', !nome); $('#f-tel').classList.toggle('is-bad', !tel);
    err('nome', !(nome && tel)); return nome && tel;
  }
  return true;
}

// Dor
const pain = $('#pain'), painOut = $('#pain-out'), painWord = $('#pain-word');
const painInfo = v => v === 0 ? 'sem dor' : v <= 3 ? 'leve' : v <= 6 ? 'moderada' : v <= 8 ? 'intensa' : 'muito intensa';
const painColor = v => v <= 3 ? '#4F9483' : v <= 6 ? '#C9A23F' : '#E26A55';
function updPain() { const v = Number(pain.value); painOut.textContent = v; painWord.textContent = painInfo(v); painOut.style.setProperty('--pc', painColor(v)); }
pain.addEventListener('input', updPain); updPain();

// Convênio x particular
const planField = $('#plan-field');
$$('input[name="pagamento"]', form).forEach(r => r.addEventListener('change', () => {
  const conv = val('pagamento') === 'Convênio';
  planField.classList.toggle('is-off', !conv);
  $('#f-plano').disabled = !conv;
}));

// Máscara de telefone
$('#f-tel').addEventListener('input', e => {
  let d = e.target.value.replace(/\D/g, '').slice(0, 11);
  let o = d;
  if (d.length > 2) o = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 7) o = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  e.target.value = o;
});

// Avança automaticamente ao escolher a região
$$('input[name="regiao"]', form).forEach(r => r.addEventListener('change', () => { err('regiao', false); if (!REDUCED) setTimeout(() => step === 0 && goTo(1), 380); }));

function data() {
  const conv = val('pagamento') === 'Convênio';
  return [
    ['Região', val('regiao')],
    ['Dor', `${pain.value}/10 (${painInfo(Number(pain.value))})`],
    ['Há quanto tempo', val('tempo')],
    ['Motivo', val('motivo')],
    ['Atendimento', conv ? `Convênio: ${val('plano')}` : 'Particular'],
    ['Período', val('periodo')],
  ].concat(form.dataset.doc ? [['Especialista', form.dataset.doc]] : []);
}
function buildSummary() {
  $('#summary').innerHTML = `<dl style="display:contents">${data().map(([k, v]) => `<dt>${k}</dt><dd>${v.replace(/</g, '')}</dd>`).join('')}</dl>`;
}
function buildUrl() {
  const lines = [
    'Olá! Vim pelo site da Clínica Cobra e gostaria de agendar uma consulta.',
    '',
    `*Nome:* ${val('nome')}`,
    `*WhatsApp:* ${val('tel')}`,
    ...data().map(([k, v]) => `*${k}:* ${v}`),
  ];
  return `https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
}

btnNext.addEventListener('click', () => {
  if (!validate()) return;
  if (step < 3) return goTo(step + 1);
  lastUrl = buildUrl();
  window.open(lastUrl, '_blank', 'noopener');
  steps[step].classList.remove('is-active');
  navSteps.hidden = true; done.hidden = false;
  $('#wa-again').href = lastUrl;
  paintSteps(true);
  // reinicia as animações do check
  $$('.done__ring, .done__tick', done).forEach(el => { el.style.animation = 'none'; el.getBoundingClientRect(); el.style.animation = ''; });
  $('#done-title').focus({ preventScroll: true });
});
btnPrev.addEventListener('click', () => step > 0 && goTo(step - 1, true));
form.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'radio') { e.preventDefault(); btnNext.click(); }
});
form.addEventListener('change', () => { if ($('.err.is-on', form)) validate(); });

function resetForm(region) {
  form.reset(); updPain();
  planField.classList.remove('is-off'); $('#f-plano').disabled = false;
  $$('.is-bad', form).forEach(e => e.classList.remove('is-bad'));
  done.hidden = true; navSteps.hidden = false;
  if (region) { const r = $(`input[name="regiao"][data-r="${region}"]`, form); if (r) r.checked = true; }
  goTo(region ? 1 : 0);
}
$('#restart').addEventListener('click', () => { delete form.dataset.doc; resetForm(); });

function openForm(region, doc) {
  lastFocus = document.activeElement;
  if (doc) form.dataset.doc = doc; else delete form.dataset.doc;
  if (!done.hidden || region) resetForm(region);
  else if (step === 0) goTo(0);
  modal.hidden = false; modal.classList.remove('is-closing');
  document.body.style.overflow = 'hidden';
  setTimeout(() => { const l = $('legend', steps[step]); l && l.focus({ preventScroll: true }); }, 50);
}
function closeForm() {
  modal.classList.add('is-closing');
  setTimeout(() => { modal.hidden = true; modal.classList.remove('is-closing'); document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); }, REDUCED ? 0 : 280);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-open-form]');
  if (t) { e.preventDefault(); openForm(t.dataset.region, t.dataset.doc); }
  if (e.target.closest('[data-close]')) closeForm();
});
document.addEventListener('keydown', e => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeForm();
  if (e.key === 'Tab') { // mantém o foco dentro do modal
    const f = $$('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])', modal).filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

})();
