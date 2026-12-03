/* GASTROSCOPY
   HPD/BGS/DB-03) - A4 portrait, 1 page */
(function () {
  const F = NFHPD.F;

  function page1() {
    return F.page(`
      <!-- FORM CODE -->
      <div class="r sm" style="margin-bottom:1mm">HPD/BGS/DB-03)</div>

      <!-- HEADER -->
      <div class="flex" style="align-items:center;margin-bottom:4mm">
        <div style="width:34mm;flex:none">
          <img src="assets/hpd-logo.png" alt="Hospital Port Dickson" style="width:30mm;height:auto;display:block;filter:grayscale(100%)">
        </div>
        <div class="grow c b" style="font-size:12pt;line-height:1.45">
          <div>HOSPITAL PORT DICKSON</div>
          <div style="font-size:12.5pt">GASTROSCOPY</div>
        </div>
        <div style="width:34mm;flex:none"></div>
      </div>

      <!-- I. PATIENT'S PARTICULARS -->
      <div style="font-size:9.5pt;margin-bottom:3mm">
        <div class="flex sb" style="margin-bottom:1.5mm">
          <span class="b">I.&nbsp;&nbsp;PATIENT'S PARTICULARS</span>
          <div class="ln-row" style="margin:0;width:54mm"><span class="ln-l b">DATE</span><span>:</span>${F.date({ c: 'grow' })}</div>
        </div>
        <div style="padding-left:6mm">
          <div class="ln-row"><span class="ln-l" style="width:18mm">NAME</span><span>:</span>${F.in({ c: 'grow', pt: 'name' })}</div>
          <div class="ln-row"><span class="ln-l" style="width:18mm">I/C</span><span>:</span>${F.in({ c: 'grow', pt: 'ic' })}</div>
          <div class="ln-row"><span class="ln-l" style="width:18mm">HPD</span><span>:</span>${F.in({ c: 'grow', pt: 'mrn' })}</div>
        </div>
      </div>

      <!-- II. PREVIOUS SCOPE FINDING -->
      <div style="font-size:9.5pt;margin-bottom:3mm">
        <div class="ln-row" style="margin:0 0 1mm">
          <span class="b">II.&nbsp;&nbsp;PREVIOUS SCOPE FINDING</span>
          <span>(DATE :</span>${F.date({ c: 'w35' })}<span>)</span>
        </div>
        ${F.ta(2, { c: 'fw' })}
      </div>

      <!-- III. INDICATION FOR OGDS -->
      <div style="font-size:9.5pt;margin-bottom:3mm">
        <div class="ln-row" style="margin:0 0 1mm">
          <span class="b ln-l">III.&nbsp;&nbsp;INDICATION FOR OGDS :</span>
          ${F.in({ c: 'grow' })}
        </div>
        ${F.ta(1, { c: 'fw' })}
      </div>

      <!-- IV. FINDINGS -->
      <div style="font-size:9.5pt;margin-bottom:3mm">
        <div class="ln-row" style="margin:0">
          <span class="b ln-l">IV.&nbsp;&nbsp;FINDINGS :</span>
          ${F.in({ c: 'grow' })}
        </div>
      </div>

      <!-- DIAGRAM BOX -->
      <div class="gs-box">
        <div class="gs-clotest">
          <span class="b">CLOTEST :</span>
          ${F.in({ c: 'w40' })}
        </div>

        <div class="gs-stage">
          <div class="gs-img">
            ${F.bodyMap('assets/gastroscopy-stomach.png', { mode: 'dot', alt: 'Gastroscopy stomach diagram' })}
          </div>

          <!-- Pointer lines matching anatomical regions -->
          <svg class="gs-lines" viewBox="0 0 183 92" preserveAspectRatio="none" aria-hidden="true">
            <line x1="55" y1="16" x2="84" y2="24" />
            <line x1="55" y1="54" x2="74" y2="58" />
            <line x1="114" y1="42" x2="128" y2="40" />
            <line x1="97" y1="59" x2="128" y2="67" />
          </svg>

          <div class="gs-lbl gs-oes">
            <div class="r">OESOPHAGUS:</div>
            ${F.ta(2, { c: 'fw' })}
          </div>
          <div class="gs-lbl gs-duo">
            <div class="r">DUODENUM:</div>
            ${F.ta(2, { c: 'fw' })}
          </div>
          <div class="gs-lbl gs-body">
            <div>BODY OF STOMACH:</div>
            ${F.ta(2, { c: 'fw' })}
          </div>
          <div class="gs-lbl gs-ant">
            <div>ANTRUM:</div>
            ${F.ta(2, { c: 'fw' })}
          </div>
        </div>
        ${F.hint('Optional: click the stomach diagram to place red markers on lesion sites (click a marker to remove it).')}
      </div>

      <!-- V. DIAGNOSIS -->
      <div style="font-size:9.5pt;margin:3.5mm 0 2.5mm">
        <div class="ln-row" style="margin:0">
          <span class="b ln-l">V.&nbsp;&nbsp;DIAGNOSIS :</span>
          ${F.in({ c: 'grow' })}
        </div>
      </div>

      <!-- VI. PLANS -->
      <div style="font-size:9.5pt">
        <div class="b" style="margin-bottom:1mm">VI.&nbsp;&nbsp;PLANS :</div>
        ${F.ta(3, { c: 'fw' })}
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-gastroscopy',
    folder: 'akasia', order: 8,
    name: 'GASTROSCOPY',
    icon: 'stethoscope',
    code: 'HPD/BGS/DB-03)', orient: 'portrait',
    render: () => page1()
  });
})();
