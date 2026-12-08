/* BORANG KEIZINAN PESAKIT
   HPD/HDU/CONS-49ver.1/2016 - A4 portrait, 1 page
   Filename: akasia-13-borang-keizinan-pesakit.js */
(function () {
    const F = NFHPD.F;
    const cb = () => (F.cb ? F.cb() : '<input type="checkbox">');

    function page1() {
        return F.page(`
      <!-- HEADER -->
      <div class="flex sb" style="align-items:flex-start;padding-bottom:2mm;border-bottom:1.5px solid #000;margin-bottom:3.5mm">
        <div style="width:28mm;flex:none">
          <img src="assets/hpd-logo.png" alt="Hospital Port Dickson" style="width:26mm;height:auto;display:block">
        </div>
        <div class="grow" style="font-size:7pt;line-height:1.35;padding-left:2mm">
          <div>UNIT HEMODIALISIS(HOSPITAL PORT DICKSON)</div>
          <div>KM.11,JALAN PANTAI</div>
          <div>71050 SI RUSA, PORT DICKSON</div>
          <div>NEGERI SEMBILAN,DARUL KHUSUS</div>
        </div>
        <div class="r" style="font-size:6.5pt;line-height:1.35;flex:none">
          <div class="b">HPD/HDU/CONS-49ver.1/2016</div>
          <div>TEL:06-648 7333</div>
          <div>FAX:06-662 5003</div>
          <div>E-MAIL:hpd@moh.gov.my</div>
        </div>
      </div>

      <!-- TWO-COLUMN BODY -->
      <div class="flex sb" style="align-items:flex-start;gap:5mm;font-size:7.2pt;line-height:1.35">
        <!-- LEFT COLUMN -->
        <div style="width:48.5%">
          <div class="b" style="font-size:9pt;margin-bottom:2mm">BORANG KEIZINAN PESAKIT</div>

          <div style="margin-bottom:2.5mm">
            <div style="margin-bottom:1mm">Risiko jika anda tidak menjalani prosedur ini (Doktor untuk mencatat dalam Rekod Perubatan)</div>
            ${F.ta(4, { c: 'fw' })}
          </div>

          <div style="margin-bottom:2.5mm">
            <div style="margin-bottom:1mm">Prosedur ini mungkin memerlukan ubat bius am/ setempat. ( Doktor untuk mencatatkan jenis bius yang akan diberi )</div>
            ${F.ta(2, { c: 'fw' })}
          </div>

          <div style="margin-bottom:1.5mm">Saya mengakui bahawa doktor telah menerangkan kepada saya:</div>

          <ul style="padding-left:4.5mm;margin:0 0 2.5mm">
            <li style="margin-bottom:1.2mm">Keadaan kesihatan saya dan prosedur yang dicadangkan, termasuk rawatan tambahan sekira ia diperlukan. Saya memahami risiko terlibat, khususnya kepada saya.</li>
            <li style="margin-bottom:1.2mm">Sekiranya rawatan bius diperlukan, saya memahami risiko terlibat khususnya kepada saya.</li>
            <li style="margin-bottom:1.2mm">Pilihan rawatan/prosedur alternatif yang ada bagi saya dan risiko berkaitan dengannya.</li>
            <li style="margin-bottom:1.2mm">Risiko sekiranya saya tidak menjalani prosedur tersebut.</li>
            <li style="margin-bottom:1.2mm">Tiada jaminan bahawa prosedur ini akan memulihkan keadaan saya walaupun ia dilakukan secara profesional.</li>
            <li style="margin-bottom:1.2mm">Prosedur ini boleh melibatkan pemindahan darah.</li>
            <li style="margin-bottom:1.2mm">Tisu dan darah kemungkinan akan diambil dan digunakan untuk diagnosa dan rawatan. Ia akan disimpan dan dilupuskan secara profesional oleh hospital.</li>
            <li style="margin-bottom:1.2mm">Jika berlaku keadaan yang mengancam nyawa semasa prosedur dijalankan, rawatan kecemasan diberi berdasarkan perbincangan saya dengan doktor.</li>
            <li>Doktor selain daripada doktor Pakar boleh melakukan prosedur ini. Saya maklum bahawa kemungkinan doktor dalam latihan juga akan melakukan prosedur ini.</li>
          </ul>

          <div class="flex" style="align-items:flex-start;gap:2.5mm;padding-left:4.5mm;margin-bottom:2.5mm">
            ${cb()}
            <div>Saya telah menerima dan membaca risalah maklumat prosedur ini:</div>
          </div>

          <div style="border-top:1px solid #000;padding-top:2mm">
            <ul style="padding-left:4.5mm;margin:0">
              <li>Saya boleh mengutarakan kebimbangan dengan doktor mengenai keadaan saya, prosedur yang dicadangkan dan risiko, dan pilihan rawatan saya. Kemusykilan dan kebimbangan saya telah dibincangkan dan dijawab secara memuaskan.</li>
            </ul>
          </div>
        </div>

        <!-- RIGHT COLUMN -->
        <div style="width:48.5%">
          <ul style="padding-left:4.5mm;margin:0 0 3mm">
            <li style="margin-bottom:1.5mm">Saya memahami bahawa saya mempunyai hak untuk mengubah fikiran saya pada bila-bila masa, termasuk selepas saya telah menandatangani borang ini tetapi sebaik-baiknya setelah perbincangan diadakan dengan doktor saya.</li>
            <li>Saya faham bahawa imej atau video rakaman boleh direkodkan semasa prosedur saya dan imej ini atau video akan membantu doktor untuk memberikan rawatan yang sesuai.</li>
          </ul>

          <!-- PESAKIT -->
          <div style="margin-bottom:3mm">
            <div class="b" style="margin-bottom:1.5mm">Berdasarkan kenyataan di atas, saya memohon untuk menjalani prosedur ini:</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Nama Pesakit:</span>${F.in({ c: 'grow', pt: 'name' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Tandatangan:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Tarikh:</span>${F.date({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0"><span class="ln-l">IC No:</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          </div>

          <!-- PENJAGA -->
          <div style="margin-bottom:3mm">
            <div class="b" style="margin-bottom:1.5mm">Jika pesakit yang tidak berupaya untuk memberikan persetujuan</div>
            <div style="margin-bottom:1mm">Persetujuan hendaklah diperolehi daripada penjaga:</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Nama Penjaga:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Tandatangan:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Hubungan dengan pesakit:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Tarikh:</span>${F.date({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0"><span class="ln-l">IC No:</span>${F.in({ c: 'grow' })}</div>
          </div>

          <!-- KENYATAAN DOKTOR -->
          <div style="margin-bottom:3mm">
            <div class="b" style="margin-bottom:1mm">Kenyataan Doktor:</div>
            <div style="margin-bottom:1.5mm">Saya telah menerangkan kepada pesakit semua perkara di atas di bawah Keizinan Pesakit dan saya berpendapat bahawa pesakit / penjaga telah memahami maklumat yang diberikan.</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Nama doktor :</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Jawatan:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Tandatangan:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0"><span class="ln-l">Tarikh:</span>${F.date({ c: 'grow' })}</div>
          </div>

          <!-- KENYATAAN SAKSI -->
          <div>
            <div class="b" style="margin-bottom:1mm">Kenyataan Saksi:</div>
            <div>Saya telah menterjermah di dalam bahasa</div>
            <div class="ln-row" style="margin:0.5mm 0">${F.in({ c: 'fw' })}</div>
            <div style="margin-bottom:1.5mm">(Nyatakan bahasa pesakit di sini) borang kebenaran pesakit (secara lisan) dan maklumat tambahan sama ada lisan atau bertulis yang diberikan kepada pesakit / penjaga oleh doktor.</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Nama Saksi:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1.2mm"><span class="ln-l">Tandatangan:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0"><span class="ln-l">Tarikh:</span>${F.date({ c: 'grow' })}</div>
          </div>
        </div>
      </div>`);
    }

    NFHPD.register({
        id: 'akasia-borang-keizinan-pesakit',
        folder: 'akasia', order: 13,
        name: 'BORANG KEIZINAN PESAKIT',
        icon: 'file-check',
        code: 'HPD/HDU/CONS-49ver.1/2016', orient: 'portrait',
        render: () => page1()
    });

})();
