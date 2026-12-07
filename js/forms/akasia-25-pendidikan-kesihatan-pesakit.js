/* PENDIDIKAN KESIHATAN PESAKIT HOSPITAL PORT DICKSON   HPD/URPD/PKP62/2024 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const b = '0.8pt solid #000';
    const thStyle = `border:${b}; padding:1.2mm 1mm; text-align:center; vertical-align:middle; font-weight:bold; font-size:7.5pt; line-height:1.25`;
    const tdStyle = `border:${b}; height:18mm; padding:1mm; vertical-align:top`;

    const eduBlock = (idx) => `
      <table style="width:100%; border-collapse:collapse; table-layout:fixed; margin-bottom:5mm">
        <colgroup>
          <col style="width:12%">
          <col style="width:10%">
          <col style="width:24%">
          <col style="width:15%">
          <col style="width:13%">
          <col style="width:13%">
          <col style="width:13%">
        </colgroup>
        <thead>
          <tr>
            <th style="${thStyle}">TARIKH</th>
            <th style="${thStyle}">MASA</th>
            <th style="${thStyle}">TAJUK</th>
            <th style="${thStyle}">DIBERIKAN OLEH</th>
            <th style="${thStyle}">KEFAHAMAN PESAKIT (SCORING)</th>
            <th style="${thStyle}">TANDA TANGAN<br>PESAKIT/${idx >= 3 ? '<br>' : ' '}WARIS</th>
            <th style="${thStyle}">TANDA TANGAN STAF</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="${tdStyle}">${F.dcell({ c: 'c', style: 'font-size:8pt' })}</td>
            <td style="${tdStyle}">${F.tcell({ c: 'c', style: 'font-size:8pt' })}</td>
            <td style="${tdStyle}">${F.ta({ c: 'fw', style: 'height:100%; font-size:8pt; resize:none; border:none' })}</td>
            <td style="${tdStyle}">${F.ta({ c: 'fw', style: 'height:100%; font-size:8pt; resize:none; border:none' })}</td>
            <td style="${tdStyle}; text-align:center; vertical-align:middle">${F.ncell({ a: 'min="1" max="3"', c: 'c', style: 'font-size:9pt' })}</td>
            <td style="${tdStyle}">${F.in({ c: 'fw', style: 'font-size:8pt' })}</td>
            <td style="${tdStyle}">${F.in({ c: 'fw', style: 'font-size:8pt' })}</td>
          </tr>
        </tbody>
      </table>`;

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <div class="r" style="font-size:8.5pt; font-weight:bold; margin-bottom:2mm">HPD/URPD/PKP62/2024</div>

        <div class="c" style="font-weight:bold; font-size:10.5pt; margin-bottom:6mm; letter-spacing:0.2px">
          PENDIDIKAN KESIHATAN PESAKIT HOSPITAL PORT DICKSON
        </div>

        ${eduBlock(1)}
        ${eduBlock(2)}
        ${eduBlock(3)}
        ${eduBlock(4)}

        <div style="font-size:8.5pt; margin-top:4mm">
          <span>Skala Kefahaman Pesakit &nbsp;&nbsp; 1: Tidak Faham</span>
          <span style="margin-left:10mm">2: Faham</span>
          <span style="margin-left:10mm">3: Sangat Faham</span>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-pendidikan-kesihatan-pesakit', folder: 'akasia', order: 25,
    name: 'PENDIDIKAN KESIHATAN PESAKIT HOSPITAL PORT DICKSON', icon: 'book-open',
    code: 'HPD/URPD/PKP62/2024', orient: 'portrait', render
  });
})();