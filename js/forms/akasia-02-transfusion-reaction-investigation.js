/* REQUEST FORM FOR TRANSFUSION REACTION INVESTIGATION (BLOOD AND BLOOD COMPONENTS)   BTS/TR/2/2016
   A4 portrait, 2 pages. Instructions are printed text; sections i - xiii are fill-in. */
(function () {
  const F = NFHPD.F;
  const item = (no, html) => `<div class="tr-it"><span class="tr-no">${no}</span><div class="tr-b">${html}</div></div>`;
  const ln = (label, html) => `<div class="ln-row"><span class="ln-l">${label}</span>${html}</div>`;

  function page1() {
    return F.page(`
      <div class="r sm">BTS/TR/2/2016</div>
      <div class="c tr-title">REQUEST FORM FOR TRANSFUSION REACTION INVESTIGATION<br>(BLOOD&nbsp; AND BLOOD COMPONENTS)</div>

      <div class="tr-ins">
        <div class="tr-i1"><span>1.</span><div>When a patient has an adverse reaction to any blood or blood component, STOP transfusion immediately. URGENTLY inform the doctor in charge of the patient and the Blood Bank.</div></div>
        <div class="tr-i1"><span>2.</span><div>Report all reactions and do the following:</div></div>
        <div class="tr-i2"><span>2.1</span><div>Preserve the blood bag and giving set with all attached labels. Seal it securely and send immediately to the Blood Bank.</div></div>
        <div class="tr-i2"><span>2.2</span><div>Send the following samples for transfusion reaction investigation to the Blood Bank or relevant laboratory.
          <div class="tr-s">a. Post-transfusion sample 1 (immediately)<br>&nbsp;&nbsp;&nbsp;&nbsp;I.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10 mls of blood in EDTA bottle<br>&nbsp;&nbsp;&nbsp;II.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10 mls of urine for haemoglobinuria</div>
          <div class="tr-s">b. Post-transfusion sample II (after 24 hours)<br>&nbsp;&nbsp;&nbsp;&nbsp;I.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10 mls of blood in EDTA bottle<br>&nbsp;&nbsp;&nbsp;II.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10 mls of urine for haemoglobinuria</div></div></div>
        <div class="tr-i2"><span>2.3</span><div>Please send for other appropriate investigations if necessary.</div></div>
        <div class="tr-i2"><span>2.4</span><div>Please refer to Section 10: Adverse effect of transfusion in Handbook on Clinical Use of Blood for details.</div></div>
      </div>

      <div class="tr-fields">
        <div class="flex"><div class="grow">${ln('Hospital:', F.in({ c: 'grow' }))}</div><div class="grow">${ln('Ward/Clinic:', F.in({ c: 'grow', pt: 'ward' }))}</div></div>
        <div class="flex"><div class="grow">${ln('Patient\'s&nbsp; name:', F.in({ c: 'grow', pt: 'name' }))}</div><div class="grow">${ln('IC/Passport No:', F.in({ c: 'grow', pt: 'ic' }))}</div></div>
        <div class="flex"><div class="grow">${ln('Race:', F.in({ c: 'grow', pt: 'race' }))}</div><div class="grow">${ln('Age:', F.in({ c: 'grow', pt: 'age' }))}</div><div class="grow">${ln('Sex:', F.in({ c: 'grow', pt: 'sex', fmt: 'en' }))}</div></div>
        ${ln('Diagnosis', F.in({ c: 'grow', pt: 'diag' }))}
      </div>

      <div class="tr-list">
        ${item('i.', ln('Date and time transfusion started', F.in({ t: 'datetime-local', c: 'w50' })))}
        ${item('ii.', ln('Date and time onset of reaction', F.in({ t: 'datetime-local', c: 'w50' })))}
        ${item('iii.', ln('Blood/ Blood Component Serial No.', F.in({ c: 'grow' })))}
        ${item('iv.', ln('Volume Blood/ Blood Component transfused', F.in({ c: 'grow' })))}
        ${item('v.', `<div class="flex"><div class="ln-row"><span class="ln-l">Blood Pressure: Before transfusion</span>${F.in({ c: 'w20' })}</div><div class="ln-row"><span class="ln-l">After transfusion</span>${F.in({ c: 'w20' })}</div></div>`)}
        ${item('vi.', `<div class="flex"><div class="ln-row"><span class="ln-l">Temperature: Before transfusion</span>${F.in({ c: 'w20' })}</div><div class="ln-row"><span class="ln-l">After transfusion</span>${F.in({ c: 'w20' })}</div></div>`)}
      </div>
      <div class="r sm" style="margin-top:20mm">Page 1 of 2</div>`);
  }

  function page2() {
    const sym = (l) => F.cb(l, { c: 'tr-sym' });
    return F.page(`
      <div class="r sm">BTS/TR/2/2016</div>
      <div class="tr-list" style="margin-top:6mm">
        ${item('vii.', `<div>Nature of Reaction: Tick off (✓) the positive symptoms/signs.</div>
          <div class="tr-sg">
            <div>${sym('Fever')}</div><div>${sym('Shock')}</div><div>${sym('Haematuria')}</div>
            <div>${sym('Chills /Rigors')}</div><div>${sym('Jaundice')}</div><div>${sym('Haemoglobinuria')}</div>
            <div>${sym('Urticaria')}</div><div>${sym('Dyspnoea')}</div><div></div>
          </div>
          <div style="margin:2mm 0 0 38mm">${F.cb('(Location of pain if present')}${F.in({ c: 'w30' })})</div>`)}
        ${item('viii.', `<div class="ln-row"><span class="ln-l">Solution used for starting IV drip: - N.Saline / 5% Dextrose / Others</span>${F.in({ c: 'grow' })}</div>`)}
        ${item('ix.', `<div>History of previous transfusion: &nbsp;${F.pick(['Yes', 'No'])}</div>${ln('Date of last transfusion:', F.date({ c: 'w50' }))}`)}
        ${item('x.', `<div>History of previous transfusion reaction if any:</div>${F.ta(2)}`)}
        ${item('xi.', `<div>Medication (If any, please specify):</div>${F.ta(2)}`)}
        ${item('xii.', `<div class="flex start">
            <div class="grow">Applicable for female patients<br>ONLY: History of pregnancy:<br>${F.pick(['Yes', 'No'])} History of abortion:<br>${F.pick(['Yes', 'No'])}</div>
            <div class="grow">${ln('No. of pregnancies:', F.in({ c: 'w25' }))}${ln('No. of abortions:', F.in({ c: 'w25' }))}</div></div>`)}
        ${item('xiii.', `${ln('History of transplant:', F.in({ c: 'grow' }))}${ln('Date of transplant:', F.date({ c: 'w50' }))}`)}
      </div>

      <div class="flex" style="margin-top:14mm">
        <div class="ln-row grow"><span class="ln-l">Date:</span>${F.date({ c: 'w40' })}</div>
        <div class="grow">
          <div class="ln-row"><span class="ln-l">Signature:</span><span style="flex:1;border-bottom:.25mm dotted #222;height:8mm"></span></div>
          <div class="ln-row"><span class="ln-l">Name:</span>${F.in({ c: 'grow' })}</div>
        </div>
      </div>
      <div class="tr-send c">PLEASE SEND THIS FORM TO THE BLOOD BANK WITH ALL<br>REQUIRED SAMPLES FOR INVESTIGATION</div>
      <div class="r sm" style="margin-top:6mm">Page 2 of 2</div>`);
  }

  NFHPD.register({
    id: 'akasia-transfusion-reaction-investigation', folder: 'akasia', order: 2,
    name: 'REQUEST FORM FOR TRANSFUSION REACTION INVESTIGATION', icon: 'test-tube',
    code: 'BTS/TR/2/2016', orient: 'portrait', render: () => page1() + page2()
  });
  
})();
