/* BORANG KEBENARAN MERAKAM GAMBAR, VIDEO & KENYATAAN PESAKIT
   HPD/UPA/BKMGV-01 ver.1/2015 - A4 portrait, 1 page */
(function () {
  const F = NFHPD.F;

  const sigBox = (title, note) => `
    <div style="flex:1;font-size:9.5pt;line-height:1.5">
      <div>${title}</div>
      <div style="border-bottom:.25mm dotted #222;height:14mm;width:62mm;margin-bottom:2mm"></div>
      <div class="ln-row"><span class="ln-l" style="width:16mm">Nama</span><span>:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row"><span class="ln-l" style="width:16mm">No K/P</span><span>:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row"><span class="ln-l" style="width:16mm">Tarikh</span><span>:</span>${F.date({ c: 'grow' })}</div>
      <div class="sm" style="margin-top:2mm">${note}</div>
    </div>`;

  function page1() {
    return F.page(`
      <div class="r" style="margin-bottom:2mm">
        <span class="codebox">HPD/UPA/BKMGV-01 ver.1/2015</span>
      </div>

      <div style="border:.35mm solid #000">
        <!-- HEADER -->
        <div class="flex" style="align-items:center;border-bottom:.35mm solid #000;padding:3mm 4mm">
          <div style="width:32mm;flex:none">
            <img src="assets/hpd-logo.png" alt="Hospital Port Dickson" style="width:30mm;height:auto;display:block">
          </div>
          <div class="grow c b" style="font-size:13pt">HOSPITAL PORT DICKSON</div>
          <div style="width:32mm;flex:none"></div>
        </div>

        <!-- TITLE -->
        <div class="c b" style="font-size:10.5pt;padding:3mm 4mm;border-bottom:.35mm solid #000">
          BORANG KEBENARAN MERAKAM GAMBAR, VIDEO &amp; KENYATAAN PESAKIT
        </div>

        <!-- PATIENT PARTICULARS -->
        <div style="padding:3.5mm 4mm;border-bottom:.35mm solid #000">
          <table class="grid" style="font-size:9.5pt">
            <colgroup><col style="width:42mm"><col><col style="width:22mm"><col style="width:44mm"></colgroup>
            <tbody>
              <tr>
                <td class="pad b">NAMA PESAKIT</td>
                <td colspan="3">${F.cell({ pt: 'name' })}</td>
              </tr>
              <tr>
                <td class="pad b">NO. KAD PENGENALAN</td>
                <td colspan="3">${F.cell({ pt: 'ic' })}</td>
              </tr>
              <tr>
                <td class="pad b">NO. KATIL</td>
                <td>${F.cell({ pt: 'bed' })}</td>
                <td class="pad b c">WAD</td>
                <td>${F.cell({ pt: 'ward' })}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- CONSENT STATEMENT -->
        <div style="padding:5mm 6mm;border-bottom:.35mm solid #000;font-size:10pt;line-height:1.7">
          <div class="c b u" style="margin-bottom:5mm;font-size:10.5pt">AKUAN KEBENARAN</div>
          <p style="text-align:justify;text-indent:10mm;margin-bottom:4mm">
            Adalah saya dengan ini memberi
            ${F.pick(['BERSETUJU MEMBENARKAN', 'TIDAK MEMBENARKAN'])}
            untuk sebarang gambar dan video yang melibatkan saya / pesakit seperti nama di atas, secara langsung mahupun tidak langsung di sepanjang saya mendapatkan rawatan di Hospital Port Dickson untuk dikeluarkan dalam mana-mana laporan dan kenyataan akhbar.
          </p>
          <p style="text-align:justify;text-indent:10mm;margin-bottom:4mm">
            Saya juga faham akan tujuan ianya disiarkan adalah untuk laporan aktiviti kemasyarakatan dan tiada kena mengena dengan mana-mana agenda negatif lain.
          </p>
          <p style="text-align:justify;text-indent:10mm;margin-bottom:0">
            Saya juga memahami implikasi yang mungkin timbul samada positif dan negatif selepas kenyataan ini disiarkan dan saya sesekali tidak akan menyalahkan pihak hospital mahupun mengambil tindakan undang-undang sekiranya berlaku apa-apa yang tidak diingini.
          </p>
        </div>

        <!-- SIGNATURES -->
        <div class="flex start" style="gap:12mm;padding:6mm 6mm 7mm">
          ${sigBox('Kebenaran diberikan oleh:', '(di isi oleh pesakit / waris)')}
          ${sigBox('Disaksikan oleh:', '(di isi oleh Ketua Jururawat)')}
        </div>
      </div>

      <!-- FOOTNOTE -->
      <div class="sm" style="margin-top:4mm;line-height:1.6">
        <div class="b">Nota</div>
        <div>* Kebenaran oleh waris bagi pesakit berumur kurang 18 tahun, separa sedar &amp; tidak sedar.</div>
        <div>* Kategori waris: SUAMI / ISTERI / IBU / BAPA @ ANAK.</div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-kebenaran-merakam-gambar-video',
    folder: 'akasia', order: 6,
    name: 'BORANG KEBENARAN MERAKAM GAMBAR, VIDEO & KENYATAAN PESAKIT',
    icon: 'video',
    code: 'HPD/UPA/BKMGV-01 ver.1/2015', orient: 'portrait',
    render: () => page1()
  });
  
})();
