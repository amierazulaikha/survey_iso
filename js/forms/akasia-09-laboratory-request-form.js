/* LABORATORY REQUEST FORM (MKAK)
   MKAK-BPU-U01 - A4 portrait, 1 page
   Filename: akasia-09-laboratory-request-form.js */
(function () {
    const F = NFHPD.F;

    function page1() {
        return F.page(`
      <!-- FORM CODE -->
      <div class="sm" style="font-style:italic;margin-bottom:2mm">MKAK-BPU-U01</div>

      <!-- TOP HEADER BLOCK -->
      <div class="flex sb" style="align-items:flex-start;margin-bottom:4mm;gap:5mm">
        <!-- REQUESTOR INFORMATION TABLE -->
        <table style="width:52%;border-collapse:collapse;font-size:8pt;border:1.5px solid #000">
          <tr>
            <th colspan="2" style="border:1px solid #000;padding:1.5px 4px;text-align:center;font-weight:bold">
              REQUESTOR INFORMATION
            </th>
          </tr>
          <tr>
            <td colspan="2" style="border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">Name :</span>${F.in({ c: 'grow' })}</div>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">Post :</span>${F.in({ c: 'grow' })}</div>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">Address :</span>${F.in({ c: 'grow' })}</div>
            </td>
          </tr>
          <tr>
            <td style="width:58%;border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">District :</span>${F.in({ c: 'grow' })}</div>
            </td>
            <td style="width:42%;border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">State :</span>${F.in({ c: 'grow' })}</div>
            </td>
          </tr>
          <tr>
            <td style="border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">Tel. No. :</span>${F.in({ c: 'grow' })}</div>
            </td>
            <td style="border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">Fax No. :</span>${F.in({ c: 'grow' })}</div>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="border:1px solid #000;padding:1.5px 4px">
              <div class="ln-row" style="margin:0"><span class="ln-l">Email :</span>${F.in({ c: 'grow' })}</div>
            </td>
          </tr>
        </table>

        <!-- LAB NO & MKAK ADDRESS -->
        <div style="width:45%;font-size:8pt">
          <table style="width:100%;border-collapse:collapse;border:1.5px solid #000;margin-bottom:3.5mm">
            <tr>
              <td style="width:48%;background:#d9d9d9;border:1px solid #000;padding:2px 4px">
                Lab No. <span style="font-style:italic">(for lab use)</span> :
              </td>
              <td style="border:1px solid #000;padding:2px 4px">
                ${F.in({ c: 'fw' })}
              </td>
            </tr>
          </table>

          <div style="line-height:1.35">
            <div class="b" style="text-align:justify;text-align-last:justify">MAKMAL KESIHATAN AWAM KEBANGSAAN</div>
            <div class="b">KEMENTERIAN KESIHATAN MALAYSIA</div>
            <div>Lot 1853, Kg Melayu Sungai Buloh,</div>
            <div>47000 Sungai Buloh, Selangor Darul Ehsan</div>
            <div>Tel: 03-61565109 &nbsp;&nbsp;&nbsp; Fax: 03-61402249/61569654</div>
          </div>
        </div>
      </div>

      <!-- FORM TITLE -->
      <div class="c b" style="font-size:10pt;margin-bottom:3mm">LABORATORY REQUEST FORM</div>

      <!-- MAIN FORM GRID -->
      <table style="width:100%;border-collapse:collapse;font-size:8pt;border:1.5px solid #000">
        <!-- SECTION A -->
        <tr>
          <th colspan="6" style="border:1.5px solid #000;padding:2px 5px;text-align:left;font-weight:bold">
            A. PATIENT’S INFORMATION
          </th>
        </tr>
        <tr>
          <td colspan="3" style="width:55%;border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Name :</span>${F.in({ c: 'grow', pt: 'name' })}</div>
          </td>
          <td style="width:17%;border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Age :</span>${F.in({ c: 'grow', pt: 'age' })}</div>
          </td>
          <td colspan="2" style="width:28%;border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Date of Birth :</span>${F.date({ c: 'grow', pt: 'dob' })}</div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">IC No :</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          </td>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="flex sb" style="align-items:center">
              <span>Sex :</span>
              <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Male</label>
              <label style="display:inline-flex;align-items:center;gap:3px;margin-right:8mm">${F.cb ? F.cb() : '<input type="checkbox">'} Female</label>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Your Reference No. :</span>${F.in({ c: 'grow' })}</div>
          </td>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="flex sb" style="align-items:center">
              <span>Marital Status :</span>
              <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Single</label>
              <label style="display:inline-flex;align-items:center;gap:3px;margin-right:8mm">${F.cb ? F.cb() : '<input type="checkbox">'} Married</label>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px;vertical-align:top">
            <div class="ln-row" style="margin:0 0 1mm"><span class="ln-l">Address :</span>${F.in({ c: 'grow', pt: 'address' })}</div>
            <div class="ln-row" style="margin:0 0 1mm">
              ${F.in({ c: 'grow' })}
              <span class="ln-l" style="margin-left:3mm">Postcode :</span>${F.in({ c: 'w25' })}
            </div>
            <div class="ln-row" style="margin:0">
              <span class="ln-l">District :</span>${F.in({ c: 'grow' })}
              <span class="ln-l" style="margin-left:3mm">State :</span>${F.in({ c: 'w35' })}
            </div>
          </td>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px;vertical-align:top">
            <div class="flex" style="align-items:center;gap:6mm;margin-bottom:1.5mm">
              <span>Nationality :</span>
              <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Malaysian</label>
            </div>
            <div style="padding-left:18mm">
              <div class="ln-row" style="margin:0">
                <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${F.cb ? F.cb() : '<input type="checkbox">'} Non Malaysian :</label>
                ${F.in({ c: 'grow' })}
              </div>
              <div class="sm" style="font-style:italic">(Please state country of origin)</div>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Tel. No :</span>${F.in({ c: 'grow', pt: 'phone' })}</div>
          </td>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Occupation :</span>${F.in({ c: 'grow' })}</div>
          </td>
        </tr>

        <!-- SECTIONS B, C & D -->
        <tr>
          <th colspan="3" style="border:1.5px solid #000;padding:2px 5px;text-align:left;font-weight:bold">
            B. CLINICAL SUMMARY
          </th>
          <th colspan="3" style="border:1.5px solid #000;padding:2px 5px;text-align:left;font-weight:bold">
            C. PURPOSE OF SAMPLING
          </th>
        </tr>
        <tr>
          <td colspan="3" rowspan="2" style="border:1px solid #000;padding:2px 5px;vertical-align:top">
            <div style="margin-bottom:1mm">Sign and Symptoms :</div>
            ${F.ta(4, { c: 'fw' })}
          </td>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px;vertical-align:top">
            <div class="flex sb" style="align-items:center;margin-bottom:1mm">
              <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Outbreaks/Cluster</label>
              <div class="ln-row" style="margin:0;width:44%"><span class="ln-l">Cluster Code :</span>${F.in({ c: 'grow' })}</div>
            </div>
            <div style="margin-bottom:1mm">
              <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Diagnostic</label>
            </div>
            <div class="flex sb" style="align-items:center;margin-bottom:1mm">
              <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Surveillance</label>
              <span style="width:44%">Specimen Category :</span>
            </div>
            <div class="flex sb" style="align-items:center;margin-bottom:1mm">
              <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Programme/Projects</label>
              <div style="width:44%;padding-left:4mm">
                <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Case</label>
              </div>
            </div>
            <div class="flex sb" style="align-items:center">
              <div class="ln-row" style="margin:0;width:53%">
                <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${F.cb ? F.cb() : '<input type="checkbox">'} Others :</label>
                ${F.in({ c: 'grow' })}
              </div>
              <div style="width:44%;padding-left:4mm">
                <label style="display:inline-flex;align-items:center;gap:3px">${F.cb ? F.cb() : '<input type="checkbox">'} Contact</label>
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <th colspan="3" style="border:1.5px solid #000;padding:2px 5px;text-align:left;font-weight:bold">
            D. FOR VACCINE PREVENTABLE DISEASE
          </th>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Date of onset :</span>${F.date({ c: 'grow' })}</div>
          </td>
          <td colspan="3" rowspan="2" style="border:1px solid #000;padding:2px 5px;vertical-align:top">
            ${F.ta(2, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 5px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Clinical/Provisional Diagnosis :</span>${F.in({ c: 'grow' })}</div>
          </td>
        </tr>

        <!-- SECTION E -->
        <tr>
          <th colspan="6" style="border:1.5px solid #000;padding:2px 5px;text-align:left;font-weight:bold">
            E. SPECIMEN INFORMATION
          </th>
        </tr>
        <tr>
          <td colspan="2" style="width:34%;border:1px solid #000;padding:2px 5px;text-align:center">
            Type of Specimen
          </td>
          <td colspan="2" style="width:33%;border:1px solid #000;padding:2px 5px;text-align:center">
            Date and Time of Collection
          </td>
          <td colspan="2" style="width:33%;background:#d9d9d9;border:1px solid #000;padding:2px 5px;text-align:center">
            Date Specimen Received<br><span class="sm" style="font-style:italic">(for lab use)</span>
          </td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:3px 5px">
            ${F.in({ c: 'fw' })}
          </td>
          <td colspan="2" style="border:1px solid #000;padding:3px 5px">
            ${F.in({ c: 'fw' })}
          </td>
          <td colspan="2" style="border:1px solid #000;padding:3px 5px">
            ${F.in({ c: 'fw' })}
          </td>
        </tr>

        <!-- SECTION F -->
        <tr>
          <th colspan="6" style="border:1.5px solid #000;padding:2px 5px;text-align:left;font-weight:bold">
            F. TYPE OF TESTS
          </th>
        </tr>
        <tr>
          <td colspan="6" style="border:1px solid #000;padding:3px 5px">
            <div class="flex sb" style="align-items:flex-start;margin-bottom:2mm;gap:6mm">
              <div style="width:48%">
                <div class="ln-row" style="margin:0">
                  <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${F.cb ? F.cb() : '<input type="checkbox">'} Bacterial Identification :</label>
                  ${F.in({ c: 'grow' })}
                </div>
                <div style="padding-left:5.5mm">(culture &plusmn; sensitivity)</div>
              </div>
              <div style="width:48%">
                <div class="ln-row" style="margin:0">
                  <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${F.cb ? F.cb() : '<input type="checkbox">'} Serology (Specify) :</label>
                  ${F.in({ c: 'grow' })}
                </div>
              </div>
            </div>

            <div class="flex sb" style="align-items:flex-start;gap:6mm">
              <div style="width:48%">
                <div class="ln-row" style="margin:0">
                  <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${F.cb ? F.cb() : '<input type="checkbox">'} Viral Identification :</label>
                  ${F.in({ c: 'grow' })}
                </div>
                <div style="padding-left:5.5mm">Isolation / Antigen Detection / Nucleic acid</div>
              </div>
              <div style="width:48%">
                <div class="ln-row" style="margin:0">
                  <label style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap">${F.cb ? F.cb() : '<input type="checkbox">'} Others (Specify) :</label>
                  ${F.in({ c: 'grow' })}
                </div>
              </div>
            </div>
          </td>
        </tr>

        <!-- SECTION G -->
        <tr>
          <th colspan="6" style="background:#d9d9d9;border:1.5px solid #000;padding:2px 5px;text-align:left;font-weight:bold">
            G. RESULTS <span style="font-style:italic">(for laboratory use only)</span> :
          </th>
        </tr>
        <tr>
          <td colspan="6" style="border:1.5px solid #000;padding:3px 5px">
            ${F.ta(6, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td colspan="6" style="border:1.5px solid #000;padding:3px 5px">
            <div class="flex sb" style="align-items:center;margin-bottom:5mm">
              <div class="ln-row" style="margin:0;width:52%"><span class="ln-l">Verified By :</span>${F.in({ c: 'grow' })}</div>
              <div class="ln-row" style="margin:0;width:34%"><span class="ln-l">Date :</span>${F.date({ c: 'grow' })}</div>
            </div>
            <div style="padding-left:14mm">
              <div style="width:42mm;border-bottom:1px dotted #000;height:2mm"></div>
            </div>
          </td>
        </tr>
      </table>

      <!-- FOOTER NOTE -->
      <div class="c" style="font-size:8pt;font-style:italic;margin-top:2.5mm">
        <span class="b">NB :</span> Please send request form in duplicate
      </div>`);
    }

    NFHPD.register({
        id: 'akasia-laboratory-request-form',
        folder: 'akasia', order: 9,
        name: 'LABORATORY REQUEST FORM',
        icon: 'flask-conical',
        code: 'MKAK-BPU-U01', orient: 'portrait',
        render: () => page1()
    });
    
})();