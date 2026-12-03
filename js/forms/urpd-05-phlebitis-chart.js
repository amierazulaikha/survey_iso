/* 4 HOURLY OBSERVATION CHART FOR PHLEBITIS   BKJ-BOR-PPK-QAP 1   - A4 portrait, 2 pages
   Page 1: 23-column observation table. Page 2: V.I.P score reference + common veins (static). */
(function () {
  const F = NFHPD.F;
  const T = 6.2;                                       // width of a tick column, mm
  const COLS = [17, 12, 12, ...Array(19).fill(T), 31]; // date, time, site, 19 tick columns, name = 190 - 0.?
  const mk = () => `<td>${F.mark()}</td>`;

  const row = () => `<tr>
    <td>${F.rx}${F.dcell()}</td><td>${F.tcell()}</td><td>${F.cell({ c: 'ctr' })}</td>
    ${mk()}${mk()}${mk()}${mk()}
    <td>${F.ncell({ a: 'min="0" max="10"' })}</td>
    ${mk()}${mk()}${mk()}${mk()}${mk()}
    ${mk()}${mk()}${mk()}${mk()}${mk()}${mk()}
    ${mk()}${mk()}${mk()}
    <td>${F.cell()}</td></tr>`;

  const yn = '( √ ) YES ( - ) NO';
  const v = t => `<div class="vt">${t}</div>`;

  function page1() {
    return F.page(`
      <div class="r b">BKJ-BOR-PPK-QAP 1</div>
      <div class="c b ph-title">
        <div>BAHAGIAN KEJURURAWATAN</div><div>KEMENTERIAN KESIHATAN</div><div>MALAYSIA</div>
        <div>4 HOURLY OBSERVATION CHART FOR PHLEBITIS</div>
      </div>
      <div class="flex ph-id">
        <b>Name:</b>${F.in({ c: 'grow', pt: 'name' })}
        <b>RN:</b>${F.in({ c: 'grow', pt: 'mrn' })}
        <b>Ward:</b>${F.in({ c: 'grow', pt: 'ward' })}
      </div>
      <div class="ph-side b">
        <span>Side Of IV Cannulation: *${F.pick(['Right', 'Left'])}</span>
        <span>*${F.pick(['Hand', 'Leg'])}</span>
        <span>*${F.pick(['Scalp'])}</span>
      </div>
      <table class="grid ph dense">
        <colgroup>${COLS.map(w => `<col style="width:${w}mm">`).join('')}</colgroup>
        <thead>
          <tr>
            <th rowspan="3">Date</th><th rowspan="3">Time</th><th rowspan="3">${v('Site of IV Canulation')}</th>
            <th colspan="2">Additive</th><th rowspan="2">${v('Plain IV drip')}</th><th rowspan="2">${v('IV Branula only')}</th>
            <th rowspan="3">${v('Pain Score (At IV Site)')}</th>
            <th rowspan="2">${v('Slight Redness')}</th><th rowspan="2">${v('Redness')}</th><th rowspan="2">${v('Swelling')}</th>
            <th rowspan="2">${v('Palpable Venous cord')}</th><th rowspan="2">${v('Pyrexia')}</th>
            <th colspan="6">VIP Score</th><th colspan="2">Phlebitis</th>
            <th rowspan="3">${v('Unconscious patient (√ ) Yes( - ) No')}</th><th rowspan="3">Name &amp; Initial</th>
          </tr>
          <tr class="ph-h2">
            <th>${v('Medication')}</th><th>${v('Blood TX')}</th>
            ${[0, 1, 2, 3, 4, 5].map(n => `<th class="nvt">${n}</th>`).join('')}
            <th class="nvt">YES</th><th class="nvt">NO</th>
          </tr>
          <tr class="ph-h3">
            <th colspan="2">${yn}</th><th colspan="2">${yn}</th><th colspan="5">${yn}</th><th colspan="6">${yn}</th><th colspan="2">${yn}</th>
          </tr>
        </thead>
        ${F.dyn('phleb', row, 24)}
      </table>
      ${F.add('phleb')}
      <div class="flex sb ph-note xs">
        <div><i>Note: This format should be filled by Staff Nurse.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Continue observation for 48 Hours after cannula was removed.</i></div>
        <div class="b">( √ ) YES &nbsp;( – ) NO</div>
      </div>`);
  }

  function page2() {
    const r = (obs, score, signs, action) => `<tr><td class="pad tl">${obs}</td><td class="c b">${score}</td><td class="pad tl">${signs}</td><td class="pad tl">${action}</td></tr>`;
    return F.page(`
      <table class="grid vip">
        <colgroup><col style="width:92mm"><col style="width:16mm"><col style="width:44mm"><col style="width:38mm"></colgroup>
        <thead>
          <tr><th colspan="4"><i>VISUAL INFUSION PHLEBITIS SCORE (V.I.P SCORE)</i></th></tr>
          <tr class="vip-h"><th><i>SITE OBSERVATION</i></th><th><i>SCORE</i></th><th><i>SIGNS OF PHLEBITIS</i></th><th><i>ACTION</i></th></tr>
        </thead>
        <tbody>
          ${r('IV Site appears healthy', 0, 'No signs of phlebitis', 'OBSERVE CANNULA')}
          ${r('One of the following signs is evident:<br>1. Pain near IV site (Pain score 1-3). May not require analgesic.<br>2. Slight redness near IV site', 1, 'Possibly first signs of phlebitis', 'OBSERVE / RESITE CANNULA')}
          ${r('Two of the following signs are evident:<br>1. Pain at IV site - Moderate pain (Pain Score 4-6) Interferes with activities.<br>2. Redness near IV site<br>3. Swelling', 2, 'Early stage of phlebitis', 'RESITE CANNULA')}
          ${r('ALL of the following signs evident:<br>1. Pain along path of cannula (Pain Score 4-6) Interferes with concentration.<br>2. Redness around site<br>3. Swelling', 3, 'Medium stage of phlebitis', 'RESITE CANNULA<br>CONSIDER TREATMENT')}
          ${r('ALL of the following signs evident and extensive:<br>1. Pain along path of cannula (Pain Score 7-9) Interferes with basic needs.<br>2. Redness around site<br>3. Swelling<br>4. Palpable Venous Cord', 4, 'Advanced stage of phlebitis the start of thrombophlebitis', 'RESITE CANNULA<br>CONSIDER TREATMENT')}
          ${r('ALL of the following signs evident and extensive:<br>1. Pain along path of cannula (Pain Score 10) Bedrest required.<br>2. Redness around site<br>3. Swelling<br>4. Palpable venous cord<br>5. Pyrexia', 5, 'Advanced stage of thrombophlebitis', 'INITIATE TREATMENT<br>RESITE CANNULA')}
        </tbody>
      </table>
      <div class="r xs"><i>Adapted from Andrew Jackson 1998</i></div>
      <div class="c" style="margin-top:12mm"><img src="assets/phlebitis-veins.jpg" alt="Common veins used for setting IV lines, with abbreviations" style="width:150mm"></div>`);
  }

  NFHPD.register({
    id: 'urpd-phlebitis-chart', folder: 'urpd', order: 5,
    name: '4 HOURLY OBSERVATION CHART FOR PHLEBITIS', icon: 'syringe',
    code: 'BKJ-BOR-PPK-QAP 1', orient: 'portrait', render: () => page1() + page2()
  });

  NFHPD.register({
    id: 'akasia-phlebitis-chart', folder: 'akasia', order: 12,
    name: '4 HOURLY OBSERVATION CHART FOR PHLEBITIS', icon: 'syringe',
    code: 'BKJ-BOR-PPK-QAP 1', orient: 'portrait', render: () => page1() + page2()
  });

})();
