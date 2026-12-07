/* SURAT BERTUGAS RINGAN   HPD/KP/SBR04/2022 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    return F.page(`
      <div style="font-family:'Times New Roman', Times, serif; color:#000; font-size:10.5pt">
        <div class="r" style="margin-bottom:2mm">
          <span style="display:inline-block; border:1.5pt solid #000; padding:1mm 5mm; font-family:Arial, Helvetica, sans-serif; font-size:8.5pt">HPD/KP/SBR04/2022</span>
        </div>

        <!-- Pengepala Klinik Nefrologi -->
        <div style="padding-left:64mm; line-height:1.8; margin-bottom:2.5mm">
          <div style="font-weight:bold; font-size:10.5pt">KLINIK NEFROLOGI</div>
          <div style="font-weight:bold; font-size:10.5pt">HOSPITAL PORT DICKSON</div>
          <div style="font-size:10.5pt">Tel : 06-6487333</div>
        </div>

        <div style="border-top:1.8pt solid #000; margin-bottom:5mm"></div>

        <!-- Tarikh & Kepada -->
        <div style="padding-left:3mm; line-height:1.95; margin-bottom:6mm">
          <div class="ln-row" style="width:72mm"><span class="ln-l">Tarikh :</span>${F.date({ c: 'grow', style: 'border-bottom:none' })}</div>
          <div class="ln-row" style="width:120mm"><span class="ln-l">Kepada :</span>${F.in({ c: 'grow', style: 'border-bottom:none' })}</div>
        </div>

        <div style="padding-left:3mm; margin-bottom:6mm">Tuan / Puan,</div>

        <div style="padding-left:3mm; font-weight:bold; text-decoration:underline; margin-bottom:6mm">SURAT BERTUGAS RINGAN</div>

        <div style="padding-left:3mm; margin-bottom:6mm">Saya dengan ini mengesahkan telah memeriksa penama seperti di bawah :-</div>

        <!-- Butiran Pesakit & Tempoh -->
        <div style="padding-left:3mm; line-height:1.95; margin-bottom:5mm">
          <div class="ln-row" style="width:158mm">
            <span class="ln-l">Nama Pesakit: &nbsp;</span>
            ${F.in({ c: 'grow', pt: 'name' })}
          </div>
          <div class="ln-row" style="width:158mm">
            <span class="ln-l">No. KP: &nbsp;</span>
            ${F.in({ c: 'grow', pt: 'ic' })}
          </div>
          <div class="ln-row" style="width:158mm">
            <span class="ln-l">Dari Kementerian Jabatan/Syarikat: &nbsp;</span>
            ${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="width:159mm">
            ${F.in({ c: 'fw' })}
          </div>
          <div>mendapati beliau hanya boleh bertugas ringan sahaja (Light duty) bagi tempoh daripada</div>
          <div class="ln-row" style="width:112mm">
            <span class="ln-l">tarikh :</span>
            ${F.date({ c: 'grow' })}
            <span class="ln-l">&nbsp;hingga :</span>
            ${F.date({ c: 'grow' })}
          </div>
        </div>

        <!-- Item 2 & 3 (mengikut penomboran asal dokumen) -->
        <div style="padding-left:8mm; line-height:2.1; margin-bottom:6mm">
          <div class="ln-row" style="width:152mm">
            <span class="ln-l" style="min-width:6.5mm">2.</span>
            <span class="ln-l">Beliau boleh : &nbsp;</span>
            ${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="width:152mm">
            <span class="ln-l" style="min-width:6.5mm">3.</span>
            <span class="ln-l">Beliau tidak boleh :</span>
            ${F.in({ c: 'grow' })}
          </div>
        </div>

        <!-- Penutup & Tandatangan -->
        <div style="padding-left:3mm; line-height:2.1">
          <div style="margin-bottom:2mm">Jika ada sebarang pertanyaan, sila hubungi jabatan kami.</div>
          <div style="margin-bottom:2mm">Sekian, terima kasih.</div>
          <div style="margin-bottom:14mm">Yang menjalankan tugas.</div>

          <div style="width:88mm; line-height:1.85">
            <div class="cs-sig"><div class="cs-sigline"></div></div>
            <div>Pakar Perunding / Pakar Klinikal / Pegawai Perubatan</div>
            <div>Klinik Nefrologi</div>
            <div>Hospital Port Dickson</div>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-surat-bertugas-ringan', folder: 'akasia', order: 32,
    name: 'SURAT BERTUGAS RINGAN', icon: 'file-text',
    code: 'HPD/KP/SBR04/2022', orient: 'portrait', render
  });
})();