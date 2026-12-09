/* ECHOCARDIOGRAPHY - OUTPATIENT   HPD/KP/ECHO007/2018 - A4 portrait, 2 pages
   Page 1: request (patient, diagnosis, indication, requested by). Page 2: report + reference box. */
(function () {
  const F = NFHPD.F;
  const m = (label, unit, range) => `<div class="ln-row ec-m"><span class="ln-l">${label}</span>${F.in({ c: 'w20' })}<span class="ln-l">${unit}${range ? ' ' + range : ''}</span></div>`;

  function page1() {
    const L = (label, html) => `<div class="ln-row ec-l"><span class="ln-l b">${label}</span>${html}</div>`;
    return F.page(`
      <div class="r">HPD/KP/ECHO007/2018</div>
      <div class="ec-head">
        <img src="assets/hpd-logo.png" alt="HPD" class="ec-logo">
        <div class="c b">
          <div class="ec-h1">UNIT KARDIOLOGI</div><div class="ec-h1">HOSPITAL PORT DICKSON</div>
          <div class="ec-h1">PORT DICKSON, NEGERI SEMBILAN</div><div class="sm">TEL: 06-6487333</div>
        </div>
        <div></div>
      </div>
      <hr class="rule2">
      <h2 class="c ec-t">ECHOCARDIOGRAPHY- OUTPATIENT</h2>
      <div class="b i ec-note"><i>ALL PARTICULARS ON THIS PAGE MUST BE COMPLETED</i></div>

      ${L('Name of Patient:', F.in({ c: 'grow', pt: 'name' }))}
      ${L('Identity Card No.', F.in({ c: 'grow', pt: 'ic' }))}
      <div class="flex">
        <div class="ln-row grow ec-l"><span class="ln-l b">Age:</span>${F.in({ c: 'grow', pt: 'age' })}</div>
        <div class="ln-row grow ec-l"><span class="ln-l b">Gender:</span>${F.pick([['M', 'Male'], ['F', 'Female']], { pt: 'sex', c: 'b' })}</div>
      </div>
      <div class="flex">
        <div class="ln-row grow ec-l"><span class="ln-l b">Ward/ Unit:</span>${F.in({ c: 'grow', pt: 'ward' })}</div>
        <div class="ln-row grow ec-l"><span class="ln-l b">Date &amp; Time:</span>${F.in({ t: 'datetime-local', c: 'grow' })}</div>
      </div>
      <div class="ln-row ec-l"><span class="ln-l b">Previous studies:</span>${F.pick(['Yes', 'No'], { c: 'b' })}<span class="ln-l b" style="margin-left:8mm">Date:</span>${F.date({ c: 'w50' })}</div>
      <div class="ln-row ec-l"><span class="ln-l b">Chest X-Ray:</span>${F.pick(['Normal', 'Abnormal'], { c: 'b' })}<span class="b">:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row ec-l"><span class="ln-l b">ECG:</span>${F.pick(['Normal', 'Abnormal'], { c: 'b' })}<span class="b">:</span>${F.in({ c: 'grow' })}</div>

      <div class="b ec-s">DIAGNOSIS:</div>${F.ta(2)}
      <div class="b ec-s">INDICATION FOR ECHO:</div>${F.ta(3)}
      <div class="b ec-s">REQUESTED BY:</div>
      <div class="ec-req">${F.cb('<b>SPECIALIST</b>', { c: 'tall' })}<br>${F.cb('<b>CONSULTANT</b>', { c: 'tall' })}<br>${F.cb('<b>FMS</b>', { c: 'tall' })}</div>`);
  }

  function page2() {
    const valve = (label) => `
      <div class="ln-row ec-l"><span class="ln-l b">${label}</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row ec-l"><span class="ln-l">Doppler:</span>${F.in({ c: 'grow' })}</div>`;
    return F.page(`
      <div class="flex sb ec-rh">
        <div class="b lg">ECHOCARDIOGRAPHY REPORT</div>
        <div class="ln-row" style="width:60mm"><span class="ln-l b">DATE:</span>${F.date({ c: 'grow' })}</div>
      </div>
      <div class="ln-row"><span class="ln-l b">SIGNATURE:</span><span style="flex:0 0 55mm;border-bottom:.25mm solid #000;height:9mm"></span></div>
      <hr class="rule2">
      <div class="ln-row ec-l"><span class="ln-l">Chambers Size:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row ec-l"><span class="ln-l">LV contraction:</span>${F.in({ c: 'grow' })}</div>
      <div class="ec-lv">
        <div class="ec-lvl">
          <div class="flex sb"><b>LV Function</b><b class="sm">Normal Range</b></div>
          ${m('LV End Diastolic Dimention (LVEDD):', 'cm', '(3.6-5.5 cm)')}
          ${m('LV End Systolic Dimension (LVESD):', 'cm', '(2.0-4.0 cm)')}
          ${m('Ejection Fraction (EF):', '%', '(50-75%)')}
          ${m('Fraction Shortening (FS):', '%', '(30-45%)')}
          ${m('LV Wall Thickness (in diastole): IVS:', 'cm', '(0.7-1.1cm)')}
          ${m('PW:', 'cm')}
          ${m('TAPSE:', 'cm')}
        </div>
        <div class="ec-lvr">
          ${m('LA:', 'cm', '(2.0-4.0cm)')}
          ${m('Aorta:', 'cm', '(2.0-4.0cm)')}
          ${m('IAS:', '')}
          ${m('IVS:', '')}
          ${m('Main Pulmonary Artery:', 'cm')}
          <div style="margin:1mm 0 0 30mm">${F.cb('Normal')}</div>
        </div>
      </div>
      <div class="b ec-s u">VALVES MORPHOLOGY AND DOPPLER</div>
      <div class="ec-lower">
        <div class="ec-lowl">
          ${valve('Mitral Valve:')}${valve('Aortic Valve:')}${valve('Tricuspid Valve:')}${valve('Pulmonary Valve:')}
          <div class="b ec-s">Other Comments:</div>${F.ta(5)}
          <div class="ln-row" style="margin-top:6mm"><span class="ln-l b">REPORTED BY:</span>${F.in({ c: 'grow' })}</div>
        </div>
        <div class="ec-ref xs">
          <div>Reference:</div>
          <div class="ec-g">Mitral Valve Area (MVA)<br>Mild MS 1.5-2.5cm²<br>Mod MS 1.0-1.5cm²<br>Severe MS&lt; 1.0cm²</div>
          <div class="ec-g">Mean Pressure Gradient (MPG)<br>Mild MS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;5mmHg<br>Mod MS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;5-10 mmHg<br>Severe MS &nbsp;&nbsp;&gt; 10mmHg</div>
          <div class="ec-g">Aortic Valve<br>Peak Velocity<br>Mild AS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2.5-3.0 m/sec<br>Mod AS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;3.0-4.0 m/sec<br>Severe AS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&gt; 4.0 m/sec</div>
          <div class="ec-g">Mean Pressure Gradient (MPG)<br>Mild AS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt; 25 mmHg<br>Mod AS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;25-50 mmHg<br>Severe AS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&gt;50 mmHg</div>
          <div class="ec-g">Pressure Half Time (P½ time)<br>Mild AR &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&gt; 550msec<br>Mod AR &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;300-500 msec<br>Severe AR &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt; 300 msec</div>
          <div class="ec-g">Pulmonary Valve<br>Pak Pressure Gradient (PPG)<br>Mild PS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt; 40 mmHg<br>Mod PS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;40-70 mmHg<br>Severe PS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&gt; 70 mmHg</div>
          <div class="ec-g">Systolic pulmonary artery pressure (SPAP)<br>Mild Pul HPT &nbsp;&nbsp;&nbsp;30-40 mmHg<br>Mod Pul HPT &nbsp;&nbsp;&nbsp;40-70 mmHg<br>Severe PulHPT &gt; 70mmHg</div>
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'cempaka-echocardiography', folder: 'cempaka', order: 5,
    name: 'ECHOCARDIOGRAPHY – OUTPATIENT', icon: 'heart-pulse',
    code: 'HPD/KP/ECHO007/2018', orient: 'portrait', render: () => page1() + page2()
  });

  NFHPD.register({
    id: 'akasia-echocardiography', folder: 'akasia', order: 15,
    name: 'ECHOCARDIOGRAPHY – OUTPATIENT', icon: 'heart-pulse',
    code: 'HPD/KP/ECHO007/2018', orient: 'portrait', render: () => page1() + page2()
  });

})();
