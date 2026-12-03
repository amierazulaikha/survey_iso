/* BORANG MAKLUMBALAS / CADANGAN / ADUAN / PENGHARGAAN
   HPD/UP/MCAP-35 ver.1/2014 - A4 portrait, 1 page */
(function () {
  const F = NFHPD.F;

  // label : field row (label width fixed so every colon lines up)
  const row = (label, html) => `
    <div class="ln-row">
      <span class="ln-l" style="width:36mm;flex:none">${label}</span>
      <span>${label ? ':' : '&nbsp;'}</span>
      ${html || F.in({ c: 'grow' })}
    </div>`;

  function page1() {
    return F.page(`
      <!-- HOSPITAL HEADER -->
      <div class="flex" style="gap:3mm">
        <div style="width:25mm;flex:none;text-align:center">
          <img src="assets/jata-negara.png" alt="Jata Negara" style="width:23mm;height:auto">
        </div>
        <div class="grow c sm">
          <div class="b" style="font-size:12pt">HOSPITAL PORT DICKSON</div>
          KM11, JALAN PANTAI<br>
          71050 SIRUSA, PORT DICKSON<br>
          NEGERI SEMBILAN DARUL KHUSUS<br>
          TEL : 06 648 7333&nbsp;&nbsp; FAX : 06 662 5003
        </div>
        <div style="width:25mm;flex:none;text-align:center">
          <img src="assets/hpd-logo.png" alt="Hospital Port Dickson" style="width:25mm;height:auto">
        </div>
      </div>

      <hr class="rule">

      <!-- FORM TITLE -->
      <div class="c b" style="font-size:11pt;margin:5mm 0 7mm">BORANG MAKLUMBALAS / CADANGAN / ADUAN / PENGHARGAAN</div>

      <!-- INTRODUCTION -->
      <div class="sm" style="line-height:1.7;margin-bottom:6mm">
        Pihak Hospital Port Dickson sentiasa mengalu-alukan sebarang maklumbalas, cadangan, aduan mahupun penghargaan dari tuan/ puan.<br>
        Semua maklumbalas, cadangan, aduan mahupun penghargaan dari tuan/puan amat penting bagi membantu kami memperbaiki serta meningkatkan mutu perkhidmatan kami.
      </div>

      <!-- PERSONAL INFORMATION AND OFFICE USE -->
      <div class="flex start" style="gap:3mm;align-items:stretch">
        <div class="grow" style="border:.3mm solid #222;padding:3mm">
          <div class="u b sm" style="margin-bottom:5mm">MAKLUMAT PERIBADI</div>
          ${row('NAMA', F.in({ c: 'grow', pt: 'name' }))}
          ${row('NO K/P', F.in({ c: 'grow', pt: 'ic' }))}
          ${row('ALAMAT', F.in({ c: 'grow', pt: 'addr' }))}
          ${row('')}
          ${row('NO TEL')}
          ${row('e-MAIL (JIKA ADA)')}
          ${row('PEKERJAAN')}
        </div>

        <div class="c" style="width:43mm;flex:none;border:.3mm dashed #222;padding:3mm">
          <div class="u b sm" style="line-height:1.8">UNTUK KEGUNAAN<br>PEJABAT</div>
          <div class="sm" style="margin-top:9mm">NO ADUAN HPD</div>
          <div style="margin-top:2mm">${F.in({ c: 'fw' })}</div>
          <div class="sm" style="margin-top:9mm">NO ADUAN i-SPAA KKM:</div>
          <div style="margin-top:2mm">${F.in({ c: 'fw' })}</div>
        </div>
      </div>

      <!-- FEEDBACK SECTION -->
      <div class="sm b" style="margin:6mm 1mm 2mm">MAKLUMBALAS / CADANGAN / ADUAN / PENGHARGAAN:</div>
      <div style="border:.3mm solid #222;padding:3mm">
        ${F.ta(11, { c: 'fw' })}
        <div class="r xs" style="margin-top:1mm">(sila sambung di belakang jika ruang tidak mencukupi)</div>

        <div class="flex start sm" style="margin-top:5mm">
          <span style="width:18mm">T/Tangan</span><span style="width:5mm">:</span>
          <span style="width:55mm;border-bottom:.25mm dotted #222">&nbsp;</span>
        </div>
        <div class="ln-row sm" style="margin-top:2mm">
          <span style="width:18mm">Tarikh</span><span style="width:5mm">:</span>
          ${F.date({ c: 'w40' })}
        </div>
      </div>

      <!-- FORM REFERENCE -->
      <div class="r xs" style="margin-top:3mm">HPD/UP/MCAP-35 ver.1/2014</div>`);
  }

  NFHPD.register({
    id: 'cempaka-borang-maklumbalas-cadangan-aduan-penghargaan',
    folder: 'cempaka', order: 6,
    name: 'BORANG MAKLUMBALAS / CADANGAN / ADUAN / PENGHARGAAN',
    icon: 'message-square',
    code: 'HPD/UP/MCAP-35 ver.1/2014', orient: 'portrait',
    render: () => page1()
  });
})();
