/* MDRO SURVEILLANCE FORM   MDRO/MOH/2022/1 - A4 portrait, 3 pages
   Page 1: header, A demographic, B positive culture. Page 2: C - G. Page 3: H, I, prepared / verified by. */
(function () {
  const F = NFHPD.F;
  const band = t => `<div class="md-band">${t}</div>`;
  const box = (o = {}) => F.in({ c: 'fw box ' + (o.c || ''), pt: o.pt, fmt: o.fmt });
  const r = (label, html, w) => `<div class="md-r" style="grid-template-columns:${w || 62}mm 3mm 1fr"><span>${label}</span><span>:</span><div>${html}</div></div>`;
  const chk = (label, extra = '') => `<div class="md-c"><span>${label}</span>${F.cb('', { c: 'tall' })}${extra}</div>`;
  const abRow = () => `<tr><td class="c rn pad">${F.rx}<span class="rnv"></span></td><td>${F.cell()}</td><td>${F.cell()}</td><td>${F.dcell()}</td><td>${F.ncell()}</td></tr>`;

  function page1() {
    return F.page(`
      <div class="md-title"><h1>MDRO SURVEILLANCE FORM</h1><div>MINISTRY OF HEALTH MALAYSIA</div><div>(MDRO/MOH/2022/1)</div></div>
      <div class="md-top">
        <div class="ln-row b"><span class="ln-l">HOSPITAL:</span>${box()}</div>
        <div class="ln-row b" style="justify-content:flex-end"><span class="ln-l">DATE:</span>${F.boxes(6, { ph: ['D', 'D', 'M', 'M', 'Y', 'Y'], inputmode: 'numeric' })}</div>
      </div>

      ${band('A. DEMOGRAPHIC DETAILS:')}
      <div class="md-in">
        ${r('1. Name', box({ pt: 'name' }), 22)}
        <div class="g2">
          ${r('2. MRN', box({ pt: 'mrn' }), 22)}
          <div class="md-r" style="grid-template-columns:36mm 3mm 1fr"><span>3. IC/ Passport No.</span><span>:</span><div>${F.boxes(12, { pt: 'ic', inputmode: 'numeric' })}</div></div>
          ${r('4. Age', box({ pt: 'age' }), 22)}
          ${r('5. Gender', box({ pt: 'sex', fmt: 'en' }), 36)}
        </div>
        <div style="height:3mm"></div>
        ${r('6. Date of admission', F.in({ t: 'date', c: 'fw box' }))}
        ${r('7. Ward on admission', box({ pt: 'ward' }))}
        ${r('8. Department (the origin of MDRO)', box())}
        ${r('9. Diagnosis on admission', box({ pt: 'diag' }))}
        <div class="md-r" style="grid-template-columns:1fr auto"><span>10. Previous encounter to health facility/ long term nursing care/ dialysis care:</span>
          <div class="md-yn"><label>Yes ${F.cb('', { c: 'tall' })}</label><label>No ${F.cb('', { c: 'tall' })}</label></div></div>
        <div class="md-11">
          <span>11. If yes to (10), specify:</span>
          <div class="md-11b">
            <div class="md-11r"><span>Name of health facility/<br>long term nursing care/<br>dialysis care:</span>${F.ta(3, { c: 'boxed' })}</div>
            <div class="md-11r"><span>Date of discharge/ last visit:</span>${F.boxes(6, { ph: ['D', 'D', 'M', 'M', 'Y', 'Y'], inputmode: 'numeric' })}</div>
          </div>
        </div>
      </div>

      ${band('B. POSITIVE CULTURE:')}
      <div class="md-in" style="padding-left:6mm">
        ${r('1. Diagnosis on specimen taken', box(), 66)}
        ${r('2. Date of specimen taken', F.in({ t: 'date', c: 'fw box' }), 66)}
        ${r('3. Specimen type', box(), 66)}
        ${r('4. Date of positive report', F.in({ t: 'date', c: 'fw box' }), 66)}
        ${r('5. Location {ward} during specimen collection', box(), 66)}
      </div>`);
  }

  function page2() {
    const two = (l, rr) => `<div class="md-2"><div>${l}</div><div>${rr}</div></div>`;
    return F.page(`
      ${band('C. ORGANISM ISOLATED:')}
      ${two(
        chk('1. Methicillin-resistant <i>Staphylococcus aureus</i> (MRSA)') + chk('2. Date of specimen taken') + chk('3. ESBL <i>Klebsiella pneumoniae</i>') + chk('4. ESBL <i>Escherichia coli</i>'),
        chk('5. Carbapenem Resistant Enterobacteriaceae (CRE)') + chk('6. Vancomycin Resistant Enterococci (VRE)') +
        chk('7. OTHERS, specify (e.g: MDR <i>Pseudomonas</i>/ Other ESBL organism', '') + `<div style="margin:0 0 2mm 6mm">${F.in({ c: 'w50' })}</div>`)}

      ${band('D. ISOLATE STATUS:')}
      ${two(chk('1. Infection') + chk('2. Colonizer (Proceed to F)'), chk('3. Contaminant (Omit subsequent questions)'))}

      ${band('E. TYPE OF INFECTION:')}
      ${two(
        chk('1. Blood stream infection (BSI) or Bacteraemia') + chk('2. Surgical site infection (SSI)') + chk('3. Urinary tract infection (UTI)') + chk('4. Hospital acquired pneumonia (VAP)'),
        chk('5. Hospital acquired pneumonia (Non-VAP)') + chk('6. Skin and soft tissue infection (SSTI)') + chk('7. Intra-abdominal infection') + chk('8. OTHERS, specify:') + `<div style="margin:0 0 2mm 6mm">${F.in({ c: 'w50' })}</div>`)}

      ${band('F. CULTURE POSITIVE STATUS:')}
      ${two(
        chk('1. Health Care-Associated Own Facility') + chk('2. Health Care-Associated, Other MOH Facility'),
        chk('3. Health Care-Associated, non MOH Facility') + chk('4. Not Health Care-Associated (Community acquired)'))}

      ${band('G. ANTIBIOTIC (s) EXPOSURE WITHIN LAST 3 MONTHS:')}
      <table class="grid md-ab dense">
        <colgroup><col style="width:14mm"><col style="width:68mm"><col style="width:48mm"><col style="width:30mm"><col style="width:30mm"></colgroup>
        <thead><tr><th>No.</th><th>Name of Antibiotic</th><th>Group of Antibiotic</th><th>Date Started</th><th>Duration (days)</th></tr></thead>
        ${F.dyn('abx', abRow, 6)}
      </table>
      ${F.add('abx')}`);
  }

  function page3() {
    const who = t => `<div><div class="b" style="margin-bottom:3mm">${t}</div>
      <div class="md-w"><span>Name:</span>${F.in({ c: 'grow' })}</div><div class="md-w"><span>Designation:</span>${F.in({ c: 'grow' })}</div><div class="md-w"><span>Date:</span>${F.date({ c: 'grow' })}</div></div>`;
    return F.page(`
      ${band('H. HEALTHCARE ASSOCIATED MDRO (HA-MDRO) BACTERAEMIA – FOR CASE OF BSI OR BACTERAEMIA')}
      <div class="md-in">
        ${chk('1. HA-MRSA Bacteraemia')}${chk('2. HA-MDR <i>Acinetobacter baumannii</i> Bacteraemia')}${chk('3. HA-ESBL <i>Klebsiella pneumoniae</i> Bacteraemia')}${chk('4. HA-ESBL <i>Escherichia coli</i> Bacteraemia')}${chk('5. HA-CRE Bacteraemia')}
      </div>
      ${band('I. OUTCOME DATA – AT ONE MONTH OF DIAGNOSIS')}
      <div class="md-in md-out">
        <div class="md-o1">1. HA-MDRO Bacteraemia</div>
        <div>
          <div class="md-c">${'<span>1. Alive</span>'}${F.cb('', { c: 'tall' })}</div>
          <div class="md-c"><span>2. Died</span>${F.cb('', { c: 'tall' })}</div>
          <div class="flex start" style="margin-top:2mm">
            <span style="width:48mm">Death related to HA-MDRO Bacteraemia:</span>
            <div><div class="md-c"><span>Yes</span>${F.cb('', { c: 'tall' })}</div><div class="md-c"><span>No</span>${F.cb('', { c: 'tall' })}</div></div>
          </div>
        </div>
      </div>
      <div class="md-sign">${who('Prepared by:')}${who('Verified by:')}</div>`);
  }

  NFHPD.register({
    id: 'akasia-mdro-surveillance', folder: 'akasia', order: 3,
    name: 'MDRO SURVEILLANCE FORM', icon: 'bug',
    code: 'MDRO/MOH/2022/1', orient: 'portrait', render: () => page1() + page2() + page3()
  });
  
})();
