/* TEMPERATURE CHART  -  "PETA WAKTU"  (Perubatan 86 - Pin. 2/80)
   A4 landscape. 7 days x (A.M. 4/8/12 + P.M. 4/8/12) = 42 time columns.
   Temperature scale 40.5 -> 36.5 on the left, Pulse scale 140 -> 70 on the right.
   Click a grid square to plot a Temp or Pulse mark; click it again to remove it. */
(function () {
  const F = NFHPD.F;
  const COLS = 42, ROWS = 42;

  const gridSvg = () => {
    let p = '';
    for (let i = 1; i < COLS; i++) p += `<path d="M${i} 0V${ROWS}" class="${i % 6 === 0 ? 'k' : 't'}"/>`;
    for (let j = 1; j < ROWS; j++) p += `<path d="M0 ${j}H${COLS}" class="${j === 35 ? 'k2' : j % 5 === 0 && j <= 40 ? 'k' : 't'}"/>`;
    return `<svg class="tc-grid" viewBox="0 0 ${COLS} ${ROWS}" preserveAspectRatio="none">${p}</svg>`;
  };

  const days = n => Array.from({ length: 7 }, (_, d) => n(d)).join('');
  const per = n => Array.from({ length: COLS }, (_, i) => n(i)).join('');
  const end = i => (i % 6 === 5 ? ' de' : '');

  const TEMP = ['40°C', '39.5°C', '39°C', '38.5°C', '38°C', '37.5°C', '37°C', '36.5°C'];
  const PULSE = ['130', '120', '110', '100', '90', '80', '70'];

  function render() {
    const left = `
      <div class="tc-left">
        <div class="xs">(Perubatan 86 – Pin. 2/80)</div>
        <h2 class="c tc-t">PETA WAKTU</h2>
        <hr class="tc-short">
        <h3 class="c tc-t">PENYAKIT</h3>
        ${F.in({ c: 'fw', pt: 'diag' })}
        ${F.in({ c: 'fw' })}
        <hr class="tc-short">
        <h3 class="c tc-t">NOTA PENYAKIT</h3>
        <div class="ln-row"><span class="ln-l">Nama</span>${F.in({ c: 'grow', pt: 'name' })}</div>
        ${F.in({ c: 'fw' })}
        <div class="ln-row"><span class="ln-l">Umur</span>${F.in({ c: 'grow', pt: 'age' })}</div>
        <div class="ln-row"><span class="ln-l">Makanan</span>${F.in({ c: 'grow' })}</div>
        <div class="ln-row"><span class="ln-l">Nombor daftar</span>${F.in({ c: 'grow', pt: 'mrn' })}</div>
        <div class="ln-row"><span class="ln-l">Nota penyakit</span>${F.in({ c: 'grow' })}</div>
        <div class="tc-gap"></div>
        <div class="ln-row"><span class="ln-l">Haribulan masuk</span>${F.in({ c: 'grow' })}</div>
        ${F.in({ c: 'fw' })}
        <div class="ln-row"><span class="ln-l">Keputusan</span>${F.in({ c: 'grow' })}</div>
      </div>`;

    const chart = `
      <div class="tc">
        <div class="tc-r tc-h1">
          <div class="tcl">Time</div>
          ${days(() => '<div style="grid-column:span 3">A.M.</div><div class="de" style="grid-column:span 3">P.M.</div>')}
          <div class="tcr"></div>
        </div>
        <div class="tc-r tc-h2">
          <div class="tcl"></div>
          ${per(i => `<div class="${end(i).trim()}">${[4, 8, 12][i % 3]}</div>`)}
          <div class="tcr"></div>
        </div>
        <div class="tc-r tc-in">
          <div class="tcl">Bowels</div>
          ${per(i => `<div class="${end(i).trim()}">${F.cell({ c: 'ctr' })}</div>`)}
          <div class="tcr"></div>
        </div>
        <div class="tc-r tc-in">
          <div class="tcl">Urine</div>
          ${per(i => `<div class="${end(i).trim()}">${F.cell({ c: 'ctr' })}</div>`)}
          <div class="tcr"></div>
        </div>
        <div class="tc-r tc-band">
          <div class="tcl">Temp.</div>
          ${per(i => `<div class="${end(i).trim()}"></div>`)}
          <div class="tcr">Pulse&nbsp;140</div>
        </div>

        <div class="tc-pr">
          <div class="tc-ax tcl"><span class="top" style="top:0">40.5°C</span>${TEMP.map((t, k) => `<span style="top:${(k + 1) * 5 / ROWS * 100}%">${t}</span>`).join('')}</div>
          <div class="tc-plot" data-cols="${COLS}" data-rows="${ROWS}">
            ${gridSvg()}
            <svg class="tc-lines" viewBox="0 0 ${COLS} ${ROWS}" preserveAspectRatio="none">
              <polyline class="s-t" points=""/><polyline class="s-p" points=""/>
            </svg>
          </div>
          <div class="tc-ax tcr">${PULSE.map((t, k) => `<span style="top:${(k + 1) * 5 / ROWS * 100}%">${t}</span>`).join('')}</div>
        </div>

        <div class="tc-r tc-in tc-day">
          <div class="tcl">Day of Disease</div>
          ${days(() => `<div class="de" style="grid-column:span 6">${F.cell({ c: 'ctr' })}</div>`)}
          <div class="tcr"></div>
        </div>
        <div class="tc-r tc-in">
          <div class="tcl">Resp</div>
          ${per(i => `<div class="${end(i).trim()}">${F.cell({ c: 'ctr' })}</div>`)}
          <div class="tcr"></div>
        </div>
        <div class="tc-r tc-in tc-day">
          <div class="tcl">Date</div>
          ${days(() => `<div class="de" style="grid-column:span 6">${F.dcell({ c: 'ctr' })}</div>`)}
          <div class="tcr"></div>
        </div>
      </div>`;

    const tools = `
      <div class="tc-tools no-print">
        <b>Plot on chart:</b>
        <label class="pgopt"><input type="radio" name="tcmode" value="t" checked> <span class="tc-key t"></span> Temperature</label>
        <label class="pgopt"><input type="radio" name="tcmode" value="p"> <span class="tc-key p"></span> Pulse</label>
        <button type="button" class="btn btn-ghost tc-clear">Clear plotted marks</button>
        <span class="tc-note">Click a square to place a mark, click the same square again to remove it. Marks of the same type are joined by a line.</span>
      </div>`;

    return F.page(`${tools}<div class="tc-wrap">${left}${chart}</div>`, { o: 'l' });
  }

  function init(root) {
    const plot = root.querySelector('.tc-plot');
    const lines = { t: plot.querySelector('.s-t'), p: plot.querySelector('.s-p') };

    const redraw = () => ['t', 'p'].forEach(s => {
      const pts = [...plot.querySelectorAll(`.tcm[data-s="${s}"]`)]
        .map(m => [+m.dataset.c, +m.dataset.r]).sort((a, b) => a[0] - b[0]);
      lines[s].setAttribute('points', pts.map(([c, r]) => `${c + .5},${r + .5}`).join(' '));
    });
    const place = (m, c, r) => {
      m.dataset.c = c; m.dataset.r = r;
      m.style.left = ((c + .5) / COLS * 100) + '%';
      m.style.top = ((r + .5) / ROWS * 100) + '%';
    };

    plot.addEventListener('click', e => {
      const b = plot.getBoundingClientRect();
      const c = Math.min(COLS - 1, Math.max(0, Math.floor((e.clientX - b.left) / b.width * COLS)));
      const r = Math.min(ROWS - 1, Math.max(0, Math.floor((e.clientY - b.top) / b.height * ROWS)));
      const s = root.querySelector('input[name="tcmode"]:checked').value;
      const old = plot.querySelector(`.tcm[data-s="${s}"][data-c="${c}"]`);
      if (old) {
        if (+old.dataset.r === r) old.remove(); else place(old, c, r);
      } else {
        const m = document.createElement('i');
        m.className = 'tcm ' + s; m.dataset.s = s;
        place(m, c, r);
        plot.appendChild(m);
      }
      redraw();
    });

    root.querySelector('.tc-clear').addEventListener('click', () => {
      plot.querySelectorAll('.tcm').forEach(m => m.remove());
      redraw();
    });
  }

  NFHPD.register({
    id: 'urpd-temperature-chart', folder: 'urpd', order: 1,
    name: 'TEMPERATURE CHART', icon: 'thermometer',
    code: '(Perubatan 86 – Pin. 2/80)', orient: 'landscape', render, init
  });
  
})();
