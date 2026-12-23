/* =====================================================================
   NursingFormHPD - core
   1. Google Sheet patient lookup   (carried over from v1.2, behaviour unchanged)
   2. Form registry + folders       (add / remove forms here and in js/forms/)
   3. Form-building toolkit  (NFHPD.F)
   4. Routing, editor, preview, print
   ===================================================================== */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const NFHPD = window.NFHPD = { forms: [], F: {} };

  /* ===================================================================
     1. PATIENT DEMOGRAPHICS  (existing Google Sheet integration)
     =================================================================== */

  const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSToigluWf_hxsKflcRhGL9lK11W8uB4rXNPW6mbZ5xT5YCFZ0q-_PaHOsTPTjkAis0J_P0o1jXHxBP/pub?gid=1125779580&single=true&output=csv";

  // Patient records are kept in memory only (never written to browser storage).
  let patientDatabase = [];

  const sanitizeIC = s => String(s || '').replace(/\D/g, '');

  function cleanFieldValue(val) {
    const v = String(val || '').trim();
    return ['tiada', 'tidak pasti', 'none', 'null', 'undefined', 'n/a', '-', '--'].includes(v.toLowerCase()) ? '' : v;
  }

  // Malaysian NRIC (YYMMDD-PB-###G) -> age in years
  function calculateAgeFromNRIC(nric) {
    const ic = sanitizeIC(nric);
    if (ic.length < 6) return '';
    const yy = +ic.slice(0, 2), mm = +ic.slice(2, 4) - 1, dd = +ic.slice(4, 6);
    if (mm < 0 || mm > 11 || dd < 1 || dd > 31) return '';
    const today = new Date();
    const year = yy <= today.getFullYear() % 100 ? 2000 + yy : 1900 + yy;
    const birth = new Date(year, mm, dd);
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < mm || (today.getMonth() === mm && today.getDate() < dd)) age--;
    return age >= 0 ? String(age) : '';
  }

  // Last digit of a 12-digit NRIC: odd = male, even = female
  function genderFromNRIC(nric) {
    const ic = sanitizeIC(nric);
    return ic.length === 12 ? (parseInt(ic.slice(-1), 10) % 2 === 1 ? 'M' : 'F') : '';
  }

  function normaliseSex(v) {
    const s = String(v || '').trim().toLowerCase();
    if (!s) return '';
    if (/^(l|m|male|lelaki|lelaki\b.*)$/.test(s)) return 'M';
    if (/^(p|f|w|female|perempuan|wanita)$/.test(s)) return 'F';
    return '';
  }

  // Header synonyms used by the Google Form -> fields the app reads
  const FIELD_ALIASES = {
    'KAD PENGENALAN PESAKIT': ['KAD PENGENALAN', 'IC', 'NO KP', 'NRIC'],
    'NAMA PESAKIT': ['NAMA', 'NAME'],
    'NO MRN': ['MRN', 'RN', 'PENDAFTARAN'],
    'UMUR': ['UMUR', 'AGE'],
    'WAD': ['WAD', 'WARD'],
    'KATIL': ['KATIL', 'BED'],
    'DIAGNOSIS': ['DIAGNOS', 'PENYAKIT'],
    // optional columns - used only if the sheet has them
    'JANTINA': ['JANTINA', 'GENDER', 'SEX'],
    'BANGSA': ['BANGSA', 'RACE', 'KAUM'],
    'ALAMAT': ['ALAMAT', 'ADDRESS'],
    'TARIKH MASUK': ['TARIKH MASUK', 'ADMISSION', 'TARIKH ADMIT']
  };

  function parseCSV(text) {
    const lines = text.trim().split(/\r\n|\n/);
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, '').toUpperCase());
    const cell = /(?:,|^)("(?:[^"]|"")*"|[^",]*)/g;

    return lines.slice(1).filter(l => l.trim()).map(line => {
      const values = [...line.matchAll(cell)].map(m => cleanFieldValue(m[1].replace(/^"|"$/g, '').replace(/""/g, '"')));
      const row = {};
      headers.forEach((h, i) => row[h] = values[i] || '');
      for (const [key, hints] of Object.entries(FIELD_ALIASES)) {
        if (!row[key]) {
          const found = headers.find(h => hints.some(hint => h.includes(hint)));
          if (found) row[key] = row[found];
        }
      }
      return row;
    });
  }

  // One place that turns a sheet row (or nothing) into display fields
  function patientFields(p) {
    const g = key => cleanFieldValue(p ? p[key] : '');
    const ic = sanitizeIC((p && p['KAD PENGENALAN PESAKIT']) || $('nricInput').value);
    return {
      name: g('NAMA PESAKIT'), mrn: g('NO MRN'), ward: g('WAD'), bed: g('KATIL'),
      diag: g('DIAGNOSIS'), ic, age: calculateAgeFromNRIC(ic) || g('UMUR'),
      sex: normaliseSex(g('JANTINA')) || genderFromNRIC(ic),
      race: g('BANGSA'), addr: g('ALAMAT'), admdate: g('TARIKH MASUK')
    };
  }

  const searchPatientByNric = nric => {
    const clean = sanitizeIC(nric);
    return clean ? patientDatabase.find(p => sanitizeIC(p['KAD PENGENALAN PESAKIT']) === clean) || null : null;
  };

  /* ---------- Sync with Google Sheet ---------- */

  function setConnection(online, label) {
    const dot = document.querySelector('.util-dot');
    if (dot) dot.style.background = online ? '#22c55e' : '#f59e0b';
    if ($('btnConnectionStatus')) $('btnConnectionStatus').className = 'conn-btn ' + (online ? 'ok' : 'offline');
    if ($('connIndicatorDot')) $('connIndicatorDot').className = 'dot ' + (online ? 'on' : 'off');
    if ($('connStatusText')) $('connStatusText').innerText = label;
  }

  function updateRecordCount() {
    $('activeRecordCount').innerText = `• ${patientDatabase.length} records loaded`;
    $('statRecords').innerText = patientDatabase.length;
  }

  async function fetchFromGoogleSheet(showToast = true) {
    if ($('connStatusText')) $('connStatusText').innerText = 'Syncing...';
    if ($('connRefreshIcon')) $('connRefreshIcon').classList.add('spin');
    try {
      // Timestamp bypasses the browser cache so new form responses appear immediately
      const res = await fetch(`${SHEET_URL}&_ts=${Date.now()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const records = parseCSV(await res.text());
      if (!records.length) throw new Error('Parsed 0 records');

      patientDatabase = records;
      updateRecordCount();

      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      $('lastSyncedTime').innerText = `• Synced: ${time}`;
      $('statSync').innerText = time;
      setConnection(true, 'Demographic Data');
      if (showToast) showNotification('Google Sheet Synced', `Updated with ${records.length} records.`);

      if (state.form && $('nricInput').value.trim()) applyPatientToForm(false);
      if ($('viewPatients') && !$('viewPatients').classList.contains('hidden')) renderPatients();
      return true;
    } catch (err) {
      console.warn('Google Sheet fetch error:', err);
      setConnection(false, 'Demographic Data (Offline)');
      if (showToast) showNotification('Sync Failed', 'Could not sync from the live Google Sheet. You can still fill the form manually.', false);
      return false;
    } finally {
      if ($('connRefreshIcon')) $('connRefreshIcon').classList.remove('spin');
    }
  }

  /* ===================================================================
     UI feedback
     =================================================================== */

  let toastTimer;
  function showNotification(title, message, ok = true) {
    $('toastTitle').innerText = title;
    $('toastMsg').innerText = message;
    const icon = $('toastIcon');
    icon.setAttribute('data-lucide', ok ? 'check-circle-2' : 'alert-circle');
    icon.setAttribute('class', ok ? 'ok' : 'warn');
    refreshIcons();
    const toast = $('toastNotification');
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
  }

  function refreshIcons() { if (window.lucide && lucide.createIcons) lucide.createIcons(); }

  const BADGES = {
    idle: ['badge idle', 'Awaiting NRIC search'],
    found: ['badge found', 'Match found in Demografik sheet'],
    missing: ['badge missing', 'No match in Google Sheet']
  };

  function updatePatientStatusBar(patient, query) {
    const summary = $('patientSummaryLine');
    const state = !query ? 'idle' : patient ? 'found' : 'missing';
    const [cls, label] = BADGES[state];
    $('matchBadge').className = cls;
    $('matchBadge').textContent = label;

    summary.classList.toggle('hidden', state === 'idle');
    if (state === 'idle') return;

    const f = patientFields(patient);
    const age = f.age ? ` | Umur auto-kira: ${f.age} tahun` : '';
    const esc = NFHPD.F.esc;
    summary.innerHTML = patient
      ? `<strong>${esc(f.name) || 'Nama Pesakit'}</strong>${f.mrn ? ` (MRN: ${esc(f.mrn)})` : ''}${f.ward ? ' • ' + esc(f.ward) : ''}${f.bed ? ' • Katil: ' + esc(f.bed) : ''}${age}`
      : `No record for NRIC: <span class="mono">${esc(f.ic)}</span>${age}. Demographic fields left blank.`;
  }

  /* ===================================================================
     2. REGISTRY  (folders + forms)
     =================================================================== */

  // Add / rename folders here. A form joins a folder through its `folder` id.
  NFHPD.folders = [
    { id: 'urpd', name: 'BORANG URPD & NURSING' },
    { id: 'cempaka', name: 'BORANG WAD CEMPAKA' },
    { id: 'akasia', name: 'BORANG WAD AKASIA' }
  ];

  /* A form definition:
     { id, folder, order, name, icon, code, orient:'portrait'|'landscape',
       render() -> html string made of <section class="sheet"> pages,
       init(root) -> optional, attach form-specific behaviour } */
  NFHPD.register = def => {
    if (NFHPD.forms.some(f => f.id === def.id)) { console.warn('Duplicate form id', def.id); return; }
    NFHPD.forms.push(def);
  };

  const formsIn = folderId => NFHPD.forms.filter(f => f.folder === folderId).sort((a, b) => a.order - b.order);
  const formById = id => NFHPD.forms.find(f => f.id === id);
  const folderById = id => NFHPD.folders.find(f => f.id === id);

  /* ===================================================================
     3. TOOLKIT  - small string builders used by every form file
     =================================================================== */

  const F = NFHPD.F;
  let rid = 0;
  const attrs = o => (o.pt ? ` data-pt="${o.pt}"` : '') + (o.fmt ? ` data-fmt="${o.fmt}"` : '') +
    (o.sync ? ` data-sync="${o.sync}"` : '') + (o.ph ? ` placeholder="${o.ph}"` : '') +
    (o.ml ? ` maxlength="${o.ml}"` : '') + (o.v != null ? ` value="${F.esc(o.v)}"` : '') + (o.a ? ' ' + o.a : '');

  F.esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Inputs. o = { c: classes, pt: patient field, sync: mirror key, ph, ml, v, a: raw attrs, t: type }
  F.in = (o = {}) => `<input class="fld ${o.c || ''}" type="${o.t || 'text'}"${attrs(o)}>`;
  F.cell = (o = {}) => `<input class="cell ${o.c || ''}" type="${o.t || 'text'}"${attrs(o)}>`;
  F.date = (o = {}) => F.in({ ...o, t: 'date' });
  F.time = (o = {}) => F.in({ ...o, t: 'time' });
  F.dcell = (o = {}) => F.cell({ ...o, t: 'date', c: 'dt ' + (o.c || '') });
  F.tcell = (o = {}) => F.cell({ ...o, t: 'time', c: 'tm ' + (o.c || '') });
  F.ncell = (o = {}) => F.cell({ ...o, t: 'number', c: 'num ' + (o.c || '') });
  F.ta = (rows = 3, o = {}) => `<textarea class="fld ta ${o.c || ''}" rows="${rows}"${attrs(o)}></textarea>`;
  F.sel = (opts, o = {}) =>
    `<select class="${o.cell ? 'cell' : 'fld'} ${o.c || ''}"${attrs(o)}><option value=""></option>${opts.map(x => {
      const [v, t] = Array.isArray(x) ? x : [x, x];
      return `<option value="${F.esc(v)}">${F.esc(t)}</option>`;
    }).join('')}</select>`;
  // tick / dash mark used in narrow chart columns
  F.mark = (o = {}) => F.sel([['√', '√'], ['-', '-']], { ...o, cell: true, c: 'mk ' + (o.c || '') });

  // Checkbox with a label. o.pt + o.v let the demographic lookup tick it (e.g. gender)
  F.cb = (label, o = {}) =>
    `<label class="cb ${o.c || ''}"><input type="checkbox"${o.pt ? ` data-pt="${o.pt}" data-v="${o.v}"` : ''}${o.sync ? ` data-sync="${o.sync}"` : ''}><span class="bx-i"></span>${label ? `<span class="cb-t">${label}</span>` : ''}</label>`;

  // "Circle one" choices: Yes / No, Right / Left ... (click again to un-circle)
  F.pick = (opts, o = {}) => {
    const name = 'pk' + (++rid);
    return `<span class="pick ${o.c || ''}">${opts.map((x, i) => {
      const [v, t] = Array.isArray(x) ? x : [x, x];
      return (i ? '<span class="pk-sep">/</span>' : '') +
        `<label><input type="radio" name="${name}" value="${F.esc(v)}"${o.pt ? ` data-pt="${o.pt}" data-v="${v}"` : ''}><span>${t}</span></label>`;
    }).join('')}</span>`;
  };

  // Row of single-character boxes (IC numbers, dates)
  F.boxes = (n, o = {}) =>
    `<span class="boxes ${o.c || ''}"${o.pt ? ` data-pt="${o.pt}"` : ''}>${Array.from({ length: n }, (_, i) =>
      `<input class="bx" maxlength="1" type="text"${o.ph ? ` placeholder="${o.ph[i] || ''}"` : ''}${o.inputmode ? ` inputmode="${o.inputmode}"` : ''}>`).join('')}</span>`;

  // label + underline field on one line
  F.line = (label, o = {}) => `<div class="ln-row ${o.row || ''}"><span class="ln-l">${label}</span>${o.html || F.in({ c: 'grow ' + (o.c || ''), pt: o.pt, sync: o.sync, ph: o.ph })}</div>`;

  // Dynamic tables: F.dyn(id, rowFn, n) -> <tbody>; F.add(id) -> button; F.rx -> remove button
  F._dyn = {};
  F.rx = '<button type="button" class="rowx no-print" title="Remove this row" aria-label="Remove row">×</button>';
  F.dyn = (id, rowFn, n) => {
    F._dyn[id] = rowFn;
    return `<tbody data-dyn="${id}">${Array.from({ length: n }, (_, i) => rowFn(i)).join('')}</tbody>`;
  };
  F.add = (id, label = 'Add row') => `<button type="button" class="addrow no-print" data-add="${id}">+ ${label}</button>`;
  F.addMini = id => `<button type="button" class="mini-add no-print" data-add="${id}" title="Add a row to this section">+</button>`;

  // Markable body diagram: click to place numbered / plain markers
  F.bodyMap = (img, o = {}) =>
    `<div class="markable ${o.c || ''}" data-mark="${o.mode || 'dot'}" data-max="${o.max || 99}"${o.sync ? ` data-sync-mark="${o.sync}"` : ''}><img src="${img}" alt="${o.alt || 'Body diagram'}"></div>`;

  // Page wrapper. orient: 'p' | 'l'. key lets a page be switched off (see .pgopt)
  F.page = (inner, o = {}) => `<section class="sheet ${o.o === 'l' ? 'l' : 'p'} ${o.c || ''}"${o.key ? ` data-page-key="${o.key}"` : ''}>${inner}</section>`;

  F.pageOpt = (key, label, checked = true) =>
    `<label class="pgopt no-print"><input type="checkbox" class="pgopt-i" data-page="${key}"${checked ? ' checked' : ''}> ${label}</label>`;

  F.hint = text => `<div class="hint no-print"><i data-lucide="info"></i><span>${text}</span></div>`;

  /* ===================================================================
     4. APP STATE, ROUTING, EDITOR
     =================================================================== */

  const state = { form: null };
  const VIEWS = ['viewHome', 'viewFolder', 'viewPatients', 'viewEditor', 'viewPreview'];

  function showView(id) {
    VIEWS.forEach(v => $(v).classList.toggle('hidden', v !== id));
    window.scrollTo(0, 0);
  }

  function renderHome() {
    $('folderGrid').innerHTML = NFHPD.folders.map(f => {
      const n = formsIn(f.id).length;
      return `<a class="folder-card" href="#/folder/${f.id}">
        <span class="folder-ico"><i data-lucide="folder-open"></i></span>
        <span class="folder-name">${f.name}</span>
        <span class="folder-count">${n} form${n === 1 ? '' : 's'}</span>
        <span class="folder-go">Open folder <i data-lucide="arrow-right"></i></span>
      </a>`;
    }).join('');
    $('statForms').innerText = NFHPD.forms.length;
    showView('viewHome');
    refreshIcons();
  }

  function renderFolder(id) {
    const folder = folderById(id), list = formsIn(id);
    $('folderCrumb').textContent = folder.name;
    $('folderTitle').textContent = folder.name;
    $('folderCount').textContent = `${list.length} forms in this folder`;
    if ($('folderNotice')) $('folderNotice').classList.toggle('hidden', id !== 'cempaka' && id !== 'akasia');
    $('formGrid').innerHTML = list.map(f => `
      <a class="form-card" href="#/form/${f.id}">
        <span class="form-ico"><i data-lucide="${f.icon || 'file-text'}"></i></span>
        <span class="form-num">${f.order}</span>
        <span class="form-name">${f.name}</span>
        <span class="form-meta">${f.code ? f.code + ' • ' : ''}A4 ${f.orient === 'landscape' ? 'landscape' : 'portrait'}</span>
        <i class="form-arrow" data-lucide="chevron-right"></i>
      </a>`).join('');
    showView('viewFolder');
    refreshIcons();
  }

  function renderAllForms() {
    const list = NFHPD.folders.flatMap(fl => formsIn(fl.id));
    $('folderCrumb').textContent = 'All Forms';
    $('folderTitle').textContent = 'All Forms';
    $('folderCount').textContent = `${list.length} forms available`;
    if ($('folderNotice')) $('folderNotice').classList.add('hidden');
    $('formGrid').innerHTML = list.map((f, i) => `
      <a class="form-card" href="#/form/${f.id}">
        <span class="form-ico"><i data-lucide="${f.icon || 'file-text'}"></i></span>
        <span class="form-num">${i + 1}</span>
        <span class="form-name">${f.name}</span>
        <span class="form-meta">${folderById(f.folder).name} • ${f.code ? f.code + ' • ' : ''}A4 ${f.orient === 'landscape' ? 'landscape' : 'portrait'}</span>
        <i class="form-arrow" data-lucide="chevron-right"></i>
      </a>`).join('');
    showView('viewFolder');
    refreshIcons();
  }

  function openForm(id) {
    const def = formById(id);
    state.form = def;
    $('edFolder').textContent = folderById(def.folder).name;
    $('edTitle').textContent = def.name;
    $('edCode').textContent = def.code || '';
    renderEditorBody();
    showView('viewEditor');
    $('patientBar').classList.toggle('hidden', !$('formRoot').querySelector('[data-pt]'));
    applyPatientToForm(false);
    fitPaper();
    refreshIcons();
  }

  function renderEditorBody() {
    const def = state.form;
    F._dyn = {};
    $('formRoot').innerHTML = def.render();
    if (def.init) def.init($('formRoot'));
    renumber($('formRoot'));
  }

  function renderPatients() {
    const q = ($('patientSearchInput') ? $('patientSearchInput').value : '').trim().toLowerCase();
    const esc = NFHPD.F.esc;
    const list = patientDatabase.map(patientFields).filter(f =>
      !q || [f.name, f.ic, f.mrn, f.ward, f.bed, f.diag].some(v => (v || '').toLowerCase().includes(q))
    );
    $('patientListCount').textContent = `${list.length} of ${patientDatabase.length} patient records`;
    $('patientTableBody').innerHTML = list.length
      ? list.map((f, i) => `<tr>
          <td class="c">${i + 1}</td>
          <td><b>${esc(f.name) || '—'}</b></td>
          <td class="mono">${esc(f.ic) || '—'}</td>
          <td class="mono">${esc(f.mrn) || '—'}</td>
          <td>${esc(f.ward) || '—'}${f.bed ? ' / ' + esc(f.bed) : ''}</td>
          <td>${esc(f.age) ? esc(f.age) + ' thn' : '—'}${f.sex ? ' • ' + esc(f.sex) : ''}</td>
          <td>${esc(f.diag) || '—'}</td>
        </tr>`).join('')
      : `<tr><td colspan="7" class="pt-empty">${patientDatabase.length ? 'No matching patient records found.' : 'No patient records loaded yet. Click Sync sheet to load.'}</td></tr>`;
    showView('viewPatients');
    refreshIcons();
  }

  function route() {
    const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
    if (a === 'folder' && folderById(b)) renderFolder(b);
    else if (a === 'all') renderAllForms();
    else if (a === 'patients') renderPatients();
    else if (a === 'form' && formById(b)) openForm(b);
    else { state.form = null; renderHome(); }
  }

  /* ---------- Patient fields -> form ---------- */

  const SEX_TEXT = { mf: { M: 'M', F: 'F' }, en: { M: 'Male', F: 'Female' }, ms: { M: 'Lelaki', F: 'Perempuan' } };

  function setField(el, f, clear) {
    const key = el.dataset.pt;
    const val = f[key] || '';
    if (!val && !clear) return;

    if (el.classList.contains('boxes')) {                    // segmented boxes (IC)
      const chars = String(val).replace(/[^0-9A-Za-z]/g, '').split('');
      el.querySelectorAll('.bx').forEach((b, i) => b.value = chars[i] || '');
    } else if (el.type === 'checkbox' || el.type === 'radio') {   // gender ticks
      if (key === 'sex') { if (val || clear) el.checked = val === el.dataset.v; }
    } else if (el.tagName === 'SELECT') {
      el.value = key === 'sex' ? val : val;
      if (el.value !== val) el.value = '';
    } else if (key === 'sex') {
      el.value = val ? (SEX_TEXT[el.dataset.fmt || 'mf'] || SEX_TEXT.mf)[val] : '';
    } else {
      el.value = val;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function applyPatientToForm(announce) {
    if (!state.form) return;
    const query = $('nricInput').value.trim();
    const patient = searchPatientByNric(query);
    updatePatientStatusBar(patient, query);
    const f = patientFields(patient);
    const useAll = !!patient;
    const always = ['ic', 'age', 'sex'];
    $('formRoot').querySelectorAll('[data-pt]').forEach(el => {
      if (useAll || always.includes(el.dataset.pt)) setField(el, f, false);
    });
    if (announce) {
      if (query && patient) showNotification('Patient Found', `Populated data for ${patient['NAMA PESAKIT'] || 'patient'}`);
      else if (query) showNotification('NRIC Not Found', `No matching record in the Google Sheet for ${query}. You can fill the fields manually.`, false);
    }
  }

  async function executeSearch() {
    const query = $('nricInput').value.trim();
    if (!query) { showNotification('Enter NRIC', 'Type the 12-digit NRIC first.', false); return; }
    // Not found locally: pull the newest Google Form responses and try again
    if (!searchPatientByNric(query)) await fetchFromGoogleSheet(false);
    applyPatientToForm(true);
  }

  function clearPatientFields() {
    const empty = {};
    $('formRoot').querySelectorAll('[data-pt]').forEach(el => setField(el, empty, true));
  }

  /* ---------- Dynamic table rows ---------- */

  function renumber(root) {
    root.querySelectorAll('tbody[data-dyn]').forEach(tb =>
      tb.querySelectorAll('.rn .rnv').forEach((c, i) => c.textContent = i + 1));
  }

  function addRow(id) {
    const tb = $('formRoot').querySelector(`tbody[data-dyn="${id}"]`);
    if (!tb || !F._dyn[id]) return;
    tb.insertAdjacentHTML('beforeend', F._dyn[id](tb.rows.length));
    renumber($('formRoot'));
    const last = tb.lastElementChild.querySelector('input,select');
    if (last) last.focus();
  }

  /* ---------- Delegated editor behaviour ---------- */

  function bindEditorEvents() {
    const root = $('formRoot');

    root.addEventListener('click', e => {
      const add = e.target.closest('[data-add]');
      if (add) { addRow(add.dataset.add); return; }
      const rx = e.target.closest('.rowx');
      if (rx) {
        const tb = rx.closest('tbody');
        if (tb.rows.length > 1) { rx.closest('tr').remove(); renumber(root); }
        else showNotification('Cannot remove', 'A table needs at least one row.', false);
        return;
      }
      const mk = e.target.closest('.mk-dot');
      if (mk) { const box = mk.closest('.markable'); mk.remove(); syncMarks(box); return; }
      const mapEl = e.target.closest('.markable');
      if (mapEl) placeMark(mapEl, e);
    });

    // "circle one" radios can be un-circled by clicking again
    root.addEventListener('pointerdown', e => {
      const lab = e.target.closest('.pick label');
      if (!lab) return;
      const i = lab.querySelector('input');
      i.dataset.was = i.checked ? '1' : '';
    });
    root.addEventListener('click', e => {
      const i = e.target;
      if (i.matches && i.matches('.pick input') && i.dataset.was === '1') { i.checked = false; i.dataset.was = ''; }
    });

    // mirror fields that appear on more than one page (data-sync)
    root.addEventListener('input', e => syncFields(e.target));
    root.addEventListener('change', e => syncFields(e.target));

    // single-character boxes
    root.addEventListener('input', e => {
      const b = e.target;
      if (!b.classList || !b.classList.contains('bx')) return;
      if (b.value.length > 1) b.value = b.value.slice(-1);
      if (b.value && b.nextElementSibling) b.nextElementSibling.focus();
    });
    root.addEventListener('keydown', e => {
      const b = e.target;
      if (!b.classList || !b.classList.contains('bx')) return;
      if (e.key === 'Backspace' && !b.value && b.previousElementSibling) b.previousElementSibling.focus();
      if (e.key === 'ArrowLeft' && b.previousElementSibling) b.previousElementSibling.focus();
      if (e.key === 'ArrowRight' && b.nextElementSibling) b.nextElementSibling.focus();
    });
    root.addEventListener('paste', e => {
      const b = e.target;
      if (!b.classList || !b.classList.contains('bx')) return;
      e.preventDefault();
      const chars = (e.clipboardData.getData('text') || '').replace(/[^0-9A-Za-z]/g, '').split('');
      let cur = b;
      chars.forEach(ch => { if (cur) { cur.value = ch; cur = cur.nextElementSibling; } });
    });
  }

  function syncFields(el) {
    const key = el.dataset && el.dataset.sync;
    if (!key) return;
    document.querySelectorAll(`#formRoot [data-sync="${key}"]`).forEach(o => {
      if (o === el) return;
      if (el.type === 'checkbox') o.checked = el.checked; else o.value = el.value;
    });
  }

  /* body-diagram markers */
  function placeMark(box, e) {
    const r = box.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
    const numbered = box.dataset.mark === 'num', max = +box.dataset.max || 99;
    let n = '';
    if (numbered) {
      const used = [...(box.closest('.sheet') || box).querySelectorAll('.mk-dot.num')].map(m => +m.textContent);
      n = 1; while (used.includes(n)) n++;
      if (n > max) { showNotification('Limit reached', `Only ${max} body parts can be marked. Click a marker to remove it.`, false); return; }
    }
    box.insertAdjacentHTML('beforeend', `<i class="mk-dot ${numbered ? 'num' : ''}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%">${n}</i>`);
    syncMarks(box);
  }
  function syncMarks(box) {
    const key = box.dataset.syncMark;
    if (!key) return;
    const html = [...box.querySelectorAll('.mk-dot')].map(m => m.outerHTML).join('');
    document.querySelectorAll(`#formRoot .markable[data-sync-mark="${key}"]`).forEach(o => {
      if (o === box) return;
      o.querySelectorAll('.mk-dot').forEach(m => m.remove());
      o.insertAdjacentHTML('beforeend', html);
    });
  }

  /* ---------- fit paper to the screen (tablet / laptop) ---------- */
  function fitPaper() {
    ['formRoot', 'previewRoot'].forEach(id => {
      const root = $(id), wrap = root.parentElement;
      root.style.zoom = '';
      const first = root.querySelector('.sheet');
      if (!first || wrap.offsetParent === null) return;
      const need = first.offsetWidth, have = wrap.clientWidth - 8;
      if (need > have && have > 300) root.style.zoom = (have / need).toFixed(3);
    });
  }

  /* ===================================================================
     PREVIEW + PRINT
     The preview is a copy of the editor where every control is turned into
     plain text, so it always matches the layout the user filled in.
     =================================================================== */

  const fmtDate = v => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : (v || ''); };
  const fmtDateTime = v => { const [d, t] = String(v || '').split('T'); return d ? (fmtDate(d) + (t ? ' ' + t : '')) : ''; };

  function toStatic(o, clone) {
    const pickLabel = o.closest('.pick label');
    if (pickLabel) {                                    // circled choice
      if (o.checked) clone.parentElement.classList.add('sel');
      return document.createTextNode('');
    }
    if (o.closest('.cb')) {                             // labelled checkbox: tick the drawn box
      if (o.checked && clone.nextElementSibling) clone.nextElementSibling.classList.add('on');
      return document.createTextNode('');
    }
    if (o.type === 'checkbox' || o.type === 'radio') {
      const s = document.createElement('span');
      s.className = 'pvbox' + (o.checked ? ' on' : '') + (o.type === 'radio' ? ' r' : '');
      return s;
    }
    const s = document.createElement('span');
    s.className = (o.className || '') + ' pv';
    if (o.tagName === 'SELECT') {
      s.textContent = o.value ? o.options[o.selectedIndex].text : '';
    } else if (o.tagName === 'TEXTAREA') {
      s.textContent = o.value;
      s.style.minHeight = (parseInt(o.rows, 10) || 2) * 1.35 + 'em';
    } else if (o.type === 'date') s.textContent = fmtDate(o.value);
    else if (o.type === 'datetime-local') s.textContent = fmtDateTime(o.value);
    else s.textContent = o.value;
    return s;
  }

  function buildPreview(srcRoot) {
    const clone = srcRoot.cloneNode(true);
    clone.removeAttribute('id'); clone.style.zoom = '';
    const A = [...srcRoot.querySelectorAll('input,select,textarea')];
    const B = [...clone.querySelectorAll('input,select,textarea')];
    A.forEach((o, i) => {
      if (o.classList.contains('pgopt-i')) return;
      const c = B[i];
      const rep = toStatic(o, c);
      c.replaceWith(rep);
    });
    // pages the user switched off (e.g. language page of a bilingual form)
    srcRoot.querySelectorAll('.pgopt-i').forEach(p => {
      if (!p.checked) clone.querySelectorAll(`[data-page-key="${p.dataset.page}"]`).forEach(s => s.remove());
    });
    clone.querySelectorAll('.no-print, .rowx, .addrow, .mini-add, .hint, .pgopt').forEach(e => e.remove());
    return clone;
  }

  function showPreview() {
    if (!state.form) return;
    const pv = $('previewRoot');
    pv.innerHTML = '';
    pv.appendChild(buildPreview($('formRoot')));
    $('pvTitle').textContent = state.form.name;
    $('pvOrient').textContent = `A4 ${state.form.orient === 'landscape' ? 'landscape' : 'portrait'}`;
    showView('viewPreview');
    fitPaper();
    refreshIcons();
  }

  function preparePrint() {
    if (!state.form) return;
    const host = $('printHost');
    host.innerHTML = '';
    host.appendChild(buildPreview($('formRoot')));
    let rule = $('pageRule');
    if (!rule) { rule = document.createElement('style'); rule.id = 'pageRule'; document.head.appendChild(rule); }
    rule.textContent = `@page { size: A4 ${state.form.orient === 'landscape' ? 'landscape' : 'portrait'}; margin: 8mm 10mm; }`;
  }

  function doPrint(pdfHint) {
    preparePrint();
    if (pdfHint) showNotification('Save as PDF', 'In the print dialog, set the destination to "Save as PDF", then click Save.');
    setTimeout(() => window.print(), pdfHint ? 600 : 0);
  }

  /* ===================================================================
     START
     =================================================================== */

  NFHPD.start = function () {
    // v1.2 cached patient records in localStorage. Remove that old cache.
    try { localStorage.removeItem('nursing_hpd_patients'); } catch (e) { /* ignore */ }

    bindEditorEvents();
    updateRecordCount();
    setConnection(true, 'Demographic Data');
    updatePatientStatusBar(null, '');
    fetchFromGoogleSheet(false);
    // Auto-sync demographic records every 60s and when returning to the tab
    setInterval(() => fetchFromGoogleSheet(false), 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) fetchFromGoogleSheet(false); });

    if ($('btnSyncPatients')) $('btnSyncPatients').addEventListener('click', () => fetchFromGoogleSheet(true));
    if ($('patientSearchInput')) $('patientSearchInput').addEventListener('input', renderPatients);
    $('btnSearchPatient').addEventListener('click', executeSearch);
    $('btnBackFolder').addEventListener('click', () => { location.hash = '#/folder/' + state.form.folder; });
    $('btnPreview').addEventListener('click', showPreview);
    $('btnBackEdit').addEventListener('click', () => { showView('viewEditor'); fitPaper(); });
    $('btnPrint').addEventListener('click', () => doPrint(false));
    $('btnSavePdf').addEventListener('click', () => doPrint(true));
    $('btnReset').addEventListener('click', () => {
      if (!confirm('Clear everything typed in this form?')) return;
      renderEditorBody();
      applyPatientToForm(false);
      refreshIcons();
    });

    $('nricInput').addEventListener('keypress', e => { if (e.key === 'Enter') { e.preventDefault(); executeSearch(); } });
    $('nricInput').addEventListener('input', e => {
      e.target.value = sanitizeIC(e.target.value).slice(0, 12);
      $('btnClearNric').classList.toggle('hidden', !e.target.value);
      if (e.target.value.length === 12) applyPatientToForm(false);
    });
    $('btnClearNric').addEventListener('click', () => {
      $('nricInput').value = '';
      $('btnClearNric').classList.add('hidden');
      clearPatientFields();
      updatePatientStatusBar(null, '');
      $('nricInput').focus();
    });

    // Ctrl+P / browser menu print also gets a clean copy of the form
    window.addEventListener('beforeprint', () => { if (state.form) preparePrint(); });
    window.addEventListener('resize', fitPaper);
    window.addEventListener('hashchange', route);

    route();
    refreshIcons();
  };

  // exposed for automated testing
  NFHPD._test = { buildPreview, showPreview, preparePrint, patientFields, parseCSV, setDatabase: db => { patientDatabase = db; } };
})();
