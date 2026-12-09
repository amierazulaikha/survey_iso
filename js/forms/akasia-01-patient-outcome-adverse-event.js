/* PATIENT OUTCOME FROM THE ADVERSE EVENT   BTS/HV/3/2016 - A4 portrait, 2 pages
   Page 1: Section I (outcome) + Section J (type of adverse events). Page 2: Section K. */
(function () {
  const F = NFHPD.F;
  const tick = () => `<td class="c">${F.cb('', { c: 'tick' })}</td>`;
  const star = on => `<td class="c">${on ? '*' : ''}</td>`;

  // [section label | null, text html, star?]
  const J = (sec, text, s, rs) => `<tr>${sec != null ? `<td class="c"${rs ? ` rowspan="${rs}"` : ''}>${sec}</td>` : ''}<td class="tl pad">${text}</td>${tick()}${star(s)}</tr>`;

  function page1() {
    const I = (no, box, label) => `<div class="ou-i"><span class="ou-n">${no}</span><span class="ou-t b">${label}</span>${box}</div>`;
    return F.page(`
      <div class="r">BTS/HV/3/2016</div>
      <div class="b ou-sec">SECTION I:&nbsp; PATIENT OUTCOME FROM THE ADVERSE EVENT</div>
      <div class="ou-ib">
        ${I('I1.', F.cb('', { c: 'big' }), 'Recovered with no ill effects')}
        ${I('I2.', F.cb('', { c: 'big' }), 'Recovered with illness (morbidity)')}
        <div class="ln-row sm"><span class="ln-l">Time frame of recovery</span>${F.in({ c: 'grow' })}</div>
        <div class="ln-row sm"><span class="ln-l">Specify the morbidity</span>${F.in({ c: 'grow' })}</div>
        <div style="height:4mm"></div>
        ${I('I3.', F.cb('', { c: 'big' }), 'Death')}
        <div class="ou-i"><span class="ou-n">I4.</span><span class="ou-t">a) Unlikely&nbsp; related to transfusion</span>${F.cb('', { c: 'big' })}</div>
        <div class="ou-i"><span class="ou-n"></span><span class="ou-t sm">b) Probable related to transfusion</span>${F.cb('', { c: 'big' })}</div>
        <div class="ou-i"><span class="ou-n"></span><span class="ou-t sm">c) Possible related to transfusion</span>${F.cb('', { c: 'big' })}${F.in({ c: 'w25' })}</div>
      </div>

      <div class="ou-sec2">SECTION J:&nbsp; TYPE OF ADVERSE EVENTS: [Tick where applicable]</div>
      <table class="grid ou">
        <colgroup><col style="width:18mm"><col style="width:140mm"><col style="width:16mm"><col style="width:16mm"></colgroup>
        <thead><tr><th>Section</th><th class="tl pad">Events</th><th>✓</th><th>*</th></tr></thead>
        <tbody>
          ${J('J1', 'In correct Blood Component / Product Transfused (Proceed to SECTION K for ‘IBCT’ on page 4)', true, 8)}
          ${J(null, '&nbsp;J1.1.&nbsp;&nbsp; Acute Immune Haemolytic&nbsp; Anaemia', true)}
          ${J(null, '&nbsp;J1.1a.&nbsp; ABO incompatible', true)}
          ${J(null, '&nbsp;J1.1b.&nbsp; Other red cell incompatibility (e.g, Rh positive given to Rh negative)', true)}
          ${J(null, '&nbsp;J1.2&nbsp;&nbsp; Blood is compatible but meant for another patient', true)}
          ${J(null, '&nbsp;J1.3.&nbsp; Others :', false)}
          ${J(null, '&nbsp;J1.3a.&nbsp; Special requirement not met (e.g, irradiated, filtered, phenotyped)', true)}
          ${J(null, '&nbsp;J1.3b.&nbsp; Inappropriate transfusion (e.g, wrong component)', true)}
          ${J('J2', 'Delayed Haemolytic Transfusion Reaction', true)}
          ${J('J3', 'Non-immune hemolytic reaction (due to mechanical factor, osmotic, heat, cold, etc)', true)}
          ${J('J4', 'Febrile Non-Haemolytic Transfusion Reaction (FNHTR)', false)}
          ${J('J5', 'Allergic Reaction', false, 4)}
          ${J(null, '&nbsp;&nbsp;&nbsp;a)&nbsp;&nbsp; Mild (Rash / Urticaria)', false)}
          ${J(null, '&nbsp;&nbsp;&nbsp;b)&nbsp;&nbsp; Moderate (Anaphylactoid)', true)}
          ${J(null, '&nbsp;&nbsp;&nbsp;c)&nbsp;&nbsp; Severe (Anaphylactic Transfusion Reaction)', true)}
          ${J('J6', 'Transfusion-Related Acute Lung Injury (TRALI)', true)}
          ${J('J7', 'Transfusion-Associated Circulatory Overload (TACO)', true)}
          ${J('J8', 'Transfusion-Associated Dyspnoea&nbsp; (TAD)', true)}
          ${J('J9', 'Transfusion-Associated Graft-versus-Host Disease (TA-GvHD)', true)}
          ${J('J10', 'Post-Transfusion Purpura (PTP)', true)}
          ${J('J11', `Post-Transfusion Infection : Virus (please specify) ${F.in({ c: 'w40' })}`, true)}
          ${J('J12', `Post-Transfusion Infection : Bacteria (please specify) ${F.in({ c: 'w40' })}`, true)}
          ${J('J13', `Post-Transfusion Infection : Parasite (please specify) ${F.in({ c: 'w40' })}`, true)}
          ${J('J14', 'Handling and storage error', true)}
          ${J('J15', 'Equipment related (e.g, faulty waterbath, transfusion set, etc)', true)}
          ${J('J16', `Others , please specify : ${F.in({ c: 'w80' })}`, true)}
        </tbody>
      </table>
      <p class="b" style="margin-top:7mm;font-size:10.5pt">* Please send&nbsp; detailed report for all transfusion reaction except for FNHTR &amp;&nbsp; mild allergy.</p>`);
  }

  function page2() {
    // simple rows: heading row + sub rows
    const group = (no, title, items) => `
      <tr><td class="c" rowspan="${items.length + 1}" style="font-size:11pt">${no}</td><td class="tl pad">${title}</td><td></td></tr>
      ${items.map((t, i) => `<tr><td class="tl pad">${'abc'[i]})&nbsp;&nbsp; ${t}</td>${tick()}</tr>`).join('')}`;
    const other = (l, t) => `<tr><td class="c">${l})</td><td class="tl pad">${t}</td>${tick()}</tr>`;

    return F.page(`
      <div class="ou-sec" style="margin-top:6mm">SECTION K:&nbsp;&nbsp; ERRORS AND INCIDENTS IN TRANSFUSION PROCESS <span class="nb" style="font-weight:400">[Tick all that apply(✓)]</span></div>
      <div class="ou-k">K1.&nbsp;&nbsp;&nbsp; IBCT AND NEAR MISSES IN TRANSFUSION PROCESS.</div>
      <table class="grid ou" style="width:176mm;margin-left:3mm">
        <colgroup><col style="width:24mm"><col style="width:128mm"><col style="width:24mm"></colgroup>
        <thead><tr><th>No</th><th>CLASSIFICATION OF ACTUAL ERRORS <i>/</i> NEAR MISS</th><th></th></tr></thead>
        <tbody>
          ${group('1.', 'ERROR IN WARD', ['Sampling error at time of blood taking', 'Labelling error at time of blood taking', 'Cause cannot be determined'])}
          ${group('2.', 'TESTING (BLOOD BANK)', ['Technical error', 'Transcription error', 'Blood issued meant for another patient'])}
          ${group('3.', 'BLOOD ADMINISTRATION IN THE WARD', ['Failure to check the blood against patient’s full identity.', `Others (please specify) ${F.in({ c: 'w50' })}`])}
        </tbody>
      </table>

      <div class="ou-k" style="margin-top:9mm">K2.&nbsp;&nbsp;&nbsp; OTHER INCIDENTS RELATED TO TRANSFUSION PROCESS.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Tick ✓ where applicable)</div>
      <table class="grid ou" style="width:178mm;margin-left:2mm">
        <colgroup><col style="width:14mm"><col style="width:138mm"><col style="width:26mm"></colgroup>
        <tbody>
          ${other('a', 'Sharing same ID (IC, UNHCR, Passport)')}
          ${other('b', 'Possible blood grouping error in other hospitals / clinics')}
          ${other('c', 'Error in previous admission')}
          ${other('d', `Others (please specify) ${F.in({ c: 'w60' })}`)}
        </tbody>
      </table>

      <div class="ou-k" style="margin-top:9mm">K3.&nbsp;&nbsp;&nbsp; ERROR/ INCIDENT DISCOVERED <span style="font-size:9pt">(Tick✓ where applicable)</span></div>
      <div style="margin:3mm 0 4mm 8mm;line-height:1.9">${F.cb('Pre-Transfusion')}<br>${F.cb('During Transfusion')}<br>${F.cb('Post-Transfusion')}</div>
      <div class="sm" style="margin-bottom:1mm">Please describe in detail how error was discovered (additional pages to be filled if necessary):</div>
      ${F.ta(6)}
      <div class="ou-rca b">Please send&nbsp; root cause analysis (RCA) report for all IBCTs and Near Misses.</div>`);
  }

  NFHPD.register({
    id: 'akasia-patient-outcome-adverse-event', folder: 'akasia', order: 1,
    name: 'PATIENT OUTCOME FROM THE ADVERSE EVENT', icon: 'file-warning',
    code: 'BTS/HV/3/2016', orient: 'portrait', render: () => page1() + page2()
  });
  
})();
