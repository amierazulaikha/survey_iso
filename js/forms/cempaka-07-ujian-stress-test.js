/* UJIAN STRESS ( STRESS TEST )   HPD /KP/ST -01 ver.1/2015 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    return F.page(`
      <div style="font-family:'Times New Roman', Times, serif; color:#000">
        <div class="r" style="font-family:Arial, Helvetica, sans-serif; font-size:8.5pt; margin-bottom:2mm">HPD /KP/ST -01 ver.1/2015</div>

        <div class="flex" style="align-items:center; margin-bottom:1.5mm">
          <div style="width:54mm; flex-shrink:0; padding-left:2mm">
            <img src="assets/hpd-logo.png" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='assets/hpd-logo.jpg';}" alt="HPD Logo" style="width:52mm; height:auto; display:block">
          </div>
          <div class="grow c" style="font-size:11pt; line-height:1.55; padding-right:8mm">
            <div>KLINIK PAKAR,</div>
            <div>HOSPITAL PORT DICKSON</div>
            <div>PORT DICKSON,NEGERI SEMBILAN</div>
            <div>TEL : 06-6626333 SAMB. 232</div>
          </div>
        </div>

        <div style="border-top:1.5pt solid #000; margin:1mm 0 5mm"></div>

        <div class="c" style="font-size:10.5pt; margin-bottom:5mm">UJIAN STRESS ( STRESS TEST )</div>

        <div style="font-size:10.5pt; line-height:1.95">
          <div class="ln-row"><span class="ln-l">NAMA PESAKIT :</span>${F.in({ c: 'grow', pt: 'name' })}</div>
          <div class="ln-row"><span class="ln-l">NO. KAD PENGENALAN:</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          <div class="ln-row"><span class="ln-l">TARIKH DAN WAKTU UJIAN:</span>${F.in({ c: 'grow' })}</div>
          <div class="ln-row"><span class="ln-l">TUJUAN UJIAN:</span>${F.in({ c: 'grow' })}</div>
          <div class="ln-row"><span class="ln-l">PAKAR/ PEG. PERUBATAN YANG MEMINTA UJIAN:</span>${F.in({ c: 'grow' })}</div>
        </div>

        <div class="flex" style="justify-content:space-between; align-items:flex-start; margin-top:18mm; margin-bottom:8mm; font-size:10.5pt">
          <div class="ln-row" style="width:68mm"><span class="ln-l">Tarikh :</span>${F.date({ c: 'grow' })}</div>
          <div class="cs-sig" style="width:68mm; text-align:center">
            <div class="cs-sigline"></div>
            <div style="margin-top:1mm">Tandatangan &amp; Chop</div>
          </div>
        </div>

        <div class="c" style="font-size:10.5pt; margin-bottom:6mm">PERSEDIAAN YANG DIPERLUKAN</div>

        <div style="font-size:10.5pt; line-height:1.9">
          <div>1. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sila berpakaian yang sesuai :</div>
          <div style="padding-left:46mm">i ) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Baju longgar</div>
          <div style="padding-left:46mm">ii ) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Seluar sukan</div>
          <div style="padding-left:46mm">iii ) &nbsp;&nbsp;&nbsp;&nbsp;Kasut getah yang lembut</div>
          <div>2. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Boleh mengambil sarapan pagi atau makan tengahari yang ringan.</div>
          <div>3. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mesti makan semua ubat yang diarahkan oleh Doktor.</div>
          <div>4. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Jangan minum minuman keras dan berkafin seperti kopi pada hari ujian.</div>
          <div>5. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sila bawa borang ini bersama anda semasa datang untuk ujian.</div>
        </div>

        <div class="c" style="margin-top:6mm; font-size:10.5pt; line-height:1.95">
          <div>SAYANGI JANTUNG ANDA</div>
          <div>DEGUPAN JANTUNG – IRAMA KESIHATAN</div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-ujian-stress-test', folder: 'cempaka', order: 7,
    name: 'UJIAN STRESS ( STRESS TEST )', icon: 'activity',
    code: 'HPD /KP/ST -01 ver.1/2015', orient: 'portrait', render
  });
})();