/* KAUNSELING RAWATAN “RENAL REPLACEMENT THERAPY”   HPD/KP/KRRT48/2022 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const circleCheck = (id, size = 3.5) => `
      <input type="checkbox" id="${id}" style="appearance:none; -webkit-appearance:none; width:${size}mm; height:${size}mm; border:1.3pt solid #000; border-radius:50%; margin:0; display:inline-grid; place-content:center; cursor:pointer; flex-shrink:0"
        onchange="this.style.background=this.checked?'radial-gradient(#000 45%, transparent 50%)':'transparent'">`;

    const circleRadio = (group, val, size = 3.5) => `
      <input type="radio" name="${group}" value="${val}" style="appearance:none; -webkit-appearance:none; width:${size}mm; height:${size}mm; border:1.3pt solid #000; border-radius:50%; margin:0; display:inline-grid; place-content:center; cursor:pointer; flex-shrink:0"
        onchange="document.querySelectorAll('input[name=\\'${group}\\']').forEach(el=>el.style.background=el.checked?'radial-gradient(#000 45%, transparent 50%)':'transparent')">`;

    return F.page(`
      <div style="font-family:Calibri, Arial, Helvetica, sans-serif; color:#000; font-size:9pt">
        <div class="r" style="margin-bottom:0.5mm">
          <span style="display:inline-block; border:1.1pt solid #000; padding:1mm 4.5mm; font-family:Arial, Helvetica, sans-serif; font-size:8.5pt">HPD/KP/KRRT48/2022</span>
        </div>

        <div class="c" style="font-size:9.5pt; line-height:1.35; margin-bottom:3mm; padding-left:10mm">
          <div>KLINIK NEFROLOGI HOSPITAL PORT</div>
          <div>DICKSON</div>
        </div>

        <div class="c" style="font-size:10.5pt; margin-bottom:4mm">
          KAUNSELING RAWATAN “RENAL REPLACEMENT THERAPY”
        </div>

        <!-- Maklumat Rujukan & Waris -->
        <div style="font-size:9.5pt; line-height:1.35; margin-bottom:2mm">
          <div>TEMPAT: KLINIK NEPHROLOGI HOSPITAL</div>
          <div style="padding-left:19mm">PORT DICKSON</div>
          <div class="ln-row" style="width:108mm; margin-top:0.5mm">
            <span class="ln-l">TARIKH DI RUJUK: &nbsp;</span>
            ${F.date({ c: 'grow', style: 'font-size:9.5pt' })}
          </div>
          <div class="ln-row" style="width:108mm; margin-top:0.5mm">
            <span class="ln-l">DIRUJUK OLEH : &nbsp;&nbsp;</span>
            ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
          </div>

          <div class="ln-row" style="width:108mm; margin-top:3.5mm">
            <span class="ln-l">TARIKH / MASA TEMUJANJI: &nbsp;</span>
            ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
          </div>
          <div class="ln-row" style="width:108mm; margin-top:0.5mm">
            <span class="ln-l">NAMA WARIS: &nbsp;</span>
            ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
          </div>
          <div class="ln-row" style="width:108mm; padding-left:26mm; margin-top:1mm">
            ${F.in({ c: 'fw', style: 'font-size:9.5pt' })}
          </div>
          <div class="ln-row" style="width:108mm; padding-left:26mm; margin-top:1mm">
            ${F.in({ c: 'fw', style: 'font-size:9.5pt' })}
          </div>
        </div>

        <div style="border-top:1.5pt solid #000; margin:2.5mm 0 3.5mm"></div>

        <!-- Status Pembiayaan -->
        <div class="flex" style="align-items:center; justify-content:center; gap:5mm; font-size:9pt; margin-bottom:4mm">
          <span>STATUS PEMBIYAYAAN:</span>
          <label style="display:inline-flex; align-items:center; gap:2mm; cursor:pointer">${circleRadio('akasia_krrt_biaya', 'TIADA/SENDIRI', 3.8)}<span>TIADA/SENDIRI</span></label>
          <label style="display:inline-flex; align-items:center; gap:2mm; cursor:pointer">${circleRadio('akasia_krrt_biaya', 'JPA', 3.8)}<span>JPA</span></label>
          <label style="display:inline-flex; align-items:center; gap:2mm; cursor:pointer">${circleRadio('akasia_krrt_biaya', 'SOCSO', 3.8)}<span>SOCSO</span></label>
          <label style="display:inline-flex; align-items:center; gap:2mm; cursor:pointer">${circleRadio('akasia_krrt_biaya', 'BAITULMAL', 3.8)}<span>BAITULMAL</span></label>
        </div>

        <!-- 1. Peritoneal Dialisis (CAPD) -->
        <div style="margin-bottom:5mm">
          <div style="font-size:9.5pt; margin-bottom:2.5mm">Peritoneal Dialisis (CAPD)</div>
          <div class="ln-row" style="width:94mm; margin-bottom:3.5mm">
            <span class="ln-l">DiBeri Oleh: &nbsp;</span>
            ${F.in({ c: 'grow', style: 'font-size:9pt' })}
          </div>

          <div class="flex" style="padding-left:6mm; margin-bottom:3mm; font-size:8.5pt; line-height:1.7">
            <div style="width:92mm">
              <div class="flex" style="align-items:center; gap:2.5mm">${circleCheck('akasia_krrt_capd_1')}<span>Penerangan Kaedah Rawatan</span></div>
              <div class="flex" style="align-items:center; gap:2.5mm">${circleCheck('akasia_krrt_capd_2')}<span>Penerangan Pembedahan “Tenckhoff Catherer”</span></div>
            </div>
            <div class="grow">
              <div class="flex" style="align-items:center; gap:2.5mm">${circleCheck('akasia_krrt_capd_3')}<span>Penerangan Kepentingan Kebersihan Diri</span></div>
              <div class="flex" style="align-items:center; gap:2.5mm">${circleCheck('akasia_krrt_capd_4')}<span>Penerangan Kebersihan Rumah</span></div>
            </div>
          </div>

          <!-- Penilaian Penglihatan & Dextrity -->
          <div class="flex" style="justify-content:center; gap:12mm; font-size:8.5pt; margin-bottom:3.5mm">
            <div class="flex" style="align-items:center; gap:1.5mm">
              <span>Penilaian Penglihatan: Baik</span>
              ${circleRadio('akasia_krrt_lihat', 'Baik', 3.4)}
              <span style="margin-left:1.5mm">Tidak</span>
              ${circleRadio('akasia_krrt_lihat', 'Tidak', 3.4)}
            </div>
            <div class="flex" style="align-items:center; gap:1.5mm">
              <span>Penilaian Dextrity : Baik</span>
              ${circleRadio('akasia_krrt_dex', 'Baik', 3.4)}
              <span style="margin-left:2mm">Tidak</span>
              ${circleRadio('akasia_krrt_dex', 'Tidak', 3.4)}
            </div>
          </div>

          <!-- Komen CAPD -->
          <div style="font-size:8.5pt; line-height:1.8">
            <div class="ln-row">
              <span class="ln-l" style="min-width:19mm">KOMEN:</span>
              ${F.in({ c: 'grow', style: 'font-size:8.5pt' })}
            </div>
            <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:8.5pt' })}</div>
            <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:8.5pt' })}</div>
          </div>
        </div>

        <!-- 2. Hemodialisis (HD) -->
        <div style="margin-bottom:5.5mm">
          <div style="font-size:9.5pt; margin-bottom:2.5mm">Hemodialisis (HD)</div>
          <div class="ln-row" style="width:94mm; margin-bottom:3.5mm">
            <span class="ln-l">Diberi Oleh: &nbsp;</span>
            ${F.in({ c: 'grow', style: 'font-size:9pt' })}
          </div>

          <div class="flex" style="padding-left:7mm; margin-bottom:3.5mm; font-size:8.5pt; align-items:flex-start">
            <div class="flex" style="width:90mm; align-items:center; gap:2.5mm">
              ${circleCheck('akasia_krrt_hd_1')}
              <span>Penerangan Kaedah Rawatan</span>
            </div>
            <div class="flex grow" style="align-items:flex-start; gap:2.5mm; line-height:1.3">
              ${circleCheck('akasia_krrt_hd_2')}
              <span>Penerangan Pembedahan dan Jagaan Ases<br>Vaskular</span>
            </div>
          </div>

          <!-- Komen HD -->
          <div style="font-size:8.5pt; line-height:1.8">
            <div class="ln-row">
              <span class="ln-l">KOMEN: &nbsp;</span>
              ${F.in({ c: 'grow', style: 'font-size:8.5pt' })}
            </div>
            <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:8.5pt' })}</div>
          </div>
        </div>

        <!-- 3. Transplant & Viral Status -->
        <div>
          <div class="flex" style="justify-content:space-between; align-items:flex-start; margin-bottom:1.5mm">
            <!-- Kiri: Transplant -->
            <div style="width:96mm">
              <div style="font-size:9.5pt; text-decoration:underline; margin-bottom:2.5mm">Transplant</div>
              <div class="ln-row" style="width:82mm; margin-bottom:4.5mm">
                <span class="ln-l">Diberi Oleh: &nbsp;</span>
                ${F.in({ c: 'grow', style: 'font-size:9pt' })}
              </div>

              <div style="padding-left:3mm; font-size:8.5pt">
                <div class="flex" style="align-items:center; gap:2.5mm; margin-bottom:1mm">
                  ${circleCheck('akasia_krrt_tx_1')}
                  <span>Penerangan Kebaikan Transplan</span>
                </div>
                <div class="flex" style="padding-left:23mm; align-items:flex-start; gap:5mm">
                  <span>Potensi “Donor”</span>
                  <div style="font-family:'Times New Roman', Times, serif; font-size:7pt; line-height:1.5">
                    <label style="display:flex; align-items:center; gap:2.5mm; cursor:pointer">${circleRadio('akasia_krrt_donor', 'ADA', 3.2)}<span>ADA</span></label>
                    <label style="display:flex; align-items:center; gap:2.5mm; cursor:pointer; margin-top:0.5mm">${circleRadio('akasia_krrt_donor', 'TIADA', 3.2)}<span>TIADA</span></label>
                  </div>
                </div>
              </div>
            </div>

            <!-- Kanan: Kotak Viral Status -->
            <div style="width:74mm; border:1.1pt solid #000; padding:1.5mm 2.5mm 2mm; margin-top:2mm">
              <div style="font-weight:bold; font-size:8.5pt">VIRAL STATUS</div>
              <div class="ln-row" style="font-size:8pt; margin-bottom:1mm">
                <span class="ln-l">DATE OF RESULT: &nbsp;</span>
                ${F.date({ c: 'grow', style: 'font-size:8pt; padding:0' })}
              </div>
              <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:7.5pt">
                <colgroup>
                  <col style="width:34%">
                  <col style="width:33%">
                  <col style="width:33%">
                </colgroup>
                <thead>
                  <tr>
                    <th style="border:0.8pt solid #000; height:4.2mm"></th>
                    <th style="border:0.8pt solid #000; height:4.2mm; font-weight:normal; text-align:left; padding-left:1.5mm">POSITIVE</th>
                    <th style="border:0.8pt solid #000; height:4.2mm; font-weight:normal; text-align:left; padding-left:1.5mm">NEGATIVE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="border:0.8pt solid #000; height:4.2mm; padding-left:1.5mm">HEP B</td>
                    <td style="border:0.8pt solid #000; text-align:center">${F.in({ c: 'fw c', style: 'font-size:7.5pt; padding:0' })}</td>
                    <td style="border:0.8pt solid #000; text-align:center">${F.in({ c: 'fw c', style: 'font-size:7.5pt; padding:0' })}</td>
                  </tr>
                  <tr>
                    <td style="border:0.8pt solid #000; height:4.2mm; padding-left:1.5mm">HEP C</td>
                    <td style="border:0.8pt solid #000; text-align:center">${F.in({ c: 'fw c', style: 'font-size:7.5pt; padding:0' })}</td>
                    <td style="border:0.8pt solid #000; text-align:center">${F.in({ c: 'fw c', style: 'font-size:7.5pt; padding:0' })}</td>
                  </tr>
                  <tr>
                    <td style="border:0.8pt solid #000; height:4.2mm; padding-left:1.5mm">HIV</td>
                    <td style="border:0.8pt solid #000; text-align:center">${F.in({ c: 'fw c', style: 'font-size:7.5pt; padding:0' })}</td>
                    <td style="border:0.8pt solid #000; text-align:center">${F.in({ c: 'fw c', style: 'font-size:7.5pt; padding:0' })}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Komen Transplant -->
          <div style="font-size:8.5pt; line-height:1.8">
            <div class="ln-row">
              <span class="ln-l">KOMEN: &nbsp;</span>
              ${F.in({ c: 'grow', style: 'font-size:8.5pt' })}
            </div>
            <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:8.5pt' })}</div>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-kaunseling-rawatan-rrt', folder: 'akasia', order: 28,
    name: 'KAUNSELING RAWATAN “RENAL REPLACEMENT THERAPY”', icon: 'message-square',
    code: 'HPD/KP/KRRT48/2022', orient: 'portrait', render
  });
})();