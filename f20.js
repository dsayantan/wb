// Form 20 (2026) view: all booths / by local body, with party + rank / % filter
const F20T = {
 en: {tab_demo:'Demography', tab_f20:'Form 20 (2026)', view:'View', v_booth:'All booths', v_lb:'By local body (Panchayat / Ward)',
  lbf:'Local body', all:'All', party:'Party', cond:'Condition', c_any:'Any', c_rank:'Rank', c_pct:'Vote % range', rank:'Rank',
  from:'from', to:'to', show_pct:'show %', lb:'Local body', lbtype:'Type', gp:'Panchayat', ward:'Ward', total:'Total', leader:'Leader',
  margin:'Margin %', nbooth:'Booths', mus:'Muslim %', rollv:'Voters (roll)', rows:'rows', sum:'Total of shown rows',
  nof20:'No 2026 booth-wise Form 20 for this constituency.', turnout:'Turnout %',
  note:'Form 20 = booth-wise result sheet of the 2026 assembly election. Local body (gram panchayat or municipal ward) as recorded for each booth. Rank and % are computed within the booth (or local body). Muslim % and roll voters come from the 2026 final roll.'},
 bn: {tab_demo:'জনবিন্যাস', tab_f20:'ফর্ম ২০ (২০২৬)', view:'দেখুন', v_booth:'সব বুথ', v_lb:'স্থানীয় সংস্থা অনুযায়ী (পঞ্চায়েত / ওয়ার্ড)',
  lbf:'স্থানীয় সংস্থা', all:'সব', party:'দল', cond:'শর্ত', c_any:'যেকোনো', c_rank:'স্থান', c_pct:'ভোট % সীমা', rank:'স্থান',
  from:'থেকে', to:'পর্যন্ত', show_pct:'% দেখান', lb:'স্থানীয় সংস্থা', lbtype:'ধরন', gp:'পঞ্চায়েত', ward:'ওয়ার্ড', total:'মোট', leader:'এগিয়ে',
  margin:'ব্যবধান %', nbooth:'বুথ', mus:'মুসলিম %', rollv:'ভোটার (তালিকা)', rows:'সারি', sum:'দেখানো সারির মোট',
  nof20:'এই কেন্দ্রের ২০২৬-এর বুথভিত্তিক ফর্ম ২০ নেই।', turnout:'ভোটদান %',
  note:'ফর্ম ২০ = ২০২৬ বিধানসভা নির্বাচনের বুথভিত্তিক ফলাফল। প্রতিটি বুথের স্থানীয় সংস্থা (গ্রাম পঞ্চায়েত বা পৌর ওয়ার্ড) ফর্ম ২০ অনুযায়ী। স্থান ও % বুথ (বা স্থানীয় সংস্থা)-এর মধ্যে হিসাব করা। মুসলিম % ও তালিকার ভোটার ২০২৬ চূড়ান্ত তালিকা থেকে।'},
};
function ft(k){ return F20T[LANG][k] || F20T.en[k] || k; }

