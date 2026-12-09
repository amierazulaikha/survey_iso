/* DIETETIC CARE NOTES
   HPD/UDS/DC/20 - A4 portrait, 1 page
   Filename: akasia-12-dietetic-care-notes.js */
(function () {
    const F = NFHPD.F;
    const cb = () => (F.cb ? F.cb() : '<input type="checkbox">');

    function page1() {
        return F.page(`
      <!-- HEADER -->
      <div class="flex sb" style="align-items:flex-start;margin-bottom:2mm">
        <div style="width:42mm;flex:none"></div>
        <div class="grow c">
          <img src="assets/hpd-logo.png" alt="Hospital Port Dickson" style="width:28mm;height:auto;display:inline-block">
        </div>
        <div class="r sm" style="width:42mm;flex:none;line-height:1.3">
          <div>DIETETIC CARE NOTES</div>
          <div>HPD/UDS/DC/20</div>
        </div>
      </div>

      <!-- TITLE -->
      <div class="c b" style="font-size:10.5pt;margin-bottom:2.5mm">DIETETIC CARE NOTES</div>

      <!-- MAIN TABLE (PATIENT INFO, HISTORY & ANTHROPOMETRY) -->
      <table style="width:100%;border-collapse:collapse;font-size:7.5pt;border:1.5px solid #000;margin-bottom:3mm">
        <tr>
          <td colspan="4" rowspan="2" style="width:52%;border:1px solid #000;padding:1.5px 4px;vertical-align:top">
            <div class="ln-row" style="margin:0"><span class="b ln-l">HOSPITAL</span>${F.in({ c: 'grow' })}</div>
          </td>
          <td colspan="3" style="width:48%;border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">RN:</span>${F.in({ c: 'grow', pt: 'mrn' })}</div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Name:</span>${F.in({ c: 'grow', pt: 'name' })}</div>
          </td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Ward:</span>${F.in({ c: 'grow' })}</div>
          </td>
          <td colspan="3" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">IC No:</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          </td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Date:</span>${F.date({ c: 'grow' })}</div>
          </td>
          <td colspan="3" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Sex: M / F</span>${F.in({ c: 'grow', pt: 'sex' })}</div>
          </td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Time:</span>${F.in({ c: 'grow' })}</div>
          </td>
          <td colspan="3" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Age:</span>${F.in({ c: 'grow', pt: 'age' })}</div>
          </td>
        </tr>

        <!-- CLINICAL NOTES ROWS -->
        <tr>
          <td colspan="7" style="border:1px solid #000;padding:1.5px 4px;vertical-align:top">
            <div style="margin-bottom:0.5mm">Diagnosis:</div>
            ${F.ta(2, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td colspan="7" style="border:1px solid #000;padding:1.5px 4px;vertical-align:top">
            <div style="margin-bottom:0.5mm">Medical history:</div>
            ${F.ta(2, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td colspan="7" style="border:1px solid #000;padding:1.5px 4px;vertical-align:top">
            <div style="margin-bottom:0.5mm">Medications related to nutrition care:</div>
            ${F.ta(2, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td colspan="7" style="border:1px solid #000;padding:1.5px 4px;vertical-align:top">
            <div style="margin-bottom:0.5mm">Physical activity / exercise / mobility:</div>
            ${F.ta(2, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td colspan="7" style="border:1px solid #000;padding:1.5px 4px;vertical-align:top">
            <div style="margin-bottom:0.5mm">Vital sign/ physiological:</div>
            ${F.ta(2, { c: 'fw' })}
          </td>
        </tr>

        <!-- ANTHROPOMETRY -->
        <tr>
          <td colspan="7" style="border:1px solid #000;padding:1.5px 4px">
            <span class="b">ANTHROPOMETRY:</span>
          </td>
        </tr>
        <tr>
          <td rowspan="2" style="width:19%;border:1px solid #000;padding:1.5px 4px;vertical-align:top">Adult</td>
          <td style="width:11%;border:1px solid #000;padding:1.5px 3px;text-align:center">Weight(kg)</td>
          <td style="width:11%;border:1px solid #000;padding:1.5px 3px;text-align:center">Height (m)</td>
          <td style="width:11%;border:1px solid #000;padding:1.5px 3px;text-align:center">BMI (kg/m&sup2;)</td>
          <td style="width:11%;border:1px solid #000;padding:1.5px 3px;text-align:center">IBW(kg)</td>
          <td style="width:13%;border:1px solid #000;padding:1.5px 3px;text-align:center">WC/HC (cm)</td>
          <td rowspan="4" style="width:24%;border:1px solid #000;padding:1.5px 4px;vertical-align:top">
            <div style="margin-bottom:1mm">Others:</div>
            ${F.ta(4, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #000;padding:1.5px 4px;vertical-align:top">Paediatrics</td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
          <td rowspan="2" style="border:1px solid #000;padding:1.5px 3px"></td>
          <td style="border:1px solid #000;padding:1.5px 3px">${F.in({ c: 'fw c' })}</td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:1.5px 3px;text-align:center;font-size:6.5pt">@50<sup>th</sup>ile (kg)</td>
          <td style="border:1px solid #000;padding:1.5px 3px;text-align:center;font-size:6.5pt">@50<sup>th</sup>ile (m)</td>
          <td style="border:1px solid #000;padding:1.5px 3px;text-align:center;font-size:6.5pt">BMI (kg/m&sup2;)</td>
          <td style="border:1px solid #000;padding:1.5px 3px;text-align:center;font-size:6.5pt">@50<sup>th</sup>ile (cm)</td>
        </tr>
      </table>

      <!-- BIOCHEMISTRY & CLINICAL ASSESSMENT -->
      <div class="flex sb" style="font-size:8pt;margin-bottom:1mm">
        <div class="b" style="width:50%;padding-left:2mm">BIOCHEMISTRY:</div>
        <div class="b c" style="width:50%">CLINICAL ASSESSMENT</div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:7.5pt;border:1.5px solid #000;margin-bottom:2.5mm">
        <tr>
          <td style="width:50%;border:1px solid #000;padding:3px 4px;vertical-align:top">
            ${F.ta(12, { c: 'fw' })}
          </td>
          <td style="width:50%;border:1px solid #000;padding:3px 5px;vertical-align:top;line-height:1.45">
            <div class="flex sb" style="margin-bottom:2mm">
              <div style="width:52%">
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Abdominal Distension</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Ascites</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Assisted feeding</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Confused</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Vomiting</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Weakness</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Poor dentition</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Poor Appetite</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Febrile</label></div>
              </div>
              <div style="width:46%">
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Constipation</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Diarrhea</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Drowsy</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Dysphagia</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Nausea</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Pallor</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Early Satiety</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Edema</label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} Lethargy</label></div>
              </div>
            </div>
            <div>
              <div style="margin-bottom:0.5mm">Food allergy/ Intolerance/ Comment:</div>
              ${F.ta(2, { c: 'fw' })}
            </div>
          </td>
        </tr>
      </table>

      <!-- FOOD ALLERGY / INTOLERANCE / COMMENT -->
      <div style="font-size:7.5pt;margin-bottom:2.5mm">
        <div style="margin-bottom:1mm">Food allergy/ Intolerance/ Comment:</div>
        ${F.ta(2, { c: 'fw' })}
      </div>

      <!-- DIETARY ASSESSMENT -->
      <div style="font-size:7.5pt;margin-bottom:2.5mm">
        <div class="b" style="font-size:8pt">DIETARY ASSESSMENT</div>
        <div style="margin-bottom:1mm">Current mode of feeding:</div>

        <table style="width:100%;border-collapse:collapse;font-size:7pt;line-height:1.45">
          <tr>
            <td colspan="2" style="width:48%;padding-left:14mm;font-weight:bold">ORAL</td>
            <td style="width:36%;font-weight:bold">ENTERAL</td>
            <td style="width:16%;font-weight:bold">PARENTERAL</td>
          </tr>
          <tr>
            <td style="width:18%;vertical-align:top;padding-left:2mm">
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} NBM</label></div>
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Clear Fluid</label></div>
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Nourishing Fluid</label></div>
            </td>
            <td style="width:30%;vertical-align:top">
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Normal Diet</label></div>
              <div class="ln-row" style="margin:0">
                <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${cb()} Therapeutic Diet:</label>
                ${F.in({ c: 'grow' })}
              </div>
              <div class="ln-row" style="margin:0">
                <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${cb()} Modified Texture Diet:</label>
                ${F.in({ c: 'grow' })}
              </div>
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Supplementary Drinks</label></div>
            </td>
            <td style="vertical-align:top">
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Nasogastric</label></div>
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Nasojejunum/Nasoduodenum</label></div>
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Gastrostomy/Jejunostomy/Ileostomy</label></div>
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} PEG/ PEJ</label></div>
            </td>
            <td style="vertical-align:top;padding-left:4mm">
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Partial</label></div>
              <div><label style="display:inline-flex;align-items:center;gap:3px">${cb()} Total</label></div>
            </td>
          </tr>
        </table>
      </div>

      <!-- SUPPLEMENT / FOOD BELIEF / ALCOHOL -->
      <div style="font-size:7.5pt;margin-bottom:1.5mm">
        <div style="margin-bottom:1mm">Supplement used/ Food belief/ Alcohol consumption:</div>
        ${F.ta(2, { c: 'fw' })}
      </div>

      <!-- FOOTER -->
      <div class="r" style="font-size:6pt">(SOP)_Dietetic Care Notes_Mei09</div>`);
    }

    NFHPD.register({
        id: 'akasia-dietetic-care-notes',
        folder: 'akasia', order: 12,
        name: 'DIETETIC CARE NOTES',
        icon: 'utensils',
        code: 'HPD/UDS/DC/20', orient: 'portrait',
        render: () => page1()
    });

})();