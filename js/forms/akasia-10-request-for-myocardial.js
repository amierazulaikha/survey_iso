/* REQUEST FOR MYOCARDIAL PERFUSION STUDY (IKN)
   IKN/NUC/002 - A4 portrait, 1 page
   Filename: akasia-10-request-for-myocardial-perfusion-study.js */
(function () {
  const F = NFHPD.F;
  const cb = () => (F.cb ? F.cb() : '<input type="checkbox">');

  function page1() {
    return F.page(`
      <!-- FORM CODE -->
      <div class="r sm" style="margin-bottom:1mm">IKN/NUC/002</div>

      <!-- HEADER -->
      <div class="flex sb" style="align-items:flex-start;padding-bottom:2.5mm;border-bottom:1.5px solid #000;margin-bottom:3mm">
        <div class="flex" style="align-items:center;gap:4mm">
          <img src="assets/jata-negara.png" alt="Jata Negara Malaysia" style="width:22mm;height:auto;display:block">
          <div style="font-size:8.5pt;line-height:1.35">
            <div class="b">JABATAN PERUBATAN NUKLEAR</div>
            <div class="b">INSTITUT KANSER NEGARA</div>
            <div>Pusat Pentadbiran Kerajaan Persekutuan</div>
            <div>Presint 7,</div>
            <div>62250, Putrajaya</div>
          </div>
        </div>

        <table style="border-collapse:collapse;font-size:7.5pt;line-height:1.35;margin-top:2mm">
          <tr>
            <td style="padding-right:3mm">TEL NO</td>
            <td>: 03-88925406</td>
          </tr>
          <tr>
            <td></td>
            <td>: 03-88925555</td>
          </tr>
          <tr>
            <td style="padding-right:3mm">FAX NO</td>
            <td>: 03-88925602/5603</td>
          </tr>
          <tr>
            <td style="padding-right:3mm">EMAIL</td>
            <td>: nucmed@nci.gov.my</td>
          </tr>
        </table>
      </div>

      <!-- TITLE & WARNING -->
      <div class="c b" style="font-size:9.5pt;margin-bottom:1.5mm">
        REQUEST FOR MYOCARDIAL PERFUSION STUDY (TO BE FILLED IN 2 COPIES)
      </div>
      <div class="c b" style="font-size:8.5pt;margin-bottom:2.5mm">
        ATTENTION: RADIOISOTOPE STUDY WILL NOT BE PERFORMED IN PREGNANT WOMAN
      </div>

      <!-- MAIN TABLE -->
      <table style="width:100%;border-collapse:collapse;font-size:7.5pt;border:1.5px solid #000">
        <!-- PATIENT PARTICULARS -->
        <tr>
          <td colspan="2" style="width:50%;border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Patient’s Name:</span>${F.in({ c: 'grow', pt: 'name' })}</div>
          </td>
          <td style="width:22%;border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Gender: Male / Female</span>${F.in({ c: 'grow', pt: 'sex' })}</div>
          </td>
          <td style="width:28%;border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Ethnic Group:</span>${F.in({ c: 'grow' })}</div>
          </td>
        </tr>
        <tr>
          <td style="width:27%;border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">IC Number:</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          </td>
          <td style="width:23%;border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Date of Birth:</span>${F.date({ c: 'grow', pt: 'dob' })}</div>
          </td>
          <td style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Age:</span>${F.in({ c: 'grow', pt: 'age' })}</div>
          </td>
          <td style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Contact No:</span>${F.in({ c: 'grow', pt: 'phone' })}</div>
          </td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Address:</span>${F.in({ c: 'grow', pt: 'address' })}</div>
          </td>
        </tr>

        <!-- PATIENT'S MEDICAL HISTORY & INDICATION -->
        <tr>
          <td colspan="2" rowspan="3" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div style="margin-bottom:1mm">Patient’s Medical History</div>
            ${F.ta(9, { c: 'fw' })}
          </td>
          <td colspan="2" style="border:1px solid #000;padding:1.5px 4px">
            <div class="ln-row" style="margin:0"><span class="ln-l">Indication:</span>${F.in({ c: 'grow' })}</div>
          </td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:1.5px 4px">
            Please tick (&check;):
          </td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:2px 4px;vertical-align:top;line-height:1.3">
            <div style="margin-bottom:1mm">
              <label style="display:inline-flex;align-items:flex-start;gap:4px">${cb()} <span>Detection of CAD : Symptomatic</span></label>
            </div>
            <div style="margin-bottom:1mm">
              <label style="display:inline-flex;align-items:flex-start;gap:4px">${cb()} <span>Detection of CAD / Risk Assessment : Asymptomatic / Without ischemic equivalent</span></label>
            </div>
            <div style="margin-bottom:1mm">
              <label style="display:inline-flex;align-items:flex-start;gap:4px">${cb()} <span>Risk Assessment with prior stress/rest test results and / or known chronic stable CAD</span></label>
            </div>
            <div style="margin-bottom:1mm">
              <label style="display:inline-flex;align-items:flex-start;gap:4px">${cb()} <span>Risk Assessment : Preoperative evaluation for non-cardiac surgery</span></label>
            </div>
            <div style="margin-bottom:1mm">
              <label style="display:inline-flex;align-items:flex-start;gap:4px">${cb()} <span>Risk Assessment : After an acute coronary syndrome</span></label>
            </div>
            <div style="margin-bottom:1mm">
              <label style="display:inline-flex;align-items:flex-start;gap:4px">${cb()} <span>Risk Assessment : Post-revascularization (PTCA or CABG)</span></label>
            </div>
            <div>
              <label style="display:inline-flex;align-items:flex-start;gap:4px">${cb()} <span>Evaluation of myocardial viability:</span></label>
              <div style="padding-left:8mm;margin-top:0.5mm">
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>Known severe LV Dysfunction</span></label></div>
                <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>Patient eligibility for revascularization</span></label></div>
              </div>
            </div>
          </td>
        </tr>

        <!-- ITEM 1 & LIPID PROFILE -->
        <tr>
          <td colspan="3" style="width:72%;border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div style="margin-bottom:1mm">1. &nbsp;&nbsp;&nbsp; Does this patient have the following?</div>
            <div style="padding-left:5mm;line-height:1.35">
              <div class="flex" style="align-items:center;flex-wrap:wrap;gap:3px">
                <label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>H/O prior infarction. If yes, any thrombolytic agent given before?</span></label>
                <label style="display:inline-flex;align-items:center;gap:2px;margin-left:2mm">${cb()} NO /</label>
                <label style="display:inline-flex;align-items:center;gap:2px">${cb()} YES</label>
              </div>
              <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>ECG Changes - Q Waves</span></label></div>
              <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>ECG Changes – ST segment &amp; T wave changes</span></label></div>
              <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>None of the above</span></label></div>
            </div>
          </td>
          <td style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div class="ln-row" style="margin:0 0 1mm"><span class="ln-l">Total Cholesterol:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1mm"><span class="ln-l">TG:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0 0 1mm"><span class="ln-l">HDL:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0"><span class="ln-l">LDL:</span>${F.in({ c: 'grow' })}</div>
          </td>
        </tr>

        <!-- ITEMS 2 - 5 & CURRENT MEDICATIONS -->
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div class="ln-row" style="margin:0 0 1mm;flex-wrap:wrap">
              <span>2. &nbsp;&nbsp;&nbsp; Previous echocardiography done:</span>
              <label style="display:inline-flex;align-items:center;gap:2px;margin-left:2mm">${cb()} NO /</label>
              <label style="display:inline-flex;align-items:center;gap:2px">${cb()} YES: If yes, the last done on:</label>
              ${F.date({ c: 'grow' })}
            </div>
            <div style="padding-left:6.5mm">
              <div class="ln-row" style="margin:0 0 1mm"><span class="ln-l">Findings:</span>${F.in({ c: 'grow' })}</div>
              <div class="ln-row" style="margin:0"><span class="ln-l">EF</span>${F.in({ c: 'w25' })}<span>%</span></div>
            </div>
          </td>
          <td rowspan="4" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div style="margin-bottom:1mm">List of Current Medications:</div>
            ${F.ta(9, { c: 'fw' })}
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div class="ln-row" style="margin:0 0 1mm;flex-wrap:wrap">
              <span>3. &nbsp;&nbsp;&nbsp; Previous exercise stress test done:</span>
              <label style="display:inline-flex;align-items:center;gap:2px;margin-left:2mm">${cb()} NO /</label>
              <label style="display:inline-flex;align-items:center;gap:2px">${cb()} YES: If yes, the last done on:</label>
              ${F.date({ c: 'grow' })}
            </div>
            <div class="flex" style="padding-left:6.5mm;align-items:center;flex-wrap:wrap;gap:3mm">
              <span>Result:</span>
              <label style="display:inline-flex;align-items:center;gap:3px">${cb()} Positive Stress Test</label>
              <label style="display:inline-flex;align-items:center;gap:3px">${cb()} Normal Stress Test</label>
              <label style="display:inline-flex;align-items:center;gap:3px">${cb()} Inconclusive</label>
              <label style="display:inline-flex;align-items:center;gap:3px">${cb()} Not known</label>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div class="ln-row" style="margin:0 0 1mm;flex-wrap:wrap">
              <span>4. &nbsp;&nbsp;&nbsp; Previous Coronary angiography done:</span>
              <label style="display:inline-flex;align-items:center;gap:2px;margin-left:2mm">${cb()} NO /</label>
              <label style="display:inline-flex;align-items:center;gap:2px">${cb()} YES: If yes, the last done on:</label>
              ${F.date({ c: 'grow' })}
            </div>
            <div class="ln-row" style="margin:0;padding-left:6.5mm">
              <span class="ln-l">Findings:</span>${F.in({ c: 'grow' })}
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div class="ln-row" style="margin:0 0 1mm;flex-wrap:wrap">
              <span>5. &nbsp;&nbsp;&nbsp; History of PTCA or CABG:</span>
              <label style="display:inline-flex;align-items:center;gap:2px;margin-left:2mm">${cb()} NO /</label>
              <label style="display:inline-flex;align-items:center;gap:2px">${cb()} YES: If yes, the last done on:</label>
              ${F.date({ c: 'grow' })}
            </div>
            <div class="ln-row" style="margin:0;padding-left:6.5mm">
              <span class="ln-l">Results:</span>${F.in({ c: 'grow' })}
            </div>
          </td>
        </tr>

        <!-- MANAGEMENT PLAN & REFERRAL DATES -->
        <tr>
          <td colspan="3" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div style="margin-bottom:1mm">What would your management plan be if this myocardial perfusion study / viability study is not available?</div>
            <div style="padding-left:4mm;line-height:1.35">
              <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>Proceed with diagnostic coronary angiography +/- revascularization (PTCA/CABG)</span></label></div>
              <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>Observe and monitor</span></label></div>
              <div><label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>Continue with medical management and observed</span></label></div>
              <div class="flex" style="align-items:center;flex-wrap:wrap;gap:3mm">
                <label style="display:inline-flex;align-items:center;gap:4px">${cb()} <span>Source for other diagnostic modality:</span></label>
                <label style="display:inline-flex;align-items:center;gap:3px">${cb()} CTA</label>
                <label style="display:inline-flex;align-items:center;gap:3px">${cb()} Cardiac MRI</label>
                <label style="display:inline-flex;align-items:center;gap:3px">${cb()} Cardiac PET</label>
              </div>
              <div class="ln-row" style="margin:0">
                <label style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap">${cb()} <span>Others, please specify:</span></label>
                ${F.in({ c: 'grow' })}
              </div>
            </div>
          </td>
          <td style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div class="ln-row" style="margin:0 0 4mm"><span class="ln-l">Date of Referral:</span>${F.date({ c: 'grow' })}</div>
            <div style="line-height:1.35">
              <div>Date of next: PC/Cardiology</div>
              <div class="ln-row" style="margin:0"><span class="ln-l">Clinic Appointment:</span>${F.date({ c: 'grow' })}</div>
            </div>
          </td>
        </tr>

        <!-- SIGNATURES -->
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div style="margin-bottom:5mm">Signature of Requesting Doctor &amp; Official Stamp:</div>
            <div class="ln-row" style="margin:0 0 1mm"><span class="ln-l">Name:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0"><span class="ln-l">Department:</span>${F.in({ c: 'grow' })}</div>
          </td>
          <td colspan="2" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div style="margin-bottom:5mm">Signature of Requesting Specialist &amp; Official Stamp:</div>
            <div class="ln-row" style="margin:0 0 1mm"><span class="ln-l">Name:</span>${F.in({ c: 'grow' })}</div>
            <div class="ln-row" style="margin:0"><span class="ln-l">Department:</span>${F.in({ c: 'grow' })}</div>
          </td>
        </tr>

        <!-- APPOINTMENT & PREPARATION -->
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:2px 4px;vertical-align:top">
            <div style="margin-bottom:1.5mm">APPOINTMENT DATE FOR MYOCARDIAL PERFUSION SCAN:</div>
            <div class="flex sb" style="gap:3mm">
              <div class="ln-row" style="margin:0;width:52%"><span class="ln-l">DATE:</span>${F.date({ c: 'grow' })}</div>
              <div class="ln-row" style="margin:0;width:45%"><span class="ln-l">TIME:</span>${F.in({ c: 'grow' })}</div>
            </div>
          </td>
          <td colspan="2" style="border:1px solid #000;padding:2px 4px;vertical-align:top;line-height:1.35">
            <div class="b">PATIENT PREPARATION:</div>
            <div>Advice patient to bring all their current medications for verification prior taking the appointment and prior to test</div>
          </td>
        </tr>
      </table>`);
  }

  NFHPD.register({
    id: 'akasia-request-for-myocardial-perfusion-study',
    folder: 'akasia', order: 10,
    name: 'REQUEST FOR MYOCARDIAL PERFUSION STUDY',
    icon: 'heart-pulse',
    code: 'IKN/NUC/002', orient: 'portrait',
    render: () => page1()
  });
  
})();