function initF20(Dd){
  const box = document.getElementById('f20');
  const F = Dd.f20;
  if(!F){ box.innerHTML = `<p class="muted">${ft('nof20')}</p>`; return; }
  const C = F.cands.map(([code, name, g], i) => {
    const hasTag = /\([^)]*\)\s*$/.test(name);
    const lbl = (code.length <= 8 && !/\s/.test(code)) ? code : (g !== 'OTH' ? g : code);
    return {i, g, lbl, name: hasTag ? name : `${name} (${lbl})`};
  });
  const NC = C.length;
  const isWard = lb => /ward/i.test(lb || '');
  const lbName = lb => lb ? lb.replace(/\s*·\s*Ward\s*/i, ' · ' + ft('ward') + ' ') : '–';
  // booth rows
  const B = Dd.booths.filter(b => b.v26).map(b => ({p: b.p, nm: b.nm, lb: b.lb || '', v: b.v26, n: b.n, mus: b.mus}))
    .concat((F.extra || []).map(x => ({p: x.p, nm: '', lb: x.lb || '', v: x.v26, n: null, mus: null})));
  const decorate = r => {
    r.tot = r.v.reduce((a, b) => a + b, 0);
    const o = r.v.map((x, i) => i).sort((a, b) => r.v[b] - r.v[a]);
    r.rank = []; o.forEach((ci, k) => r.rank[ci] = k + 1);
    r.lead = o[0]; r.marg = r.tot ? 100 * (r.v[o[0]] - r.v[o[1] ?? o[0]]) / r.tot : 0;
    r.turn = r.n ? 100 * r.tot / r.n : null;
    return r;
  };
  B.forEach(decorate);
  // local-body rows
  const L = {};
  B.forEach(b => {
    const k = b.lb || '–';
    const x = L[k] || (L[k] = {lb: k, v: new Array(NC).fill(0), nb: 0, n: 0, mus: 0, nn: 0});
    b.v.forEach((y, i) => x.v[i] += y); x.nb++;
    if(b.n != null){ x.n += b.n; x.mus += b.mus; x.nn++; }
  });
  const LR = Object.values(L).map(x => decorate(Object.assign(x, {musp: x.n ? 100 * x.mus / x.n : null, n: x.n || null})));

  // controls
  box.innerHTML = `
   <div class="controls">
    <label>${ft('view')} <select id="fv"><option value="b">${ft('v_booth')}</option><option value="l">${ft('v_lb')}</option></select></label>
    <label id="lbfw">${ft('lbf')} <select id="flb"><option value="">${ft('all')}</option>${
      Object.keys(L).sort((a, b) => (isWard(a) - isWard(b)) || a.localeCompare(b, undefined, {numeric: true}))
        .map(k => `<option value="${esc(k)}">${esc(lbName(k))}</option>`).join('')}</select></label>
    <label>${ft('party')} <select id="fp">${C.map(c => `<option value="${c.i}">${esc(c.lbl)} – ${esc(c.name.replace(/\s*\([^)]*\)\s*$/, ''))}</option>`).join('')}</select></label>
    <label>${ft('cond')} <select id="fc"><option value="any">${ft('c_any')}</option><option value="rank">${ft('c_rank')}</option><option value="pct">${ft('c_pct')}</option></select></label>
    <label id="frw" hidden>${ft('rank')} <select id="fr">${C.map((_, k) => `<option value="${k + 1}">${D(k + 1)}</option>`).join('')}</select></label>
    <label id="fpw" hidden>${ft('c_pct')} <span class="rng"><input type="number" id="fmin" value="0" min="0" max="100" step="1"> ${ft('to')} <input type="number" id="fmax" value="100" min="0" max="100" step="1"></span></label>
    <label class="chk"><input type="checkbox" id="fpct"> ${ft('show_pct')}</label>
    <span class="muted small" id="fcnt"></span>
    <a href="#" id="fcsv" class="csvlink">${t('csv')}</a>
   </div>
   <div class="tablewrap"><table class="bt" id="ftbl"><thead></thead><tbody></tbody><tfoot></tfoot></table></div>
   <p class="note">${ft('note')}</p>`;
  const $ = id => document.getElementById(id);
  let sk = 'p', sd = 1;
  const candCols = C.map(c => ['c' + c.i, `<span title="${esc(c.name)}">${esc(c.lbl)}</span>`, c]);
  function cols(){
    const v = $('fv').value;
    const head = v === 'b'
      ? [['p', t('col_booth')], ['nm', t('col_name')], ['lb', ft('lb')]]
      : [['lb', ft('lb')], ['lbtype', ft('lbtype')], ['nb', ft('nbooth')]];
    return head.concat(candCols.map(([k, l]) => [k, l]))
      .concat([['tot', ft('total')], ['lead', ft('leader')], ['marg', ft('margin')], ['turn', ft('turnout')], ['musp', ft('mus')], ['n', ft('rollv')]]);
  }
  function value(r, k){
    if(k[0] === 'c' && /^c\d+$/.test(k)){ const i = +k.slice(1); return $('fpct').checked ? (r.tot ? 100 * r.v[i] / r.tot : 0) : r.v[i]; }
    if(k === 'lbtype') return isWard(r.lb) ? ft('ward') : ft('gp');
    if(k === 'lead') return C[r.lead].lbl;
    if(k === 'musp') return r.musp != null ? r.musp : (r.n ? 100 * r.mus / r.n : null);
    return r[k];
  }
  function rows(){
    const v = $('fv').value, lbf = $('flb').value, ci = +$('fp').value, cond = $('fc').value;
    let R = v === 'b' ? B.filter(r => !lbf || (r.lb || '–') === lbf) : LR;
    if(cond === 'rank'){ const rk = +$('fr').value; R = R.filter(r => r.rank[ci] === rk); }
    if(cond === 'pct'){ const lo = +$('fmin').value, hi = +$('fmax').value;
      R = R.filter(r => { const p = r.tot ? 100 * r.v[ci] / r.tot : 0; return p >= lo && p <= hi; }); }
    return R.slice().sort((a, b) => { const x = value(a, sk), y = value(b, sk);
      if(x == null || x === '') return 1; if(y == null || y === '') return -1;
      return typeof x === 'string' ? sd * x.localeCompare(y, undefined, {numeric: true}) : sd * (x - y); });
  }
  function cell(r, k){
    const x = value(r, k);
    if(k === 'nm' || k === 'lb') return `<td class="l nm" title="${esc(k === 'lb' ? lbName(x) : x)}">${esc(k === 'lb' ? lbName(x) : x) || '–'}</td>`;
    if(k === 'lbtype') return `<td class="l">${esc(x)}</td>`;
    if(k === 'lead') return `<td class="l">${C[r.lead].g !== 'OTH' ? pill(C[r.lead].g).replace(esc(pname(C[r.lead].g)), esc(C[r.lead].lbl)) : esc(C[r.lead].lbl)}</td>`;
    if(k === 'p') return `<td class="stick">${D(x)}</td>`;
    if(/^c\d+$/.test(k)){ const i = +k.slice(1), win = r.lead === i;
      return `<td class="${win ? 'win' : ''}">${$('fpct').checked ? fmt(x) : num(x)}</td>`; }
    if(k === 'marg' || k === 'turn' || k === 'musp') return `<td>${x == null ? '–' : fmt(x)}</td>`;
    return `<td>${x == null ? '–' : num(x)}</td>`;
  }
  function draw(){
    $('frw').hidden = $('fc').value !== 'rank';
    $('fpw').hidden = $('fc').value !== 'pct';
    $('lbfw').hidden = $('fv').value !== 'b';
    const CO = cols(), R = rows();
    if(!CO.some(c => c[0] === sk)) { sk = CO[0][0]; sd = 1; }
    $('ftbl').querySelector('thead').innerHTML = '<tr>' + CO.map(([k, l]) =>
      `<th data-k="${k}" class="${['nm','lb','lbtype','lead'].includes(k) ? 'l' : ''} ${k === 'p' ? 'stick' : ''} ${k === sk ? (sd > 0 ? 'asc' : 'desc') : ''}">${l}</th>`).join('') + '</tr>';
    $('ftbl').querySelector('tbody').innerHTML = R.map(r => '<tr>' + CO.map(([k]) => cell(r, k)).join('') + '</tr>').join('');
    // totals of shown rows
    const S = {v: new Array(NC).fill(0), n: 0, mus: 0, nb: 0};
    R.forEach(r => { r.v.forEach((y, i) => S.v[i] += y); if(r.n){ S.n += r.n; S.mus += (r.mus || 0); } S.nb += r.nb || 1; });
    decorate(S); S.musp = S.n ? 100 * S.mus / S.n : null;
    $('ftbl').querySelector('tfoot').innerHTML = '<tr>' + CO.map(([k], j) => j === 0 ? `<td class="l stick"><b>${ft('sum')}</b></td>`
      : (['nm','lb','lbtype','p'].includes(k) ? '<td></td>' : k === 'nb' ? `<td>${num(S.nb)}</td>` : cell(S, k))).join('') + '</tr>';
    $('ftbl').querySelectorAll('th').forEach(th => th.onclick = () => {
      const k = th.dataset.k; sd = sk === k ? -sd : (['p','nm','lb','lbtype','lead'].includes(k) ? 1 : -1); sk = k; draw(); });
    $('fcnt').textContent = `${D(R.length)} ${ft('rows')}`;
  }
  ['fv','flb','fp','fc','fr','fmin','fmax','fpct'].forEach(id => $(id).addEventListener(id.startsWith('fm') ? 'input' : 'change', draw));
  $('fcsv').onclick = e => { e.preventDefault();
    const CO = cols(), R = rows();
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const lines = [CO.map(c => '"' + strip(c[1]) + '"').join(',')].concat(R.map(r => CO.map(([k]) => {
      let x = value(r, k); if(k === 'lb') x = lbName(x); if(typeof x === 'number') x = Math.round(x * 100) / 100;
      return '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"'; }).join(',')));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], {type: 'text/csv'}));
    a.download = `AC${acno}_form20_2026_${$('fv').value === 'b' ? 'booths' : 'localbody'}.csv`; a.click(); };
  draw();
}
