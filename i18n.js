// Language: Bangla (default) / English.  Stored in localStorage('lang').
(function(){ const q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'bn') localStorage.setItem('lang', q); })();
const LANG = (localStorage.getItem('lang') || 'bn') === 'en' ? 'en' : 'bn';
document.documentElement.lang = LANG;
function setLang(l){ localStorage.setItem('lang', l); location.reload(); }

const BN_DIG = '০১২৩৪৫৬৭৮৯';
function D(s){ return LANG === 'bn' ? String(s).replace(/[0-9]/g, d => BN_DIG[d]) : String(s); }

const T = {
 en: {
  site_title: 'Paschim Banga · SIR Final Roll 2026', site_sub: 'Booth-wise demography and voting of 294 assembly constituencies',
  shade_by: 'Shade map by', district: 'District', all_districts: 'All districts', find_ac: 'Find AC', find_ph: 'name or number',
  select_ac: 'Select a constituency', select_help: 'Tap or click a constituency on the map to see its religion and caste breakdown here. Double-click (or use the button) to open the booth-level page.',
  wb_total: 'Paschim Banga total', voters: 'voters', voters_cap: 'Voters', booths: 'booths', district_sfx: 'district',
  religion: 'Religion (inferred)', caste: 'Caste group (inferred)', caste_all: 'Caste group (inferred, % of all voters)',
  gender: 'Gender', age: 'Age bracket', mt: 'Mother tongue (inferred)', top20: 'Top 20 surnames in the constituency',
  muslim: 'Muslim', hindu_oth: 'Hindu & others', male: 'Male', female: 'Female', third: 'Third gender',
  open_booth: 'Open Assembly Detail Page →', back_map: '← Map', no_data: 'no data', no_roll: 'No roll data.',
  margin: 'margin', ae26: 'Assembly 2026', ls24: 'Lok Sabha 2024', ae21: 'Assembly 2021',
  ae26w: 'Assembly 2026 winner', ls24l: 'Lok Sabha 2024 – segment lead', ae21w: 'Assembly 2021 winner',
  seg_lead: 'segment lead', pc_won: 'PC won by', pc: 'PC',
  map_note: 'Map: assembly constituency boundaries (2008 delimitation). Winner = largest party group by votes. 2024 was a Lok Sabha election: the AC shows which party led in that assembly segment; the parliamentary seat (PC) winner is shown alongside.',
  method_note: '<b>Method note.</b> The electoral roll has no religion, caste or language field. Religion is inferred from voter + relative names by a token classifier bootstrapped from distinctive names (statewide 27.1% Muslim; per-AC correlation with Census 2011 r = 0.99). Caste group and mother tongue are inferred from the surname using a hand-built lexicon; common cross-caste surnames (Das, Mondal, Roy, Sarkar, Biswas…) stay “Unclassified”. Treat all of these as estimates. Source roll: OCR copy of ECI PDFs; about 10% of records have some OCR error.',
  booths_h: 'Booths', filter_ph: 'Filter by booth no., name or surname', show_counts: 'show counts instead of %', csv: 'Download CSV',
  of: 'of', table_note: 'Click a column header to sort (click again to reverse). Percentages: gender among voters with a readable gender; age among voters with a valid age (18–115); religion, caste and language among all voters of the booth. Religion, caste group and mother tongue are <b>inferred from names</b>. “2026 lead” is the booth\'s leading party in the 2026 assembly Form 20, matched by booth (part) number. Booth names are in English as published.',
  col_booth: 'Booth', col_name: 'Booth name', col_voters: 'Voters', col_top: 'Top 10 surnames', col_lead: '2026 lead', col_margin: 'Lead margin %',
  analysis_h: 'How different sections voted', women: 'women', loading: 'Loading…', no_ac: 'No data for AC',
  modes: {win26:'Winner – Assembly 2026', win24:'Lead – Lok Sabha 2024 (segment)', win24pc:'Winner – Lok Sabha 2024 (PC)', win21:'Winner – Assembly 2021',
   mus:'Muslim %', 'c:BRAHMIN':'Brahmin %', 'c:GENERAL':'General (non-Brahmin) %', 'c:MAHISHYA':'Mahishya %', 'c:OBC':'OBC %', 'c:SC':'SC %', 'c:ST':'ST %', 'c:UNCL':'Unclassified %',
   'l:HINDI':'Hindi-speaking %', 'l:URDU':'Urdu-speaking %', 'l:NEPALI':'Nepali-speaking %', 'l:SANTALI':'Santali-speaking %', 'g:F':'Female %', 'a:60+':'Age 60+ %', 'a:18-29':'Age 18–29 %', n:'Voters (count)'},
  party: {TMC:'TMC', BJP:'BJP', LEFT:'Left', INC:'INC', ISF:'ISF', OTH:'Others'},
  caste_lbl: {MUSLIM:'Muslim', BRAHMIN:'Brahmin', GENERAL:'General (Kayastha etc.)', MAHISHYA:'Mahishya', OBC:'OBC', SC:'SC', ST:'ST', UNCL:'Unclassified'},
  lang_lbl: {BENGALI:'Bengali', HINDI:'Hindi', URDU:'Urdu', NEPALI:'Nepali', SANTALI:'Santali', KURUKH_SADRI:'Kurukh/Sadri'},
  src: {'Form20':'Form 20', 'Wikipedia':'Wikipedia', 'Wikipedia (segment lead only)':'Wikipedia, lead only'},
 },
 bn: {
  site_title: 'পশ্চিমবঙ্গ · এসআইআর চূড়ান্ত ভোটার তালিকা ২০২৬', site_sub: '২৯৪টি বিধানসভা কেন্দ্রের বুথভিত্তিক জনবিন্যাস ও ভোট',
  shade_by: 'মানচিত্রে রং', district: 'জেলা', all_districts: 'সব জেলা', find_ac: 'কেন্দ্র খুঁজুন', find_ph: 'নাম বা নম্বর',
  select_ac: 'একটি কেন্দ্র বেছে নিন', select_help: 'মানচিত্রে কোনও কেন্দ্রে ট্যাপ বা ক্লিক করুন — এখানে তার ধর্ম ও জাতিভিত্তিক বিন্যাস দেখা যাবে। বুথভিত্তিক পাতা খুলতে ডাবল-ক্লিক করুন বা বোতাম ব্যবহার করুন।',
  wb_total: 'পশ্চিমবঙ্গ মোট', voters: 'ভোটার', voters_cap: 'ভোটার', booths: 'বুথ', district_sfx: 'জেলা',
  religion: 'ধর্ম (অনুমিত)', caste: 'জাতিগোষ্ঠী (অনুমিত)', caste_all: 'জাতিগোষ্ঠী (অনুমিত, মোট ভোটারের %)',
  gender: 'লিঙ্গ', age: 'বয়সভিত্তিক', mt: 'মাতৃভাষা (অনুমিত)', top20: 'কেন্দ্রের সর্বাধিক প্রচলিত ২০টি পদবি',
  muslim: 'মুসলিম', hindu_oth: 'হিন্দু ও অন্যান্য', male: 'পুরুষ', female: 'মহিলা', third: 'তৃতীয় লিঙ্গ',
  open_booth: 'বিধানসভার বিস্তারিত পাতা খুলুন →', back_map: '← মানচিত্র', no_data: 'তথ্য নেই', no_roll: 'ভোটার তালিকার তথ্য নেই।',
  margin: 'ব্যবধান', ae26: 'বিধানসভা ২০২৬', ls24: 'লোকসভা ২০২৪', ae21: 'বিধানসভা ২০২১',
  ae26w: 'বিধানসভা ২০২৬ – জয়ী', ls24l: 'লোকসভা ২০২৪ – অংশে এগিয়ে', ae21w: 'বিধানসভা ২০২১ – জয়ী',
  seg_lead: 'অংশে এগিয়ে', pc_won: 'লোকসভা আসনে জয়ী', pc: 'লোকসভা',
  map_note: 'মানচিত্র: বিধানসভা কেন্দ্রের সীমানা (২০০৮ সালের সীমানা পুনর্বিন্যাস)। জয়ী = সর্বাধিক ভোট পাওয়া দল। ২০২৪ ছিল লোকসভা নির্বাচন: এখানে বিধানসভা অংশে কোন দল এগিয়ে ছিল তা দেখানো হয়েছে, পাশাপাশি লোকসভা আসনের জয়ী দলও।',
  method_note: '<b>পদ্ধতি।</b> ভোটার তালিকায় ধর্ম, জাতি বা ভাষার কোনও ঘর নেই। ভোটার ও আত্মীয়ের নাম থেকে একটি শব্দভিত্তিক মডেল দিয়ে ধর্ম অনুমান করা হয়েছে (রাজ্যে মুসলিম ২৭.১%; কেন্দ্রভিত্তিক হিসাবের সঙ্গে ২০১১ জনগণনার সহসম্পর্ক r = ০.৯৯)। পদবি থেকে জাতিগোষ্ঠী ও মাতৃভাষা অনুমান করা হয়েছে; একাধিক জাতিতে প্রচলিত পদবি (দাস, মণ্ডল, রায়, সরকার, বিশ্বাস…) “অশ্রেণীভুক্ত” রাখা হয়েছে। সব সংখ্যাই আনুমানিক। উৎস: নির্বাচন কমিশনের PDF-এর OCR প্রতিলিপি; প্রায় ১০% রেকর্ডে কিছু OCR ত্রুটি আছে।',
  booths_h: 'বুথ', filter_ph: 'বুথ নম্বর, নাম বা পদবি দিয়ে খুঁজুন', show_counts: '% এর বদলে সংখ্যা দেখান', csv: 'CSV ডাউনলোড',
  of: 'এর মধ্যে', table_note: 'সাজাতে কলামের শিরোনামে ক্লিক করুন (আবার ক্লিক করলে উল্টো ক্রম)। শতাংশ: লিঙ্গ — যাদের লিঙ্গ পড়া গেছে; বয়স — যাদের বৈধ বয়স (১৮–১১৫) আছে; ধর্ম, জাতি ও ভাষা — বুথের সব ভোটারের মধ্যে। ধর্ম, জাতিগোষ্ঠী ও মাতৃভাষা <b>নাম থেকে অনুমিত</b>। “২০২৬ এগিয়ে” = ২০২৬ বিধানসভার ফর্ম ২০ অনুযায়ী বুথে এগিয়ে থাকা দল (বুথ নম্বর মিলিয়ে)। বুথের নাম প্রকাশিত ইংরেজি রূপে।',
  col_booth: 'বুথ', col_name: 'বুথের নাম', col_voters: 'ভোটার', col_top: 'শীর্ষ ১০ পদবি', col_lead: '২০২৬ এগিয়ে', col_margin: 'ব্যবধান %',
  analysis_h: 'বিভিন্ন অংশ কীভাবে ভোট দিয়েছে', women: 'মহিলা', loading: 'লোড হচ্ছে…', no_ac: 'তথ্য নেই — কেন্দ্র',
  modes: {win26:'জয়ী – বিধানসভা ২০২৬', win24:'এগিয়ে – লোকসভা ২০২৪ (অংশ)', win24pc:'জয়ী – লোকসভা ২০২৪ (আসন)', win21:'জয়ী – বিধানসভা ২০২১',
   mus:'মুসলিম %', 'c:BRAHMIN':'ব্রাহ্মণ %', 'c:GENERAL':'সাধারণ (অ-ব্রাহ্মণ) %', 'c:MAHISHYA':'মাহিষ্য %', 'c:OBC':'ওবিসি %', 'c:SC':'তফসিলি জাতি %', 'c:ST':'তফসিলি উপজাতি %', 'c:UNCL':'অশ্রেণীভুক্ত %',
   'l:HINDI':'হিন্দিভাষী %', 'l:URDU':'উর্দুভাষী %', 'l:NEPALI':'নেপালিভাষী %', 'l:SANTALI':'সাঁওতালিভাষী %', 'g:F':'মহিলা %', 'a:60+':'৬০+ বয়স %', 'a:18-29':'১৮–২৯ বয়স %', n:'ভোটার (সংখ্যা)'},
  party: {TMC:'তৃণমূল', BJP:'বিজেপি', LEFT:'বাম', INC:'কংগ্রেস', ISF:'আইএসএফ', OTH:'অন্যান্য'},
  caste_lbl: {MUSLIM:'মুসলিম', BRAHMIN:'ব্রাহ্মণ', GENERAL:'সাধারণ (কায়স্থ প্রভৃতি)', MAHISHYA:'মাহিষ্য', OBC:'ওবিসি', SC:'তফসিলি জাতি', ST:'তফসিলি উপজাতি', UNCL:'অশ্রেণীভুক্ত'},
  lang_lbl: {BENGALI:'বাংলা', HINDI:'হিন্দি', URDU:'উর্দু', NEPALI:'নেপালি', SANTALI:'সাঁওতালি', KURUKH_SADRI:'কুড়ুখ/সাদরি'},
  src: {'Form20':'ফর্ম ২০', 'Wikipedia':'উইকিপিডিয়া', 'Wikipedia (segment lead only)':'উইকিপিডিয়া, শুধু এগিয়ে থাকা দল'},
 }
};
function t(k){ return (T[LANG][k] !== undefined) ? T[LANG][k] : (T.en[k] !== undefined ? T.en[k] : k); }
function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(e => e.innerHTML = t(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = t(e.dataset.i18nPh));
  const sw = document.getElementById('langsw');
  if (sw) sw.innerHTML = LANG === 'bn' ? '<a href="#" onclick="setLang(\'en\');return false">English</a>'
                                       : '<a href="#" onclick="setLang(\'bn\');return false">বাংলা</a>';
}

