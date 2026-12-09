/* BORANG KEIZINAN FOTOGRAFI/MULTIMEDIA   PER/PHOTO/2016 - A4 portrait, 2 pages (Bahasa Melayu + English)
   Both pages carry the same information: fields marked with a sync key mirror each other,
   and body-diagram markers are shared. Tick the page switches to print one language or both. */
(function () {
  const F = NFHPD.F;

  const TXT = {
    ms: {
      key: 'ms', patient: 'Nama pesakit', id: 'No. KP/ID', mrn: 'MRN',
      instr: 'Ditandakan dalam gambarajah di bawah, bahagian badan yang akan dirakam imejnya (jika berkenaan):',
      front: 'Depan', back: 'Belakang', parts: 'Bahagian badan dalam perkataan:', nums: [1, 2, 3, 4],
      para: 'Saya, *pesakit sendiri/ibu/bapa/penjaga/suami/isteri/saudara kepada pesakit yang namanya tertera di atas, dengan ini bersetuju dan memberi keizinan untuk *fotografi/rakaman multimedia diambil ke atas *saya/pesakit, seperti yang ditandakan di atas, bagi tujuan diagnose, perawatan, pembelajaran, akademik dan penyelidikan sahaja. Rakaman ini tidak akan diterbitka bagi tujuan komersial atau peribadi. Walau bagaimanapun, saya bersetuju dan memberi kebenaran untuk rakaman ini digunakan bagi promosi Kesihatan atau pembelajaran. Saya difahamkan bahawa kerahsiaan dan kehormatan diri *saya/pesakit akan dilindungi sebaik mungkin.',
      giver: ['Tandatangan *pesakit/pemberi izin :', 'Nama pemberi izin', 'Hubungan dengan pesakit :', 'No KP/ID pemberi izin', 'Tarikh'],
      tr: ['Penterjermah (jika ada):', 'Tandatangan', 'Nama', 'No KP/ID', 'Tarikh', 'Bahasa yang digunakan :'],
      rq: 'Pemohon:', wt: 'Saksi:', sub: ['Tandatangan', 'Nama', 'Jawatan', 'No. KP/ID', 'Tarikh'], foot: '*Potong yang tidak berkenaan'
    },
    en: {
      key: 'en', patient: 'Name of patient', id: 'IC/ID No.', mrn: 'MRN',
      instr: 'Indicated in the diagram below, is the area(s) which is/are to be photographed/recorded (if applicable):',
      front: 'Front', back: 'Back', parts: 'Part(s) of the body in words:', nums: [6, 7, 8, 9],
      para: 'I, *parent/guardian/spouse/relative of the above named, consent to the *photography/multimedia recording, as indicated above, of *myself/the said patient, to be used only for diagnostic, treatment, teaching, academic and research purposes. The record is not for coinmercia1 or personal publication. However, I agree and give my consent for this record to be used for heath promotion or teaching. I have been explained and understand that *my/the patient\'s identity and modesty will be protected as far as possible.',
      giver: ['Signature of *patient/person consenting:', 'Name of person consenting', 'Relationship:', 'IC/ID No. of person consenting', 'Date'],
      tr: ['Translator (if any):', 'Signature', 'Name', 'IC/ID No.', 'Date', 'Language used :'],
      rq: 'Requesting person:', wt: 'Witness:', sub: ['Signature', 'Name', 'Designation', 'IC/ID No.', 'Date'], foot: '*Delete as appropriate'
    }
  };

  const sig = () => '<span class="ph-sig"></span>';
  const f = (label, html, w) => `<div class="ph-f"><span class="ph-l" style="width:${w || 34}mm">${label}</span><span>:</span>${html}</div>`;
  const s = (key, o = {}) => F.in({ c: 'grow', sync: key, pt: o.pt });

  function page(t) {
    const g = t.giver, tr = t.tr, sb = t.sub;
    const person = (title, p) => `<div><div class="b u ph-st">${title}</div>
      ${f(sb[0], sig(), 22)}${f(sb[1], s(p + '_name'), 22)}${f(sb[2], s(p + '_desig'), 22)}${f(sb[3], s(p + '_id'), 22)}${f(sb[4], F.in({ t: 'date', c: 'grow', sync: p + '_date' }), 22)}</div>`;
    const first = t.key === 'ms';
    return F.page(`
      ${first ? `<div class="no-print ph-opts">${F.pageOpt('ms', 'Include Bahasa Melayu page')}${F.pageOpt('en', 'Include English page')}</div>` : ''}
      <div class="c"><img src="assets/jata-negara.png" class="ph-jata" alt="Jata Negara"></div>
      <div class="c ph-hosp"><span>HOSPITAL</span>${F.in({ c: 'w70', sync: 'hosp' })}</div>
      <div class="ph-tt"><span></span><span class="b u">BORANG KEIZINAN FOTOGRAFI/MULTIMEDIA</span><span class="r sm">PER/PHOTO/2016</span></div>
      <div class="ph-pt">
        ${f(t.patient, F.in({ c: 'grow', pt: 'name', sync: 'p_name' }), 28)}
        ${f(t.id, F.in({ c: 'grow', pt: 'ic', sync: 'p_ic' }), 28)}
        ${f(t.mrn, F.in({ c: 'grow', pt: 'mrn', sync: 'p_mrn' }), 28)}
      </div>
      <p class="ph-i">${t.instr}</p>
      <div class="ph-map">
        <div class="ph-bodies">
          <div class="c">${F.bodyMap('assets/body-front.png', { mode: 'num', max: 4, sync: 'front', alt: t.front })}<div>${t.front}</div></div>
          <div class="c">${F.bodyMap('assets/body-back.png', { mode: 'num', max: 4, sync: 'back', alt: t.back })}<div>${t.back}</div></div>
        </div>
        <div class="ph-parts"><div>${t.parts}</div>
          ${t.nums.map((n, i) => `<div class="ln-row"><span class="ln-l">${n})</span>${F.in({ c: 'grow', sync: 'bp' + (i + 1) })}</div>`).join('')}
          ${F.hint('Click the body diagram to place numbered markers (1–4). Click a marker to remove it. Write the body part beside the same number.')}
        </div>
      </div>
      <p class="ph-p">${t.para}</p>

      <div class="ph-cols">
        <div>
          ${f(g[0], sig(), 54)}${f(g[1], s('g_name'), 34)}${f(g[2], s('g_rel'), 34)}${f(g[3], s('g_id'), 34)}${f(g[4], F.in({ t: 'date', c: 'grow', sync: 'g_date' }), 34)}
        </div>
        <div>
          <div class="b u ph-st">${tr[0]}</div>
          ${f(tr[1], sig(), 28)}${f(tr[2], s('t_name'), 28)}${f(tr[3], s('t_id'), 28)}${f(tr[4], F.in({ t: 'date', c: 'grow', sync: 't_date' }), 28)}${f(tr[5], s('t_lang'), 28)}
        </div>
      </div>
      <div class="ph-cols" style="margin-top:4mm">${person(t.rq, 'rq')}${person(t.wt, 'wt')}</div>
      <div class="ph-foot"><span>${t.foot}</span><span>m/s 1/1</span></div>`, { key: t.key });
  }

  NFHPD.register({
    id: 'akasia-photography-consent', folder: 'akasia', order: 5,
    name: 'BORANG KEIZINAN FOTOGRAFI/MULTIMEDIA', icon: 'camera',
    code: 'PER/PHOTO/2016', orient: 'portrait', render: () => page(TXT.ms) + page(TXT.en)
  });
  
})();
