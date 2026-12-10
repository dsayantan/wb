// shared labels + helpers (labels come from i18n.js, loaded first)
const CASTE_ORDER = ['MUSLIM','BRAHMIN','GENERAL','MAHISHYA','OBC','SC','ST','UNCL'];
const LANG_ORDER = ['BENGALI','HINDI','URDU','NEPALI','SANTALI','KURUKH_SADRI'];
const AGE_ORDER = ['18-29','30-39','40-59','60+'];
const PARTIES = ['TMC','BJP','LEFT','INC','ISF','OTH'];

function pct(a, b){ return b ? 100*a/b : 0; }
function fmt(x, d=1){ return (x==null||isNaN(x)) ? '–' : D(x.toFixed(d)); }
function num(n){ return (n==null)?'–':D(n.toLocaleString('en-IN')); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function pname(p){ return t('party')[p] || p; }
function partyColor(p){ const k = PARTIES.includes(p)?p:'OTH'; return `var(--${k})`; }
function pill(p){ if(!p) return `<span class="muted">${t('no_data')}</span>`;
  return `<span class="pill" style="background:${partyColor(p)}">${esc(pname(p))}</span>`; }
function acName(a){ return LANG==='bn' ? (a.name_bn || a.name) : a.name; }
function distName(a){ return LANG==='bn' ? (a.dist_bn || a.dist) : a.dist; }
function srcName(s){ return (t('src')||{})[s] || s; }

function ageTot(a){ return AGE_ORDER.reduce((s,k)=>s+(a[k]||0),0); }

// horizontal bars: rows = [[label, value, denominator]]; scaled to the largest row
function hbars(rows){
  const max = Math.max(1, ...rows.map(r=>pct(r[1],r[2])));
  return '<div class="hbar">' + rows.map(r=>{
    const p = pct(r[1], r[2]);
    return `<div title="${esc(r[0])}: ${num(r[1])} / ${num(r[2])}">${esc(r[0])}</div>`+
      `<div class="t"><div class="f" style="width:${(100*p/max).toFixed(1)}%"></div></div>`+
      `<div class="v">${fmt(p)}%</div>`;
  }).join('') + '</div>';
}
// absolute 0-100 bars: rows = [[label, pct, note]]
function hbarsAbs(rows){
  return '<div class="hbar">' + rows.map(r=>
    `<div title="${esc(r[2]||'')}">${esc(r[0])}</div><div class="t"><div class="f" style="width:${Math.max(0,Math.min(100,r[1])).toFixed(1)}%"></div></div><div class="v">${fmt(r[1])}%</div>`).join('') + '</div>';
}

function charts(d){
  const n = d.n, g = d.g||{}, a = d.a||{}, c = d.c||{}, l = d.l||{};
  const gt = (g.M||0)+(g.F||0)+(g.T||0), at = ageTot(a);
  const CL = t('caste_lbl'), LL = t('lang_lbl');
  return {
    religion: hbars([[t('muslim'), d.mus, n], [t('hindu_oth'), n-d.mus, n]]),
    caste: hbars(CASTE_ORDER.map(k=>[CL[k], c[k]||0, n])),
    gender: hbars([[t('male'), g.M||0, gt], [t('female'), g.F||0, gt], [t('third'), g.T||0, gt]]),
    age: hbars(AGE_ORDER.map(k=>[D(k), a[k]||0, at])),
    lang: hbars(LANG_ORDER.map(k=>[LL[k], l[k]||0, n])),
  };
}

// election line: 2024 shows segment lead + PC winner
function elecLine(a, y){
  const w = a.el[y], lbl = {2026:t('ae26'), 2024:t('ls24'), 2021:t('ae21')}[y];
  if(!w) return `<div>${lbl}: <span class="muted">${t('no_data')}</span></div>`;
  let s = `<div>${lbl}: `;
  if(y==='2024') s += `<span class="muted small">${t('seg_lead')}</span> `;
  s += `${pill(w.w)} ${w.m!=null?`<span class="muted">${t('margin')} ${fmt(w.m)}%</span>`:''}`;
  if(y==='2024' && w.pc) s += ` · <span class="muted small">${esc(LANG==='bn'?(w.pc.name_bn||w.pc.name):w.pc.name)} ${t('pc_won')}</span> ${pill(w.pc.w)}`;
  return s + '</div>';
}