// ------------------------------------------------------------------ analysis paragraph
function analysisHTML(D_, m){
  const P = t('party'), bn = LANG === 'bn';
  const f1 = x => D((Math.round(x * 10) / 10).toFixed(1));
  const f0 = x => D(Math.round(x));
  const acn = bn ? (m.name_bn || m.name).replace(/\s*\(.*\)\s*/, '') : m.name;
  const out = [];
  // --- P1 results & trend
  const sh = y => { const w = m.el[y]; if (!w || !w.v || !w.tot) return null;
    const s = {}; for (const k of ['TMC','BJP','LEFT','INC','ISF','OTH']) s[k] = 100 * (w.v[k] || 0) / w.tot; return s; };
  const s26 = sh('2026'), s24 = sh('2024'), s21 = sh('2021');
  const w26 = m.el['2026'], w24 = m.el['2024'], w21 = m.el['2021'];
  let p1 = [];
  if (w26 && s26) {
    const ord = Object.keys(s26).sort((a, b) => s26[b] - s26[a]);
    p1.push(bn ? `২০২৬ সালে ${acn} কেন্দ্রে ${P[ord[0]]} ${f1(s26[ord[0]])}% ভোট পেয়ে জয়ী হয়েছে, ${P[ord[1]]}-এর (${f1(s26[ord[1]])}%) চেয়ে ${f1(s26[ord[0]] - s26[ord[1]])} শতাংশ-বিন্দু এগিয়ে।`
               : `In 2026, ${P[ord[0]]} won ${acn} with ${f1(s26[ord[0]])}% of the vote, ${f1(s26[ord[0]] - s26[ord[1]])} points ahead of ${P[ord[1]]} (${f1(s26[ord[1]])}%).`);
  }
  if (w24) {
    const pcs = w24.pc ? (bn ? ` ${w24.pc.name_bn || w24.pc.name} লোকসভা আসনে জয়ী হয় ${P[w24.pc.w] || w24.pc.w}।` : ` The ${w24.pc.name} PC was won by ${P[w24.pc.w] || w24.pc.w}.`) : '';
    p1.push(bn ? `২০২৪ লোকসভা নির্বাচনে এই বিধানসভা অংশে ${P[w24.w] || w24.w} এগিয়ে ছিল${s24 ? ` (${f1(s24[w24.w])}%)` : ''}।${pcs}`
               : `In the 2024 Lok Sabha election ${P[w24.w] || w24.w} led in this assembly segment${s24 ? ` (${f1(s24[w24.w])}%)` : ''}.${pcs}`);
  }
  if (w21 && s21) p1.push(bn ? `২০২১ সালে ${P[w21.w]} ${f1(s21[w21.w])}% ভোট পেয়ে জিতেছিল।` : `In 2021, ${P[w21.w]} won with ${f1(s21[w21.w])}%.`);
  if (s26 && s21) {
    const main = Object.keys(s26).sort((a, b) => s26[b] - s26[a]).slice(0, 2);
    const tr = main.map(p => bn ? `${P[p]} ${f1(s21[p])}% (২০২১)${s24 ? ` → ${f1(s24[p])}% (২০২৪)` : ''} → ${f1(s26[p])}% (২০২৬)`
                                : `${P[p]} ${f1(s21[p])}% (2021)${s24 ? ` → ${f1(s24[p])}% (2024)` : ''} → ${f1(s26[p])}% (2026)`);
    p1.push(bn ? `ভোটের হারের পরিবর্তন: ${tr.join('; ')}।` : `Vote-share trend: ${tr.join('; ')}.`);
  }
  out.push(p1.join(' '));

  const F = D_.facts;
  if (!F) {
    out.push(bn ? 'এই কেন্দ্রের ২০২৬-এর বুথভিত্তিক ফলাফল পাওয়া যায়নি, তাই ভোটকে বুথের জনবিন্যাসের সঙ্গে মেলানো সম্ভব হয়নি।'
                : 'Booth-wise 2026 results are not available for this constituency, so the vote could not be linked to booth demography.');
    return out.map(p => `<p>${p}</p>`).join('');
  }
  const top = s => Object.keys(s).sort((a, b) => s[b] - s[a]);
  const GL = bn ? {'c:SC':'তফসিলি জাতি', 'c:ST':'তফসিলি উপজাতি', 'c:BRAHMIN':'ব্রাহ্মণ', 'c:GENERAL':'সাধারণ (কায়স্থ প্রভৃতি)', 'c:MAHISHYA':'মাহিষ্য', 'c:OBC':'ওবিসি',
                  'l:HINDI':'হিন্দিভাষী', 'l:URDU':'উর্দুভাষী', 'l:NEPALI':'নেপালিভাষী', 'l:SANTALI':'সাঁওতালিভাষী', 'l:KURUKH_SADRI':'কুড়ুখ/সাদরিভাষী',
                  'a:18-29':'তরুণ (১৮–২৯ বছর)', 'a:60+':'৬০ বছরের বেশি বয়সী', 'g:F':'মহিলা'}
                : {'c:SC':'SC', 'c:ST':'ST', 'c:BRAHMIN':'Brahmin', 'c:GENERAL':'General-caste (Kayastha etc.)', 'c:MAHISHYA':'Mahishya', 'c:OBC':'OBC',
                  'l:HINDI':'Hindi-speaking', 'l:URDU':'Urdu-speaking', 'l:NEPALI':'Nepali-speaking', 'l:SANTALI':'Santali-speaking', 'l:KURUKH_SADRI':'Kurukh/Sadri-speaking',
                  'a:18-29':'young (18–29)', 'a:60+':'60-plus', 'g:F':'women'};
  // --- P2 religion
  const R = F.dims.find(d => d.k === 'mus');
  if (R) {
    const hi = R.hi, lo = R.lo, th = top(hi.s), tl = top(lo.s);
    const strong = Math.max(...Object.values(R.r).map(Math.abs)) >= 0.7;
    let p = [];
    p.push(bn ? (strong ? 'ভোটে ধর্মীয় বিভাজন স্পষ্ট।' : 'ধর্ম ভোটে কিছুটা প্রভাব ফেলেছে।') : (strong ? 'The vote split sharply along religious lines.' : 'Religion made some difference to the vote.'));
    const hiTxt = R.quart ? (bn ? `সবচেয়ে বেশি মুসলিম ভোটারযুক্ত ${D(hi.n)}টি বুথে (গড়ে ${f0(hi.avg)}% মুসলিম)` : `In the ${hi.n} booths with the most Muslim voters (avg ${f0(hi.avg)}%)`)
                          : (bn ? `যে ${D(hi.n)}টি বুথে মুসলিম ভোটার অন্তত ৬০% (গড়ে ${f0(hi.avg)}%)` : `In the ${hi.n} booths where Muslims are at least 60% of voters (avg ${f0(hi.avg)}%)`);
    const loTxt = R.quart ? (bn ? `সবচেয়ে কম মুসলিম ভোটারযুক্ত ${D(lo.n)}টি বুথে (গড়ে ${f0(lo.avg)}%)` : `in the ${lo.n} booths with the fewest (avg ${f0(lo.avg)}%)`)
                          : (bn ? `যে ${D(lo.n)}টি বুথে মুসলিম ভোটার ২০% বা তার কম` : `in the ${lo.n} booths where Muslims are 20% or less`);
    p.push(bn ? `${hiTxt} ${P[th[0]]} পেয়েছে ${f1(hi.s[th[0]])}% এবং ${P[th[1]]} ${f1(hi.s[th[1]])}%; আর ${loTxt} ${P[tl[0]]} পেয়েছে ${f1(lo.s[tl[0]])}% ও ${P[tl[1]]} ${f1(lo.s[tl[1]])}%।`
              : `${hiTxt}, ${P[th[0]]} got ${f1(hi.s[th[0]])}% and ${P[th[1]]} ${f1(hi.s[th[1]])}%; ${loTxt}, ${P[tl[0]]} got ${f1(lo.s[tl[0]])}% and ${P[tl[1]]} ${f1(lo.s[tl[1]])}%.`);
    if (R.est) {
      const em = Object.keys(R.est).sort((a, b) => R.est[b][0] - R.est[a][0])[0];
      const eo = Object.keys(R.est).sort((a, b) => R.est[b][1] - R.est[a][1])[0];
      p.push(bn ? `বুথভিত্তিক (ইকোলজিক্যাল রিগ্রেশন) হিসাবে আনুমানিক ${f0(R.est[em][0])}% মুসলিম ভোটার ${P[em]}-কে এবং অন্যান্য ভোটারদের প্রায় ${f0(R.est[eo][1])}% ${P[eo]}-কে ভোট দিয়েছেন।`
                : `A booth-level (ecological regression) estimate suggests roughly ${f0(R.est[em][0])}% of Muslim voters backed ${P[em]}, while about ${f0(R.est[eo][1])}% of other voters backed ${P[eo]}.`);
    }
    if (Math.abs(hi.t - lo.t) >= 3)
      p.push(bn ? `ভোটদানের হার মুসলিম-প্রধান বুথে ${f1(hi.t)}%, কম-মুসলিম বুথে ${f1(lo.t)}% (২০২৬ তালিকার ভোটারের তুলনায়)।`
                : `Turnout was ${f1(hi.t)}% in the Muslim-majority booths against ${f1(lo.t)}% in the low-Muslim booths (relative to the 2026 roll).`);
    if (hi.s24 && lo.s24) {
      const a = th[0], b = tl[0];
      p.push(bn ? `একই বুথগুলিতে ২০২৪-এর তুলনায়: মুসলিম-প্রধান বুথে ${P[a]}-এর ভোট ${f1(hi.s24[a])}% থেকে ${f1(hi.s[a])}% হয়েছে; কম-মুসলিম বুথে ${P[b]}-এর ভোট ${f1(lo.s24[b])}% থেকে ${f1(lo.s[b])}% হয়েছে।`
                : `Compared with 2024 in the same booths, ${P[a]}'s share in the Muslim-majority booths moved from ${f1(hi.s24[a])}% to ${f1(hi.s[a])}%, and ${P[b]}'s share in the low-Muslim booths from ${f1(lo.s24[b])}% to ${f1(lo.s[b])}%.`);
    }
    out.push(p.join(' '));
  }
  const cp = consText(F.cons); if (cp) out.push(cp);
  // --- P3 caste / language, P4 age / sex
  const intro = F.sub ? (bn ? 'ধর্মের প্রভাব আলাদা করতে, যে বুথগুলিতে মুসলিম ভোটার ৩০%-এর কম শুধু সেগুলি তুলনা করলে: ' : 'Looking only at booths where Muslims are under 30% of voters (to separate out religion): ')
                      : '';
  const item = d => {
    const p = d.best, h = d.hi, l = d.lo;
    const ch = (h.s24 && l.s24) ? (bn ? ` (২০২৪-এ যথাক্রমে ${f1(h.s24[p])}% ও ${f1(l.s24[p])}%)` : ` (2024: ${f1(h.s24[p])}% vs ${f1(l.s24[p])}%)`) : '';
    return bn ? `${GL[d.k]} ভোটার সবচেয়ে বেশি এমন এক-চতুর্থাংশ বুথে (গড়ে ${f0(h.avg)}%) ${P[p]} পেয়েছে ${f1(h.s[p])}%, আর সবচেয়ে কম এমন বুথে (গড়ে ${f0(l.avg)}%) ${f1(l.s[p])}%${ch}`
              : `the quarter of booths with the most ${GL[d.k]} voters (avg ${f0(h.avg)}%) gave ${P[p]} ${f1(h.s[p])}%, against ${f1(l.s[p])}% in the quarter with the fewest (avg ${f0(l.avg)}%)${ch}`;
  };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const soc = F.dims.filter(d => d.k[0] === 'c' || d.k[0] === 'l');
  if (F.nbase) {
    if (soc.length) out.push(intro + (bn ? soc.map(item).join('; ') + '।' : (intro ? '' : '') + soc.map((d, i) => (i || intro) ? item(d) : cap(item(d))).join('; ') + '.'));
    else out.push(bn ? 'জাতি বা মাতৃভাষার গঠনের সঙ্গে বুথের ভোটের কোনও জোরালো সম্পর্ক দেখা যায়নি।' : 'The caste and mother-tongue mix of booths showed no strong link with the vote.');
    const as = F.dims.filter(d => d.k[0] === 'a' || d.k[0] === 'g');
    if (as.length) out.push((bn ? 'বয়স ও লিঙ্গ: ' : 'Age and sex: ') + (bn ? as.map(item).join('; ') + '।' : as.map(item).join('; ') + '.'));
    else out.push(bn ? 'বুথের বয়স বা লিঙ্গ গঠনের সঙ্গে ভোটের স্পষ্ট সম্পর্ক পাওয়া যায়নি।' : 'The age and gender profile of booths showed no clear link with the vote.');
  } else if (F.sub) {
    out.push(bn ? 'এই কেন্দ্রে মুসলিম-সংখ্যালঘু বুথ খুব কম, তাই জাতি, ভাষা, বয়স বা লিঙ্গের প্রভাব আলাদা করে মাপা যায়নি।'
                : 'Too few booths here have a Muslim minority to measure caste, language, age or sex effects separately from religion.');
  }
  out.push(`<span class="muted small">${bn ? `দ্রষ্টব্য: ${D(F.nb)}টি বুথের ফলাফল ও জনবিন্যাস মিলিয়ে বুথ-স্তরের প্রবণতা — এটি ব্যক্তির ভোট নয়; ধর্ম, জাতি ও ভাষা নাম থেকে অনুমিত।${F.al24 ? '' : ' এই কেন্দ্রে ২০২৪-এর বুথ নম্বর বদলে যাওয়ায় বুথভিত্তিক তুলনা কেবল ২০২৬-এর।'}`
      : `Note: booth-level patterns across ${F.nb} booths, matching results to demography — they describe booths, not individual voters; religion, caste and language are inferred from names.${F.al24 ? '' : ' Booth numbers changed since 2024 here, so the booth-level comparison is for 2026 only.'}`}</span>`);
  return out.map(p => `<p>${p}</p>`).join('');
}

