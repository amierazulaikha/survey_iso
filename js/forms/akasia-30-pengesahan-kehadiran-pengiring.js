/* Pengesahan Kehadiran Pengiring Pesakit ke-Klinik   HPD/KP/KPP43/2022 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    return F.page(`
      <div style="font-family:'Times New Roman', Times, serif; color:#000; font-size:11pt">
        <div class="r" style="margin-top:8mm; margin-bottom:4mm; padding-right:4mm">
          <span style="display:inline-block; border:1.5pt solid #000; padding:1.2mm 5.5mm; font-family:Arial, Helvetica, sans-serif; font-size:8pt">HPD/KP/KPP43/2022</span>
        </div>

        <!-- Pengepala Klinik -->
        <div style="padding-left:44mm; font-size:11.5pt; line-height:1.35; margin-bottom:10mm">
          <div>KLINIK NEPHOROLOGI HOSPITAL</div>
          <div>PORT DICKSON</div>
        </div>

        <div style="padding-left:4mm; padding-right:4mm">
          <!-- Tajuk & Tarikh -->
          <div class="flex" style="justify-content:space-between; align-items:baseline; margin-bottom:5mm">
            <div style="text-decoration:underline">Pengesahan Kehadiran Pengiring Pesakit ke-Klinik</div>
            <div class="ln-row" style="width:52mm">
              <span class="ln-l">Tarikh: &nbsp;</span>
              ${F.in({ style: 'width:11mm; text-align:center; font-size:11pt; padding:0' })}
              <span>/</span>
              ${F.in({ style: 'width:11mm; text-align:center; font-size:11pt; padding:0' })}
              <span>/</span>
              ${F.in({ style: 'width:14mm; text-align:center; font-size:11pt; padding:0' })}
            </div>
          </div>

          <div style="text-decoration:underline; margin-bottom:11mm">KEPADA SESIAPA YANG BERKENAAN</div>

          <div style="margin-bottom:4.5mm">Tuan / Puan,</div>

          <!-- Perenggan Pengesahan -->
          <div style="line-height:2.15; margin-bottom:10mm">
            <div class="ln-row">
              <span class="ln-l">Adalah disahkan bahawa Encik/Cik/Tuan/Puan &nbsp;</span>
              ${F.in({ c: 'grow', style: 'font-size:11pt' })}
            </div>
            <div>ada datang bersama mengiringi Suami/Isteri/Anak untuk menerima rawatan doktor daripada</div>
            <div class="ln-row">
              <span class="ln-l">Klinik &nbsp;</span>
              ${F.in({ c: 'grow', style: 'font-size:11pt' })}
              <span class="ln-l">&nbsp;Hospital Port Dickson pada jam</span>
            </div>
            <div class="ln-row">
              ${F.in({ style: 'width:26mm; text-align:center; font-size:11pt; padding:0' })}
              <span class="ln-l">&nbsp;pagi / petang hingga jam &nbsp;</span>
              ${F.in({ style: 'width:34mm; text-align:center; font-size:11pt; padding:0' })}
              <span class="ln-l">&nbsp;pagi / petang.</span>
            </div>
          </div>

          <div style="margin-bottom:16mm">Sekian, terima kasih.</div>

          <!-- Pegawai Perubatan (Kanan Bawah) -->
          <div class="r" style="padding-right:4mm; padding-top:10mm">
            <span>(PEGAWAI PERUBATAN)</span>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-pengesahan-kehadiran-pengiring', folder: 'akasia', order: 30,
    name: 'PENGESAHAN KEHADIRAN PENGIRING PESAKIT KE KLINIK', icon: 'file-check',
    code: 'HPD/KP/KPP43/2022', orient: 'portrait', render
  });
})();