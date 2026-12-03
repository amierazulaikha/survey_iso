/* OBSERVATION CHART HPD  -  "CARTA PEMERHATIAN PESAKIT"   HPD/UKJ/CPP-01(2) ver2015
   A4 portrait, 2 pages. Page 1: patient box, pain scale, body diagram, 7 rows.
   Page 2: continuation table + NAMA / R/N boxes. */
(function () {
  const F = NFHPD.F;

  const COLS = [18, 13, 20, 11, 11, 15, 18, 19, 20, 22, 23]; // mm, total 190
  const HEAD = ['Tarikh', 'Masa', 'TD', 'Nadi', 'RR', 'SPO2', 'Dektrostik', 'Skor Kesakitan', 'Masa Analgesia diberi', 'Tindakan Kejururawatan', 'Catatan/ Tandatangan'];

  const row = () => `<tr>
    <td>${F.rx}${F.dcell()}</td><td>${F.tcell()}</td><td>${F.cell()}</td><td>${F.cell()}</td><td>${F.cell()}</td>
    <td>${F.cell()}</td><td>${F.cell()}</td><td>${F.ncell({ a: 'min="0" max="10"' })}</td><td>${F.tcell()}</td><td>${F.cell()}</td><td>${F.cell()}</td></tr>`;

  const table = (id, n) => `
    <table class="grid obs dense">
      <colgroup>${COLS.map(w => `<col style="width:${w}mm">`).join('')}</colgroup>
      <thead><tr>${HEAD.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      ${F.dyn(id, row, n)}
    </table>
    ${F.add(id)}`;

  function render() {
    const info = (label, html, tall) => `<tr class="${tall ? 'tall' : ''}"><td class="obs-l">${label}</td><td>${html}</td></tr>`;

    const page1 = `
      <div class="obs-top">
        <img class="obs-logo" src="assets/hpd-logo-small.jpg" alt="HPD">
        <h1 class="obs-title">CARTA PEMERHATIAN PESAKIT</h1>
        <div class="codebox">HPD/UKJ/CPP-01(2) ver2015</div>
      </div>

      <div class="obs-mid">
        <div class="obs-left">
          <table class="grid obs-info">
            ${info('Nama Pesakit:', F.cell({ pt: 'name', c: 'b' }), true)}
            ${info('Tarikh Kemasukan:', F.dcell({ c: 'b' }))}
            ${info('RN:', F.cell({ pt: 'mrn', c: 'b' }))}
            ${info('Umur:', F.cell({ pt: 'age', c: 'b' }))}
            ${info('Wad:', F.cell({ pt: 'ward', c: 'b' }))}
            ${info('Diagnosa:', F.cell({ pt: 'diag', c: 'b' }), true)}
          </table>
          <div class="flex sb b sm obs-pain-l"><span>Tiada sakit</span><span>Sakit kuat</span></div>
          <table class="obs-scale"><tr>${Array.from({ length: 11 }, (_, i) => `<td>${i}</td>`).join('')}</tr></table>
          <img class="obs-faces" src="assets/pain-faces.jpg" alt="Pain scale faces 0 to 5">
        </div>
        <div class="obs-right">${F.bodyMap('assets/body-diagram-obs.png', { mode: 'dot', alt: 'Body diagram (front and back)' })}</div>
      </div>
      ${F.hint('Click on the body diagram to place a marker. Click a marker to remove it.')}
      ${table('obs1', 7)}`;

    const page2 = `
      <div class="r"><div class="codebox">HPD/UKJ/CPP-01(2) ver2015</div></div>
      <div style="margin-top:3mm">${table('obs2', 21)}</div>
      <div class="obs-foot">
        <div class="obs-fbox"><b class="lg">NAMA:</b>${F.in({ c: 'fw', pt: 'name' })}</div>
        <div class="obs-fbox"><b class="lg">R/N:</b>${F.in({ c: 'fw', pt: 'mrn' })}</div>
      </div>`;

    return F.page(page1) + F.page(page2);
  }

  NFHPD.register({
    id: 'urpd-observation-chart-hpd', folder: 'urpd', order: 2,
    name: 'OBSERVATION CHART HPD', icon: 'activity',
    code: 'HPD/UKJ/CPP-01(2) ver2015', orient: 'portrait', render
  });

  NFHPD.register({
    id: 'akasia-observation-chart-hpd', folder: 'akasia', order: 13,
    name: 'OBSERVATION CHART HPD', icon: 'activity',
    code: 'HPD/UKJ/CPP-01(2) ver2015', orient: 'portrait', render
  });

})();