// ------------------------------------------------------------------ consolidation (per AC)
const BIN_ORD = k => parseFloat(k.split('-')[0]);
function consText(c){
  if (!c) return '';
  const bn = LANG === 'bn', P = t('party'), f1 = x => D((Math.round(x*10)/10).toFixed(1));
  const rng = k => { const [a, b] = k.split('-'); return D(a) + '–' + D(b); };
  const parts = [];
  const hb = c.h_bins || {}, hk = Object.keys(hb).sort((a,b)=>BIN_ORD(a)-BIN_ORD(b));
  if (hk.length >= 2 && BIN_ORD(hk[0]) === 0) {
    const lo = hk[0], hi = hk.filter(k => BIN_ORD(k) >= 15).pop();
    if (hi) {
      const a = hb[lo][0], b = hb[hi][0], d = b - a;
      if (Math.abs(d) >= 4)
        parts.push(bn ? `হিন্দু ভোটের একত্রীকরণ: মুসলিম ৫%-এর কম এমন বুথে অ-মুসলিম ভোটারদের আনুমানিক ${f1(a)}% বিজেপিকে ভোট দিয়েছেন, আর মুসলিম ${rng(hi)}% এমন মিশ্র বুথে ${f1(b)}% — অর্থাৎ মুসলিম উপস্থিতি বেশি হলে অ-মুসলিম ভোট বিজেপির দিকে ${d > 0 ? 'বেশি' : 'কম'} একত্রিত হয়েছে।`
                     : `Hindu consolidation: in booths under 5% Muslim an estimated ${f1(a)}% of non-Muslim voters backed BJP, against ${f1(b)}% in mixed booths that are ${rng(hi)}% Muslim — non-Muslim votes were ${d > 0 ? 'more' : 'less'} consolidated behind BJP where Muslims are more numerous.`);
      else
        parts.push(bn ? `মুসলিম উপস্থিতির সঙ্গে অ-মুসলিম ভোটারদের বিজেপি-সমর্থনের (আনুমানিক ${f1(a)}% বনাম ${f1(b)}%) উল্লেখযোগ্য পার্থক্য নেই।`
                       : `Non-Muslim support for BJP hardly changes with the Muslim share of the booth (est. ${f1(a)}% vs ${f1(b)}%).`);
    }
  }
  const mb = c.m_bins || {};
  if (mb['30-50'] && mb['85-100']) {
    const a = mb['30-50'][0], b = mb['85-100'][0], X = P[c.X] || c.X;
    parts.push(bn ? `মুসলিম ভোটের একত্রীকরণ: মিশ্র বুথে (৩০–৫০% মুসলিম) মুসলিম ভোটারদের আনুমানিক ${f1(a)}% ${X}-কে ভোট দিয়েছেন, ৮৫%-এর বেশি মুসলিম বুথে ${f1(b)}%।`
                   : `Muslim consolidation: an estimated ${f1(a)}% of Muslim voters backed ${X} in mixed booths (30–50% Muslim) and ${f1(b)}% in booths over 85% Muslim.`);
  }
  if (!parts.length) return '';
  return parts.join(' ') + ` <span class="muted small">${bn ? '(অনুমান: বুথের ফল থেকে প্রায়-সম্পূর্ণ মুসলিম বা অ-মুসলিম বুথের ভোটধারা বাদ দিয়ে হিসাব)' : '(estimate: derived by netting out the voting pattern of near-all-Muslim or near-all-non-Muslim booths)'}</span>`;
}

