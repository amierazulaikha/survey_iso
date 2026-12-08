/* PEMBERITAHUAN KES TENAT (INFORM DIL / DNR)   HPD/URPD/DIL63/2025 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <div class="r" style="font-size:9.5pt; margin-bottom:5mm">HPD/URPD/DIL63/2025</div>

        <div class="c" style="font-size:10.5pt; line-height:2; margin-bottom:7mm">
          <div>PEMBERITAHUAN KES TENAT</div>
          <div>(INFORM DIL / DNR)</div>
        </div>

        <!-- Maklumat Pesakit 2 Lajur -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; font-size:9.5pt; line-height:1.95; margin-bottom:1mm">
          <div style="width:94mm">
            <div class="ln-row"><span class="ln-l">NAMA PESAKIT: &nbsp;</span>${F.in({ c: 'grow', pt: 'name' })}</div>
            <div class="ln-row"><span class="ln-l">NO. KAD PENGENALAN :</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
            <div class="ln-row"><span class="ln-l">ALAMAT: &nbsp;</span>${F.in({ c: 'grow', pt: 'addr' })}</div>
            <div class="ln-row">${F.in({ c: 'fw' })}</div>
            <div class="ln-row">${F.in({ c: 'fw' })}</div>
            <div class="ln-row"><span class="ln-l">WAD :</span>${F.in({ c: 'grow' })}</div>
          </div>

          <div style="width:62mm">
            <div class="ln-row"><span class="ln-l">TARIKH:</span>${F.date({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">MASA:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">R/N:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">UMUR:</span>${F.in({ c: 'grow', pt: 'age' })}</div>
            <div class="ln-row">
              <span class="ln-l">JANTINA :</span>
              ${F.cb('LELAKI', { pt: 'sex', v: 'M' })}
              <span>/</span>
              ${F.cb('PEREMPUAN', { pt: 'sex', v: 'F' })}
            </div>
          </div>
        </div>

        <!-- Pengakuan Waris -->
        <div style="font-size:9.5pt; line-height:1.85; margin-bottom:4mm">
          <div class="ln-row">
            <span class="ln-l">Saya</span>
            ${F.in({ c: 'grow' })}
            <span class="ln-l">No. kad pengenalan</span>
            ${F.in({ c: 'grow' })}
          </div>
          <div>Ibubapa/penjaga/suami/isteri/saudara terdekat kepada pesakit seperti nama di atas dan telah dimaklumkan oleh Pakar / Pegawai Perubatan yang merawat.</div>
        </div>

        <!-- 3 Kotak Semak -->
        <div style="font-size:9.5pt; line-height:1.75; margin-bottom:5mm">
          <div class="flex" style="align-items:flex-start; margin-bottom:1.5mm">
            <div style="width:12mm; flex-shrink:0; padding-top:0.5mm">${F.cb('')}</div>
            <div class="grow">Bahawa pesakit berada dalam keadaan tenat dan kritikal.</div>
          </div>

          <div class="flex" style="align-items:flex-start; margin-bottom:1.5mm">
            <div style="width:12mm; flex-shrink:0; padding-top:0.5mm">${F.cb('')}</div>
            <div class="grow">Saya dinasihatkan agar memberitahu semua ahli keluarga terdekat.</div>
          </div>

          <div class="flex" style="align-items:flex-start">
            <div style="width:12mm; flex-shrink:0; padding-top:0.5mm">${F.cb('')}</div>
            <div class="grow">
              <div>Doktor telah menerangkan dengan jelas mengenai keadaan pesakit. &nbsp;Saya bagi pihak</div>
              <div style="padding-left:13mm">
                pesakit memutuskan bahawa rawatan menyelamat nyawa berikut tidak dimulakan<br>
                atau diteruskan: Resusitasi Kardiopulmonari (CPR), kejutan elektrik jantung<br>
                (defibrilasi), intubasi (memasukkan tiub pernafasan), mesin bantuan pernafasan,<br>
                dan ubat untuk menaikkan tekanan darah, bagi pihak pesakit.
              </div>
            </div>
          </div>
        </div>

        <!-- Perenggan Pemahaman -->
        <div style="font-size:9.5pt; line-height:1.7; margin-bottom:12mm">
          Saya benar-benar faham akan kenyataan di atas dan telah berpuas hati dengan semua penerangan kepada soalan-soalan yang telah saya kemukakan.
        </div>

        <!-- Bahagian Tandatangan Waris & Pegawai Perubatan -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; font-size:9.5pt; line-height:1.85; margin-bottom:8mm">
          <div style="width:65mm">
            <div class="cs-sig"><div class="cs-sigline"></div></div>
            <div>Tandatangan</div>
            <div>Ibubapa / penjaga / suami / isteri /</div>
            <div>Saudara terdekat</div>
          </div>

          <div style="width:65mm">
            <div class="cs-sig"><div class="cs-sigline"></div></div>
            <div>Tandatangan</div>
            <div>Pegawai Perubatan</div>
            <div class="ln-row"><span class="ln-l">Nama</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">I/C:</span>${F.in({ c: 'grow' })}</div>
          </div>
        </div>

        <!-- Bahagian Tandatangan Saksi (Kanan Bawah) -->
        <div class="flex" style="justify-content:flex-end; font-size:9.5pt; line-height:1.85">
          <div style="width:65mm">
            <div class="cs-sig"><div class="cs-sigline"></div></div>
            <div>Tandatangan saksi</div>
            <div class="ln-row"><span class="ln-l">Nama Jururawat :</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">I/C:</span>${F.in({ c: 'grow' })}</div>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-pemberitahuan-kes-tenat', folder: 'cempaka', order: 10,
    name: 'PEMBERITAHUAN KES TENAT (INFORM DIL / DNR)', icon: 'alert-circle',
    code: 'HPD/URPD/DIL63/2025', orient: 'portrait', render
  });
  
})();