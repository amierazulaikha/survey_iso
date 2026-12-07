/* WAD MEDIKAL (MULTIDISIPLIN) UNIT RAWATAN PESAKIT DALAM   HPD/PDP/URPD-06 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const bracket = () =>
      `<span style="display:inline-flex; align-items:center">(${F.in({ style: 'width:9mm; text-align:center; font-size:9pt; padding:0' })})</span>`;
    const tarikhField = () =>
      `<span style="display:inline-flex; align-items:center; margin-left:1.5mm">TARIKH :${F.in({ style: 'width:26mm; font-size:9pt; padding:0 1mm' })}</span>`;

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000; font-size:9pt; line-height:1.55">
        <div style="font-size:9pt; margin-bottom:2mm">HPD/PDP/URPD-06</div>

        <div class="c" style="font-size:10pt; line-height:2.1; margin-bottom:4mm">
          <div>WAD &nbsp;MEDIKAL (MULTIDISIPLIN) UNIT RAWATAN PESAKIT DALAM</div>
          <div>HOSPITAL PORT DICKSON</div>
        </div>

        <div style="margin-bottom:3.5mm">SENARAI SEMAK (CHECKLIST)</div>

        <!-- Item 1 - 6 -->
        <div style="padding-left:6mm">
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">1.</span>
            <span class="ln-l" style="min-width:48mm">NAMA</span>
            <span class="ln-l">:</span>
            ${F.in({ pt: 'name', style: 'width:62mm; font-size:9pt' })}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">2.</span>
            <span class="ln-l" style="min-width:48mm">NO.KAD PENGENALAN</span>
            <span class="ln-l">:</span>
            ${F.in({ pt: 'ic', style: 'width:62mm; font-size:9pt' })}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">3.</span>
            <span class="ln-l" style="min-width:48mm">TARIKH DISCAJ</span>
            <span class="ln-l">:</span>
            ${F.date({ style: 'width:62mm; font-size:9pt' })}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">4.</span>
            <span class="ln-l" style="min-width:48mm">DIAGNOSIS/PENYAKIT</span>
            <span class="ln-l">:</span>
            ${F.in({ style: 'width:62mm; font-size:9pt' })}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">5.</span>
            <span class="ln-l" style="min-width:48mm">TARIKH TEMUJANJI</span>
            <span class="ln-l">:</span>
            ${F.date({ style: 'width:62mm; font-size:9pt' })}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">6.</span>
            <span class="ln-l" style="min-width:48mm">TCA CARD/SURAT RUJUKAN</span>
            <span class="ln-l">: MOPD / SOPD / ORTHO / ENT / CHEST CLINIC EYE</span>
          </div>

          <!-- Item 7 & 8 -->
          <div class="ln-row" style="margin-top:3mm">
            <span class="ln-l" style="min-width:7mm">7.</span>
            <span class="ln-l">PENDIDIKAN TELAH DIBERI BERKENAAN :</span>
            ${F.in({ style: 'width:66mm; font-size:9pt' })}
          </div>

          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">8.</span>
            <span class="ln-l">PERAWATAN</span>
          </div>
          <div style="padding-left:7mm">
            <div class="ln-row"><span class="ln-l" style="min-width:52mm">a) &nbsp;Ubatan</span>${bracket()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:52mm">b) &nbsp;Pemakanan</span>${bracket()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:52mm">c) &nbsp;Senaman</span>${bracket()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:52mm">d) &nbsp;Lain-lain</span>${bracket()}</div>
          </div>

          <!-- Item 10 (mengikut nombor asal dokumen) -->
          <div class="ln-row" style="margin-top:6mm">
            <span class="ln-l" style="min-width:7mm">10.</span>
            <span class="ln-l">PENERANGAN KHAS</span>
          </div>
          <div style="padding-left:7mm">
            <div class="ln-row"><span class="ln-l" style="min-width:85mm">A. &nbsp;&nbsp;MEDICAL</span>${bracket()}${tarikhField()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:85mm; padding-left:7mm">RUJUKAN DOKTOR</span>${bracket()}${tarikhField()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:85mm; padding-left:7mm">STRESS TEST/ECHO/HOLTER</span>${bracket()}${tarikhField()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:85mm; padding-left:7mm">CT SCAN/ULTRASOUUND/EEG/MRI</span>${bracket()}${tarikhField()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:85mm; padding-left:7mm">X-RAY/IVU/KUB</span>${bracket()}${tarikhField()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:85mm; padding-left:7mm">HEAD CARD/ASTHMA DISCAJ PLAN / REKOD</span>${bracket()}${tarikhField()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:85mm; padding-left:7mm">PEMANTAUAN PESAKIT DENGUE</span>${bracket()}${tarikhField()}</div>
          </div>

          <!-- Item 11 -->
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">11.</span>
            <span class="ln-l">TATACARA</span>
          </div>
          <div style="padding-left:7mm">
            <div class="ln-row"><span class="ln-l" style="min-width:85mm">A. &nbsp;&nbsp;OGOS</span>${bracket()}${tarikhField()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:85mm">B. &nbsp;&nbsp;BRONCHOSCOPY</span>${bracket()}${tarikhField()}</div>
          </div>

          <!-- Item 12 & 13 -->
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">12.</span>
            <span class="ln-l" style="min-width:85mm">PENYELIDIKAN DARAH</span>
            ${bracket()}${tarikhField()}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:7mm">13.</span>
            <span class="ln-l" style="min-width:85mm">RE ADMISSION</span>
            ${bracket()}${tarikhField()}
          </div>

          <!-- Item 14 -->
          <div class="ln-row" style="margin-top:4mm">
            <span class="ln-l" style="min-width:7mm">14.</span>
            <span class="ln-l" style="min-width:44mm">CUTI SAKIT</span>
            <span class="ln-l">NO. MC :</span>
            ${F.in({ style: 'width:68mm; font-size:9pt' })}
          </div>

          <!-- Item 15 -->
          <div class="ln-row" style="margin-top:5mm">
            <span class="ln-l" style="min-width:7mm">15.</span>
            <span class="ln-l">SURGICAL, ORTHO, ENT, MOPD, SKIN</span>
          </div>
          <div style="padding-left:7mm">
            <div class="ln-row"><span class="ln-l" style="min-width:76mm">a) &nbsp;Penjagaan Luka</span>${bracket()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:76mm">b) &nbsp;Penjagaan POP</span>${bracket()}</div>
            <div class="ln-row"><span class="ln-l" style="min-width:76mm">c) &nbsp;S.T.O</span>${bracket()}${tarikhField()}</div>
          </div>

          <!-- Item 16 -->
          <div class="ln-row" style="margin-top:5mm">
            <span class="ln-l" style="min-width:7mm">16.</span>
            <span class="ln-l" style="min-width:76mm">VENOFIX TELAH DITANGGALKAN</span>
            <span class="ln-l" style="margin-right:3mm">YA</span>${bracket()}
            <span class="ln-l" style="margin:0 2mm 0 4mm">TIDAK</span>${bracket()}
          </div>

          <!-- Tandatangan / Cop Bawah -->
          <div style="margin-top:7mm; width:64mm">
            <div class="cs-sig"><div class="cs-sigline"></div></div>
            <div style="margin-top:2.5mm">NAMA / COP ANGGOTA KEJURURAWATAN</div>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-senarai-semak-wad-medikal', folder: 'cempaka', order: 15,
    name: 'SENARAI SEMAK (CHECKLIST) - WAD MEDIKAL (MULTIDISIPLIN)', icon: 'list-checks',
    code: 'HPD/PDP/URPD-06', orient: 'portrait', render
  });
})();