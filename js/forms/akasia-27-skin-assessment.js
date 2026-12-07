/* SKIN ASSESMENT (DONE ONCE EVERY SHIFT)   BKJ -BOR PPK -13 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const b = '0.8pt solid #000';
    const cellIn = () => F.in({ c: 'fw c', style: 'font-size:7pt; height:100%; padding:0' });

    const shiftHeaders = ['AM', 'PM', 'ON', 'AM', 'PM', 'ON', 'AM', 'PM', 'ON', 'AM', 'PN', 'ON', 'AM', 'PM', 'ON'];
    const sites = ['EAR', 'OCCIPITAL AREA', 'SACRAL', 'ILLIAC CREST', 'HEEL', 'OTHERS'];
    const conditions = ['Redness', 'Blister', 'Broken skin', 'Ulcer'];

    const emptyCells = (n) => {
      let html = '';
      for (let i = 0; i < n; i++) {
        html += `<td style="border:${b}; height:4.5mm; padding:0; text-align:center">${cellIn()}</td>`;
      }
      return html;
    };

    const siteRows = sites.map((site) => {
      let block = `
        <tr>
          <td style="border:${b}; height:4.8mm; padding:0.4mm 1.5mm; font-weight:bold; font-size:7.5pt">${site}</td>
          ${emptyCells(15)}
        </tr>`;
      conditions.forEach((cond) => {
        block += `
          <tr>
            <td style="border:${b}; height:4.5mm; padding:0.4mm 1.5mm; font-size:7.5pt">${cond}</td>
            ${emptyCells(15)}
          </tr>`;
      });
      return block;
    }).join('');

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <div class="r" style="font-size:8.5pt; font-weight:bold; margin-bottom:1mm">BKJ -BOR PPK -13</div>

        <div class="c" style="font-size:9.5pt; font-weight:bold; line-height:1.4; margin-bottom:3mm">
          <div>BAHAGIAN KEJURURAWATAN</div>
          <div>KEMENTERIAN KESIHATAN MALAYSIA</div>
          <div>SKIN ASSESMENT (DONE ONCE EVERY SHIFT)</div>
        </div>

        <!-- Maklumat Pesakit -->
        <div style="font-size:8pt; font-weight:bold; line-height:1.75; margin-bottom:2mm">
          <div class="flex" style="justify-content:space-between; align-items:center">
            <div class="ln-row" style="width:92mm">
              <span class="ln-l" style="min-width:16mm">WARD</span>
              <span>:</span>
              ${F.in({ c: 'grow', pt: 'ward', style: 'font-size:8pt' })}
            </div>
            <div class="ln-row" style="width:88mm">
              <span class="ln-l" style="min-width:36mm">DATE /TIME OF ADM</span>
              <span>:</span>
              ${F.in({ c: 'grow', style: 'font-size:8pt' })}
            </div>
          </div>

          <div class="ln-row" style="width:110mm">
            <span class="ln-l" style="min-width:16mm">NAME</span>
            <span>:</span>
            ${F.in({ c: 'grow', pt: 'name', style: 'font-size:8pt' })}
          </div>

          <div class="flex" style="justify-content:space-between; align-items:center">
            <div class="ln-row" style="width:92mm">
              <span class="ln-l" style="min-width:16mm">R/N</span>
              <span>:</span>
              ${F.in({ c: 'grow', pt: 'mrn', style: 'font-size:8pt' })}
            </div>
            <div class="ln-row" style="width:88mm">
              <span class="ln-l" style="min-width:36mm">DATE /TIME OF T/IN</span>
              <span>:</span>
              ${F.in({ c: 'grow', style: 'font-size:8pt' })}
            </div>
          </div>

          <div class="ln-row" style="width:68mm">
            <span class="ln-l" style="min-width:16mm">MONTH :</span>
            ${F.in({ c: 'grow', style: 'font-size:8pt' })}
          </div>
        </div>

        <!-- Jadual Penilaian Kulit -->
        <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:7.5pt">
          <colgroup>
            <col style="width:22%">
            ${Array.from({ length: 15 }, () => '<col style="width:5.2%">').join('')}
          </colgroup>
          <thead>
            <tr>
              <th style="border:${b}; height:5mm; text-align:left; padding:0 1.5mm; font-weight:bold">DATE</th>
              ${Array.from({ length: 5 }, () => `<th colspan="3" style="border:${b}; height:5mm; padding:0">${F.in({ c: 'fw c', style: 'font-size:7pt; padding:0' })}</th>`).join('')}
            </tr>
            <tr>
              <th style="border:${b}; height:5mm; text-align:left; padding:0 1.5mm; font-weight:bold">SITE</th>
              ${shiftHeaders.map(s => `<th style="border:${b}; height:5mm; text-align:center; font-weight:bold; font-size:7pt">${s}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${siteRows}
            <!-- Baris Jururawat -->
            <tr>
              <td style="border:${b}; height:6.5mm; padding:0.5mm 1.5mm; font-weight:bold; font-size:7pt; line-height:1.2">NAME OF NURSE:</td>
              ${emptyCells(15)}
            </tr>
            <tr>
              <td style="border:${b}; height:6.5mm; padding:0.5mm 1.5mm; font-weight:bold; font-size:7pt; line-height:1.2">SIGNATURE OF NURSE:</td>
              ${emptyCells(15)}
            </tr>
          </tbody>
        </table>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-skin-assessment', folder: 'akasia', order: 27,
    name: 'SKIN ASSESMENT (DONE ONCE EVERY SHIFT)', icon: 'clipboard-check',
    code: 'BKJ -BOR PPK -13', orient: 'portrait', render
  });
})();