// ------------------------------------------------------------------ statewide patterns card
function patternsHTML(S){
  const bn = LANG === 'bn', f1 = x => D((Math.round(x*10)/10).toFixed(1));
  const lab = k => { const [a, b] = k.split('-'); return (b === '100' ? (bn ? `${D(a)}%+` : `${a}%+`) : `${D(a)}–${D(b)}%`); };
  const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + D(Math.abs(x).toFixed(1));
  const hb = Object.entries(S.h_bins).map(([k, v]) => [lab(k), v[0], `${v[1]} booths, ${v[2]} ACs`]);
  const ah = Object.entries(S.ac_h).map(([k, v]) => [lab(k), v[0], `${v[1]} ACs`]);
  const am = Object.entries(S.ac_m).map(([k, v]) => [lab(k), v[0], `${v[1]} ACs`]);
  const mb = Object.entries(S.m_bins).map(([k, v]) => [lab(k), v[0], `${v[1]} booths`]);
  const sw = Object.entries(S.swing).map(([k, v]) => `<tr><td class="l">${lab(k)}</td><td>${sgn(v[0])}</td><td>${sgn(v[1])}</td><td>${D(v[2])}</td></tr>`).join('');
  const h0 = S.h_bins['0-5'][0], h3 = S.h_bins['30-50'][0], a0 = S.ac_h['0-10'][0], a5 = S.ac_h['50-100'][0];
  const m0 = S.ac_m['10-20'][0], m5 = S.ac_m['50-100'][0];
  const s0 = S.swing['0-10'][0], s5 = S.swing['50-100'][0];
  const [pos, nAC] = S.h_slope_pos;
  const txt = bn
   ? `<p><b>হিন্দু ভোটের একত্রীকরণ মুসলিম উপস্থিতির সঙ্গে বাড়ে।</b> একই কেন্দ্রের মধ্যে, যে বুথে মুসলিম ৫%-এর কম সেখানে অ-মুসলিম ভোটারদের আনুমানিক ${f1(h0)}% বিজেপিকে ভোট দিয়েছেন; ৩০–৫০% মুসলিম বুথে ${f1(h3)}%। ${D(nAC)}টির মধ্যে ${D(pos)}টি কেন্দ্রে এই প্রবণতা একই দিকে। কেন্দ্র-স্তরেও: যে কেন্দ্রে মুসলিম ১০%-এর কম সেখানে অ-মুসলিমদের বিজেপি-সমর্থন গড়ে ${f1(a0)}%, মুসলিম-প্রধান কেন্দ্রে ${f1(a5)}% (r = ${D(S.ac_h_r)})।</p>
      <p><b>উল্টো দিক:</b> মুসলিম ভোট সবচেয়ে বেশি একত্রিত (প্রধানত তৃণমূলের দিকে) যেখানে মুসলিমরা সংখ্যালঘু — ১০–২০% মুসলিম কেন্দ্রে আনুমানিক ${f1(m0)}%; মুসলিম-প্রধান কেন্দ্রে তা নেমে ${f1(m5)}%, কারণ সেখানে ভোট কংগ্রেস, বাম, আইএসএফ ও অন্যান্যদের মধ্যে ভাগ হয়েছে।</p>
      <p><b>২০২১ থেকে ২০২৬-এর পরিবর্তন</b> কিন্তু মুসলিম-প্রধান কেন্দ্রে বেশি নয়: মুসলিম ১০%-এর কম কেন্দ্রে বিজেপির ভোট বেড়েছে ${sgn(s0)} শতাংশ-বিন্দু, মুসলিম-প্রধান কেন্দ্রে মাত্র ${sgn(s5)}।</p>`
   : `<p><b>Hindu consolidation rises with Muslim presence.</b> Within the same constituency, an estimated ${f1(h0)}% of non-Muslim voters backed BJP in booths under 5% Muslim, against ${f1(h3)}% in booths that are 30–50% Muslim; the slope points the same way in ${pos} of ${nAC} constituencies. Across constituencies too: non-Muslim BJP support averages ${f1(a0)}% where Muslims are under 10%, and ${f1(a5)}% in Muslim-majority seats (r = ${S.ac_h_r}).</p>
      <p><b>The reverse:</b> Muslim votes are most consolidated (mainly behind TMC) where Muslims are a minority — about ${f1(m0)}% in seats 10–20% Muslim — and fall to ${f1(m5)}% in Muslim-majority seats, where the vote splits between INC, Left, ISF and others.</p>
      <p><b>The 2021→2026 swing</b> was not concentrated in Muslim-heavy seats: BJP gained ${sgn(s0)} points in seats under 10% Muslim but only ${sgn(s5)} in Muslim-majority seats.</p>`;
  return `<h3>${bn ? 'লুকোনো প্রবণতা: ধর্ম ও ভোটের একত্রীকরণ (২০২৬)' : 'Hidden patterns: religion and vote consolidation (2026)'}</h3>${txt}
   <div class="charts" style="margin-top:10px">
    <div class="card"><h3>${bn ? 'অ-মুসলিমদের বিজেপি-সমর্থন — বুথের মুসলিম % অনুযায়ী' : 'Non-Muslim BJP support by booth Muslim %'}</h3>${hbarsAbs(hb)}</div>
    <div class="card"><h3>${bn ? 'অ-মুসলিমদের বিজেপি-সমর্থন — কেন্দ্রের মুসলিম % অনুযায়ী' : 'Non-Muslim BJP support by constituency Muslim %'}</h3>${hbarsAbs(ah)}</div>
    <div class="card"><h3>${bn ? 'মুসলিমদের প্রধান বিজেপি-বিরোধী দলকে সমর্থন — কেন্দ্রের মুসলিম % অনুযায়ী' : 'Muslim support for main anti-BJP party by constituency Muslim %'}</h3>${hbarsAbs(am)}</div>
    <div class="card"><h3>${bn ? 'ভোটের হারে পরিবর্তন ২০২১→২০২৬ (শতাংশ-বিন্দু)' : 'Vote-share change 2021→2026 (points)'}</h3>
     <table class="bt mini"><thead><tr><th class="l">${bn ? 'কেন্দ্রে মুসলিম' : 'Seat Muslim %'}</th><th>${pname('BJP')}</th><th>${pname('TMC')}</th><th>${bn ? 'কেন্দ্র' : 'Seats'}</th></tr></thead><tbody>${sw}</tbody></table></div>
   </div>
   <p class="note">${bn ? 'পদ্ধতি: বুথের ফল থেকে প্রায়-সম্পূর্ণ মুসলিম বুথের (≥৮৫%) বিজেপি-ভোট বাদ দিয়ে অ-মুসলিমদের সমর্থন, এবং প্রায়-সম্পূর্ণ অ-মুসলিম বুথের (≤৫%) ভোটধারা বাদ দিয়ে মুসলিমদের সমর্থন অনুমান করা হয়েছে (ইকোলজিক্যাল অনুমান)। এটি সম্পর্ক দেখায়, কারণ প্রমাণ করে না; নাম থেকে ধর্ম অনুমানের ভুল মিশ্র বুথে ফলাফলে কিছুটা প্রভাব ফেলতে পারে।'
     : 'Method: non-Muslim support is estimated by netting out the BJP vote of near-all-Muslim booths (≥85%) in the same constituency; Muslim support by netting out the pattern of near-all-non-Muslim booths (≤5%). This is ecological inference: it shows association, not cause, and errors in name-based religion inference can bias mixed booths somewhat.'}</p>`;
}

