/* MEMO FOR OUTPATIENT MONITORING   HPD/KP/MOM49/2022 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const circleCheck = (id) => `
      <input type="checkbox" id="${id}" style="appearance:none; -webkit-appearance:none; width:3.6mm; height:3.6mm; border:1.1pt solid #000; border-radius:50%; margin:0; display:inline-grid; place-content:center; cursor:pointer; flex-shrink:0"
        onchange="this.style.background=this.checked?'radial-gradient(#000 45%, transparent 50%)':'transparent'">`;

    let medRows = '';
    for (let i = 0; i < 5; i++) {
      medRows += `
        <div class="flex" style="gap:9mm; margin-bottom:2.8mm">
          <div style="width:41mm">${F.in({ c: 'fw', style: 'font-size:9.5pt' })}</div>
          <div style="width:52mm">${F.in({ c: 'fw', style: 'font-size:9.5pt' })}</div>
          <div style="width:49mm">${F.in({ c: 'fw', style: 'font-size:9.5pt' })}</div>
        </div>`;
    }

    return F.page(`
      <div style="font-family:Calibri, Arial, Helvetica, sans-serif; color:#000; font-size:10pt">
        <!-- Tajuk & Kotak Kod -->
        <div class="flex" style="justify-content:space-between; align-items:center; margin-top:4mm; margin-bottom:10mm; padding-left:20mm">
          <div style="font-weight:bold; font-size:13pt; letter-spacing:0.2px">MEMO FOR OUTPATIENT MONITORING</div>
          <div style="border:1.2pt solid #000; padding:1.2mm 7.5mm; font-size:9.5pt">HPD/KP/MOM49/2022</div>
        </div>

        <div style="padding-left:4mm">
          <!-- Penerima -->
          <div style="margin-bottom:5mm">To</div>

          <div style="line-height:2; margin-bottom:7mm; width:76mm">
            <div class="ln-row"><span class="ln-l">Klinik kesihatan</span>${F.in({ c: 'grow', style: 'font-size:10pt' })}</div>
            <div class="ln-row"><span class="ln-l">Hospital</span>${F.in({ c: 'grow', style: 'font-size:10pt' })}</div>
          </div>

          <!-- Name & IC -->
          <div style="line-height:2; margin-bottom:7mm; width:110mm">
            <div class="ln-row"><span class="ln-l">Name:</span>${F.in({ c: 'grow', pt: 'name', style: 'font-size:10pt; border-bottom:none' })}</div>
            <div class="ln-row"><span class="ln-l">IC:</span>${F.in({ c: 'grow', pt: 'ic', style: 'font-size:10pt; border-bottom:none' })}</div>
          </div>

          <!-- Known case of -->
          <div style="margin-bottom:3.5mm">Thank you for seeing this patient, known case of</div>
          <div style="line-height:2.1; margin-bottom:9mm; width:70mm">
            <div class="ln-row"><span class="ln-l">1. &nbsp;</span>${F.in({ c: 'grow', style: 'font-size:10pt' })}</div>
            <div class="ln-row"><span class="ln-l">2. &nbsp;</span>${F.in({ c: 'grow', style: 'font-size:10pt' })}</div>
            <div class="ln-row"><span class="ln-l">3. &nbsp;</span>${F.in({ c: 'grow', style: 'font-size:10pt' })}</div>
          </div>

          <!-- 3 Pilihan Pemantauan -->
          <div style="font-size:9.5pt; line-height:2.2; margin-bottom:9mm">
            <div class="flex" style="align-items:center">
              <div class="flex" style="align-items:center; width:108mm; gap:2mm">
                ${circleCheck('akasia_mom_bp')}
                <span>Blood pressure monitoring for</span>
                ${F.in({ style: 'width:15mm; text-align:center; font-size:9.5pt; padding:0' })}
                <span>day (s)/week</span>
              </div>
              <div class="ln-row" style="width:62mm">
                <span class="ln-l">Reason: &nbsp;</span>
                ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
              </div>
            </div>

            <div class="flex" style="align-items:center">
              <div class="flex" style="align-items:center; width:108mm; gap:2mm">
                ${circleCheck('akasia_mom_bg')}
                <span>Blood glucose monitoring for</span>
                ${F.in({ style: 'width:16mm; text-align:center; font-size:9.5pt; padding:0' })}
                <span>day(s)/week</span>
              </div>
              <div class="ln-row" style="width:62mm">
                <span class="ln-l">Reason: &nbsp;</span>
                ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
              </div>
            </div>

            <div class="flex" style="align-items:center">
              <div class="flex" style="align-items:center; width:108mm; gap:2mm">
                ${circleCheck('akasia_mom_rp')}
                <span>Repeat renal profile/full blood count in</span>
                ${F.in({ style: 'width:14mm; text-align:center; font-size:9.5pt; padding:0' })}
                <span>day(s) /week</span>
              </div>
              <div class="ln-row" style="width:62mm">
                <span class="ln-l">Reason: &nbsp;</span>
                ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
              </div>
            </div>
          </div>

          <!-- Medications -->
          <div style="margin-bottom:5mm">Medications:</div>
          <div style="margin-bottom:13mm">
            ${medRows}
          </div>

          <!-- Penutup & Tandatangan -->
          <div style="padding-left:2mm; line-height:1.9">
            <div style="margin-bottom:5mm">Thank you for assisting us in managing this patient.</div>
            <div style="width:68mm">
              <div class="cs-sig"><div class="cs-sigline"></div></div>
              <div>Nephrology Clinic</div>
              <div>Hospital Port Dickson</div>
            </div>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-memo-for-outpatient-monitoring', folder: 'akasia', order: 31,
    name: 'MEMO FOR OUTPATIENT MONITORING', icon: 'file-text',
    code: 'HPD/KP/MOM49/2022', orient: 'portrait', render
  });
})();