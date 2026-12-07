/* BORANG RAWATAN PESAKIT URPD HOSPITAL PORT DICKSON   HPD/BRP/URPD-43 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const td = (content = '', extra = '') =>
      `<td style="border:0.8pt solid #000; height:4.4mm; padding:0 1mm; font-size:7.5pt; ${extra}">${content}</td>`;
    const thGrey = (text, extra = '') =>
      `<td style="border:0.8pt solid #000; height:4.4mm; padding:0 1mm; background:#d9d9d9; text-align:center; font-size:7.5pt; ${extra}">${text}</td>`;
    const cellIn = () => F.in({ c: 'fw', style: 'font-size:7.5pt; height:100%; padding:0' });
    const cellCenter = () => F.in({ c: 'fw c', style: 'font-size:7.5pt; height:100%; padding:0' });

    // Baris 1 & 2 di bawah pengepala utama (sejajar dengan sub-pengepala PENYELIDIKAN)
    const topSubRows = `
      <tr>
        ${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}
        ${td('TARIKH', 'text-align:center; vertical-align:middle')}
        ${td('SPESIMEN', 'text-align:center; vertical-align:middle')}
        <td colspan="3" style="border:0.8pt solid #000; height:4.4mm; text-align:center; font-size:7.5pt">TARIKH</td>
      </tr>
      <tr>
        ${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}
        ${td(cellCenter())}${td(cellIn())}
        ${td('AMBIL', 'text-align:center; font-size:7pt')}
        ${td('TERIMA', 'text-align:center; font-size:7pt')}
        ${td('DI LIHAT', 'text-align:center; font-size:7pt')}
      </tr>`;

    // 10 baris data sebelum PEMAKANAN
    let block1 = '';
    for (let i = 0; i < 10; i++) {
      block1 += `<tr>${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellCenter())}${td(cellCenter())}</tr>`;
    }

    // Baris pengepala kelabu PEMAKANAN (lajur 3 & 4)
    const rowPemakanan = `<tr>${td(cellCenter())}${td(cellIn())}${thGrey('TARIKH')}${thGrey('PEMAKANAN')}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellCenter())}${td(cellCenter())}</tr>`;

    // 8 baris data selepas PEMAKANAN
    let block2 = '';
    for (let i = 0; i < 8; i++) {
      block2 += `<tr>${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellCenter())}${td(cellCenter())}</tr>`;
    }

    // Baris pengepala kelabu PEMERHATIAN: (lajur 1-2) & PENGIMEJAN (lajur 3-4)
    const rowPemerhatian = `<tr>${thGrey('TARIKH')}${thGrey('PEMERHATIAN:')}${thGrey('TARIKH')}${thGrey('PENGIMEJAN')}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellCenter())}${td(cellCenter())}</tr>`;

    // 11 baris data selepas PEMERHATIAN / PENGIMEJAN
    let block3 = '';
    for (let i = 0; i < 11; i++) {
      block3 += `<tr>${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellCenter())}${td(cellCenter())}</tr>`;
    }

    // Baris pengepala kelabu LAIN-LAIN (lajur 3-4) & PENYELIDIKAN BERJADUAL (lajur 5-9)
    const rowLainLain = `<tr>
      ${td(cellCenter())}${td(cellIn())}
      ${thGrey('TARIKH')}${thGrey('LAIN-LAIN')}
      ${thGrey('TARIKH')}
      <td colspan="4" style="border:0.8pt solid #000; height:4.4mm; background:#d9d9d9; text-align:center; font-size:7.5pt">PENYELIDIKAN BERJADUAL</td>
    </tr>`;

    // 4 baris data sebelum ECG/ECHO (lajur 6-9 digabung seperti dalam borang asal)
    let block4 = '';
    for (let i = 0; i < 4; i++) {
      block4 += `<tr>${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}<td colspan="4" style="border:0.8pt solid #000; height:4.4mm; padding:0 1mm">${cellIn()}</td></tr>`;
    }

    // Baris pengepala kelabu ECG/ECHO (lajur 1-2)
    const rowEcg = `<tr>${thGrey('TARIKH')}${thGrey('ECG/ECHO')}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}<td colspan="4" style="border:0.8pt solid #000; height:4.4mm; padding:0 1mm">${cellIn()}</td></tr>`;

    // 5 baris data terakhir
    let block5 = '';
    for (let i = 0; i < 5; i++) {
      block5 += `<tr>${td(cellCenter())}${td(cellIn())}${td(cellCenter())}${td(cellIn())}${td(cellCenter())}<td colspan="4" style="border:0.8pt solid #000; height:4.4mm; padding:0 1mm">${cellIn()}</td></tr>`;
    }

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <div class="c" style="font-size:8pt; margin-bottom:0.5mm">Sheet (${F.in({ style: 'width:8mm; text-align:center; font-size:8pt; padding:0' })})</div>
        <div class="r" style="font-size:9pt; margin-bottom:1.5mm">HPD/BRP/URPD-43</div>

        <div class="c" style="font-size:11pt; line-height:1.45; margin-bottom:4mm">
          <div>BORANG RAWATAN PESAKIT</div>
          <div>URPD HOSPITAL PORT DICKSON</div>
        </div>

        <!-- Maklumat Pesakit -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; font-size:9pt; line-height:1.8; margin-bottom:3mm">
          <div style="width:94mm">
            <div class="ln-row"><span class="ln-l">NAMA PESAKIT :</span>${F.in({ c: 'grow', pt: 'name' })}</div>
            <div class="flex" style="gap:4mm">
              <div class="ln-row" style="width:52mm"><span class="ln-l">MRN:</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
              <div class="ln-row grow"><span class="ln-l">B/N:</span>${F.in({ c: 'grow' })}</div>
            </div>
          </div>

          <div style="width:74mm">
            <div class="ln-row"><span class="ln-l">PENYAKIT :</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="padding-left:18mm">${F.in({ c: 'fw' })}</div>
          </div>
        </div>

        <!-- Jadual Utama -->
        <table style="width:100%; border-collapse:collapse; table-layout:fixed">
          <colgroup>
            <col style="width:9.5%">
            <col style="width:16%">
            <col style="width:9.5%">
            <col style="width:14%">
            <col style="width:9.5%">
            <col style="width:13%">
            <col style="width:9.5%">
            <col style="width:9.5%">
            <col style="width:9.5%">
          </colgroup>
          <thead>
            <tr>
              <th style="border:0.8pt solid #000; height:4.8mm; font-weight:normal; font-size:7.5pt; text-align:center">TARIKH</th>
              <th style="border:0.8pt solid #000; height:4.8mm; font-weight:normal; font-size:7.5pt; text-align:center">PERAWATAN</th>
              <th style="border:0.8pt solid #000; height:4.8mm; font-weight:normal; font-size:7.5pt; text-align:center">TARIKH</th>
              <th style="border:0.8pt solid #000; height:4.8mm; font-weight:normal; font-size:7.5pt; text-align:center">IVD</th>
              <th colspan="5" style="border:0.8pt solid #000; height:4.8mm; font-weight:normal; font-size:7.5pt; text-align:center">PENYELIDIKAN</th>
            </tr>
          </thead>
          <tbody>
            ${topSubRows}
            ${block1}
            ${rowPemakanan}
            ${block2}
            ${rowPemerhatian}
            ${block3}
            ${rowLainLain}
            ${block4}
            ${rowEcg}
            ${block5}
          </tbody>
        </table>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-borang-rawatan-pesakit', folder: 'cempaka', order: 11,
    name: 'BORANG RAWATAN PESAKIT URPD HOSPITAL PORT DICKSON', icon: 'clipboard-list',
    code: 'HPD/BRP/URPD-43', orient: 'portrait', render
  });
})();