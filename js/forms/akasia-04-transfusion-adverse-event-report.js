/* REPORTING FORM FOR TRANSFUSION-RELATED ADVERSE EVENT   BTS/HV/3/2016 - A4 portrait, 2 pages
   Page 1: reporter, A patient, B type, C onset, D components, E details.  Page 2: F history, G signs, H investigations. */
(function () {
  const F = NFHPD.F;
  const row = (no, label, html) => `<div class="rp-r"><span class="rp-n">${no}</span><span class="rp-t">${label}</span>${html || ''}</div>`;
  const yn = () => F.pick(['YES', 'NO']);
  const ynBox = () => `${F.cb('YES')}${F.cb('NO')}`;
  const cell = (label, html) => `<td class="pad tl"><div class="rp-cf"><span>${label}</span>${html || ''}</div></td>`;
  const sec = t => `<div class="rp-sec">${t}</div>`;
  const ln = (label, w) => `<div class="ln-row rp-ln"><span class="ln-l">${label}</span>${F.in({ c: 'grow' })}</div>`;

  function page1() {
    const comp = (no, name, a, b) => `<div class="rp-d"><span class="rp-n">${no}</span><span class="rp-dn">${name}</span><span class="rp-dx">${a ? `Irradiated:&nbsp; ${yn()}` : ''}</span><span class="rp-dy">${b || ''}</span></div>`;
    return F.page(`
      <div class="r rp-code">BTS/HV/3/2016</div>
      <div class="c rp-title"><div>REPORTING FORM FOR TRANSFUSION-RELATED ADVERSE EVENT</div><div>TRANSFUSION MEDICINE SERVICE</div><div>KEMENTERIAN KESIHATAN MALAYSIA</div></div>
      <div class="rp-info c"><div>IMPORTANT INFORMATION</div>
        Every adverse event related to transfusion of blood or blood component shall be managed, investigated and documented accordingly.<br>
        The form must be completed and returned to the blood bank within 2 weeks of the incident.<br>
        The blood bank shall retain the completed form and send a copy to the State Transfusion Committee and the National Haemovigilance-Coordinating Centre (NHCC), Pusat Darah Negara within a month.</div>

      <div class="rp-h">Reported by:</div>
      <table class="grid rp-t1"><tbody>
        <tr>${cell('Name:', F.in({ c: 'grow' }))}${cell('Designation:', F.in({ c: 'grow' }))}</tr>
        <tr>${cell('Email:', F.in({ c: 'grow' }))}${cell('Tel. No:', F.in({ c: 'grow' }))}</tr>
        <tr>${cell('Date:', F.date({ c: 'w40' }))}${cell('Fax No:', F.in({ c: 'grow' }))}</tr>
      </tbody></table>

      ${sec('SECTION A: PATIENT DETAILS')}
      <table class="grid rp-t2"><colgroup><col style="width:45mm"><col style="width:45mm"><col style="width:100mm"></colgroup><tbody>
        <tr>${cell('Name of Patient:', F.in({ c: 'grow', pt: 'name' })).replace('<td class="pad tl">', '<td class="pad tl" colspan="3">')}</tr>
        <tr><td class="pad tl">NRIC/ Passport No:<br>${F.in({ c: 'fw', pt: 'ic' })}</td><td class="pad tl">Age:<br>${F.in({ c: 'fw', pt: 'age' })}</td><td class="pad tl">Hospital:<br>${F.in({ c: 'fw' })}</td></tr>
        <tr><td class="pad tl">Barcode:<br>${F.in({ c: 'fw' })}</td><td class="pad tl">Gender:<br>${F.in({ c: 'fw', pt: 'sex', fmt: 'en' })}</td>
          <td class="pad tl" style="padding:0"><div class="rp-sub">Ward: ${F.in({ c: 'w50', pt: 'ward' })}</div><div class="rp-sub" style="border-top:.3mm solid #000">Department: ${F.in({ c: 'w50' })}</div></td></tr>
      </tbody></table>

      ${sec('SECTION B: TYPE OF ADVERSE EVENTS')}
      <div class="rp-b">
        <div class="rp-bl"><b>B1.</b> TRANSFUSION REACTION</div><div>${F.cb('')}<span class="xs"> (Fill up section C-J)</span></div>
        <div class="rp-bl"><b>B2.</b> ERROR IN TRANSFUSION PROCESS</div><div></div>
        <div class="rp-bl" style="padding-left:7mm">a) INCORRECT BLOOD COMPONENT TRANSFUSED</div><div>${F.cb('')}<span class="xs"> (Fill up section C-K)</span></div>
        <div class="rp-bl" style="padding-left:7mm">b) NEAR MISS</div><div>${F.cb('')}<span class="xs"> (Proceed to SECTION K1 for ‘NEAR MISS’ on page 4)</span></div>
        <div class="rp-bl" style="padding-left:7mm">c) INCIDENT</div><div>${F.cb('')}<span class="xs"> (Proceed to SECTION K2 for ‘INCIDENT’ on page 4)</span></div>
      </div>
      <div class="rp-nm xs">Near Miss: Any error that has occurred but did not cause any adverse event as it was detected prior to blood transfusion.</div>

      ${sec('SECTION C: ONSET OF ADVERSE')}
      <div class="rp-c"><b>C1.</b><span>IMMEDIATE</span><span>(within 24 hours of transfusion)</span>${F.cb('')}</div>
      <div class="rp-c"><b>C2.</b><span>DELAYED</span><span>( after 24 hours of transfusion )</span>${F.cb('')}</div>

      ${sec('SECTION D: BLOOD COMPONENTS IMPLICATED IN THE ADVERSE EVENT')}
      ${comp('D1.', 'Whole blood')}
      ${comp('D2.', 'Packed Cells', true, `Filtered:&nbsp; ${yn()}`)}
      ${comp('D3.', 'Apheresis Platelet', true, `Filtered:&nbsp; ${yn()}`)}
      ${comp('D4.', 'Random Platelet', true, `Pathogen Inactivated:&nbsp; ${yn()}`)}
      ${comp('D5.', 'Fresh Frozen Plasma', true)}
      ${comp('D6.', 'Cryoprecipitate', false, `Pathogen Inactivated:&nbsp; ${yn()}`)}
      ${comp('D7.', 'Cryosupernatant/ Liver plasma')}
      <div class="rp-d"><span class="rp-n">D8.</span><span class="rp-dn">Others (please specify)</span>${F.in({ c: 'w50' })}</div>

      ${sec('SECTION E: DETAILS OF ADVERSE EVENTS')}
      <div class="rp-e"><b>E1.</b><span>Date of transfusion: (DD/MM/YY)</span>${F.date({ c: 'w40' })}</div>
      <div class="rp-e"><b>E2.</b><span>Time transfusion started:</span>${F.in({ c: 'w25', ph: 'hh:mm' })}${F.pick(['am', 'pm'])}</div>
      <div class="rp-e"><b>E3.</b><span>Time reaction occurred:</span>${F.in({ c: 'w25', ph: 'hh:mm' })}${F.pick(['am', 'pm'])}</div>
      <div class="rp-e"><b>E4.</b><span>Volume transfused:</span>${F.in({ c: 'w25' })}<span>ml/unit</span></div>`);
  }

  function page2() {
    const gRow = (no, label, items) => `<div class="rp-g"><b>${no}</b><span>${label}</span><div class="rp-gi">${items.map(i => i === '*' ? '' : F.cb(i)).join('')}</div></div>`;
    const obs = label => `<div class="rp-ob"><b>${label[0]}</b><span>${label[1]}</span><span class="rp-obf">Temperature:${F.in({ c: 'w10' })}°C, BP:${F.in({ c: 'w15' })}, Pulse rate:${F.in({ c: 'w10' })}, RR:${F.in({ c: 'w10' })}, SPO₂:${F.in({ c: 'w10' })}</span></div>`;
    return F.page(`
      <div class="r rp-code">BTS/HV/3/2016</div>
      ${sec('SECTION F: RELEVANT CLINICAL HISTORY')}
      <div class="rp-f">
        <div class="rp-fr"><b>F1.</b><span class="rp-ft">Patient’s primary / provisional diagnosis:</span>${F.in({ c: 'grow', pt: 'diag' })}</div>
        <div class="rp-fr"><b>F2.</b><span class="rp-ft">Indication for transfusion:</span>${F.in({ c: 'grow' })}</div>
        <div class="rp-fr"><b>F3.</b><span class="rp-ft">History of pregnancy / miscarriage (if applicable):</span>${ynBox()}</div>
        <div class="rp-fr"><b>F4.</b><span class="rp-ft">a) History of previous transfusion:</span>${F.cb('YES &lt;3 mths')}${F.cb('YES &gt;3 mths')}${F.cb('NO')}${F.cb('UNKNOWN')}</div>
        <div class="rp-fr rp-ind"><span class="rp-ft">b) if YES, component transfused:</span>${ynBox()}</div>
        <div class="rp-fr rp-ind"><span class="rp-ft">c) Reaction towards transfusion:</span>${ynBox()}</div>
        <div class="rp-fr rp-ind"><span class="rp-ft">d) if YES, please describe:</span>${F.in({ c: 'grow' })}</div>
        <div class="rp-fr"><b>F5.</b><span class="rp-ft">Other relevant medical and/or surgical history:</span>${F.in({ c: 'grow' })}</div>
        <div class="rp-fr"><b>F6.</b><span class="rp-ft">Emergency crossmatch (immediate spin)</span>${ynBox()}</div>
        <div class="rp-fr"><b>F7.</b><span class="rp-ft">Transfusion with safe “O” or uncrossmatched group specific blood</span>${ynBox()}</div>
      </div>

      ${sec('SECTION G: SIGNS AND SYMPTOMS [Tick all that apply (✓)]')}
      ${gRow('G1.', 'General:', ['Chill', 'Restlessness/Anxiety', 'Rigors', 'Vomiting', 'Fever', 'Cyanosis', 'Nausea', 'Haemorrhage'])}
      <div class="rp-gx">${F.cb('Others (specify)')}${F.in({ c: 'w60' })}</div>
      ${gRow('G2.', 'Cardiovascular:', ['Chest pain', 'Palpitation'])}
      <div class="rp-gx">${F.cb('Others (specify)')}${F.in({ c: 'w60' })}</div>
      ${gRow('G3.', 'Skin:', ['Oedema', 'Jaundice', 'Flushing', 'Urticaria', 'Hives', 'Itching', 'Pallor', 'Petechiae', 'Rash'])}
      ${gRow('G4.', 'Pain:', ['Infusion site pain', 'Flank pain', 'Abdominal pain', 'Headache', 'Chest pain', 'Back pain'])}
      <div class="rp-gx">${F.cb('Other pain (specify)')}${F.in({ c: 'w60' })}</div>
      ${gRow('G5.', 'Renal:', ['Oliguria', 'Anuria', 'Dark coloured urine'])}
      ${gRow('G6.', 'Respiratory:', ['Cough', 'Hypoxia', 'Dyspnoea', 'Wheezing'])}
      <div class="rp-gx">${F.cb('Others (specify)')}${F.in({ c: 'w60' })}</div>
      ${obs(['G7.', 'Patient’s baseline observations prior to reaction:'])}
      ${obs(['G8.', 'Patient’s baseline observations at time of reaction:'])}

      ${sec('SECTION H: RELEVANT INVESTIGATIONS')}
      <div class="rp-h-r"><b>H1.</b><span>Chest X-ray findings (specify):</span>${F.in({ c: 'grow' })}</div>
      <div class="rp-h-r"><b>H2.</b><span>Relevant pre-transfusion laboratory investigation results:</span></div>
      <div class="rp-hi">${ln('Full blood count:')}${ln('Liver Function:')}${ln('Coagulation Test:')}</div>
      <div class="rp-h-r"><b>H3.</b><span>Relevant post-transfusion laboratory investigation results:</span></div>
      <div class="rp-hi">
        ${ln('Full blood count including Reticulocyte count:')}${ln('Liver Function:')}${ln('Coagulation Test:')}${ln('Red cells antibodies:')}${ln('Haptoglobin:')}
        <div class="ln-row rp-ln"><span class="ln-l">Blood C&amp;S Patient:</span>${F.pick(['POS', 'NEG'])}<span class="ln-l" style="margin-left:4mm">Organism:</span>${F.in({ c: 'grow' })}</div>
        <div class="ln-row rp-ln"><span class="ln-l">Blood C&amp;S Donor:</span>${F.pick(['POS', 'NEG'])}<span class="ln-l" style="margin-left:4mm">Organism:</span>${F.in({ c: 'grow' })}</div>
        ${ln('Urine FEME:')}
        <div style="margin-left:8mm">${F.cb('Haemoglobinuria')}${F.cb('Hematuria')}</div>
      </div>
      <div class="rp-h-r"><b>H4.</b><span>State other relevant investigations if any:</span>${F.in({ c: 'grow' })}</div>`);
  }

  NFHPD.register({
    id: 'akasia-transfusion-adverse-event-report', folder: 'akasia', order: 4,
    name: 'REPORTING FORM FOR TRANSFUSION-RELATED ADVERSE EVENT', icon: 'clipboard-list',
    code: 'BTS/HV/3/2016', orient: 'portrait', render: () => page1() + page2()
  });
  
})();
