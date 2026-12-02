/* URPD FORM   HPD/BRP/URPD 16   (URPD Hospital Port Dickson) - A4 portrait
   Three panels of independent sections; every section has its own "+" to add rows. */
(function () {
  const F = NFHPD.F;
  const two = id => `<tr><td>${F.rx}${F.dcell()}</td><td>${F.cell()}</td></tr>`;

  // simple "TARIKH | <title>" section. widths in mm.
  const section = (id, title, rows, w) => `
    <table class="grid up dense">
      <colgroup><col style="width:${w[0]}mm"><col style="width:${w[1]}mm"></colgroup>
      <thead><tr><th>TARIKH</th><th>${title}${F.addMini(id)}</th></tr></thead>
      ${F.dyn(id, two, rows)}
    </table>`;

  const invRow = () => `<tr><td>${F.rx}${F.dcell()}</td><td>${F.cell()}</td><td>${F.dcell()}</td><td>${F.dcell()}</td><td>${F.dcell()}</td></tr>`;
  const schedRow = () => `<tr><td>${F.rx}${F.dcell()}</td><td colspan="4">${F.cell()}</td></tr>`;

  function render() {
    const L = [19, 35], M = [19, 30], R = [19, 22, 15, 15, 16];

    const left = section('perawatan', 'PERAWATAN', 20, L) + section('pemerhatian', 'PEMERHATIAN', 11, L) + section('ecg', 'ECG/ECHO', 6, L);
    const mid = section('ivd', 'IVD', 11, M) + section('pemakanan', 'PEMAKANAN', 8, M) + section('pengimejan', 'PENGIMEJAN', 9, M) + section('lain', 'LAIN-LAIN', 8, M);

    const right = `
      <table class="grid up dense">
        <colgroup>${R.map(w => `<col style="width:${w}mm">`).join('')}</colgroup>
        <thead>
          <tr><th colspan="5">PENYELIDIKAN${F.addMini('inv')}</th></tr>
          <tr><th rowspan="2">TARIKH</th><th rowspan="2">SPESIMEN</th><th colspan="3">TARIKH</th></tr>
          <tr><th>AMBIL</th><th>TERIMA</th><th>DI LIHAT</th></tr>
        </thead>
        ${F.dyn('inv', invRow, 26)}
      </table>
      <table class="grid up dense">
        <colgroup>${R.map(w => `<col style="width:${w}mm">`).join('')}</colgroup>
        <thead><tr><th>TARIKH</th><th colspan="4">PENYELIDIKAN BERJADUAL${F.addMini('sched')}</th></tr></thead>
        ${F.dyn('sched', schedRow, 10)}
      </table>`;

    return F.page(`
      <div class="up-head">
        <div></div>
        <div class="c b">URPD HOSPITAL PORT DICKSON</div>
        <div class="r b">HPD/BRP/URPD 16</div>
      </div>
      <div class="up-info">
        <div class="ln-row"><span class="ln-l">NAMA PESAKIT</span>${F.in({ c: 'grow', pt: 'name' })}<span class="ln-l">PENYAKIT :</span>${F.in({ c: 'grow', pt: 'diag' })}</div>
        <div class="ln-row"><span class="ln-l">MRN :</span>${F.in({ c: 'w50', pt: 'mrn' })}<span class="ln-l" style="margin-left:6mm">B/N :</span>${F.in({ c: 'w50' })}${F.in({ c: 'grow' })}</div>
      </div>
      <div class="up-wrap">
        <div class="up-col" style="width:54mm">${left}</div>
        <div class="up-col" style="width:49mm">${mid}</div>
        <div class="up-col" style="width:87mm">${right}</div>
      </div>`);
  }

  NFHPD.register({
    id: 'urpd-urpd-form', folder: 'urpd', order: 4,
    name: 'URPD FORM', icon: 'clipboard-list',
    code: 'HPD/BRP/URPD 16', orient: 'portrait', render
  });
})();
