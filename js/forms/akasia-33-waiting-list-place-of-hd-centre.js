/* WAITING LIST PLACE OF HD CENTRE   HPD/KP/WL44/2022 - A4 portrait */
(function () {
  const F = NFHPD.F;

  function render() {
    const circleOpt = (group, label) => `
      <label style="display:inline-flex; align-items:center; gap:2.5mm; cursor:pointer">
        <input type="radio" name="${group}" value="${label}" style="appearance:none; -webkit-appearance:none; width:4.5mm; height:4.5mm; border:1.5pt solid #000; border-radius:50%; margin:0; display:inline-grid; place-content:center; cursor:pointer"
          onchange="document.querySelectorAll('input[name=\\'${group}\\']').forEach(el=>el.style.background=el.checked?'radial-gradient(#000 45%, transparent 50%)':'transparent')">
        <span>${label}</span>
      </label>`;

    let renalRows = '';
    for (let i = 0; i < 7; i++) {
      renalRows += `
        <tr>
          <td style="border:0.9pt solid #000; height:4.6mm; padding:0 1mm">${F.in({ c: 'fw c', style: 'font-size:8.5pt; padding:0' })}</td>
          <td style="border:0.9pt solid #000; height:4.6mm; padding:0 1mm">${F.in({ c: 'fw c', style: 'font-size:8.5pt; padding:0' })}</td>
        </tr>`;
    }

    return F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000; font-size:9.5pt">
        <div class="r" style="margin-bottom:4mm">
          <span style="display:inline-block; border:1.5pt solid #000; padding:1.2mm 8mm; font-size:8.5pt">HPD/KP/WL44/2022</span>
        </div>

        <div class="c" style="font-size:10.5pt; margin-bottom:6mm; padding-left:14mm">
          <span style="text-decoration:underline">WAITING LIST</span> PLACE OF HD CENTRE
        </div>

        <div style="margin-bottom:4mm">REQUESTED:</div>

        <div class="c" style="font-size:10pt; line-height:1.6; margin-bottom:7mm">
          <div>HOSPITAL SEREMBAN / KUALA PILAH / TAMPIN / PORT DICKSON / JELEBU /</div>
          <div>JEMPOL</div>
        </div>

        <!-- Maklumat Pesakit -->
        <div style="line-height:2.1">
          <div class="ln-row">
            <span class="ln-l">DATE: &nbsp;</span>
            ${F.in({ style: 'width:11mm; text-align:center; font-size:9.5pt; padding:0' })}
            <span>/</span>
            ${F.in({ style: 'width:13mm; text-align:center; font-size:9.5pt; padding:0' })}
            <span>/</span>
            ${F.in({ style: 'width:16mm; text-align:center; font-size:9.5pt; padding:0' })}
          </div>

          <div class="ln-row" style="width:128mm">
            <span class="ln-l">NAME: &nbsp;</span>
            ${F.in({ c: 'grow', pt: 'name', style: 'font-size:9.5pt' })}
          </div>

          <div class="flex" style="width:128mm; gap:3mm">
            <div class="ln-row" style="width:52mm">
              <span class="ln-l">AGE: &nbsp;</span>
              ${F.in({ c: 'grow', pt: 'age', style: 'font-size:9.5pt' })}
            </div>
            <div class="ln-row grow">
              <span class="ln-l">NO I/C: &nbsp;</span>
              ${F.in({ c: 'grow', pt: 'ic', style: 'font-size:9.5pt' })}
            </div>
          </div>

          <div class="ln-row" style="width:152mm">
            <span class="ln-l">ADDRESS: &nbsp;</span>
            ${F.in({ c: 'grow', pt: 'addr', style: 'font-size:9.5pt' })}
          </div>
          <div class="ln-row" style="width:152mm">${F.in({ c: 'fw', style: 'font-size:9.5pt' })}</div>
          <div class="ln-row" style="width:152mm">${F.in({ c: 'fw', style: 'font-size:9.5pt' })}</div>

          <div class="ln-row" style="width:115mm">
            <span class="ln-l">CONTACT NO: &nbsp;</span>
            ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
          </div>

          <div class="ln-row" style="width:175mm">
            <span class="ln-l">DIAGNOSIS: &nbsp;</span>
            ${F.in({ c: 'grow', pt: 'diag', style: 'font-size:9.5pt' })}
          </div>
        </div>

        <!-- Sponsorship -->
        <div class="flex" style="align-items:flex-start; margin-top:2.5mm; margin-bottom:8mm; line-height:2.1">
          <div style="width:50mm">SPONSORSHIP:</div>
          <div style="width:68mm">
            <div>${circleOpt('akasia_wl_sponsor', 'NONE/SELF PAY')}</div>
            <div>${circleOpt('akasia_wl_sponsor', 'SOCSO')}</div>
          </div>
          <div style="width:55mm">
            <div>${circleOpt('akasia_wl_sponsor', 'JPA')}</div>
            <div>${circleOpt('akasia_wl_sponsor', 'BAITULMAL')}</div>
          </div>
        </div>

        <!-- Renal Function & HD Started -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; margin-bottom:8mm">
          <div style="width:76mm">
            <div style="margin-bottom:1mm">RENAL FUNCTION:</div>
            <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:9pt">
              <colgroup>
                <col style="width:28%">
                <col style="width:72%">
              </colgroup>
              <thead>
                <tr>
                  <th style="border:0.9pt solid #000; height:4.8mm; font-weight:normal; text-align:center">DATE</th>
                  <th style="border:0.9pt solid #000; height:4.8mm; font-weight:normal; text-align:center">SERUM CREATININE</th>
                </tr>
              </thead>
              <tbody>
                ${renalRows}
              </tbody>
            </table>
          </div>

          <div class="c" style="width:82mm; padding-top:6mm; font-size:8.5pt; line-height:2.2">
            <div>HD STARTED</div>
            <div class="flex" style="justify-content:center; gap:12mm; margin:1mm 0">
              ${circleOpt('akasia_wl_hd_started', 'YES')}
              ${circleOpt('akasia_wl_hd_started', 'NO')}
            </div>
            <div>IF YES, NAME OF HD CENTRE</div>
            <div style="width:62mm; margin:1mm auto 0">
              ${F.in({ c: 'fw c', style: 'font-size:8.5pt' })}
            </div>
          </div>
        </div>

        <!-- Comments -->
        <div style="line-height:2.1; margin-bottom:14mm">
          <div class="ln-row">
            <span class="ln-l">COMMENTS:</span>
            ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
          </div>
          <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:9.5pt' })}</div>
          <div class="ln-row">${F.in({ c: 'fw', style: 'font-size:9.5pt' })}</div>
        </div>

        <!-- Booked By -->
        <div class="ln-row" style="width:128mm">
          <span class="ln-l">BOOKED BY:</span>
          ${F.in({ c: 'grow', style: 'font-size:9.5pt' })}
        </div>
      </div>`);
  }

  NFHPD.register({
    id: 'akasia-waiting-list-place-of-hd-centre', folder: 'akasia', order: 33,
    name: 'WAITING LIST PLACE OF HD CENTRE', icon: 'list-plus',
    code: 'HPD/KP/WL44/2022', orient: 'portrait', render
  });
})();