/* SENARAI BARANG-BARANG KEPUNYAAN PESAKIT YANG PENGSAN ATAU TIDAK SEDAR DIRI   HPD/BHP/ -21 - A4 portrait */
(function () {
  const F = NFHPD.F;
  const COLS = [14, 76, 56, 44];
  const row = () => `<tr><td class="c rn pad">${F.rx}<span class="rnv"></span></td><td>${F.cell()}</td><td>${F.cell()}</td><td>${F.cell({ c: 'ctr' })}</td></tr>`;

  const sigLine = () => '<span class="sb-sig"></span>';
  const f = (label, html) => `<div class="sb-f"><span class="sb-fl">${label}</span><span class="sb-fc">:</span>${html}</div>`;

  const person = (title, nameLabel) => `
    <div class="sb-p">
      <div class="sb-pt">${title}</div>
      ${f(nameLabel, F.in({ c: 'grow' }))}
      ${f('No. Kad Pengenalan', F.in({ c: 'grow' }))}
      ${f('Tandatangan', sigLine())}
      ${f('Tarikh', F.date({ c: 'grow' }))}
    </div>`;

  function render() {
    const info = (label, html) => `<div class="ln-row sb-info"><span class="ln-l" style="width:34mm">${label}</span>:${html}</div>`;
    return F.page(`
      <div class="sb-top">
        <img src="assets/jata-negara.png" alt="Jata Negara" class="sb-jata">
        <div class="sb-addr">HOSPITAL PORT DICKSON<br>KM11, JALAN PANTAI<br>71050 SIRUSA, PORT DICKSON<br>NEGERI SEMBILAN DARUL KHUSUS<br>Email: hpdgovt@tm.net.my</div>
        <div class="sb-tel">TEL : 06-6626333<br>FAX: 06-6625003</div>
        <div class="sb-right"><div class="sm">HPD/BHP/ -21</div><img src="assets/msqh-logo.png" alt="MSQH" class="sb-msqh"></div>
      </div>
      <hr class="rule2" style="margin:2mm 0 4mm">
      <div class="sb-body">
        <div class="b" style="font-size:11pt;margin-bottom:3mm">KEPADA SESIAPA YANG BERKENAAN</div>
        <div class="sb-sub">SENARAI BARANG-BARANG KEPUNYAAN PESAKIT YANG PENGSAN ATAU TIDAK SEDAR DIRI DI WAD${F.in({ c: 'w30', pt: 'ward' })}/ UNIT KECEMASAN .</div>
        <div class="g2" style="margin-top:3mm">
          <div>${info('NAMA', F.in({ c: 'grow', pt: 'name' }))}${info('NO.KAD PENGENALAN', F.in({ c: 'grow', pt: 'ic' }))}${info('JANTINA', F.in({ c: 'grow', pt: 'sex', fmt: 'ms' }))}${info('NO. OPC', F.in({ c: 'grow' }))}</div>
          <div>${info('BIL', F.in({ c: 'grow' }))}${info('TARIKH', F.date({ c: 'grow' }))}${info('BANGSA', F.in({ c: 'grow', pt: 'race' }))}${info('NO. SIRI BAG', F.in({ c: 'grow' }))}</div>
        </div>
        <table class="grid sb-t" style="margin-top:3mm">
          <colgroup>${COLS.map(w => `<col style="width:${w}mm">`).join('')}</colgroup>
          <thead><tr><th>Bil.</th><th>NAMA BORANG</th><th>JENIS</th><th>KUANTITI</th></tr></thead>
          ${F.dyn('barang', row, 10)}
        </table>
        ${F.add('barang')}
        <div class="sb-sigs">
          ${person('Pegawai Yang Menerima :', 'Name')}
          <div class="sb-p"><div class="sb-pt">Saksi :</div>${f('Nama / Jawatan', F.in({ c: 'grow' }))}${f('No. Kad Pengenalan', F.in({ c: 'grow' }))}${f('Tandatangan', sigLine())}${f('Tarikh', F.date({ c: 'grow' }))}</div>
          ${person('Diserahkan Kepada :', 'Name')}
          <div class="sb-p"><div class="sb-pt">Saksi :</div>${f('Nama / Jawatan', F.in({ c: 'grow' }))}${f('No. Kad Pengenalan', F.in({ c: 'grow' }))}${f('Tandatangan', sigLine())}${f('Tarikh', F.date({ c: 'grow' }))}</div>
          <div class="sb-p"><div class="sb-pt">Hubungi :</div>${f('No. Telefon', F.in({ c: 'grow' }))}${f('Tandatangan', sigLine())}${f('Tarikh', F.date({ c: 'grow' }))}</div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-senarai-barang-pesakit', folder: 'cempaka', order: 4,
    name: 'SENARAI BARANG KEPERLUAN PESAKIT YANG PENGSAN/TAK SEDAR DIRI', icon: 'package',
    code: 'HPD/BHP/ -21', orient: 'portrait', render
  });
})();
