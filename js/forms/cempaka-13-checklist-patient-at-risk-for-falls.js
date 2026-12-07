/* CHECK LIST FOR PATIENT AT RISK FOR FALLS   BKI-BOR-PPK-Fall-1(Pind.2/2018) - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const b = '0.8pt solid #000';
    const yesNoCells = () => `
      <td style="border:${b}; text-align:center; vertical-align:middle; padding:1mm">${F.in({ c: 'fw c', style: 'font-size:10pt' })}</td>
      <td style="border:${b}; text-align:center; vertical-align:middle; padding:1mm">${F.in({ c: 'fw c', style: 'font-size:10pt' })}</td>`;

    return F.page(`
      <div style="font-family:Calibri, Arial, Helvetica, sans-serif; color:#000">
        <div class="r" style="font-size:10.5pt; margin-bottom:4mm">BKI-BOR-PPK-Fall-1(Pind.2/2018)</div>

        <div class="c" style="font-size:11pt; line-height:1.75; margin-bottom:4mm">
          <div>NURSING DIVISION</div>
          <div>MINISTRY OF HEALTH MALAYSIA</div>
        </div>

        <div class="c" style="font-size:11pt; margin-bottom:1.5mm">CHECK LIST FOR PATIENT AT RISK FOR FALLS</div>

        <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:10pt; line-height:1.3">
          <colgroup>
            <col style="width:7%">
            <col style="width:69%">
            <col style="width:12%">
            <col style="width:12%">
          </colgroup>

          <!-- Baris Nama & RN -->
          <tr>
            <td colspan="4" style="border:${b}; height:7.5mm; padding:1mm 2mm">
              <div class="flex" style="align-items:center">
                <div class="ln-row" style="width:60%"><span class="ln-l">NAME :</span>${F.in({ c: 'grow', pt: 'name', style: 'font-size:10pt' })}</div>
                <div class="ln-row" style="width:40%"><span class="ln-l">RN:</span>${F.in({ c: 'grow', pt: 'ic', style: 'font-size:10pt' })}</div>
              </div>
            </td>
          </tr>

          <!-- Pengepala Jadual -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1mm">BIL</td>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1mm">ACTIVITIES</td>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1mm; line-height:1.35">YES<br>(✓)</td>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1mm; line-height:1.35">NO<br>(X)</td>
          </tr>

          <!-- Item 1 -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1.5mm 1mm">1.</td>
            <td style="border:${b}; vertical-align:top; padding:1.5mm 2mm">
              <div>Nurse perform Nursing Assessment On Admisslon For Adult or Paediatric:</div>
              <div style="padding-left:16mm">- BKJ-BOR-PPK-20 Adult (Pind.1/2016)</div>
              <div style="padding-left:16mm">- BKJ-8OR-PPK-21 Paediatric (Pind.1/2017)</div>
            </td>
            ${yesNoCells()}
          </tr>

          <!-- Item 2 -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1.5mm 1mm">2.</td>
            <td style="border:${b}; vertical-align:top; padding:1.5mm 2mm">
              Nurse assess risk for falls using the Daily Morse Fall Scale Assessment chart<br>
              (BKI-BOR-PPK-Fall 2 Pind.3/2018) or the Humpty Dumpty Falls Risk<br>
              Assessment Scale Chart ( BKJ-BOR-PPK-Fall6 Pind.2/2018)
            </td>
            ${yesNoCells()}
          </tr>

          <!-- Item 3 -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1.5mm 1mm">3.</td>
            <td style="border:${b}; vertical-align:top; padding:1.5mm 2mm">
              High risk patient is placed near nurses.counter.with both bedside rails put up<br>
              at all times
            </td>
            ${yesNoCells()}
          </tr>

          <!-- Item 4 -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1.5mm 1mm">4.</td>
            <td style="border:${b}; vertical-align:top; padding:1.5mm 2mm">
              <div>Put up Signage according to Falls risk assessment:</div>
              <div>For Adults:</div>
              <div>Low Risk-White colour(Optional)</div>
              <div>Moderate Risk -Yellow colour</div>
              <div>High Risk- Red colour (Refer Appendix 2)</div>
              <div style="margin-top:3mm">For Paediatric patients:</div>
              <div>Low Risk-Yellow colour</div>
              <div>High Risk-Red colour</div>
            </td>
            ${yesNoCells()}
          </tr>

          <!-- Item 5 -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1.5mm 1mm">5.</td>
            <td style="border:${b}; vertical-align:top; padding:1.5mm 2mm">
              Did the nurse explain to patient or carer on the risk for fails prevention<br>
              Intervention?
            </td>
            ${yesNoCells()}
          </tr>

          <!-- Item 7 (mengikut nombor asal dokumen) -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1.5mm 1mm">7.</td>
            <td style="border:${b}; vertical-align:top; padding:1.5mm 2mm">
              Is written consent taken from patient's relative for patient who is restless and<br>
              need to be restrained? Documented in patient's case note?
            </td>
            ${yesNoCells()}
          </tr>

          <!-- Item 8 -->
          <tr>
            <td style="border:${b}; text-align:center; vertical-align:top; padding:1.5mm 1mm">8.</td>
            <td style="border:${b}; vertical-align:top; padding:1.5mm 2mm">
              Is documentation done accordingly &amp; correctly In the above mentioned<br>
              forms?
            </td>
            ${yesNoCells()}
          </tr>
        </table>

        <!-- Comments -->
        <div style="margin-top:8mm; font-size:10.5pt">
          <div style="margin-bottom:2mm">Comments:</div>
          <div style="border-bottom:0.8pt solid #000; height:6mm">${F.in({ c: 'fw', style: 'font-size:10pt' })}</div>
          <div style="border-bottom:0.8pt solid #000; height:6mm">${F.in({ c: 'fw', style: 'font-size:10pt' })}</div>
          <div style="border-bottom:0.8pt solid #000; height:6mm">${F.in({ c: 'fw', style: 'font-size:10pt' })}</div>
        </div>

        <!-- Footnote -->
        <div style="margin-top:8mm; font-size:10pt; line-height:1.4">
          *To be used by Nursing Sister or Area Matron to check on nurse's compliance on the implementation of<br>
          risk for falls intervention.
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-checklist-patient-at-risk-for-falls', folder: 'cempaka', order: 13,
    name: 'CHECK LIST FOR PATIENT AT RISK FOR FALLS', icon: 'check-square',
    code: 'BKI-BOR-PPK-Fall-1(Pind.2/2018)', orient: 'portrait', render
  });
})();