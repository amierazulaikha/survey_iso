/* BASELINE AND REGULAR MONITORING OF BLOOD TRANSFUSION   HPD/URPD/MBT-21 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const b = '0.8pt solid #000';
    const cellCenter = () => F.in({ c: 'fw c', style: 'font-size:8.5pt; height:100%; padding:0' });
    const cellLeft = () => F.in({ c: 'fw', style: 'font-size:8.5pt; height:100%; padding:0 1mm' });

    const fixedRows = [
      'Baseline Monitoring',
      'Time Commence Blood<br>Transfusion',
      'Hourly<br>(Till Complete Transfusion'
    ];

    let monitoringRows = fixedRows.map(label => `
      <tr>
        <td style="border:${b}; height:11mm; padding:1mm 2mm; font-size:8.5pt; vertical-align:middle; line-height:1.25">${label}</td>
        <td style="border:${b}; height:11mm; padding:0">${F.tcell({ c: 'c', style: 'font-size:8.5pt' })}</td>
        <td style="border:${b}; height:11mm; padding:0">${cellCenter()}</td>
        <td style="border:${b}; height:11mm; padding:0">${cellCenter()}</td>
        <td style="border:${b}; height:11mm; padding:0">${cellCenter()}</td>
        <td style="border:${b}; height:11mm; padding:0">${cellLeft()}</td>
      </tr>`).join('');

    for (let i = 0; i < 7; i++) {
      monitoringRows += `
        <tr>
          <td style="border:${b}; height:9.5mm; padding:0 2mm">${cellLeft()}</td>
          <td style="border:${b}; height:9.5mm; padding:0">${F.tcell({ c: 'c', style: 'font-size:8.5pt' })}</td>
          <td style="border:${b}; height:9.5mm; padding:0">${cellCenter()}</td>
          <td style="border:${b}; height:9.5mm; padding:0">${cellCenter()}</td>
          <td style="border:${b}; height:9.5mm; padding:0">${cellCenter()}</td>
          <td style="border:${b}; height:9.5mm; padding:0">${cellLeft()}</td>
        </tr>`;
    }

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <!-- Kepala Hospital Port Dickson -->
        <div class="flex" style="align-items:center; justify-content:space-between; margin-bottom:2mm">
          <div style="width:42mm">
            <img src="assets/hpd-logo.png" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='assets/hpd-logo.jpg';}" alt="HPD Logo" style="width:40mm; height:auto; display:block">
          </div>
          <div class="c grow" style="font-weight:bold; font-size:9.5pt; line-height:1.4; padding-right:18mm">
            <div>UNIT RAWATAN PESAKIT DALAM</div>
            <div>HOSPITAL PORT DICKSON</div>
            <div>NEGERI SEMBILAN DARUL KHUSUS</div>
            <div>TELEFON : 06-6626333</div>
          </div>
        </div>

        <div class="r" style="font-weight:bold; font-size:8.5pt; margin-bottom:2mm">HPD/URPD/MBT-21</div>

        <div class="c" style="font-weight:bold; font-size:10.5pt; margin-bottom:4mm; text-decoration:underline">
          BASELINE AND REGULAR MONITORING OF BLOOD TRANSFUSION
        </div>

        <!-- Jadual Maklumat Pesakit & Pemantauan -->
        <table style="width:100%; border-collapse:collapse; table-layout:fixed">
          <colgroup>
            <col style="width:27%">
            <col style="width:12%">
            <col style="width:12%">
            <col style="width:10%">
            <col style="width:11%">
            <col style="width:28%">
          </colgroup>
          <tbody>
            <!-- Maklumat Pesakit -->
            <tr>
              <td style="border:${b}; height:7.5mm; padding:0 2mm; font-weight:bold; font-size:8.5pt">NAMA</td>
              <td colspan="5" style="border:${b}; height:7.5mm; padding:0 2mm">${F.in({ c: 'fw', pt: 'name', style: 'font-size:8.5pt; padding:0' })}</td>
            </tr>
            <tr>
              <td style="border:${b}; height:7.5mm; padding:0 2mm; font-weight:bold; font-size:8.5pt">RN</td>
              <td style="border:${b}; height:7.5mm; padding:0 1.5mm">${F.in({ c: 'fw c', pt: 'mrn', style: 'font-size:8.5pt; padding:0' })}</td>
              <td style="border:${b}; height:7.5mm; padding:0 1.5mm; font-weight:bold; font-size:8.5pt; text-align:center">AGE</td>
              <td style="border:${b}; height:7.5mm; padding:0 1.5mm">${F.in({ c: 'fw c', pt: 'age', style: 'font-size:8.5pt; padding:0' })}</td>
              <td style="border:${b}; height:7.5mm; padding:0 1.5mm; font-weight:bold; font-size:8.5pt; text-align:center">BED</td>
              <td style="border:${b}; height:7.5mm; padding:0 2mm">${F.in({ c: 'fw', style: 'font-size:8.5pt; padding:0' })}</td>
            </tr>

            <!-- Pengepala Pemantauan -->
            <tr>
              <th style="border:${b}; height:7.5mm; font-weight:bold; font-size:8.5pt; text-align:center; background:#f2f2f2">MONITORING</th>
              <th style="border:${b}; height:7.5mm; font-weight:bold; font-size:8.5pt; text-align:center; background:#f2f2f2">TIME</th>
              <th style="border:${b}; height:7.5mm; font-weight:bold; font-size:8.5pt; text-align:center; background:#f2f2f2">BP</th>
              <th style="border:${b}; height:7.5mm; font-weight:bold; font-size:8.5pt; text-align:center; background:#f2f2f2">P</th>
              <th style="border:${b}; height:7.5mm; font-weight:bold; font-size:8.5pt; text-align:center; background:#f2f2f2">TEMP</th>
              <th style="border:${b}; height:7.5mm; font-weight:bold; font-size:8.5pt; text-align:center; background:#f2f2f2">CATITAN</th>
            </tr>

            ${monitoringRows}
          </tbody>
        </table>

        <!-- Jadual Pengesahan Staff Nurse & Blood Transfusion -->
        <table style="width:100%; border-collapse:collapse; table-layout:fixed; margin-top:4mm">
          <colgroup>
            <col style="width:18%">
            <col style="width:32%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead>
            <tr>
              <th rowspan="2" style="border:${b}; padding:1.5mm; font-weight:bold; font-size:8.5pt; text-align:center; vertical-align:middle">STAFF NURSE</th>
              <th colspan="3" style="border:${b}; height:6.5mm; font-weight:bold; font-size:8.5pt; text-align:center">BLOOD TRANSFUSION</th>
            </tr>
            <tr>
              <th style="border:${b}; height:6.5mm; font-weight:normal; font-size:8pt"></th>
              <th style="border:${b}; height:6.5mm; font-weight:bold; font-size:8pt; text-align:center">COMMENCE</th>
              <th style="border:${b}; height:6.5mm; font-weight:bold; font-size:8pt; text-align:center">COMPLETE</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border:${b}; height:10mm; padding:1mm 2mm; font-weight:bold; font-size:8.5pt; vertical-align:middle">Nama</td>
              <td style="border:${b}; height:10mm; padding:1mm 2mm">${cellLeft()}</td>
              <td style="border:${b}; height:10mm; padding:1mm 2mm">${cellCenter()}</td>
              <td style="border:${b}; height:10mm; padding:1mm 2mm">${cellCenter()}</td>
            </tr>
            <tr>
              <td style="border:${b}; height:12mm; padding:1mm 2mm; font-weight:bold; font-size:8.5pt; vertical-align:middle">Tandatangan</td>
              <td colspan="3" style="border:${b}; height:12mm; padding:1mm 2mm">${cellLeft()}</td>
            </tr>
          </tbody>
        </table>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-baseline-monitoring-blood-transfusion', folder: 'akasia', order: 24,
    name: 'BASELINE AND REGULAR MONITORING OF BLOOD TRANSFUSION', icon: 'activity',
    code: 'HPD/URPD/MBT-21', orient: 'portrait', render
  });
})();