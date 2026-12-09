/* BORANG PERMOHONAN PENGGUNAAN KENDERAAN JABATAN
   HPD/ UP / MKJ39 / 2025 - A4 portrait, 1 page */
(function () {
  const F = NFHPD.F;

  const row = (l1, w1, l2, w2, pt1, pt2) => `
    <div class="flex" style="gap:5mm;margin:1.8mm 0">
      <div class="ln-row grow" style="margin:0"><span class="ln-l" style="width:${w1 || 20}mm">${l1}</span><span>:</span>${F.in({ c: 'grow', pt: pt1 })}</div>
      <div class="ln-row grow" style="margin:0"><span class="ln-l" style="width:${w2 || 18}mm">${l2}</span><span>:</span>${F.in({ c: 'grow', pt: pt2 })}</div>
    </div>`;

  const tripRow = label => `
    <div class="ln-row" style="margin:2.2mm 0;gap:2mm">
      <span class="ln-l" style="width:24mm">${label}</span><span>:</span>
      ${F.date({ c: 'w35' })}
      <span class="ln-l" style="margin-left:4mm">Masa</span><span>:</span>
      ${F.in({ c: 'w25' })}
      ${F.pick(['pagi', 'petang', 'malam'])}
    </div>`;

  function page1() {
    return F.page(`
      <div style="border:.4mm solid #000;padding:5mm 6mm">
        <!-- HEADER -->
        <div class="r xs b" style="margin-bottom:1mm">HPD/ UP / MKJ39 / 2025</div>
        <div class="flex" style="align-items:center;gap:4mm;margin-bottom:4mm">
          <div style="width:22mm;flex:none">
            <img src="assets/jata-negara.png" alt="Jata Negara" style="width:20mm;height:auto;display:block">
          </div>
          <div class="grow c b" style="font-size:10.5pt;line-height:1.45">
            <div>KEMENTERIAN KESIHATAN MALAYSIA</div>
            <div>HOSPITAL PORT DICKSON</div>
            <div style="margin-top:1mm">BORANG PERMOHONAN PENGGUNAAN KENDERAAN JABATAN</div>
          </div>
          <div style="width:22mm;flex:none"></div>
        </div>

        <!-- BUTIRAN PEMOHON -->
        <div style="font-size:9.5pt">
          <div class="b u" style="margin-bottom:2.5mm">BUTIRAN PEMOHON</div>
          ${row('Nama', 20, 'Unit', 16, 'name', 'ward')}
          ${row('Jawatan', 20, 'No. Tel', 16)}

          <div style="margin-top:3.5mm">
            <div class="ln-row" style="margin:1.5mm 0">
              <span class="ln-l">a) Tujuan ( ${F.pick(['Mesyuarat', 'Kursus', 'Bengkel'])} )</span><span>:</span>
              ${F.in({ c: 'grow' })}
            </div>
            ${F.ta(2, { c: 'fw' })}
            <div class="c sm" style="margin-top:1mm">(sila lampirkan dokumen / surat berkaitan)</div>
          </div>

          <div style="margin-top:3mm">
            ${tripRow('Tarikh Pergi')}
            ${tripRow('Tarikh Balik')}
          </div>

          <div class="ln-row" style="margin:3.5mm 0 2.5mm">
            <span class="ln-l" style="width:24mm">b) Destinasi</span><span>:</span>
            ${F.in({ c: 'grow' })}
          </div>

          <div style="margin:3mm 0">
            <div class="flex start" style="gap:2mm">
              <span class="ln-l" style="width:36mm;flex:none;padding-top:1mm">c) Nama Kakitangan /<br>&nbsp;&nbsp;&nbsp;&nbsp;Penumpang</span>
              <span style="padding-top:1mm">:</span>
              <div class="grow g2" style="gap:1.5mm 5mm">
                ${[1, 2, 3, 4, 5, 6].map(n => `
                  <div class="ln-row" style="margin:0"><span class="ln-l">${n})</span>${F.in({ c: 'grow' })}</div>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="ln-row" style="margin:3.5mm 0 4mm">
            <span class="ln-l" style="width:24mm">d) Catatan</span><span>:</span>
            ${F.in({ c: 'grow' })}
          </div>

          <div class="flex" style="gap:3mm;margin:5mm 0 4mm">
            <div class="ln-row grow" style="margin:0"><span class="ln-l">Tandatangan Pemohon</span><span>:</span><span class="grow" style="border-bottom:.25mm dotted #222;height:5mm"></span></div>
            <div class="ln-row" style="margin:0;width:44mm"><span class="ln-l">Tarikh</span><span>:</span>${F.date({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0;width:36mm"><span class="ln-l">Masa</span><span>:</span>${F.in({ c: 'grow' })}</div>
          </div>

          <div class="b" style="margin:4mm 0 4mm">${F.pick(['SOKONG', 'TIDAK MENYOKONG'])}</div>

          <div class="ln-row" style="margin:4mm 0 2mm;width:92mm">
            <span class="ln-l">Tandatangan Ketua Unit</span><span>:</span>
            <span class="grow" style="border-bottom:.25mm dotted #222;height:5mm"></span>
          </div>
        </div>

        <hr class="rule2" style="margin:5mm 0 4mm">

        <!-- UNTUK KEGUNAAN PEJABAT -->
        <div style="font-size:9.5pt">
          <div class="b u" style="margin-bottom:3mm">UNTUK KEGUNAAN PEJABAT</div>
          <div style="margin:2.5mm 0">
            a) Permohonan <b>${F.pick(['DILULUSKAN', 'TIDAK DILULUSKAN'])}</b>
          </div>
          <div style="margin:2.5mm 0 4mm">
            <div class="ln-row" style="margin:0">
              <span class="ln-l">b) Jika tidak diluluskan</span><span>:</span>
              ${F.in({ c: 'grow' })}
            </div>
            ${F.ta(2, { c: 'fw' })}
          </div>

          <div class="flex start" style="gap:8mm;margin-top:6mm">
            <div style="flex:1">
              <div style="border-bottom:.25mm dotted #222;height:12mm;width:62mm;margin-bottom:1.5mm"></div>
              <div class="b">Tandatangan Pegawai Kenderaan</div>
              <div class="ln-row" style="margin-top:3mm;width:54mm"><span class="ln-l b">Tarikh</span><span>:</span>${F.date({ c: 'grow' })}</div>
            </div>
            <div style="width:72mm;flex:none;padding-top:3mm">
              <div class="ln-row" style="margin:2.5mm 0"><span class="ln-l b" style="width:26mm">Nama Pemandu</span><span>:</span>${F.in({ c: 'grow' })}</div>
              <div class="ln-row" style="margin:2.5mm 0"><span class="ln-l b" style="width:26mm">No. Kenderaan</span><span>:</span>${F.in({ c: 'grow' })}</div>
            </div>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-permohonan-kenderaan-jabatan',
    folder: 'akasia', order: 7,
    name: 'BORANG PERMOHONAN PENGGUNAAN KENDERAAN JABATAN',
    icon: 'car',
    code: 'HPD/ UP / MKJ39 / 2025', orient: 'portrait',
    render: () => page1()
  });
  
})();
