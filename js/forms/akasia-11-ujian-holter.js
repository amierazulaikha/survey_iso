/* UJIAN HOLTER
   HS / URP / BRG – 80 (BORANG: KARDIO 4) - A4 portrait, 1 page
   Filename: akasia-11-ujian-holter.js */
(function () {
    const F = NFHPD.F;

    function page1() {
        return F.page(`
      <!-- HEADER -->
      <div class="flex sb" style="align-items:flex-start;padding-bottom:4mm;border-bottom:1.5px solid #000;margin-bottom:8mm">
        <div style="width:36mm;flex:none"></div>
        <div class="grow c" style="font-size:10.5pt;line-height:1.45">
          <div>KLINIK PAKAR (HOLTER)</div>
          <div>HOSPITAL PORT DICKSON</div>
          <div>PORT DICKSON NEGERI SEMBILAN</div>
          <div>TEL : 06-6626333 SAMB 232/307</div>
        </div>
        <div class="r sm" style="width:36mm;flex:none;line-height:1.35">
          <div>HS / URP / BRG – 80</div>
          <div>(BORANG: KARDIO 4)</div>
        </div>
      </div>

      <!-- TITLE -->
      <div class="c b" style="font-size:13pt;margin-bottom:8mm">UJIAN HOLTER</div>

      <!-- PATIENT & APPOINTMENT DETAILS -->
      <div style="font-size:10.5pt;line-height:1.6;margin-bottom:8mm">
        <div class="flex sb" style="gap:5mm;margin-bottom:3mm">
          <div class="ln-row" style="margin:0;width:58%">
            <span class="ln-l">Nama Pesakit :</span>${F.in({ c: 'grow', pt: 'name' })}
          </div>
          <div class="ln-row" style="margin:0;width:40%">
            <span class="ln-l">No. K/P :</span>${F.in({ c: 'grow', pt: 'ic' })}
          </div>
        </div>

        <div class="ln-row" style="margin:0 0 3mm">
          <span class="ln-l">Pegawai Perubatan Yang Meminta :</span>${F.in({ c: 'grow' })}
        </div>

        <div class="ln-row" style="margin:0">
          <span class="ln-l">Tarikh dan Waktu Ujian :</span>${F.in({ c: 'grow' })}
        </div>
      </div>

      <!-- INSTRUCTIONS LIST (CENTERED BLOCK, LEFT-ALIGNED TEXT) -->
      <table style="border-collapse:collapse;font-size:10.5pt;line-height:1.75;margin:0 auto 10mm">
        <tr>
          <td style="width:8mm;vertical-align:top">1.</td>
          <td style="vertical-align:top">
            Ujian Holter adalah satu ujian untuk merakam nadi dan rentak denyutan jantung<br>
            (ECG) anda selama 24 jam.
          </td>
        </tr>
        <tr>
          <td style="vertical-align:top">2.</td>
          <td style="vertical-align:top">
            Satu perakam akan dipasang pada badan anda dan setelah dipasang, anda boleh<br>
            balik ke rumah untuk menjalankan aktiviti harian anda seperti biasa.
          </td>
        </tr>
        <tr>
          <td style="vertical-align:top">3.</td>
          <td style="vertical-align:top">
            Pada keesokan hari, anda dikehendaki balik semula ke Hospital untuk membuka<br>
            perakam ini.
          </td>
        </tr>
        <tr>
          <td style="vertical-align:top">4.</td>
          <td style="vertical-align:top">
            Anda tidak boleh mandi atau basah perakam jni sepanjang masa perakam ini<br>
            dipasang.
          </td>
        </tr>
        <tr>
          <td style="vertical-align:top">5.</td>
          <td style="vertical-align:top">
            Sila bawa borang ini bersama anda semasa datang untuk ujian.
          </td>
        </tr>
        <tr>
          <td style="vertical-align:top">6.</td>
          <td style="vertical-align:top">
            Untuk keterangan lanjut, sila hubungi di talian talipon seperti tercatat di atas.
          </td>
        </tr>
        <tr>
          <td style="vertical-align:top">7.</td>
          <td style="vertical-align:top">
            Sila bawa 2 biji bateri AAA (energizer) semasa tarikh ujian.
          </td>
        </tr>
      </table>

      <!-- SLOGAN -->
      <div class="c b" style="font-size:11pt;line-height:1.8;margin-bottom:14mm">
        <div>SAYANGI JANTUNG ANDA</div>
        <div>DEGUPAN JANTUNG – IRAMA KESIHATAN</div>
      </div>

      <!-- FOOTER -->
      <div style="border-top:2.5px solid #000;padding-top:2mm;font-size:8.5pt">
        keluaran &nbsp;&nbsp;&nbsp; 07-2005 &nbsp;&nbsp;&nbsp; kod borang: kardio 4
      </div>`);
    }

    NFHPD.register({
        id: 'akasia-ujian-holter',
        folder: 'akasia', order: 11,
        name: 'UJIAN HOLTER',
        icon: 'activity',
        code: 'HS/URP/BRG-80', orient: 'portrait',
        render: () => page1()
    });
    
})();