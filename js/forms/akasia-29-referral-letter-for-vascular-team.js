/* REFERRAL LETTER FOR VASCULAR TEAM   HPD/KP/RLV45/2022 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    let medRows = '';
    for (let i = 0; i < 5; i++) {
      medRows += `
        <div class="flex" style="gap:3mm; margin-bottom:2mm">
          <div style="width:27mm">${F.in({ c: 'fw', style: 'font-size:8.5pt; padding:0' })}</div>
          <div style="width:30mm">${F.in({ c: 'fw', style: 'font-size:8.5pt; padding:0' })}</div>
          <div style="width:31mm">${F.in({ c: 'fw', style: 'font-size:8.5pt; padding:0' })}</div>
        </div>`;
    }

    return F.page(`
      <div style="font-family:Calibri, Arial, Helvetica, sans-serif; color:#000; font-size:9pt">
        <!-- Kepala Surat Rasmi Hospital Port Dickson -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; margin-bottom:1.5mm">
          <!-- Jata Negara -->
          <div style="width:26mm; flex-shrink:0">
            <img src="assets/jata-negara.png" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='assets/jata-negara.jpg';}" alt="Jata Negara" style="width:25mm; height:auto; display:block">
          </div>

          <!-- Alamat Hospital -->
          <div style="width:58mm; font-family:Arial, Helvetica, sans-serif; font-size:7pt; line-height:1.3">
            <div style="font-weight:bold; font-size:8pt">HOSPITAL PORT DICKSON</div>
            <div>KM11, JALAN PANTAI</div>
            <div>71050 SIRUSA, PORT DICKSON</div>
            <div>NEGERI SEMBILAN DARUL KHUSUS</div>
            <div>Tel &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:06-6487333</div>
            <div>Fax &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:06-6625003</div>
          </div>

          <!-- Logo HPD -->
          <div style="width:36mm; text-align:center; padding-top:1mm">
            <img src="assets/hpd-logo.png" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='assets/hpd-logo.jpg';}" alt="HPD Logo" style="width:35mm; height:auto; display:inline-block">
          </div>

          <!-- Logo SIRIM & IQNet -->
          <div style="width:34mm; text-align:center">
            <img src="assets/sirim-iqnet.png" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='assets/sirim-iqnet.jpg';}" alt="SIRIM IQNet" style="width:33mm; height:auto; border:0.6pt solid #000; display:inline-block">
            <div style="font-family:Arial, Helvetica, sans-serif; font-size:4.5pt; font-weight:bold; line-height:1.2; margin-top:0.5mm">
              CERTIFIED TO ISO 9001 : 2015<br>CERT. NO.: MY-QMS 03160
            </div>
          </div>
        </div>

        <div style="border-top:1.2pt solid #000; margin-bottom:4mm"></div>

        <!-- Tajuk & Kotak Kod -->
        <div class="c" style="font-weight:bold; font-size:10pt; margin-bottom:2mm; padding-right:24mm">
          REFERRAL LETTER FOR VASCULAR TEAM
        </div>

        <div class="r" style="margin-bottom:2mm">
          <span style="display:inline-block; border:1.2pt solid #000; padding:1.2mm 5mm; font-weight:bold; font-size:8pt">HPD/KP/RLV45/2022</span>
        </div>

        <!-- Kandungan Surat -->
        <div style="padding-left:4mm; padding-right:4mm">
          <div style="margin-bottom:6mm">To,</div>

          <div style="line-height:1.4; margin-bottom:7mm">
            <div>Vascular surgeon</div>
            <div>Vascular team</div>
            <div class="ln-row" style="width:42mm">
              <span class="ln-l">Hospital</span>
              ${F.in({ c: 'grow', style: 'font-size:9pt; padding:0' })}
            </div>
          </div>

          <div style="margin-bottom:2.5mm">Dear doctor,</div>

          <div style="padding-left:12mm; line-height:1.9; margin-bottom:7mm; width:86mm">
            <div class="ln-row"><span class="ln-l">Name: &nbsp;</span>${F.in({ c: 'grow', pt: 'name', style: 'font-size:9pt' })}</div>
            <div class="ln-row"><span class="ln-l">IC: &nbsp;</span>${F.in({ c: 'grow', pt: 'ic', style: 'font-size:9pt' })}</div>
          </div>

          <div style="margin-bottom:3.5mm">Thankyou for seeing this patient with the following medical problems:</div>

          <!-- Senarai Masalah Perubatan -->
          <div style="padding-left:36mm; line-height:1.45; margin-bottom:3.5mm">
            <div class="flex"><span style="min-width:6.5mm">1)</span><span>End Stage renal disease/Advanced-Kidney Disease</span></div>
            <div class="flex"><span style="min-width:6.5mm">2)</span><span>Diabetes</span></div>
            <div class="flex"><span style="min-width:6.5mm">3)</span><span>Hypertension</span></div>
            <div class="flex"><span style="min-width:6.5mm">4)</span><span>Ischemicheartdisease</span></div>
            <div class="flex" style="align-items:center">
              <span style="min-width:6.5mm">5)</span>
              <span>Others</span>
              ${F.in({ style: 'width:34mm; font-size:9pt; padding:0 1mm' })}
            </div>
          </div>

          <div style="line-height:1.45; margin-bottom:4mm">
            He/she has opted hemodialysis as long term renal replacement therapy.I would be grateful if you could see<br>
            him/her for vascular access creation.
          </div>

          <!-- Additional Notes -->
          <div style="margin-bottom:4mm">Additional notes:</div>
          <div style="line-height:2.1; margin-bottom:5mm">
            <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:9pt' })}</div>
            <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:9pt' })}</div>
          </div>

          <!-- Laboratory Investigations -->
          <div style="margin-bottom:3.5mm">Laboratory investigations:</div>
          <div class="flex" style="align-items:center; gap:2mm; margin-bottom:4mm">
            <div class="ln-row" style="width:37mm"><span class="ln-l">Hemoglobin: &nbsp;</span>${F.in({ c: 'grow', style: 'font-size:9pt; padding:0' })}</div>
            <div class="ln-row" style="width:29mm"><span class="ln-l">Platelet: &nbsp;</span>${F.in({ c: 'grow', style: 'font-size:9pt; padding:0' })}</div>
            <div class="ln-row" style="width:30mm"><span class="ln-l">urea: &nbsp;</span>${F.in({ c: 'grow', style: 'font-size:9pt; padding:0' })}</div>
            <div class="ln-row" style="width:37mm"><span class="ln-l">Creatinine</span>${F.in({ c: 'grow', style: 'font-size:9pt; padding:0' })}</div>
          </div>

          <!-- Viral Status -->
          <div style="line-height:1.55; margin-bottom:3mm">
            <div class="flex">
              <span style="min-width:24mm">Viral status:</span>
              <span style="min-width:24mm">hepatitis B</span>
              <span>positive/negative</span>
            </div>
            <div class="flex">
              <span style="min-width:24mm"></span>
              <span style="min-width:24mm">Hepatitis C</span>
              <span>positive/negative</span>
            </div>
            <div class="flex">
              <span style="min-width:24mm"></span>
              <span style="min-width:24mm">HIV</span>
              <span>positive/negative</span>
            </div>
          </div>

          <!-- Medications -->
          <div style="padding-left:1.5mm; margin-bottom:4.5mm">
            <div style="margin-bottom:2.5mm">Medications:</div>
            ${medRows}
          </div>

          <!-- Penutup -->
          <div style="padding-left:1.5mm; line-height:2; margin-bottom:7mm">
            <div>Thank you</div>
            <div>Yours sincerely</div>
          </div>
        </div>

        <!-- Kotak Kaki Laman Web & Email -->
        <div style="border:0.9pt solid #000; padding:1.5mm 10mm; font-weight:bold; font-size:9pt; display:flex; justify-content:space-between; align-items:center">
          <div>Laman web : <span style="color:#0563c1; text-decoration:underline">http://hpd.moh.gov.my</span></div>
          <div style="padding-right:16mm">Email : hpd@moh.gov.my</div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-referral-letter-for-vascular-team', folder: 'akasia', order: 29,
    name: 'REFERRAL LETTER FOR VASCULAR TEAM', icon: 'file-text',
    code: 'HPD/KP/RLV45/2022', orient: 'portrait', render
  });
})();