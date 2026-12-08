/* FLUID REGIME CHART   HPDFRC/SQ-18   (Unit Rawatan Pesakit Dalam)  - A4 portrait */
(function () {
  const F = NFHPD.F;
  const COLS = [10, 24, 44, 28, 20, 20, 20, 24]; // mm = 190
  const HEAD = ['NO', 'TARIKH', 'CECAIR', 'JANGKAMASA ( JAM )', 'MASA MULA', 'MASA TAMAT', 'ARAHAN', 'DIMULAKAN OLEH'];

  const row = () => `<tr>
    <td class="c rn">${F.rx}<span class="rnv"></span></td><td>${F.dcell()}</td><td>${F.cell()}</td><td>${F.ncell({ a: 'step="any" min="0"' })}</td>
    <td>${F.tcell()}</td><td>${F.tcell()}</td><td>${F.cell()}</td><td>${F.cell()}</td></tr>`;

  function render() {
    const line = (label, html) => `<div class="ln-row"><span class="ln-l">${label}</span>${html}</div>`;
    return F.page(`
      <div class="r b sm">HPDFRC/SQ-18</div>
      <div class="c b fr-title">
        <div>HOSPITAL PORT DICKSON</div><div>UNIT RAWATAN PESAKIT DALAM</div><div>FLUID REGIME CHART</div>
      </div>
      <div class="fr-info">
        ${line('NAMA', F.in({ c: 'grow', pt: 'name' }))}
        ${line('R/N', F.in({ c: 'grow', pt: 'mrn' }))}
        ${line('UMUR', F.in({ c: 'grow', pt: 'age' }))}
        ${line('TARIKH DAN MASA MEMULAKAN ALIRAN :', F.in({ t: 'datetime-local', c: 'w50' }))}
        ${line('TARIKH DAN MASA ALIRAN DIBERHENTIKAN:', F.in({ t: 'datetime-local', c: 'w50' }))}
      </div>
      <table class="grid fr dense">
        <colgroup>${COLS.map(w => `<col style="width:${w}mm">`).join('')}</colgroup>
        <thead><tr>${HEAD.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        ${F.dyn('fluid', row, 32)}
      </table>
      ${F.add('fluid')}`);
  }

  NFHPD.register({
    id: 'urpd-fluid-regime-chart', folder: 'urpd', order: 3,
    name: 'FLUID REGIME CHART', icon: 'droplets',
    code: 'HPDFRC/SQ-18', orient: 'portrait', render
  });
  
})();
