/* DIABETIC CHART   HPD/DC1/URPD - 11 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    let rows = '';
    for (let i = 0; i < 10; i++) {
      rows += `
        <tr>
          <td style="border:1.2pt solid #000; height:14.5mm; padding:1mm">${F.in({ c: 'fw c' })}</td>
          <td style="border:1.2pt solid #000; height:14.5mm; padding:1mm">${F.in({ c: 'fw c' })}</td>
          <td style="border:1.2pt solid #000; height:14.5mm; padding:1mm">${F.in({ c: 'fw c' })}</td>
          <td style="border:1.2pt solid #000; height:14.5mm; padding:1mm">${F.in({ c: 'fw c' })}</td>
          <td style="border:1.2pt solid #000; height:14.5mm; padding:1mm">${F.in({ c: 'fw c' })}</td>
          <td style="border:1.2pt solid #000; height:14.5mm; padding:1mm">${F.in({ c: 'fw c' })}</td>
          <td style="border:1.2pt solid #000; height:14.5mm; padding:1mm">${F.in({ c: 'fw' })}</td>
        </tr>`;
    }

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <div class="r" style="font-size:8.5pt; margin-bottom:2mm">HPD/DC1/URPD - 11</div>

        <div class="c" style="margin-bottom:2mm">
          <img src="assets/hpd-logo.png" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='assets/hpd-logo.jpg';}" alt="HPD Logo" style="width:32mm; height:auto; display:inline-block">
        </div>

        <div class="c" style="font-size:11pt; margin-bottom:5mm">DIABETIC CHART</div>

        <div style="font-size:9.5pt; line-height:2; margin-bottom:3mm; width:92mm">
          <div class="ln-row">
            <span class="ln-l" style="min-width:22mm">NAMA</span>
            <span class="ln-l">:</span>
            ${F.in({ c: 'grow', pt: 'name' })}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:22mm">MRN</span>
            <span class="ln-l">:</span>
            ${F.in({ c: 'grow', pt: 'ic' })}
          </div>
          <div class="ln-row">
            <span class="ln-l" style="min-width:22mm">BED &nbsp;NO</span>
            <span class="ln-l">:</span>
            ${F.in({ c: 'grow' })}
          </div>
        </div>

        <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:8pt">
          <thead>
            <tr>
              <th style="border:1.2pt solid #000; width:14.28%; padding:1.2mm 1mm; font-weight:normal; text-align:center">DATE</th>
              <th style="border:1.2pt solid #000; width:14.28%; padding:1.2mm 1mm; font-weight:normal; text-align:center">6 AM</th>
              <th style="border:1.2pt solid #000; width:14.28%; padding:1.2mm 1mm; font-weight:normal; text-align:center">12 NOON</th>
              <th style="border:1.2pt solid #000; width:14.28%; padding:1.2mm 1mm; font-weight:normal; text-align:center">6 PM</th>
              <th style="border:1.2pt solid #000; width:14.28%; padding:1.2mm 1mm; font-weight:normal; text-align:center">12 MN</th>
              <th style="border:1.2pt solid #000; width:14.28%; padding:1.2mm 1mm; font-weight:normal; text-align:center">24 HOURS</th>
              <th style="border:1.2pt solid #000; width:14.32%; padding:1.2mm 1mm; font-weight:normal; text-align:center">REMARKS</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-diabetic-chart', folder: 'cempaka', order: 9,
    name: 'DIABETIC CHART', icon: 'activity',
    code: 'HPD/DC1/URPD - 11', orient: 'portrait', render
  });
})();