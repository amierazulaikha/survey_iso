/* KEIZINAN UNTUK UJIAN STRESS TEST   HPD/ST/KP 002 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    return F.page(`
      <div style="font-family:'Times New Roman', Times, serif; color:#000">
        <div class="r" style="margin-bottom:3mm">
          <span style="display:inline-block; border:1.2pt solid #000; padding:1.5mm 10mm; font-family:Arial, Helvetica, sans-serif; font-size:9.5pt">HPD/ST/KP 002</span>
        </div>

        <div class="c" style="font-size:11pt; line-height:1.8; margin-bottom:6mm">
          <div>KLINIK PAKAR (PERUBATAN)</div>
          <div>HOSPITAL PORT DICKSON</div>
          <div>NEGERI SEMBILAN</div>
        </div>

        <div class="c" style="font-size:11pt; text-decoration:underline; margin-bottom:4mm">KEIZINAN UNTUK UJIAN STRESS TEST</div>

        <div style="font-size:10.5pt; line-height:1.38; text-align:justify">
          <p style="margin:0 0 3.5mm 0">Untuk menilai kecergasan dan keupayaan jantung dan saluran darah, bahawa saya disini dengan sukarela memberi izin untuk menjalani ujian stress ( Stress Test ). Saya fahamkan disoal dan diperiksa oleh pakar perubatan dan satu catatan Electrocardiogram akan diambil ( untuk menentukan samada atau tidak ujian ini harus diteruskan)</p>

          <p style="margin:0 0 3.5mm 0">Dalam ujian ini, saya akan berjalan atau berlari diatas ‘Treadmil’ dengan kelajuan dan tambahan peringkat kelajuan yang lebih bagi tiap-tiap minit sehingga sampai ke peringkat keletihan, sesak nafas, sakit dada atau lain-lain gejala yang bertambah teruk dimana saya terpaksa memberhentikan segala kegiatan. Tekanan darah dan Electrocardiogram saya akan diambil semasa ujian.</p>

          <p style="margin:0 0 3.5mm 0">Saya faham segala akibat ujian termasuk perubahan kadang kala didalam rentak ( rhythm) denyutan jantung dan kemungkinan perubahan yang besar pada tekanan darah dimana mungkin mengakibatkan sakit jantung. Saya telah diberi jaminan bahawa penyeliaan ikhtisas akan melindungi saya dari terjadinya kemalangan dengan mengadakan langkah-langkah pengawasan teliti dan sekiranya ada kejadian berlaku diluar dugaan maka rawatan hospítal akan diberi kepada saya.</p>

          <p style="margin:0 0 12mm 0">Saya telah difahamkan tentang faedah-faedah daripada ujian ini termasuk penilaian Quantitative' atas tugas keupayaan dan penaksiran kritikal atas kecatatan atau penyakit yang merosakkan keupayaan dan bahawa pengetahuan ini memudahkan lagi rawatan yang sempurna dan jangkaan sembuh (prognosis) yang lebih tepat bagi penyakit yang bersangkutan dengan jantung dimasa depan.</p>
        </div>

        <!-- Bahagian Tandatangan Pesakit -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; font-size:10.5pt; line-height:1.95; margin-bottom:10mm">
          <div style="width:52mm">
            <div class="ln-row"><span class="ln-l">Tarikh :</span>${F.date({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">Masa :</span>${F.in({ c: 'grow' })}<span class="ln-l">PG/PTG</span></div>
          </div>

          <div style="width:94mm">
            <div class="ln-row"><span class="ln-l">Tandatangan :</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">Nama Penuh :</span>${F.in({ c: 'grow', pt: 'name' })}</div>
            <div class="ln-row"><span class="ln-l">No. K/Pengenalan :</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          </div>
        </div>

        <!-- Pengakuan Pegawai Perubatan -->
        <div style="font-size:10.5pt; margin-bottom:10mm">
          Saya mengaku bahawa saya telah menerangkan keadaan dan Ujian Stress ini kepada pesakit.
        </div>

        <!-- Bahagian Tandatangan Pegawai Perubatan -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; font-size:10.5pt; line-height:1.95">
          <div style="width:52mm">
            <div class="ln-row"><span class="ln-l">Tarikh :</span>${F.date({ c: 'grow' })}</div>
            <div class="ln-row"><span class="ln-l">Masa :</span>${F.in({ c: 'grow' })}<span class="ln-l">PG/PTG</span></div>
          </div>

          <div style="width:94mm">
            <div class="ln-row"><span class="ln-l">Tandatangan :</span>${F.in({ c: 'grow' })}</div>
            <div class="c" style="padding-left:20mm; line-height:1.2">(Peg.Perubatan)</div>
          </div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-keizinan-ujian-stress-test', folder: 'cempaka', order: 8,
    name: 'KEIZINAN UNTUK UJIAN STRESS TEST', icon: 'file-check',
    code: 'HPD/ST/KP 002', orient: 'portrait', render
  });
})();