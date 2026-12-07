/* DAILY MORSE FALL SCALE ASSESSMENT CHART   BKJ-BOR-PPK-Fall 2 (Pind. 4/2020) - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const b = '0.8pt solid #000';
    const cellIn = () => F.in({ c: 'fw c', style: 'font-size:8pt; height:100%; padding:0' });

    const scoreCells = (count = 7, rowspan = 1) => {
      let html = '';
      for (let i = 0; i < count; i++) {
        html += `<td ${rowspan > 1 ? `rowspan="${rowspan}"` : ''} style="border:${b}; padding:0.5mm; text-align:center; vertical-align:middle">${cellIn()}</td>`;
      }
      return html;
    };

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <div class="r" style="font-size:8.5pt; margin-bottom:1.5mm">BKJ-BOR-PPK-Fall 2 (Pind. 4/2020)</div>

        <div class="c" style="font-size:9pt; line-height:1.45; margin-bottom:2.5mm">
          <div style="font-weight:bold">NURSING DIVISION</div>
          <div style="font-weight:bold">MINISTRY OF HEALTH MALAYSIA</div>
          <div>DAILY MORSE FALL SCALE ASSESSMENT CHART</div>
        </div>

        <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:8pt">
          <colgroup>
            <col style="width:34%">
            <col style="width:11.4%">
            <col style="width:7.8%">
            <col style="width:7.8%">
            <col style="width:7.8%">
            <col style="width:7.8%">
            <col style="width:7.8%">
            <col style="width:7.8%">
            <col style="width:7.8%">
          </colgroup>

          <!-- Maklumat Pesakit -->
          <tr>
            <td colspan="3" style="border:${b}; height:6.5mm; padding:0.8mm 1.5mm">
              <div class="ln-row"><span class="ln-l">NAME:</span>${F.in({ c: 'grow', pt: 'name', style: 'font-size:8pt' })}</div>
            </td>
            <td colspan="3" style="border:${b}; height:6.5mm; padding:0.8mm 1.5mm">
              <div class="ln-row"><span class="ln-l">REG NO :</span>${F.in({ c: 'grow', pt: 'ic', style: 'font-size:8pt' })}</div>
            </td>
            <td colspan="3" style="border:${b}; height:6.5mm; padding:0.8mm 1.5mm">
              <div class="ln-row"><span class="ln-l">WARD:</span>${F.in({ c: 'grow', style: 'font-size:8pt' })}</div>
            </td>
          </tr>
          <tr>
            <td colspan="3" style="border:${b}; height:6.5mm; padding:0.8mm 1.5mm">
              <div class="ln-row"><span class="ln-l">DIAGNOSIS:</span>${F.in({ c: 'grow', style: 'font-size:8pt' })}</div>
            </td>
            <td colspan="3" style="border:${b}; height:6.5mm; padding:0.8mm 1.5mm">
              <div class="ln-row"><span class="ln-l">AGE :</span>${F.in({ c: 'grow', pt: 'age', style: 'font-size:8pt' })}</div>
            </td>
            <td colspan="3" style="border:${b}; height:6.5mm; padding:0.8mm 1.5mm">
              <div class="ln-row"><span class="ln-l">ADMISSION DATE:</span>${F.date({ c: 'grow', style: 'font-size:8pt' })}</div>
            </td>
          </tr>

          <!-- Pengepala Jadual Penilaian -->
          <tr>
            <td rowspan="3" style="border:${b}; text-align:center; font-weight:bold; vertical-align:middle">ITEMS</td>
            <td style="border:${b}; height:5.2mm; text-align:center; font-weight:bold">DATE</td>
            ${scoreCells(7)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; text-align:center; font-weight:bold">TIME</td>
            ${scoreCells(7)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; text-align:center; font-weight:bold">SCORE</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7pt">SCORE</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7pt">SCORE</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7pt">SCORE</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7pt">SCORE</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7pt">SCORE</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7pt">SCORE</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7pt">SCORE</td>
          </tr>

          <!-- 1. History of fall -->
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm; font-weight:bold">History of fall</td>
            <td rowspan="2" style="border:${b}; text-align:center; vertical-align:middle">0</td>
            ${scoreCells(7, 3)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">NO</td>
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">YES</td>
            <td style="border:${b}; text-align:center">25</td>
          </tr>

          <!-- 2. Secondary Diagnosis -->
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm; font-weight:bold">Secondary Diagnosis</td>
            <td rowspan="2" style="border:${b}; text-align:center; vertical-align:middle">0</td>
            ${scoreCells(7, 3)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">If only 1 active medical diagnosis</td>
          </tr>
          <tr>
            <td style="border:${b}; height:7.5mm; padding:0.6mm 1.5mm; line-height:1.25">Secondary diagnosis ≥ 2 medical diagnosis in chart</td>
            <td style="border:${b}; text-align:center; vertical-align:middle">15</td>
          </tr>

          <!-- 3. Ambulatory Aids -->
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm; font-weight:bold">Ambulatory Aids</td>
            <td rowspan="2" style="border:${b}; text-align:center; vertical-align:middle">0</td>
            ${scoreCells(7, 4)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">None/ Bed rest / Nurse Assist</td>
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">Crutches/ Cane/ Walker</td>
            <td style="border:${b}; text-align:center">15</td>
          </tr>
          <tr>
            <td style="border:${b}; height:7.5mm; padding:0.6mm 1.5mm; line-height:1.25">Furniture (Patient clutched onto furniture for support)</td>
            <td style="border:${b}; text-align:center; vertical-align:middle">30</td>
          </tr>

          <!-- 4. IV therapy / Heparin Lock -->
          <tr>
            <td rowspan="2" style="border:${b}; padding:0.8mm 1.5mm; vertical-align:middle; line-height:1.3">
              <b>IV therapy / Heparin Lock</b><br><b>(IV devices)</b>
            </td>
            <td style="border:${b}; height:5.5mm; text-align:center">No: 0</td>
            ${scoreCells(7, 2)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.5mm; text-align:center">Yes: 20</td>
          </tr>

          <!-- 5. Gait -->
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm; font-weight:bold">Gait</td>
            <td rowspan="2" style="border:${b}; text-align:center; vertical-align:middle">0</td>
            ${scoreCells(7, 4)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">Normal/ bed rest/ immobile</td>
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">Weak</td>
            <td style="border:${b}; text-align:center">10</td>
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">Impaired</td>
            <td style="border:${b}; text-align:center">20</td>
          </tr>

          <!-- 6. Mental Status -->
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm; font-weight:bold">Mental Status</td>
            <td rowspan="2" style="border:${b}; text-align:center; vertical-align:middle">0</td>
            ${scoreCells(7, 3)}
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">Oriented to own ability</td>
          </tr>
          <tr>
            <td style="border:${b}; height:5.2mm; padding:0.6mm 1.5mm">Over estimates or forgets limitations</td>
            <td style="border:${b}; text-align:center">15</td>
          </tr>

          <!-- Total Score & Signature -->
          <tr>
            <td colspan="2" style="border:${b}; height:5.5mm; padding:0.6mm 1.5mm; font-weight:bold">Total Score :</td>
            ${scoreCells(7)}
          </tr>
          <tr>
            <td colspan="2" style="border:${b}; height:5.5mm; padding:0.6mm 1.5mm; font-weight:bold">Signature of Staf :</td>
            ${scoreCells(7)}
          </tr>

          <!-- Jadual Level of Risk -->
          <tr>
            <td style="border:${b}; height:6.5mm; padding:0.8mm 1.5mm; font-weight:bold">LEVEL OF RISK FOR FALL</td>
            <td style="border:${b}; text-align:center; font-weight:bold; font-size:7.5pt">MFS SCORE</td>
            <td colspan="2" style="border:${b}; text-align:center; font-weight:bold; font-size:7.5pt">COLOUR CODE</td>
            <td colspan="3" style="border:${b}; text-align:center; font-weight:bold; font-size:7.5pt">ACTION</td>
            <td colspan="2" rowspan="5" style="border:${b}; padding:1.5mm; font-size:7.5pt; line-height:1.3; vertical-align:middle">
              Patient assessment <b>MUST be done Daily</b> and during change of patient's status
            </td>
          </tr>
          <tr>
            <td style="border:${b}; height:6mm; padding:0.6mm 1.5mm">NO RISK</td>
            <td style="border:${b}; text-align:center">0</td>
            <td colspan="2" style="border:${b}; text-align:center">NONE</td>
            <td colspan="3" rowspan="2" style="border:${b}; padding:1mm 1.5mm; vertical-align:middle; line-height:1.25">Implement Standard Fall Risk interventions</td>
          </tr>
          <tr>
            <td style="border:${b}; height:6mm; padding:0.6mm 1.5mm">LOW RISK</td>
            <td style="border:${b}; text-align:center">1 - 24</td>
            <td colspan="2" style="border:${b}; text-align:center">WHITE</td>
          </tr>
          <tr>
            <td style="border:${b}; height:6.5mm; padding:0.6mm 1.5mm">MODERATE RISK</td>
            <td style="border:${b}; text-align:center">25 - 45</td>
            <td colspan="2" style="border:${b}; text-align:center">YELLOW</td>
            <td colspan="3" style="border:${b}; padding:0.8mm 1.5mm; line-height:1.25">Implement Moderate Fall Risk interventions</td>
          </tr>
          <tr>
            <td style="border:${b}; height:6.5mm; padding:0.6mm 1.5mm">HIGH RISK</td>
            <td style="border:${b}; text-align:center">&gt; 45</td>
            <td colspan="2" style="border:${b}; text-align:center">RED</td>
            <td colspan="3" style="border:${b}; padding:0.8mm 1.5mm; line-height:1.25">Implement High Fall Risk interventions</td>
          </tr>
        </table>

        <div class="c" style="font-size:6.5pt; margin-top:1.5mm">
          Adopted Source: Morse, J.M(1997). Preventing Patient Falls. Thousand Oaks: Sage Broda.1999 Safety Operating Instruction
        </div>
        <div class="r" style="font-size:6.5pt; margin-top:2.5mm">
          Reviewed in July 2020
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-morse-fall-scale', folder: 'cempaka', order: 12,
    name: 'DAILY MORSE FALL SCALE ASSESSMENT CHART', icon: 'shield-alert',
    code: 'BKJ-BOR-PPK-Fall 2 (Pind. 4/2020)', orient: 'portrait', render
  });
})();