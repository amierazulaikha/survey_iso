/* CRRT/ SLEDD PRESCRIPTION FORM (FOR DOCTORS)   HPD/HDU/CRRT-45 - A4 landscape */
(function () {
  const F = NFHPD.F;
  const COLS = [24, 20, 28, 28, 22, 24, 20, 22, 28, 28, 33]; // mm = 277
  const HEAD = ['Date', 'Duration Time (Hours)', 'Dialysate Fluids (mls/Hour)', 'Replacement Fluids (mls/Hour)', 'Blood Flow (mls/min)',
    'UF (mls/Hour)', 'Heparin', 'Saline Flushing', 'Potassium Replacement', 'Remarks', 'Ordered by'];

  const row = () => `<tr><td>${F.rx}${F.dcell()}</td>${Array.from({ length: 10 }, () => `<td>${F.cell()}</td>`).join('')}</tr>`;

  function render() {
    return F.page(`
      <div class="r sm cr-code">HPD/HDU/CRRT-45</div>
      <div class="cr-head">
        <div class="cr-logo"><img src="assets/hpd-logo.png" alt="HPD"></div>
        <div class="c b cr-mid">
          <div>UNIT HEMODIALISIS</div><div>HOSPITAL PORT DICKSON</div><div>CRRT/ SLEDD PRESCRIPTION FORM (FOR DOCTORS)</div>
        </div>
        <div class="cr-pt">
          <div class="ln-row"><span class="ln-l" style="width:26mm">Patient’s name</span>:${F.in({ c: 'grow', pt: 'name' })}</div>
          <div class="ln-row"><span class="ln-l" style="width:26mm">I/C No./ RN</span>:${F.in({ c: 'grow', pt: 'ic' })}</div>
          <div class="ln-row"><span class="ln-l" style="width:26mm">Date</span>:${F.date({ c: 'grow' })}</div>
        </div>
      </div>
      <div class="cr-proc">
        <span class="lg">Procedure:</span>
        ${F.cb('<b>CVVH</b>', { c: 'tall' })}${F.cb('<b>CVVHD</b>', { c: 'tall' })}${F.cb('<b>CVVHDF</b>', { c: 'tall' })}${F.cb('<b>SLEDD</b>', { c: 'tall' })}
      </div>
      <table class="grid cr dense">
        <colgroup>${COLS.map(w => `<col style="width:${w}mm">`).join('')}</colgroup>
        <thead><tr>${HEAD.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        ${F.dyn('crrt', row, 14)}
      </table>
      ${F.add('crrt')}`, { o: 'l' });
  }

  NFHPD.register({
    id: 'cempaka-crrt-sledd-prescription', folder: 'cempaka', order: 2,
    name: 'CRT/SLEDD PRESCRIPTION FORM', icon: 'syringe',
    code: 'HPD/HDU/CRRT-45', orient: 'landscape', render
  });
})();