// ------------------------------------------------------------------ plain-language summary ("In short")
function fracWord(p){
  const bn = LANG === 'bn';
  const W = [[5, 'very few', 'খুব কম'], [13, 'about one in ten', 'প্রায় দশজনে একজন'], [22, 'about one in five', 'প্রায় পাঁচজনে একজন'],
    [29, 'about a quarter', 'প্রায় এক-চতুর্থাংশ'], [37, 'about a third', 'প্রায় এক-তৃতীয়াংশ'], [45, 'about two in five', 'প্রায় পাঁচজনে দুজন'],
    [55, 'about half', 'প্রায় অর্ধেক'], [63, 'about three in five', 'প্রায় পাঁচজনে তিনজন'], [71, 'about two-thirds', 'প্রায় দুই-তৃতীয়াংশ'],
    [78, 'about three-quarters', 'প্রায় তিন-চতুর্থাংশ'], [86, 'about four in five', 'প্রায় পাঁচজনে চারজন'], [94, 'about nine in ten', 'প্রায় দশজনে নয়জন'],
    [101, 'almost all', 'প্রায় সবাই']];
  const w = W.find(x => p < x[0]); return bn ? w[2] : w[1];
}
function sizeWord(d){   // size of a change in points
  const a = Math.abs(d), bn = LANG === 'bn';
  if (a >= 15) return bn ? 'অনেকটা' : 'sharply';
  if (a >= 7) return bn ? 'স্পষ্টভাবে' : 'clearly';
  return bn ? 'কিছুটা' : 'somewhat';
}
function plainHTML(Dd, m){
  const bn = LANG === 'bn', P = t('party'), pl = Dd.plain;
  // name the main 'Others' party from the 2026 Form 20 (e.g. BGPM in the hills)
  let othName = null;
  if (Dd.f20) {
    const tot = {}; (Dd.booths || []).forEach(b => (b.v26 || []).forEach((v, i) => tot[i] = (tot[i] || 0) + v));
    const oth = Dd.f20.cands.map((c, i) => [c, tot[i] || 0]).filter(([c]) => c[2] === 'OTH').sort((a, b) => b[1] - a[1]);
    if (oth.length && oth[0][0][0].length <= 8 && !/\s/.test(oth[0][0][0])) othName = oth[0][0][0];
  }
  const pn = p => p === 'OTH' && othName ? othName : (P[p] || p);
  const cap = x => x.replace(/^./, c => c.toUpperCase());
  const ofWho = (f, who) => bn ? `${who} ${f}` : (/^almost all|^very few| in (ten|five)$/.test(f) ? `${cap(f)} ${who}` : `${cap(f)} of ${who}`);
  const adj = d => { const a = Math.abs(d); return a >= 15 ? 'sharp' : a >= 7 ? 'clear' : 'modest'; };
  const li = [];
  // result
  const w26 = m.el['2026'], w21 = m.el['2021'], w24 = m.el['2024'];
  if (w26 && w21) {
    if (w26.w === w21.w) li.push(bn ? `${pn(w26.w)} ২০২১-এর পর ২০২৬-এও আসনটি ধরে রেখেছে।` : `${pn(w26.w)} held the seat in 2026, as in 2021.`);
    else if (w21.w === 'OTH') li.push(bn ? `২০২৬-এ ${pn(w26.w)} আসনটি একটি ছোট দল/নির্দলের কাছ থেকে ছিনিয়ে নিয়েছে।` : `In 2026 ${pn(w26.w)} took the seat from a smaller party or independent.`);
    else li.push(bn ? `২০২৬-এ ${pn(w26.w)} আসনটি ${pn(w21.w)}-এর কাছ থেকে ছিনিয়ে নিয়েছে।` : `In 2026 ${pn(w26.w)} took the seat from ${pn(w21.w)}.`);
    if (w24 && w24.w !== w26.w && w24.w !== w21.w) {}
    else if (w24 && w24.w === w26.w && w26.w !== w21.w)
      li[li.length - 1] += bn ? ` ২০২৪-এর লোকসভাতেই এখানে ${pn(w24.w)} এগিয়ে গিয়েছিল।` : ` The shift was already visible in 2024, when ${pn(w24.w)} led here in the Lok Sabha vote.`;
  }
  if (!pl) return `<ul class="plain">${li.map(x => `<li>${x}</li>`).join('')}</ul>`;
  // Hindu / non-Muslim voters and BJP
  const h = pl.hindu;
  if (h && h['2026'] != null) {
    const who = pl.m < 5 ? (bn ? 'ভোটারদের' : 'voters') : (bn ? 'হিন্দু ও অন্যান্য অ-মুসলিম ভোটারদের' : 'Hindu and other non-Muslim voters');
    let s = ofWho(fracWord(h['2026']), who) + (bn ? ' ২০২৬-এ বিজেপিকে ভোট দিয়েছেন' : ' backed BJP in 2026');
    const a = h['2021'], b = h['2024'], c = h['2026'];
    if (a != null && Math.abs(c - a) >= 3) {
      const up = c > a;
      let shape = '';
      if (b != null) {
        const s1 = b - a, s2 = c - b;
        if (Math.abs(s1) >= 3 && Math.abs(s2) >= 3 && Math.sign(s1) === Math.sign(s2)) shape = bn ? (up ? ' — প্রতিটি নির্বাচনে ধারাবাহিকভাবে বেড়েছে' : ' — প্রতিটি নির্বাচনে কমেছে') : (up ? ', rising at each election' : ', falling at each election');
        else if (Math.abs(s1) < 3) shape = bn ? ' — পরিবর্তনটা মূলত ২০২৪-এর পরে' : ', with the change coming mostly after 2024';
        else if (Math.abs(s2) < 3) shape = bn ? ' — পরিবর্তনটা ২০২৪-এর মধ্যেই ঘটেছিল' : ', a change that had already happened by 2024';
      }
      s += bn ? `; ২০২১-এ যা ছিল ${fracWord(a)} — অর্থাৎ ${sizeWord(c - a)} ${up ? 'বেড়েছে' : 'কমেছে'}${shape}।`
              : `, ${up ? 'up' : 'down'} from ${fracWord(a)} in 2021 — a ${adj(c - a)} ${up ? 'rise' : 'fall'}${shape}.`;
    } else s += bn ? '।' : '.';
    li.push(s);
  }
  // Muslim voters
  const mu = pl.muslim;
  if (mu && mu.v['2026'] != null) {
    const X = pn(mu.X), c = mu.v['2026'], b = mu.v['2024'];
    let s = ofWho(fracWord(c), bn ? 'মুসলিম ভোটারদের' : 'Muslim voters') + (bn ? ` ${X}-কে ভোট দিয়েছেন` : ` backed ${X}`);
    if (c >= 75) s += bn ? ' — তাঁরা মূলত একজোট' : ' — a largely united vote';
    else if (c < 55) s += bn ? ' — ভোট বিভিন্ন দলে ভাগ হয়েছে' : ' — the vote was split between parties';
    if (b != null && Math.abs(c - b) >= 3)
      s += bn ? `; ২০২৪-এর তুলনায় ${X}-এর প্রতি সমর্থন ${sizeWord(c - b)} ${c > b ? 'বেড়েছে' : 'কমেছে'}` : `; support for ${X} ${c > b ? 'rose' : 'fell'} ${sizeWord(c - b)} since 2024`;
    li.push(s + (bn ? '।' : '.'));
  }
  // classes
  const GN = bn ? {'c:SC':'তফসিলি জাতি-প্রধান', 'c:ST':'আদিবাসী (তফসিলি উপজাতি)-প্রধান', 'c:BRAHMIN':'ব্রাহ্মণ-প্রধান', 'c:GENERAL':'সাধারণ বর্ণ (কায়স্থ প্রভৃতি)-প্রধান', 'c:MAHISHYA':'মাহিষ্য-প্রধান', 'c:OBC':'ওবিসি-প্রধান',
                  'l:HINDI':'হিন্দিভাষী-প্রধান', 'l:URDU':'উর্দুভাষী-প্রধান', 'l:NEPALI':'নেপালিভাষী-প্রধান', 'l:SANTALI':'সাঁওতালিভাষী-প্রধান', 'l:KURUKH_SADRI':'কুড়ুখ/সাদরিভাষী-প্রধান',
                  'a:18-29':'বেশি তরুণ ভোটারের', 'a:60+':'বেশি প্রবীণ (৬০+) ভোটারের', 'g:F':'বেশি মহিলা ভোটারের'}
                : {'c:SC':'SC-dominated', 'c:ST':'tribal (ST)-dominated', 'c:BRAHMIN':'Brahmin-dominated', 'c:GENERAL':'upper-caste (Kayastha etc.)', 'c:MAHISHYA':'Mahishya-dominated', 'c:OBC':'OBC-dominated',
                  'l:HINDI':'Hindi-speaking', 'l:URDU':'Urdu-speaking', 'l:NEPALI':'Nepali-speaking', 'l:SANTALI':'Santali-speaking', 'l:KURUKH_SADRI':'Kurukh/Sadri-speaking',
                  'a:18-29':'younger', 'a:60+':'older (60+)', 'g:F':'more-female'};
  const others = pl.sub ? (bn ? 'অন্য হিন্দু-প্রধান বুথের' : 'other Hindu-majority booths') : (bn ? 'অন্য বুথের' : 'other booths');
  for (const e of pl.classes || []) {
    let s = bn ? `${GN[e.k]} বুথগুলি ${others} তুলনায় ${pn(e.p)}-এর দিকে ${e.dir > 0 ? 'বেশি' : 'কম'} ঝুঁকেছে`
               : `${({'a:18-29':'Booths with more young voters', 'a:60+':'Booths with more voters over 60', 'g:F':'Booths with more women voters'})[e.k] || cap(GN[e.k]) + ' booths'} leaned ${e.dir > 0 ? 'more' : 'less'} towards ${pn(e.p)} than ${others}`;
    if (e.chg != null) s += bn ? `; ২০২৪-এর পর এই বুথগুলিতে ${pn(e.p)} অন্যত্রের চেয়ে ${e.chg > 0 ? 'বেশি জমি পেয়েছে' : 'বেশি জমি হারিয়েছে'}`
                               : `; since 2024 ${pn(e.p)} has ${e.chg > 0 ? 'gained more' : 'lost more ground'} in these booths than elsewhere`;
    li.push(s + (bn ? '।' : '.'));
  }
  if (!(pl.classes || []).length && Dd.facts && Dd.facts.nbase)
    li.push(bn ? 'জাতি, ভাষা, বয়স বা লিঙ্গ অনুযায়ী ভোটে বড় কোনও পার্থক্য দেখা যায়নি।' : 'No large differences by caste, language, age or gender.');
  return `<ul class="plain">${li.map(x => `<li>${x}</li>`).join('')}</ul>`;
}

