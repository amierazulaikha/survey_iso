/* CONSENT FORM FOR BLOOD OR BLOOD COMPONENT TRANSFUSION (ENGLISH)   pBTS/TC/2/2016 - A4 portrait */
(function () {
  const F = NFHPD.F;
  const sig = (label, extra = '') => `<div class="cs-sig"><div class="cs-sigline">${extra}</div><div>${label}</div></div>`;

  function render() {
    return F.page(`
      <div class="r">pBTS/TC/2/2016</div>
      <h1 class="c cs-title">CONSENT FORM FOR BLOOD OR<br>BLOOD COMPONENT TRANSFUSION</h1>

      <div class="cs-block">
        <div class="flex start">
          <div class="grow">
            <div class="ln-row"><span class="ln-l">Patient’s Name:</span>${F.in({ c: 'grow', pt: 'name' })}</div>
            <div class="ln-row" style="margin-top:3mm"><span class="ln-l">Identity Card No.:</span></div>
            <div style="margin:1.5mm 0 4mm">${F.boxes(12, { pt: 'ic', inputmode: 'numeric' })}</div>
          </div>
          <div style="width:65mm;padding-left:6mm">
            <div class="ln-row"><span class="ln-l">Date:</span>${F.date({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">Age:</span>${F.in({ c: 'grow', pt: 'age' })}</div>
            <div class="ln-row" style="margin-top:4mm"><span class="ln-l">Sex:</span>
              ${F.cb('Male', { pt: 'sex', v: 'M' })}${F.cb('Female', { pt: 'sex', v: 'F' })}</div>
          </div>
        </div>

        <div class="ln-row"><span class="ln-l">Address:</span>${F.in({ c: 'grow', pt: 'addr' })}</div>
        ${F.in({ c: 'fw' })}
        <div class="ln-row"><span class="ln-l">Attending Medical Practitioner: Dr.</span>${F.in({ c: 'grow' })}</div>
        <div class="ln-row" style="margin-top:3mm"><span class="ln-l">Identity Card No.:</span>${F.in({ c: 'grow' })}</div>
      </div>

      <p class="cs-p">I, the above-named/ parent/ guardian/ spouse/ next of kin of the above-named*, have been informed of the need for a blood transfusion of the patient. The attending medical practitioner has explained to me the risk and benefits involved in the transfusion as well as answering all my inquiries satisfactorily. I understand that despite testing and screening on the blood/blood components for HIV, Hepatitis B, Hepatitis C and Syphilis according to established standard, there are still risks of developing the disease. I also understand that unavoidable complications of transfusion may also occur.</p>

      <div class="flex start cs-sigs" style="margin-top:8mm">
        ${sig('Signature of the patient/<br>guardian/ spouse/ next of kin*')}
        ${sig('Signature of Attending parent/<br><span style="padding-left:6mm">Medical Practitioner</span>')}
      </div>

      <div class="ln-row" style="margin-top:4mm"><span class="ln-l">Name of parent/ guardian/ spouse/ next of kin**:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row"><span class="ln-l" style="min-width:74mm">Identity Card No. of the above</span><span class="ln-l">:</span>${F.in({ c: 'grow' })}</div>

      <p class="cs-p" style="margin-top:4mm">I was present while the above matter was explained to the patient/ parent/ guardian/ spouse/ next of kin* whose signature appears above. In my opinion, the person referred to has understood the contents of this form and agreed to the transfusion willingly.</p>

      <div class="cs-sigs" style="margin-top:8mm">${sig('Signature of witness')}</div>
      <div class="ln-row"><span class="ln-l">Nama of witness:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row" style="margin-top:2mm"><span class="ln-l">Identity Card No.:</span>${F.in({ c: 'grow' })}</div>

      <div class="xs" style="margin-top:4mm">* &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; delete appriopriately<br>** &nbsp;&nbsp;&nbsp;&nbsp; if necessary</div>`);
  }

  NFHPD.register({
    id: 'akasia-blood-transfusion-consent-en', folder: 'akasia', order: 23,
    name: 'CONSENT FORM FOR BLOOD OR BLOOD COMPONENT TRANSFUSION (ENGLISH)', icon: 'droplet',
    code: 'pBTS/TC/2/2016', orient: 'portrait', render
  });
})();