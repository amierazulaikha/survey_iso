/* HAEMODIALYSIS/SLEDD PRESCRIPTION REQUEST FORM   HPD/HDU/HPRF25/2024 - A4 portrait, 2 pages */
(function () {
  const F = NFHPD.F;
  const opts = list => list.map(t => `<div class="hd-o">${F.cb(t)}</div>`).join('');
  const optsIn = (t, ph) => `<div class="hd-o">${F.cb(t)}${F.in({ c: 'w30' })}</div>`;
  const head = t => `<div class="hd-h u">${t}</div>`;
  const status = t => `<div class="hd-c">${`<div class="hd-h">${t}</div>`}${opts(['Negative', 'Positive', 'Unknown'])}</div>`;

  function page1() {
    return F.page(`
      <div class="hd-top">
        <img src="assets/hpd-logo.png" alt="HPD" class="hd-logo">
        <div class="sm hd-addr">UNIT HEMODIALISIS<br>HOSPITAL PORT DICKSON<br>KM11,JALAN PANTAI<br>71050 SI RUSA, PORT DICKSON<br>NEGERI SEMBILAN DARUL KHUSUS</div>
        <div class="r sm"><div>HPD/HDU/HPRF25/2024</div><div class="xs">TEL:06-648-7333<br>E-MAIL:hpd@moh.gov.my</div></div>
      </div>
      <hr class="rule">
      <div class="c hd-title">HAEMODIALYSIS/SLEDD PRESCRIPTION REQUEST FORM</div>

      <div class="hd-row" style="grid-template-columns:1fr 1fr">
        <div class="hd-c">
          <div class="ln-row"><span class="ln-l">NAME :</span>${F.in({ c: 'grow', pt: 'name' })}</div>
          <div class="ln-row"><span class="ln-l">IC :</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          <div class="ln-row"><span class="ln-l">Sex :</span>${F.pick([['M', 'M'], ['F', 'F']], { pt: 'sex' })}</div>
        </div>
        <div class="hd-c">
          <div class="hd-h" style="font-size:9.5pt">HD centre of origin ( if ESRD )</div>
          <div class="hd-o">${F.cb('Hospital PORT DICKSON')}</div>
          <div class="hd-o">${F.cb('MOH Hospital')}${F.in({ c: 'w40' })}</div>
          <div class="hd-o">${F.cb('Private HD Centre')}${F.in({ c: 'w40' })}</div>
        </div>
      </div>

      <div class="hd-row" style="grid-template-columns:1.2fr 1fr 1fr 1fr">
        <div class="hd-c">${head('DIAGNOSIS:')}${opts(['Acute Kidney Injury', 'Acute on CKD', 'End Stage Renal Disease'])}
          <div class="hd-o">${F.cb('Others:')}${F.in({ c: 'w30' })}</div></div>
        ${status('Hepatitis B status')}${status('Hepatitis C status')}${status('Retroviral status')}
      </div>

      <div class="hd-row" style="grid-template-columns:1fr 1fr 1fr">
        <div class="hd-c">${head('TYPE OF PROCEDURE')}${opts(['Haemodialysis', 'Sequential Ultrafiltration (SU)', 'SU and Haemodialysis', 'Sustained Low Efficiency Daily Dialysis ( SLEDD )'])}</div>
        <div class="hd-c">${head('VASCULAR ACCESS - CATHETER')}${opts(['Non-cuffed intra jugular', 'Non-cuffed femoral', 'Cuffed internal jugular', 'Cuffed femoral'])}</div>
        <div class="hd-c">${head('VASCULAR ACCESS')}${opts(['Radiocephalic fistula (RCF)', 'Brachiocephalic fistula (BCF)', 'Brachio-basilic fistula (BBF)'])}</div>
      </div>

      <div class="hd-row" style="grid-template-columns:1fr 1fr">
        <div class="hd-c">
          ${head('HEPARIN')}
          <div class="hd-o">${F.cb('NORMAL HEPARIN')}</div>
          <div class="hd-o">${F.cb('TIGHT HEPARIN')}</div>
          <div class="hd-o">${F.cb('HEPARIN FREE')}</div>
        </div>
        <div class="hd-c" style="padding-top:8mm">
          <div class="hd-o">Amount : &nbsp;&nbsp;&nbsp; 6000-8000 unit</div>
          <div class="hd-o">Amount : &nbsp;&nbsp;&nbsp; 2000-6000 unit</div>
          <div class="hd-o">Amount : &nbsp;&nbsp;&nbsp; NIL</div>
        </div>
      </div>`);
  }

  function page2() {
    const infRow = (label, h) => `<tr><td class="pad tl" style="height:${h}mm;vertical-align:top">${label}</td><td>${F.ta(3, { c: 'boxed-in' })}</td><td>${F.ta(3, { c: 'boxed-in' })}</td></tr>`;
    return F.page(`
      <table class="grid hd2">
        <colgroup><col style="width:52mm"><col style="width:46mm"><col style="width:46mm"><col style="width:46mm"></colgroup>
        <thead><tr><th></th><th>HD/SLEDD</th><th>SU</th><th>TOTAL</th></tr></thead>
        <tbody>
          <tr><td class="pad sm c">FLUID TO BE REMOVED ( UF )</td><td>${F.cell()}</td><td>${F.cell()}</td>
            <td class="pad c">${F.in({ c: 'w15 ctr' })} LITRES</td></tr>
          <tr><td class="pad sm c">DIALYSIS DURATION</td><td>${F.cell()}</td><td>${F.cell()}</td>
            <td class="pad c">${F.in({ c: 'w15 ctr' })} HOURS</td></tr>
        </tbody>
      </table>
      <hr class="rule" style="margin-top:4mm">
      <div class="flex start hd-flow">
        <div class="grow">
          <div class="ln-row"><span class="ln-l">BLOOD FLOW ( QB )&nbsp;&nbsp;&nbsp;:</span>${F.in({ c: 'w40' })}<span>ml/min</span></div>
          <div class="ln-row"><span class="ln-l">DIALYSATE FLOW ( Qb ) :</span>${F.in({ c: 'w40' })}<span>ml/min</span></div>
        </div>
        <div class="grow">
          <div class="ln-row"><span class="ln-l">REMARKS &nbsp;:</span>${F.in({ c: 'grow' })}</div>
          ${F.in({ c: 'fw' })}
        </div>
      </div>

      <div class="u" style="margin:8mm 0 3mm">INFUSION OF BLOOD PRODUCT AND DRUGS DURING DIALYSIS</div>
      <table class="grid hd2">
        <colgroup><col style="width:70mm"><col style="width:60mm"><col style="width:60mm"></colgroup>
        <thead><tr><th class="tl"></th><th class="sm">DURING DIALYSIS</th><th class="sm">LAST HOUR HD</th></tr></thead>
        <tbody>
          <tr><td class="pad tl" style="height:30mm;vertical-align:top">BLOOD PRODUCTS<br>1. PACKED CELLS<br>2. FFP<br>3. PLATELET<br>4. OTHERS</td>
            <td>${F.ta(5, { c: 'boxed-in' })}</td><td>${F.ta(5, { c: 'boxed-in' })}</td></tr>
          <tr><td class="pad tl" style="height:30mm;vertical-align:top">DRUGS<br>&nbsp;&nbsp;&nbsp;&nbsp;1 &nbsp;&nbsp;…………………………<br><br>&nbsp;&nbsp;&nbsp;&nbsp;2 &nbsp;&nbsp;…………………………</td>
            <td>${F.ta(5, { c: 'boxed-in' })}</td><td>${F.ta(5, { c: 'boxed-in' })}</td></tr>
          <tr><td class="pad tl" colspan="3" style="height:20mm;vertical-align:top">ERYTHROPOIETIN –<br>( end of dialysis )${F.ta(2, { c: 'boxed-in' })}</td></tr>
          <tr><td class="pad tl" colspan="3" style="height:24mm;vertical-align:top">BLOOD INVESTIGATIONS:${F.ta(3, { c: 'boxed-in' })}</td></tr>
        </tbody>
      </table>

      <div class="flex" style="margin-top:12mm">
        <div class="ln-row grow"><span class="ln-l">NAME OF DOCTOR:</span>${F.in({ c: 'grow' })}</div>
        <div class="ln-row" style="width:60mm"><span class="ln-l">DATE:</span>${F.date({ c: 'grow' })}</div>
      </div>
      <div class="ln-row" style="margin-top:4mm"><span class="ln-l">SIGNATURE:</span><span class="grow" style="border-bottom:.25mm dotted #222;height:8mm;flex:1"></span></div>`);
  }

  NFHPD.register({
    id: 'cempaka-haemodialysis-sledd-request', folder: 'cempaka', order: 3,
    name: 'HAEMODIALYSIS/SLEDD PRESCRIPTION REQUEST FORM', icon: 'activity',
    code: 'HPD/HDU/HPRF25/2024', orient: 'portrait', render: () => page1() + page2()
  });
})();