/* ---------- AC description: demography, local bodies, how groups voted ---------- */
function othNameOf(Dd){
  if (!Dd.f20) return null;
  const tot = {}; (Dd.booths || []).forEach(b => (b.v26 || []).forEach((v, i) => tot[i] = (tot[i] || 0) + v));
  const oth = Dd.f20.cands.map((c, i) => [c, tot[i] || 0]).filter(([c]) => c[2] === 'OTH').sort((a, b) => b[1] - a[1]);
  return (oth.length && oth[0][0][0].length <= 8 && !/\s/.test(oth[0][0][0])) ? oth[0][0][0] : null;
}
function wardRanges(ws){
  const n = ws.filter(w => /^\d+$/.test(w)).map(Number), out = []; let i = 0;
  while (i < n.length) { let j = i; while (j + 1 < n.length && n[j + 1] === n[j] + 1) j++;
    out.push(j > i ? `${D(n[i])}–${D(n[j])}` : D(n[i])); i = j + 1; }
  return out.concat(ws.filter(w => !/^\d+$/.test(w))).join(', ');
}
function listJoin(a){
  const bn = LANG === 'bn';
  if (a.length < 2) return a.join('');
  return a.slice(0, -1).join(', ') + (bn ? ' ও ' : ' and ') + a[a.length - 1];
}
function bnGen(p){ return /[A-Za-z]$/.test(p) ? p + '-এর' : /[\u09be-\u09cc]$|[অআইঈউঊএঐওঔ]$/.test(p) ? p + 'র' : p + 'এর'; }
function bnAcc(p){ return /[A-Za-z]$/.test(p) ? p + '-কে' : p + 'কে'; }
function descHTML(Dd, m){
  const bn = LANG === 'bn', P = t('party'), X = Dd.desc || {}, st = X.st || {};
  const r0 = x => D(Math.round(x)), r1 = x => D(x < 10 ? (Math.round(x * 10) / 10).toFixed(1) : Math.round(x));
  const name = bn ? (m.name_bn || m.name) : m.name;
  const n = Dd.n || 1, g = Dd.g || {}, a = Dd.a || {}, c = Dd.c || {}, l = Dd.l || {};
  const gt = (g.F || 0) + (g.M || 0) || 1, at = ['18-29', '30-39', '40-59', '60+'].reduce((s, k) => s + (a[k] || 0), 0) || 1;
  const F = 100 * (g.F || 0) / gt, Yg = 100 * (a['18-29'] || 0) / at, O = 100 * (a['60+'] || 0) / at;
  const cp = k => 100 * (c[k] || 0) / n;
  const cmp = (v, s, unit) => { if (s == null) return ''; const d = v - s;
    if (Math.abs(d) < unit) return bn ? ' (রাজ্যের গড়ের কাছাকাছি)' : ' (close to the state average)';
    return bn ? ` (রাজ্যের গড় ${r1(s)}%-এর চেয়ে ${d > 0 ? 'বেশি' : 'কম'})` : ` (${d > 0 ? 'above' : 'below'} the state average of ${r1(s)}%)`; };
  let h = '';
  // ---- demography
  let p = bn
    ? `${name} বিধানসভা কেন্দ্রে ${D(Dd.booths.length)}টি বুথে মোট ${num(n)} জন ভোটার। মহিলা ভোটার ${r1(F)}%${cmp(F, st.F, 1)}। ভোটারদের ${r0(Yg)}% ১৮–২৯ বছর বয়সি${cmp(Yg, st.y, 2)} এবং ${r0(O)}% ষাটোর্ধ্ব${cmp(O, st.o, 2)}। `
    : `${name} has ${num(n)} voters in ${D(Dd.booths.length)} booths. Women are ${r1(F)}% of voters${cmp(F, st.F, 1)}. ${r0(Yg)}% are aged 18–29${cmp(Yg, st.y, 2)} and ${r0(O)}% are over 60${cmp(O, st.o, 2)}. `;
  const stc = st.c || {};
  p += bn ? `নাম থেকে অনুমান অনুযায়ী প্রায় ${r1(cp('MUSLIM'))}% ভোটার মুসলিম${cmp(cp('MUSLIM'), stc.MUSLIM, 3)}। `
          : `Judging by names, about ${r1(cp('MUSLIM'))}% of voters are Muslim${cmp(cp('MUSLIM'), stc.MUSLIM, 3)}. `;
  const CL = bn ? {SC: 'তফসিলি জাতি', ST: 'তফসিলি উপজাতি (আদিবাসী)', GEN: 'সাধারণ বর্ণ (ব্রাহ্মণ, কায়স্থ প্রভৃতি)', OBC: 'ওবিসি', MAHISHYA: 'মাহিষ্য'}
                : {SC: 'Scheduled Castes (SC)', ST: 'Scheduled Tribes (ST)', GEN: 'general castes (Brahmin, Kayastha etc.)', OBC: 'OBC', MAHISHYA: 'Mahishya'};
  const cs = [['SC', cp('SC')], ['ST', cp('ST')], ['GEN', cp('GENERAL') + cp('BRAHMIN')], ['OBC', cp('OBC')], ['MAHISHYA', cp('MAHISHYA')]]
    .filter(x => x[1] >= 1).sort((x, y) => y[1] - x[1]).map(([k, v]) => bn ? `${CL[k]} প্রায় ${r1(v)}%` : `${CL[k]} about ${r1(v)}%`);
  if (cs.length) p += bn ? `হিন্দু ভোটারদের মধ্যে চেনা যায় এমন গোষ্ঠী: ${listJoin(cs)}; বাকি ${r0(cp('UNCL'))}% নামের বর্ণ নির্ধারণ করা যায়নি। `
                         : `Among Hindus, the identifiable groups are ${listJoin(cs)} of all voters; for ${r0(cp('UNCL'))}% the caste could not be told from the name. `;
  const LN = t('lang_lbl'), ls = Object.entries(l).filter(([k, v]) => k !== 'BENGALI' && 100 * v / n >= 2).sort((x, y) => y[1] - x[1]);
  const ben = 100 * (l.BENGALI || 0) / n;
  const LL = k => (LN && LN[k]) || k;
  if (ben >= 50) p += ls.length
    ? (bn ? `মাতৃভাষা মূলত বাংলা (${r0(ben)}%); এছাড়া ${listJoin(ls.map(([k, v]) => `${LL(k)} ${r1(100 * v / n)}%`))}। `
          : `Most voters are Bengali speakers (${r0(ben)}%), with ${listJoin(ls.map(([k, v]) => `${LL(k)} ${r1(100 * v / n)}%`))}. `)
    : (bn ? `প্রায় সব ভোটারের মাতৃভাষা বাংলা। ` : `Almost all voters are Bengali speakers. `);
  else { const all = Object.entries(l).filter(([, v]) => 100 * v / n >= 2).sort((x, y) => y[1] - x[1]);
    p += bn ? `ভোটারদের মাতৃভাষা: ${listJoin(all.map(([k, v]) => `${LL(k)} ${r1(100 * v / n)}%`))}। `
            : `Mother tongue: ${listJoin(all.map(([k, v]) => `${LL(k)} ${r1(100 * v / n)}%`))}. `; }
  if (Dd.top && Dd.top.length) p += bn ? `সবচেয়ে প্রচলিত পদবি: ${Dd.top.slice(0, 6).map(x => x[0]).join(', ')}।` : `The commonest surnames are ${Dd.top.slice(0, 6).map(x => x[0]).join(', ')}.`;
  h += `<h4>${bn ? 'জনবিন্যাস' : 'Who the voters are'}</h4><p>${p}</p>`;
  // ---- local bodies
  const lb = X.lb;
  if (lb && (lb.mun.length || lb.gp.length)) {
    const nm = r => (bn && r[1]) ? r[1] : r[0];
    let q = '';
    if (lb.mun.length) {
      const ms = lb.mun.map(r => bn ? `${nm(r)} (ওয়ার্ড ${wardRanges(r[2])})` : `${nm(r)} (ward${r[2].length > 1 ? 's' : ''} ${wardRanges(r[2])})`);
      q += bn ? `পুর এলাকা: ${listJoin(ms)}। ` : `Municipal area: ${listJoin(ms)}. `;
    }
    if (lb.gp.length) q += bn ? `গ্রাম পঞ্চায়েত (${D(lb.gp.length)}টি): ${lb.gp.map(nm).join(', ')}।` : `Gram panchayats (${lb.gp.length}): ${lb.gp.map(nm).join(', ')}.`;
    if (lb.mun.length && lb.gp.length) {
      const mb = lb.mun.reduce((s, r) => s + r[3], 0), gb = lb.gp.reduce((s, r) => s + r[2], 0);
      q += bn ? ` মোট বুথের ${r0(100 * mb / (mb + gb))}% পুর এলাকায়।` : ` ${r0(100 * mb / (mb + gb))}% of booths are in municipal areas.`;
    }
    h += `<h4>${bn ? 'পঞ্চায়েত ও পুরসভা' : 'Panchayats and municipalities'}</h4><p>${q}</p>`;
  }
  // ---- how groups voted
  const gv = X.gv;
  if (gv && gv.y) {
    const othN = othNameOf(Dd);
    const BN = {BJP: P.BJP || 'BJP', TMC: P.TMC || 'TMC', LCI: bn ? 'বাম-কংগ্রেস-আইএসএফ' : 'Left/Congress/ISF', OTH: bn ? 'ছোট দল ও নির্দল' : 'smaller parties and independents'};
    const BY = (p, y) => (p === 'OTH' && y === '2026' && othN) ? othN : BN[p];
    const GN = bn ? {HINDU: 'হিন্দু ও অন্যান্য অ-মুসলিম ভোটার', MUS: 'মুসলিম ভোটার', SC: 'তফসিলি জাতি (SC)', ST: 'আদিবাসী (ST)', GEN: 'সাধারণ বর্ণ (ব্রাহ্মণ, কায়স্থ প্রভৃতি)', OH: 'অন্যান্য হিন্দু (ওবিসি, মাহিষ্য ইত্যাদি)'}
                  : {HINDU: 'Hindu and other non-Muslim voters', MUS: 'Muslim voters', SC: 'Scheduled Caste (SC) voters', ST: 'Tribal (ST) voters', GEN: 'General-caste voters (Brahmin, Kayastha etc.)', OH: 'Other Hindus (OBC, Mahishya etc.)'};
    const YRS = ['2021', '2024', '2026'].filter(y => gv.y[y]);
    const lines = [];
    ['HINDU', 'MUS', 'SC', 'ST', 'GEN', 'OH'].forEach(k => {
      const ys = YRS.filter(y => gv.y[y].est && gv.y[y].est[k]); if (!ys.length) return;
      const E = y => gv.y[y].est[k], lead = y => Object.entries(E(y)).sort((x, z) => z[1] - x[1])[0];
      const sz = k === 'HINDU' ? 100 - (gv.size.MUS || 0) : (gv.size[k] || 0);
      const head = `<b>${GN[k]}</b> (${bn ? 'মোট ভোটারের ' : ''}${r1(sz)}%${bn ? '' : ' of voters'})`;
      const leads = ys.map(y => lead(y)[0]), same = leads.every(x => x === leads[0]);
      const yw = y => bn ? `${D(y)}-এ` : `in ${y}`;
      let s;
      if (same && ys.length === 1) {
        const P0 = leads[0];
        s = bn ? `${head}: ${D(ys[0])}-এ এঁদের ${fracWord(E(ys[0])[P0])} ${bnAcc(BY(P0, ys[0]))} ভোট দিয়েছেন।` : `${head}: in ${ys[0]}, ${fracWord(E(ys[0])[P0])} of them backed ${BY(P0, ys[0])}.`;
      } else if (same) {
        const P0 = leads[0], fw = ys.map(y => fracWord(E(y)[P0]));
        const parts = fw.every(x => x === fw[0]) ? (bn ? `প্রতিবারই ${fw[0]}` : `${fw[0]} each time`) : listJoin(ys.map((y, i) => `${yw(y)} ${fw[i]}`));
        const when = ys.length === 3 ? (bn ? 'তিনটি নির্বাচনেই' : 'in all three elections') : (bn ? `${D(ys[0])} ও ${D(ys[1])} দুবারই` : `in both ${ys[0]} and ${ys[1]}`);
        s = bn ? `${head} ${when} মূলত ${bnAcc(BN[P0])} ভোট দিয়েছেন — ${parts}।` : `${head} mostly backed ${BN[P0]} ${when}: ${parts}.`;
        const d = E(ys[ys.length - 1])[P0] - E(ys[0])[P0];
        if (Math.abs(d) >= 5) s += bn ? ` ${bnGen(BN[P0])} প্রতি সমর্থন ${sizeWord(d)} ${d > 0 ? 'বেড়েছে' : 'কমেছে'}।` : ` Support for ${BN[P0]} ${d > 0 ? 'rose' : 'fell'} ${sizeWord(d)}.`;
      } else {
        const parts = ys.map(y => { const [pp, v] = lead(y); return bn ? `${yw(y)} ${fracWord(v)} ${bnAcc(BY(pp, y))}` : `${yw(y)} ${fracWord(v)} backed ${BY(pp, y)}`; });
        s = bn ? `${head} — এঁদের ভোট বদলেছে: ${listJoin(parts)} ভোট দিয়েছেন।` : `${head} changed sides: ${listJoin(parts)}.`;
      }
      const yl = ys[ys.length - 1], sec = Object.entries(E(yl)).sort((x, z) => z[1] - x[1])[1];
      if (sec && sec[1] >= 20) s += bn ? ` ${D(yl)}-এ এঁদের ${fracWord(sec[1])} ${bnAcc(BY(sec[0], yl))} ভোট দিয়েছেন।` : ` In ${yl}, ${fracWord(sec[1])} of them voted ${BY(sec[0], yl)}.`;
      lines.push(`<li>${s}</li>`);
    });
    if (lines.length) {
      const acY = YRS.filter(y => gv.y[y].how === 'ac');
      const note = bn
        ? `বুথভিত্তিক ফলাফল ও নাম থেকে অনুমিত জনবিন্যাস মিলিয়ে আনুমানিক হিসাব। ${acY.length ? `${listJoin(acY.map(D))}-এর বুথ নম্বর আজকের বুথের সঙ্গে মেলে না, তাই সেই ${acY.length > 1 ? 'বছরগুলির' : 'বছরের'} হিসাব কেন্দ্রের মোট ফল থেকে — শুধু হিন্দু/মুসলিম, এবং মুসলিমদের বিজেপি-ভোট ২০২৬-এর সমান ধরে নিয়ে; বর্ণভিত্তিক হিসাব নেই।` : ''}`
        : `Estimates combine booth results with name-inferred demography. ${acY.length ? `Booth numbers for ${listJoin(acY)} do not match today's booths, so ${acY.length > 1 ? 'those years are' : 'that year is'} estimated from the constituency total — Hindu/Muslim only, assuming Muslims' small BJP vote was as in 2026; no caste breakdown.` : ''}`;
      h += `<h4>${bn ? 'কোন গোষ্ঠী কাকে ভোট দিয়েছে' : 'How each group voted'}</h4><ul class="plain">${lines.join('')}</ul><p class="small muted">${note}</p>`;
      // compact table
      let tb = `<table class="gvt"><thead><tr><th></th>${YRS.map(y => `<th>${D(y)}</th>`).join('')}</tr></thead><tbody>`;
      ['HINDU', 'MUS', 'SC', 'ST', 'GEN', 'OH'].forEach(k => {
        if (!YRS.some(y => gv.y[y].est && gv.y[y].est[k])) return;
        tb += `<tr><th>${GN[k].replace(/ \(.*\)$/, '')}</th>` + YRS.map(y => { const e = gv.y[y].est && gv.y[y].est[k];
          return `<td>${e ? Object.entries(e).filter(([, v]) => v >= 5).sort((x, z) => z[1] - x[1]).map(([pp, v]) => `<span class="pc" style="border-color:${partyColor(pp === 'LCI' ? 'LEFT' : pp)}">${BY(pp, y)} ${r0(v)}%</span>`).join(' ') : '–'}</td>`; }).join('') + '</tr>';
      });
      h += `<details class="more"><summary>${bn ? 'আনুমানিক শতাংশের সারণি' : 'Table of estimated shares'}</summary>${tb}</tbody></table></details>`;
    }
  }
  return h;
}
