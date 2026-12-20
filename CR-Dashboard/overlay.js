(() => {
  if (window.__crDashV2) return;
  window.__crDashV2 = true;

  const FOX_LOGO = "data:image/jpeg;base64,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";
  const ALARM_INTERVAL_MS = 6000;
  const CONFIRMED_REMINDER_MS = 45000;
  const SNOOZE_MS = 15000;

  let audioCtx = null, snoozeUntil = 0, lastAlarmAt = 0;
  let newFirstSeenAt = null, confFirstSeenAt = null;
  let selectedTone = localStorage.getItem('cr_dash_tone') || 'urgent';
  let selectedVolume = Math.min(1, Math.max(0.5, parseFloat(localStorage.getItem('cr_dash_vol') || '0.85') || 0.85));
  let activeTab = 'all';
  let wasAlerting = false, wasOffline = false, previewTimer = null, failCount = 0;
  let userViewingNative = false;

  const CHECK_SVG = '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>';
  const PLAY_SVG  = '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
  const CLOCK_SVG = '<svg class="ico ico-sm" style="width:12px;height:12px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

  function ensureAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch { return null; }
  }

  function playToneOnce(kind = selectedTone) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const patterns = {
      urgent: [[880, 0, 0.14], [1174, 0.16, 0.14], [880, 0.34, 0.14], [1174, 0.50, 0.18]],
      chime:  [[659, 0, 0.18], [880, 0.18, 0.25], [1046, 0.38, 0.35]],
      ping:   [[1046, 0, 0.11], [1046, 0.18, 0.11]],
      soft:   [[523, 0, 0.22], [659, 0.24, 0.30]]
    };
    (patterns[kind] || patterns.urgent).forEach(([freq, offset, dur]) => {
      try {
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = kind === 'urgent' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.05, 0.28 * selectedVolume), now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + offset); osc.stop(now + offset + dur + 0.02);
      } catch {}
    });
  }

  function playPreview(kind) {
    if (previewTimer) { clearInterval(previewTimer); previewTimer = null; }
    let c = 1;
    playToneOnce(kind);
    previewTimer = setInterval(() => {
      if (c >= 3) { clearInterval(previewTimer); previewTimer = null; return; }
      playToneOnce(kind); c++;
    }, 950);
  }

  function isInsideOurUI(el) {
    return !!(el && (el.closest('#crShell') || el.closest('#crOfflineOverlay') || el.closest('#crNativeBackBar') || el.closest('#crModalOverlay') || el.closest('#crDetailOverlay') || el.closest('#crToast')));
  }

  function normalizeAr(s) {
    return (s || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/\s+/g, ' ').trim();
  }

  // Strictly parses the real Next.js Kanban board columns via section[aria-label] + diacritic-free matching
  const COLUMN_SPECS = [
    { key: 'new',       match: ['طلبات جديدة'] },
    { key: 'waiting',   match: ['بانتظار العميل'] },
    { key: 'confirmed', match: ['مؤكدة', 'ابدا التحضير'] },
    { key: 'preparing', match: ['جار التحضير', 'جاري التحضير'] },
    { key: 'ready',     match: ['جاهزة', 'بانتظار الكابتن'] }
  ];

  function findColumnElement(matchList) {
    const sections = document.querySelectorAll('section[aria-label]');
    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      if (isInsideOurUI(sec)) continue;
      const lbl = normalizeAr(sec.getAttribute('aria-label'));
      if (lbl && matchList.some(k => lbl.includes(k))) {
        return { leaf: sec.querySelector('header h2') || sec, box: sec };
      }
    }
    const candidates = document.querySelectorAll('h1, h2, h3, h4');
    for (let i = 0; i < candidates.length; i++) {
      const h = candidates[i];
      if (isInsideOurUI(h)) continue;
      const t = normalizeAr(h.textContent);
      if (t && t.length <= 36 && matchList.some(k => t.includes(k))) {
        const box = h.closest('section') || h.parentElement?.parentElement || h.parentElement;
        if (box) return { leaf: h, box };
      }
    }
    return null;
  }

  function readExactCount(found) {
    if (!found) return 0;
    const bdi = found.box.querySelector('header bdi');
    if (bdi) {
      const v = (bdi.textContent || '').trim();
      if (/^\d{1,4}$/.test(v)) return parseInt(v, 10);
    }
    return found.box.querySelectorAll('article').length || found.box.querySelectorAll('a[href^="/orders/"]').length;
  }

  function getBtnLabel(b) {
    return ((b && (b.innerText || b.textContent)) || '').replace(/\s+/g, ' ').trim();
  }

  function findCardRoot(anchor, colBox) {
    // Walk up from the order link to find the true order card that holds action buttons
    // without climbing up to the whole column container (which holds multiple order links).
    let cur = anchor;
    let bestWithBtns = null;
    let lastSingleCard = anchor.closest('article, li') || anchor.parentElement || anchor;
    for (let depth = 0; depth < 8 && cur && cur !== colBox && cur !== document.body; depth++) {
      const linksHere = cur.querySelectorAll('a[href^="/orders/"]');
      const uniqueHrefs = new Set();
      for (let j = 0; j < linksHere.length; j++) {
        uniqueHrefs.add(linksHere[j].getAttribute('href') || '');
      }
      if (uniqueHrefs.size > 1) break;
      lastSingleCard = cur;
      const btns = cur.querySelectorAll('button, [role="button"]');
      if (btns.length > 0) {
        bestWithBtns = cur;
      }
      cur = cur.parentElement;
    }
    return bestWithBtns || lastSingleCard;
  }

  function parseClockMins(str) {
    const m = (str || '').match(/^(\d{1,3}):(\d{2})$/);
    return m ? parseInt(m[1], 10) : -1;
  }

  function extractColumnCards(found, colKey) {
    if (!found) return [];
    const cards = [];
    const seen = new Set();
    const links = found.box.querySelectorAll('a[href^="/orders/"]');
    for (let i = 0; i < links.length; i++) {
      const a = links[i];
      const href = a.getAttribute('href') || '';
      if (!href || seen.has(href)) continue;
      seen.add(href);
      const cardRoot = a.closest('article') || findCardRoot(a, found.box);
      const timerEl = cardRoot.querySelector('[role="timer"] bdi, [role="timer"]');
      const countdown = timerEl ? (timerEl.textContent || '').trim() : '';
      const idLine = (a.textContent || '').trim().replace(/^#/, '');
      const elapsedEl = cardRoot.querySelector('header span bdi, header span');
      const timeLine = elapsedEl && elapsedEl !== a ? (elapsedEl.textContent || '').trim() : '';
      const itemsList = Array.from(cardRoot.querySelectorAll('[data-slot="order-items-brief"] li'))
        .map(li => (li.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
      const metaPs = Array.from(cardRoot.querySelectorAll(':scope > p'))
        .map(p => (p.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);

      const summary = metaPs.find(p => p.includes('أصناف') || p.includes('حساب المكان')) || '';
      const posCode = metaPs.find(p => p.includes('رقم نظامك')) || '';
      const payment = metaPs.find(p => /كاش|نقد|محفظة|إنستاباي|فودافون|أونلاين|بطاقة/.test(p)) || '';
      const statusHint = metaPs.find(p => /بانتظار|لسه|ماتدفعش|أكّد|أكد/.test(p)) || '';

      const btns = Array.from(cardRoot.querySelectorAll('button, [role="button"]')).filter(b => {
        if (isInsideOurUI(b)) return false;
        const bt = getBtnLabel(b);
        return bt.length > 0 && bt.length < 32;
      });
      const inputs = Array.from(cardRoot.querySelectorAll('input:not([type="hidden"])')).filter(inp => !isInsideOurUI(inp));
      cards.push({
        colKey, href, id: idLine,
        summary, posCode, payment, statusHint,
        items: itemsList.slice(0, 6),
        time: timeLine, elapsedMins: parseClockMins(timeLine),
        countdown, countdownMins: parseClockMins(countdown),
        btns, inputs
      });
    }
    return cards;
  }

  function getActiveNativeModal() {
    const modals = document.querySelectorAll('[role="dialog"], [role="alertdialog"], [aria-modal="true"]');
    for (let i = modals.length - 1; i >= 0; i--) {
      const m = modals[i];
      if (isInsideOurUI(m)) continue;
      if (m.getAttribute('data-state') === 'closed') continue;
      const st = window.getComputedStyle(m);
      if (st.display !== 'none' && st.visibility !== 'hidden') return m;
    }
    return null;
  }

  function hasNativeModalOpen() {
    return !!getActiveNativeModal();
  }

  function setNativeFieldValue(el, value) {
    try {
      const proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
      if (setter) setter.call(el, value);
      else el.value = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    } catch {
      el.value = value;
    }
  }

  function clickNativeBtn(el) {
    if (!el || !el.isConnected) return;
    try {
      if (typeof el.focus === 'function') el.focus({ preventScroll: true });
      el.click();
    } catch {
      try { el.click(); } catch {}
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    let t = document.getElementById('crToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'crToast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function ensureDetailOverlay() {
    let ov = document.getElementById('crDetailOverlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'crDetailOverlay';
    ov.innerHTML = `<div class="cr-dtl" id="crDetailBox"></div>`;
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('open'); });
    document.body.appendChild(ov);
    return ov;
  }

  function txt(el) {
    return (el?.textContent || '').replace(/\s+/g, ' ').trim();
  }

  async function openOrderDetailsModal(href, orderIdLabel) {
    const ov = ensureDetailOverlay();
    const box = document.getElementById('crDetailBox');
    ov.classList.add('open');
    [ov, document.getElementById('crShell'), document.getElementById('crDetailOverlay')].forEach(el => {
      if (!el) return;
      if (el.hasAttribute('aria-hidden')) el.removeAttribute('aria-hidden');
      if (el.hasAttribute('inert')) el.removeAttribute('inert');
      if (el.hasAttribute('data-aria-hidden')) el.removeAttribute('data-aria-hidden');
    });
    box.innerHTML = `
      <div class="cr-mdl-head">
        <h3 class="cr-mdl-title" dir="ltr">${orderIdLabel ? '#' + orderIdLabel : 'تفاصيل الطلب'}</h3>
        <button class="cr-mdl-close" id="crDtlClose" aria-label="إغلاق">×</button>
      </div>
      <div class="cr-mdl-body"><p class="cr-mdl-text">جاري تحميل تفاصيل الطلب...</p></div>`;
    box.querySelector('#crDtlClose').addEventListener('click', () => ov.classList.remove('open'));

    try {
      const html = await (await fetch(href, { credentials: 'include' })).text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const main = doc.querySelector('main') || doc.body;
      const headerTitle = txt(main.querySelector('h1')) || (orderIdLabel ? '#' + orderIdLabel : 'تفاصيل الطلب');
      const statusPill = txt(main.querySelector('h1 + p span span, h1 + p'));

      const sectionsHtml = [];

      // Helper: find section box by h2 title
      const findSecBox = (name) => {
        const h2 = Array.from(main.querySelectorAll('h2, h3')).find(h => txt(h).includes(name));
        if (!h2) return null;
        return h2.parentElement?.nextElementSibling || h2.closest('section, div[class*="rounded"]');
      };

      // 1) الأصناف
      const itemsBox = findSecBox('الأصناف');
      if (itemsBox) {
        const rows = [];
        itemsBox.querySelectorAll(':scope > div').forEach(row => {
          const left = txt(row.querySelector('p'));
          const bdis = Array.from(row.querySelectorAll(':scope > bdi'));
          const price = bdis.length ? txt(bdis[bdis.length - 1]) : '';
          if (left) rows.push(`<div class="cr-dtl-kv"><span class="cr-dtl-v">${left}</span>${price ? `<span class="cr-dtl-k" dir="ltr">${price}</span>` : ''}</div>`);
        });
        if (rows.length) {
          sectionsHtml.push(`<div class="cr-dtl-sec"><h4>الأصناف</h4>${rows.join('')}</div>`);
        }
      }

      // 2) حساب المكان
      const billBox = findSecBox('حساب المكان');
      if (billBox) {
        const parts = [];
        Array.from(billBox.children).forEach(ch => {
          if (ch.getAttribute('role') === 'separator') return;
          if (ch.getAttribute('role') === 'status') {
            parts.push(`<div class="cr-dtl-status">${txt(ch)}</div>`);
            return;
          }
          if (ch.tagName === 'P') {
            const pt = txt(ch);
            if (pt) parts.push(`<p class="cr-mdl-helper">${pt}</p>`);
            return;
          }
          const kids = Array.from(ch.children);
          if (kids.length >= 2) {
            parts.push(`<div class="cr-dtl-kv"><span class="cr-dtl-k">${txt(kids[0])}</span><span class="cr-dtl-v" dir="ltr">${txt(kids[1])}</span></div>`);
          }
        });
        if (parts.length) {
          sectionsHtml.push(`<div class="cr-dtl-sec"><h4>حساب المكان</h4>${parts.join('')}</div>`);
        }
      }

      // 3) الكابتن (if assigned)
      const capBox = findSecBox('الكابتن');
      if (capBox) {
        const name = txt(capBox.querySelector('p'));
        const phoneA = capBox.querySelector('a[href^="tel:"]');
        const mapA = capBox.querySelector('a[href*="maps"]');
        const rest = Array.from(capBox.querySelectorAll('p')).slice(1, 5).map(p => txt(p)).filter(Boolean);
        sectionsHtml.push(`
          <div class="cr-dtl-sec">
            <h4>الكابتن</h4>
            ${name ? `<div class="cr-dtl-v">${name}</div>` : ''}
            ${phoneA ? `<a class="cr-dtl-link" href="${phoneA.getAttribute('href')}" dir="ltr">${txt(phoneA)}</a>` : ''}
            ${rest.map(r => `<div class="cr-dtl-row">${r}</div>`).join('')}
            ${mapA ? `<a class="cr-dtl-link" href="${mapA.getAttribute('href')}" target="_blank" rel="noopener">${txt(mapA) || 'موقع الكابتن على الخريطة'}</a>` : ''}
          </div>`);
      }

      // 4) العميل
      const custBox = findSecBox('العميل');
      if (custBox) {
        const name = txt(custBox.querySelector('p'));
        const phoneA = custBox.querySelector('a[href^="tel:"]');
        const mapA = custBox.querySelector('a[href*="maps"]');
        const dlRows = [];
        custBox.querySelectorAll('dl dt').forEach(dt => {
          const dd = dt.nextElementSibling;
          if (dd) dlRows.push(`<div class="cr-dtl-kv"><span class="cr-dtl-k">${txt(dt)}</span><span class="cr-dtl-v">${txt(dd)}</span></div>`);
        });
        sectionsHtml.push(`
          <div class="cr-dtl-sec">
            <h4>العميل</h4>
            ${name ? `<div class="cr-dtl-v">${name}</div>` : ''}
            ${phoneA ? `<a class="cr-dtl-link" href="${phoneA.getAttribute('href')}" dir="ltr">${txt(phoneA)}</a>` : ''}
            ${dlRows.join('')}
            ${mapA ? `<a class="cr-dtl-link" href="${mapA.getAttribute('href')}" target="_blank" rel="noopener">${txt(mapA) || 'افتح الموقع على الخريطة'}</a>` : ''}
          </div>`);
      }

      box.innerHTML = `
        <div class="cr-mdl-head">
          <div>
            <h3 class="cr-mdl-title">${headerTitle}</h3>
            ${statusPill ? `<p class="cr-mdl-sub">${statusPill}</p>` : ''}
          </div>
          <button class="cr-mdl-close" id="crDtlClose" aria-label="إغلاق">×</button>
        </div>
        <div class="cr-mdl-body">
          ${sectionsHtml.length ? `<div class="cr-dtl-grid">${sectionsHtml.join('')}</div>` : `<p class="cr-mdl-text">تعذر استخراج تفاصيل الطلب تلقائياً.</p>`}
        </div>
        <div class="cr-mdl-foot">
          <button type="button" class="cr-mdl-btn ghost" id="crDtlDone">إغلاق</button>
        </div>`;
      box.querySelector('#crDtlClose').addEventListener('click', () => ov.classList.remove('open'));
      box.querySelector('#crDtlDone').addEventListener('click', () => ov.classList.remove('open'));
    } catch {
      box.querySelector('.cr-mdl-body').innerHTML = `<p class="cr-mdl-text">حدث خطأ أثناء تحميل التفاصيل. تأكد من الاتصال بالإنترنت.</p>`;
    }
  }

  let lastModalSig = '';
  let modalBtnMap = new Map();
  let modalFieldMap = new Map();

  function ensureModalOverlay() {
    let ov = document.getElementById('crModalOverlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'crModalOverlay';
    ov.innerHTML = `<div class="cr-mdl" id="crModalBox"></div>`;
    // CRITICAL: Shield our mirrored modal from Radix UI DismissableLayer & FocusScope on document!
    // Otherwise clicking any button inside #crModalOverlay makes Radix think you clicked "outside" and kills the dialog before click() fires.
    ['pointerdown', 'mousedown', 'touchstart', 'focusin', 'focusout'].forEach(evt => {
      ov.addEventListener(evt, (e) => { e.stopPropagation(); });
    });
    // Clicking the dark backdrop closes the native dialog cleanly via its close button
    ov.addEventListener('click', (e) => {
      if (e.target === ov) {
        const realClose = modalBtnMap.get('close');
        if (realClose) clickNativeBtn(realClose);
      }
    });
    document.body.appendChild(ov);
    return ov;
  }

  function syncModalMirror(onBoard) {
    const modal = onBoard ? getActiveNativeModal() : null;
    const ov = ensureModalOverlay();
    if (!modal) {
      if (ov.classList.contains('open')) {
        ov.classList.remove('open');
        lastModalSig = '';
        modalBtnMap.clear();
        modalFieldMap.clear();
      }
      return;
    }

    ov.classList.add('open');
    const activeField = document.activeElement && document.activeElement.closest && document.activeElement.closest('#crModalOverlay') && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'SELECT');
    if (activeField) return;

    const title = txt(modal.querySelector('h1, h2, h3')) || 'تأكيد الإجراء';
    const descId = modal.getAttribute('aria-describedby');
    const subtitle = descId ? txt(modal.querySelector('#' + CSS.escape(descId))) : '';
    const closeBtn = modal.querySelector('button[aria-label="إغلاق"], button[aria-label*="close" i]');
    const chipBtns = Array.from(modal.querySelectorAll('button[aria-pressed]'));
    const statusTexts = Array.from(modal.querySelectorAll('[role="status"]')).map(el => txt(el)).filter(Boolean);
    const fields = Array.from(modal.querySelectorAll('input:not([type="hidden"]), textarea, select')).filter(el => !el.closest('[role="status"]'));
    const allBtns = Array.from(modal.querySelectorAll('button')).filter(b => b !== closeBtn && !b.hasAttribute('aria-pressed'));
    const footerBtns = allBtns.filter(b => getBtnLabel(b).length > 0);

    // Pair every field with its exact label & aria-describedby helper text
    const helperIds = new Set();
    if (descId) helperIds.add(descId);
    const fieldMeta = fields.map(f => {
      const fid = f.getAttribute('id') || '';
      const lblEl = fid ? modal.querySelector(`label[for="${CSS.escape(fid)}"]`) : null;
      const label = txt(lblEl) || f.getAttribute('aria-label') || f.getAttribute('placeholder') || '';
      const hd = f.getAttribute('aria-describedby');
      let helper = '';
      if (hd) {
        helperIds.add(hd);
        helper = txt(modal.querySelector('#' + CSS.escape(hd)));
      }
      const isMinutes = label.includes('مدة') || label.includes('وقت') || f.getAttribute('type') === 'number';
      const unit = isMinutes && txt(f.parentElement).includes('دقيقة') ? 'دقيقة' : '';
      return {
        tag: f.tagName,
        type: f.getAttribute('type') || 'text',
        placeholder: f.getAttribute('placeholder') || '',
        min: f.getAttribute('min') || '',
        max: f.getAttribute('max') || '',
        maxlength: f.getAttribute('maxlength') || '',
        value: f.value || '',
        label,
        helper,
        unit,
        options: f.tagName === 'SELECT' ? Array.from(f.options).map(o => ({ val: o.value, text: o.text, sel: o.selected })) : []
      };
    });

    // Info paragraphs NOT already used as modal subtitle, status banner, or field helper
    const infoPs = Array.from(modal.querySelectorAll('p')).filter(p => {
      if (p.closest('[role="status"]') || p.closest('button')) return false;
      const pid = p.getAttribute('id') || '';
      if (pid && helperIds.has(pid)) return false;
      return txt(p).length > 0;
    }).map(p => txt(p));

    const sig = JSON.stringify({
      title, subtitle,
      chips: chipBtns.map(b => [getBtnLabel(b), b.getAttribute('aria-pressed'), b.disabled]),
      infoPs,
      statusTexts,
      fields: fieldMeta.map(m => [m.label, m.value, m.tag]),
      footer: footerBtns.map(b => [getBtnLabel(b), b.disabled])
    });
    if (sig === lastModalSig) return;
    lastModalSig = sig;

    modalBtnMap = new Map();
    modalFieldMap = new Map();
    if (closeBtn) modalBtnMap.set('close', closeBtn);
    chipBtns.forEach((b, i) => modalBtnMap.set('chip_' + i, b));
    footerBtns.forEach((b, i) => modalBtnMap.set('foot_' + i, b));
    fields.forEach((f, i) => modalFieldMap.set('field_' + i, f));

    const box = document.getElementById('crModalBox');
    box.innerHTML = `
      <div class="cr-mdl-head">
        <div>
          <h3 class="cr-mdl-title">${title}</h3>
          ${subtitle ? `<p class="cr-mdl-sub">${subtitle}</p>` : ''}
        </div>
        ${closeBtn ? `<button class="cr-mdl-close" data-mdl-btn="close" aria-label="إغلاق">×</button>` : ''}
      </div>
      <div class="cr-mdl-body">
        ${chipBtns.length ? `
          <div class="cr-mdl-chips">
            ${chipBtns.map((b, i) => {
              const pressed = b.getAttribute('aria-pressed') === 'true';
              return `<button type="button" class="cr-mdl-chip${pressed ? ' active' : ''}" data-mdl-btn="chip_${i}"${b.disabled ? ' disabled' : ''}>${getBtnLabel(b)}</button>`;
            }).join('')}
          </div>` : ''}
        ${fieldMeta.map((m, i) => {
          const ph = m.placeholder.replace(/"/g, '&quot;');
          const val = m.value.replace(/"/g, '&quot;');
          const extraAttrs = `${m.min ? ` min="${m.min}"` : ''}${m.max ? ` max="${m.max}"` : ''}${m.maxlength ? ` maxlength="${m.maxlength}"` : ''}`;
          let control = '';
          if (m.tag === 'TEXTAREA') {
            control = `<textarea class="cr-mdl-textarea" placeholder="${ph}"${extraAttrs} data-mdl-field="field_${i}">${m.value}</textarea>`;
          } else if (m.tag === 'SELECT') {
            control = `<select class="cr-mdl-input" data-mdl-field="field_${i}">${m.options.map(o => `<option value="${o.val.replace(/"/g, '&quot;')}"${o.sel ? ' selected' : ''}>${o.text}</option>`).join('')}</select>`;
          } else {
            control = `<div class="cr-mdl-input-wrap"><input class="cr-mdl-input${m.unit ? ' has-unit' : ''}" type="${m.type}" placeholder="${ph}" value="${val}"${extraAttrs} data-mdl-field="field_${i}" />${m.unit ? `<span class="cr-mdl-unit">${m.unit}</span>` : ''}</div>`;
          }
          return `<div class="cr-mdl-field-group">${m.label ? `<label class="cr-mdl-label">${m.label}</label>` : ''}${control}${m.helper ? `<p class="cr-mdl-helper">${m.helper}</p>` : ''}</div>`;
        }).join('')}
        ${infoPs.map(t => `<p class="cr-mdl-text">${t}</p>`).join('')}
        ${statusTexts.map(t => `<div class="cr-mdl-status">${t}</div>`).join('')}
      </div>
      ${footerBtns.length ? `
      <div class="cr-mdl-foot">
        ${footerBtns.map((b, i) => {
          const lbl = getBtnLabel(b);
          const isCancel = lbl.includes('تراجع') || lbl.includes('إلغاء');
          const isDanger = lbl.includes('رفض') && !isCancel;
          const cls = isCancel ? 'ghost' : (isDanger ? 'danger' : '');
          return `<button type="button" class="cr-mdl-btn ${cls}" data-mdl-btn="foot_${i}"${b.disabled ? ' disabled' : ''}>${lbl}</button>`;
        }).join('')}
      </div>` : ''}
    `;

    box.querySelectorAll('[data-mdl-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const real = modalBtnMap.get(btn.dataset.mdlBtn);
        if (real) clickNativeBtn(real);
        setTimeout(() => { lastModalSig = ''; tick(); }, 60);
        setTimeout(() => { lastModalSig = ''; tick(); }, 220);
        setTimeout(() => { lastModalSig = ''; tick(); }, 550);
      });
    });

    box.querySelectorAll('[data-mdl-field]').forEach(el => {
      const evtName = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evtName, () => {
        const real = modalFieldMap.get(el.dataset.mdlField);
        if (real && real.isConnected) {
          if (real.tagName === 'SELECT') {
            real.value = el.value;
            real.dispatchEvent(new Event('change', { bubbles: true }));
          } else {
            setNativeFieldValue(real, el.value);
          }
          setTimeout(() => {
            box.querySelectorAll('[data-mdl-btn^="foot_"]').forEach(bEl => {
              const rb = modalBtnMap.get(bEl.dataset.mdlBtn);
              if (rb && rb.isConnected) bEl.disabled = !!rb.disabled;
            });
          }, 50);
        }
      });
    });
  }

  function readBoardSnapshot() {
    const res = {
      counts: { new: 0, waiting: 0, confirmed: 0, preparing: 0, ready: 0 },
      cards: { new: [], waiting: [], confirmed: [], preparing: [], ready: [] },
      lastUpdateText: '',
      sig: ''
    };
    try {
      for (const spec of COLUMN_SPECS) {
        const found = findColumnElement(spec.match);
        res.counts[spec.key] = readExactCount(found);
        if (res.cards[spec.key]) res.cards[spec.key] = extractColumnCards(found, spec.key);
      }
      const updEl = Array.from(document.querySelectorAll('p, span, div')).find(el => !isInsideOurUI(el) && el.children.length === 0 && (el.textContent || '').includes('آخر تحديث'));
      if (updEl) res.lastUpdateText = updEl.textContent.trim();
      res.sig = JSON.stringify({
        c: res.counts,
        t: activeTab,
        u: res.lastUpdateText,
        ids: [
          ...res.cards.new.map(x => 'n:' + x.id + ':' + x.elapsedMins + ':' + x.btns.length + ':' + x.btns.map(b => b.disabled ? 1 : 0).join('')),
          ...res.cards.waiting.map(x => 'w:' + x.id + ':' + x.statusHint),
          ...res.cards.confirmed.map(x => 'c:' + x.id + ':' + x.elapsedMins + ':' + x.btns.length + ':' + x.inputs.length + ':' + x.btns.map(b => b.disabled ? 1 : 0).join('')),
          ...res.cards.preparing.map(x => 'p:' + x.id + ':' + x.countdown + ':' + x.btns.length + ':' + x.btns.map(b => b.disabled ? 1 : 0).join('')),
          ...res.cards.ready.map(x => 'r:' + x.id + ':' + x.btns.length + ':' + x.btns.map(b => b.disabled ? 1 : 0).join('')),
          hasNativeModalOpen() ? 'm:1' : 'm:0'
        ]
      });
    } catch {}
    return res;
  }

  function isOrdersBoardRoute() {
    return location.pathname === '/orders' || location.pathname === '/orders/';
  }

  function buildShell() {
    if (document.getElementById('crShell')) return;
    const shell = document.createElement('div');
    shell.id = 'crShell';
    shell.innerHTML = `
      <aside class="cr-sb" id="crSb">
        <div class="cr-sb-brand">
          <img class="cr-fox" src="${FOX_LOGO}" alt="CR" />
          <div class="cr-sb-btext">
            <span class="cr-sb-btitle" dir="ltr">CR Dash board</span>
            <span class="cr-sb-bsub">لوحة استقبال الطلبات</span>
          </div>
        </div>
        <button class="cr-sb-btn" id="crSbToggle" title="فرد / طي القائمة">
          <svg class="ico" viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
          <span class="cr-sb-lbl">طي / فرد القائمة</span>
        </button>
        <button class="cr-sb-btn active" data-nav="/orders">
          <svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          <span class="cr-sb-lbl">الطلبات</span>
        </button>
        <button class="cr-sb-btn" data-nav="/direct-orders">
          <svg class="ico" viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></svg>
          <span class="cr-sb-lbl">الطلبات المباشرة</span>
        </button>
        <button class="cr-sb-btn" data-nav="/orders/scheduled">
          <svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          <span class="cr-sb-lbl">طلبات مجدولة</span>
        </button>
        <button class="cr-sb-btn" data-nav="/menu">
          <svg class="ico" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>
          <span class="cr-sb-lbl">المنيو</span>
        </button>
        <button class="cr-sb-btn" data-nav="/hours">
          <svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span class="cr-sb-lbl">مواعيد العمل</span>
        </button>
        <button class="cr-sb-btn" data-nav="/reports">
          <svg class="ico" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          <span class="cr-sb-lbl">التقارير</span>
        </button>
        <button class="cr-sb-btn" data-nav="/settlements">
          <svg class="ico" viewBox="0 0 24 24"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>
          <span class="cr-sb-lbl">التسويات</span>
        </button>
        <div class="cr-sb-spacer"></div>
        <button class="cr-sb-btn" id="crThemeBtn" title="تبديل المظهر">
          <svg class="ico" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
          <span class="cr-sb-lbl">تبديل المظهر</span>
        </button>
      </aside>

      <main class="cr-main">
        <header class="cr-top">
          <div class="cr-store-meta">
            <div class="cr-title-row">
              <span class="cr-title" dir="ltr">CR Dash board</span>
              <span class="cr-live" id="crLiveBadge"><span class="cr-dot"></span> متصل لايف</span>
              <span class="cr-ping" id="crPingBadge">-- ms</span>
            </div>
            <span class="cr-creator">creator Medo_kareem</span>
          </div>
          <div class="cr-actions">
            <div class="cr-pop-wrap">
              <button class="cr-ico-btn" id="crBellBtn" title="نغمة التنبيه">
                <svg class="ico" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                <span class="cr-bell-dot"></span>
              </button>
              <div class="cr-pop" id="crTonePop">
                <div class="cr-pop-head"><span>نغمة التنبيه</span><span style="font-size:10.5px;color:var(--cr-muted)">3 ثوانٍ</span></div>
                <button class="cr-tone" data-tone="urgent"><div class="cr-tone-meta"><span class="cr-tone-name">جرس طوارئ</span><span class="cr-tone-desc">قوي وسريع لوقت الزحمة</span></div><span class="cr-tone-chk">${PLAY_SVG}</span></button>
                <button class="cr-tone" data-tone="chime"><div class="cr-tone-meta"><span class="cr-tone-name">رنة واضحة</span><span class="cr-tone-desc">نغمة ثلاثية مريحة ومسموعة</span></div><span class="cr-tone-chk">${PLAY_SVG}</span></button>
                <button class="cr-tone" data-tone="ping"><div class="cr-tone-meta"><span class="cr-tone-name">بينج سريع</span><span class="cr-tone-desc">نقرات عالية تلفت الانتباه</span></div><span class="cr-tone-chk">${PLAY_SVG}</span></button>
                <button class="cr-tone" data-tone="soft"><div class="cr-tone-meta"><span class="cr-tone-name">نغمة هادئة</span><span class="cr-tone-desc">مناسبة للصالة الهادئة</span></div><span class="cr-tone-chk">${PLAY_SVG}</span></button>
                <div class="cr-vol-row">
                  <span>الصوت</span>
                  <input type="range" class="cr-vol-slider" id="crVolSlider" min="50" max="100" step="5" value="${Math.round(selectedVolume * 100)}" />
                  <span class="cr-vol-pct" id="crVolPct">${Math.round(selectedVolume * 100)}%</span>
                </div>
              </div>
            </div>
            <button class="cr-ico-btn" id="crRefreshBtn" title="تحديث البيانات">
              <svg class="ico" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
            </button>
          </div>
        </header>

        <div class="cr-banner" id="crBanner">
          <span id="crBannerText">يوجد طلب جديد بانتظار القبول</span>
          <button class="cr-snooze-btn" id="crSnoozeBtn">كتم مؤقت 15 ثانية</button>
        </div>

        <section class="cr-kpis">
          <div class="cr-kpi new" id="crKpiNewBox"><div><span class="cr-kpi-lbl">طلبات جديدة</span><span class="cr-kpi-val" id="crKpiNew">0</span></div><div class="cr-kpi-ico"><svg class="ico" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></div></div>
          <div class="cr-kpi conf" id="crKpiConfBox"><div><span class="cr-kpi-lbl">مؤكدة — ابدأ التحضير</span><span class="cr-kpi-val" id="crKpiConf">0</span></div><div class="cr-kpi-ico"><svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div></div>
          <div class="cr-kpi"><div><span class="cr-kpi-lbl">جارِ التحضير</span><span class="cr-kpi-val" id="crKpiPrep">0</span></div><div class="cr-kpi-ico"><svg class="ico" viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/></svg></div></div>
          <div class="cr-kpi"><div><span class="cr-kpi-lbl">جاهز للتسليم</span><span class="cr-kpi-val" id="crKpiReady">0</span></div><div class="cr-kpi-ico"><svg class="ico" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div></div>
        </section>

        <section class="cr-board">
          <div class="cr-zone">
            <div class="cr-zone-head">
              <div class="cr-zone-title"><svg class="ico ico-sm" style="color:var(--cr-warn)" viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></svg><span>تحتاج تصرف فوري</span></div>
              <span class="cr-zone-sub">جديدة + مؤكدة</span>
            </div>
            <div class="cr-list" id="crUrgentList"></div>
          </div>
          <div class="cr-zone">
            <div class="cr-zone-head">
              <div class="cr-zone-title"><svg class="ico ico-sm" style="color:#38bdf8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg><span>المتابعة</span></div>
              <span class="cr-zone-sub" id="crLastUpd">مباشر</span>
            </div>
            <div class="cr-tabs" id="crFollowTabs">
              <button type="button" class="cr-tab active" data-tab="all">الكل <span class="cr-tab-cnt" id="crTabAll">0</span></button>
              <button type="button" class="cr-tab" data-tab="waiting">بانتظار العميل <span class="cr-tab-cnt" id="crTabWait">0</span></button>
              <button type="button" class="cr-tab" data-tab="preparing">جارٍ التحضير <span class="cr-tab-cnt" id="crTabPrep">0</span></button>
              <button type="button" class="cr-tab" data-tab="ready">جاهز <span class="cr-tab-cnt" id="crTabReady">0</span></button>
            </div>
            <div class="cr-list" id="crActiveList"></div>
          </div>
        </section>

        <footer class="cr-foot">
          <span>created by medo_kareem</span>
          <span>متصل لايف • تنبيه تلقائي مستمر للطلبات الجديدة والمؤكدة</span>
        </footer>
      </main>
    `;
    document.body.appendChild(shell);

    const backBar = document.createElement('button');
    backBar.id = 'crNativeBackBar';
    backBar.textContent = '← العودة إلى CR Dash board';
    backBar.addEventListener('click', () => { userViewingNative = false; if (isOrdersBoardRoute()) tick(); else location.href = '/orders'; });
    document.body.appendChild(backBar);

    const ov = document.createElement('div');
    ov.id = 'crOfflineOverlay';
    ov.innerHTML = `
      <div class="cr-off-card">
        <img class="cr-fox" src="${FOX_LOGO}" alt="CR" style="width:48px;height:48px;" />
        <div class="cr-off-ico"><svg viewBox="0 0 24 24"><line x1="2" y1="2" x2="22" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68"/><path d="M5 13a10 10 0 0 1 5.24-2.76"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg></div>
        <h2>انقطع الاتصال بالإنترنت</h2>
        <p>قد لا تصلك الطلبات الجديدة الآن. تأكد من الواي فاي أو كابل الشبكة وسيعود العمل تلقائياً.</p>
        <button class="cr-off-btn" id="crOffRetry">إعادة المحاولة الآن</button>
      </div>
    `;
    document.body.appendChild(ov);

    // Events
    document.getElementById('crSbToggle').addEventListener('click', () => document.getElementById('crSb').classList.toggle('expanded'));
    document.getElementById('crThemeBtn').addEventListener('click', () => document.getElementById('crShell').classList.toggle('light'));
    document.getElementById('crRefreshBtn').addEventListener('click', () => location.reload());
    document.getElementById('crSnoozeBtn').addEventListener('click', () => { snoozeUntil = Date.now() + SNOOZE_MS; });
    document.getElementById('crOffRetry').addEventListener('click', () => { checkPing(); if (navigator.onLine) location.reload(); });

    shell.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dest = btn.dataset.nav;
        if (dest === '/orders') { userViewingNative = false; location.href = '/orders'; return; }
        userViewingNative = true;
        location.href = dest;
      });
    });

    const pop = document.getElementById('crTonePop');
    const syncTone = () => shell.querySelectorAll('.cr-tone').forEach(b => {
      const sel = b.dataset.tone === selectedTone;
      b.classList.toggle('selected', sel);
      b.querySelector('.cr-tone-chk').innerHTML = sel ? CHECK_SVG : PLAY_SVG;
    });
    syncTone();
    document.getElementById('crBellBtn').addEventListener('click', (e) => { e.stopPropagation(); pop.classList.toggle('open'); });
    shell.querySelectorAll('.cr-tone').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      selectedTone = b.dataset.tone;
      try { localStorage.setItem('cr_dash_tone', selectedTone); } catch {}
      syncTone();
      playPreview(selectedTone);
    }));
    const volSlider = document.getElementById('crVolSlider');
    const volPct = document.getElementById('crVolPct');
    if (volSlider) {
      volSlider.addEventListener('input', (e) => {
        e.stopPropagation();
        const pct = parseInt(volSlider.value, 10) || 85;
        selectedVolume = Math.min(1, Math.max(0.5, pct / 100));
        if (volPct) volPct.textContent = pct + '%';
        try { localStorage.setItem('cr_dash_vol', String(selectedVolume)); } catch {}
      });
      volSlider.addEventListener('change', () => playToneOnce(selectedTone));
    }

    shell.querySelectorAll('[data-tab]').forEach(tbtn => {
      tbtn.addEventListener('click', () => {
        activeTab = tbtn.dataset.tab || 'all';
        shell.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b === tbtn));
        lastSig = '';
        tick();
      });
    });

    document.addEventListener('click', (e) => { if (!e.target.closest('.cr-pop-wrap')) pop.classList.remove('open'); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      pop.classList.remove('open');
      const dtl = document.getElementById('crDetailOverlay');
      if (dtl && dtl.classList.contains('open')) { dtl.classList.remove('open'); return; }
      const mdl = document.getElementById('crModalOverlay');
      if (mdl && mdl.classList.contains('open')) {
        const realClose = modalBtnMap.get('close');
        if (realClose) clickNativeBtn(realClose);
      }
    });
  }

  function renderCardsInto(container, cards, badgeClass, badgeLabel, cardClass) {
    if (cards.length === 0) return '';
    return cards.map((c, idx) => {
      const cid = `crCard_${c.colKey}_${idx}`;
      let timePill = '';
      if (c.countdown) {
        const tCls = c.countdownMins === 0 ? 'danger' : (c.countdownMins > 0 && c.countdownMins < 5 ? 'warn' : 'prep');
        timePill = `<span class="cr-time-pill ${tCls}" dir="ltr">${CLOCK_SVG}<span>${c.countdown}</span></span>`;
      } else if (c.time) {
        const isUrgentCol = c.colKey === 'new' || c.colKey === 'confirmed';
        const tCls = isUrgentCol && c.elapsedMins >= 4 ? 'danger' : (isUrgentCol && c.elapsedMins >= 2 ? 'warn' : '');
        timePill = `<span class="cr-time-pill ${tCls}" dir="ltr">${CLOCK_SVG}<span>${c.time}</span></span>`;
      }
      const metaLeft = [c.summary, c.posCode].filter(Boolean).join(' • ');
      return `
        <div class="cr-card ${cardClass}" data-card-id="${cid}">
          <div class="cr-card-top">
            <span class="cr-card-id" dir="ltr">#${c.id}</span>
            <span class="cr-badge ${badgeClass}">${badgeLabel}</span>
            ${timePill}
          </div>
          ${(metaLeft || c.payment) ? `
          <div class="cr-card-meta">
            <span>${metaLeft || 'تفاصيل الطلب'}</span>
            ${c.payment ? `<span class="cr-pay-tag">${c.payment}</span>` : ''}
          </div>` : ''}
          ${c.items && c.items.length ? `
          <div class="cr-items-box">
            ${c.items.map(it => `<div class="cr-item-line"><span class="cr-item-dot"></span><span>${it}</span></div>`).join('')}
          </div>` : ''}
          ${c.statusHint ? `<div class="cr-card-note">${c.statusHint}</div>` : ''}
          ${c.inputs && c.inputs.length ? `
          <div class="cr-card-inputs">
            ${c.inputs.map((inp, ii) => {
              const ph = (inp.getAttribute('placeholder') || 'أدخل القيمة').replace(/"/g, '&quot;');
              const val = (inp.value || '').replace(/"/g, '&quot;');
              const itype = inp.getAttribute('type') || 'text';
              return `<input class="cr-card-input" type="${itype}" placeholder="${ph}" value="${val}" data-real-input="${cid}__in_${ii}" data-order-href="${c.href}" data-input-idx="${ii}" />`;
            }).join('')}
          </div>` : ''}
          <div class="cr-card-actions">
            ${c.btns.map((b, bi) => {
              const label = getBtnLabel(b);
              const isDanger = label.includes('رفض') || label.includes('إلغاء');
              const cls = isDanger ? 'danger' : (c.colKey === 'confirmed' ? 'blue' : c.colKey === 'preparing' ? 'green' : '');
              const disAttr = b.disabled ? ' disabled' : '';
              return `<button class="cr-btn-act ${cls}"${disAttr} data-real-click="${cid}__${bi}" data-order-href="${c.href}" data-btn-label="${label.replace(/"/g, '&quot;')}">${label}</button>`;
            }).join('')}
            <button class="cr-btn-act ghost" data-open-href="${c.href}">التفاصيل</button>
          </div>
        </div>`;
    }).join('');
  }

  let liveBtnMap = new Map();
  let liveInputMap = new Map();
  let lastSig = '';

  function setNativeInputValue(inputEl, value) {
    try {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      if (setter) setter.call(inputEl, value);
      else inputEl.value = value;
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      inputEl.dispatchEvent(new Event('change', { bubbles: true }));
    } catch {
      inputEl.value = value;
    }
  }

  function tick() { try { tickInner(); } catch (e) { console.error('[CR Dash]', e); } }
  function tickInner() {
    if (location.pathname.includes('/login')) {
      document.documentElement.classList.remove('cr-shell-active');
      const sh = document.getElementById('crShell'); if (sh) sh.style.display = 'none';
      const bb = document.getElementById('crNativeBackBar'); if (bb) bb.classList.remove('show');
      return;
    }

    buildShell();
    const shell = document.getElementById('crShell');
    const backBar = document.getElementById('crNativeBackBar');
    const onBoard = isOrdersBoardRoute() && !userViewingNative;
    syncModalMirror(onBoard);

    if (onBoard) {
      document.documentElement.classList.add('cr-shell-active');
      shell.style.display = 'flex';
      backBar.classList.remove('show');
    } else {
      document.documentElement.classList.remove('cr-shell-active');
      shell.style.display = 'none';
      backBar.classList.add('show');
    }

    const snap = readBoardSnapshot();
    const { new: nC, confirmed: cC, preparing: pC, ready: rC } = snap.counts;

    const activeInShell = document.activeElement && document.activeElement.closest && document.activeElement.closest('#crShell') && document.activeElement.tagName === 'INPUT';
    if (onBoard && snap.sig !== lastSig && !activeInShell) {
      lastSig = snap.sig;
      document.getElementById('crKpiNew').textContent = nC;
      document.getElementById('crKpiConf').textContent = cC;
      document.getElementById('crKpiPrep').textContent = pC;
      document.getElementById('crKpiReady').textContent = rC;
      document.getElementById('crKpiNewBox').classList.toggle('has-items', nC > 0);
      document.getElementById('crKpiConfBox').classList.toggle('has-items', cC > 0);
      document.getElementById('crBellBtn').classList.toggle('ringing', nC > 0);
      if (snap.lastUpdateText) document.getElementById('crLastUpd').textContent = snap.lastUpdateText;

      // Map real action buttons safely
      liveBtnMap = new Map();
      liveInputMap = new Map();
      const registerControls = (arr) => arr.forEach((c, idx) => {
        c.btns.forEach((b, bi) => liveBtnMap.set(`crCard_${c.colKey}_${idx}__${bi}`, b));
        (c.inputs || []).forEach((inp, ii) => liveInputMap.set(`crCard_${c.colKey}_${idx}__in_${ii}`, inp));
      });
      registerControls(snap.cards.new);
      registerControls(snap.cards.waiting);
      registerControls(snap.cards.confirmed);
      registerControls(snap.cards.preparing);
      registerControls(snap.cards.ready);

      const wC = snap.counts.waiting || 0;
      const tAll = document.getElementById('crTabAll');
      const tWait = document.getElementById('crTabWait');
      const tPrep = document.getElementById('crTabPrep');
      const tReady = document.getElementById('crTabReady');
      if (tAll) tAll.textContent = wC + pC + rC;
      if (tWait) tWait.textContent = wC;
      if (tPrep) tPrep.textContent = pC;
      if (tReady) tReady.textContent = rC;

      const urgentEl = document.getElementById('crUrgentList');
      const uHtml = renderCardsInto(urgentEl, snap.cards.new, 'b-new', 'طلب جديد', 'c-new')
                  + renderCardsInto(urgentEl, snap.cards.confirmed, 'b-conf', 'مؤكد — ابدأ التحضير', 'c-conf');
      urgentEl.innerHTML = uHtml || `<div class="cr-empty"><div class="cr-empty-ico">${CHECK_SVG}</div><span>لا توجد طلبات منتظرة الآن</span><span style="font-size:11px;font-weight:500;">المراقبة اللايف شغالة تلقائياً</span></div>`;

      const activeEl = document.getElementById('crActiveList');
      let aHtml = '';
      if (activeTab === 'all' || activeTab === 'waiting') {
        aHtml += renderCardsInto(activeEl, snap.cards.waiting, 'b-wait', 'بانتظار العميل', 'c-wait');
      }
      if (activeTab === 'all' || activeTab === 'preparing') {
        aHtml += renderCardsInto(activeEl, snap.cards.preparing, 'b-prep', 'جارٍ التحضير', 'c-prep');
      }
      if (activeTab === 'all' || activeTab === 'ready') {
        aHtml += renderCardsInto(activeEl, snap.cards.ready, 'b-ready', 'جاهز للتسليم', 'c-ready');
      }
      activeEl.innerHTML = aHtml || `<div class="cr-empty"><span>لا توجد طلبات في هذا القسم حالياً</span></div>`;

      shell.querySelectorAll('[data-real-click]').forEach(btn => {
        btn.addEventListener('click', () => {
          let real = liveBtnMap.get(btn.dataset.realClick);
          const targetHref = btn.dataset.orderHref || '';
          const targetLabel = (btn.dataset.btnLabel || '').trim();

          // If React re-rendered and detached the cached button, re-find it live
          if (!real || !real.isConnected) {
            const freshSnap = readBoardSnapshot();
            const allCards = [
              ...freshSnap.cards.new,
              ...freshSnap.cards.waiting,
              ...freshSnap.cards.confirmed,
              ...freshSnap.cards.preparing,
              ...freshSnap.cards.ready
            ];
            const card = allCards.find(x => x.href === targetHref);
            if (card) {
              real = card.btns.find(b => getBtnLabel(b) === targetLabel) || card.btns[0];
            }
          }

          if (real && real.isConnected && !real.disabled) {
            btn.classList.add('busy');
            setTimeout(() => btn.classList.remove('busy'), 700);
            clickNativeBtn(real);
          } else if (real && real.disabled) {
            showToast('اكتب رقم الطلب في نظامك أولاً لتفعيل هذا الزر');
            return;
          } else {
            showToast('جاري تحديث الطلب... اضغط مرة أخرى');
            setTimeout(tick, 150);
            return;
          }

          // Re-check rapidly so any opened Radix dialog (Accept/Extend/Reject) mirrors instantly inside CR Dash board
          setTimeout(tick, 60);
          setTimeout(tick, 180);
          setTimeout(tick, 400);
          setTimeout(tick, 850);
        });
      });
      shell.querySelectorAll('[data-real-input]').forEach(inp => {
        inp.addEventListener('input', () => {
          let realInp = liveInputMap.get(inp.dataset.realInput);
          const href = inp.dataset.orderHref || '';
          const idx = parseInt(inp.dataset.inputIdx || '0', 10);
          if (!realInp || !realInp.isConnected) {
            const freshSnap = readBoardSnapshot();
            const card = [...freshSnap.cards.new, ...freshSnap.cards.confirmed, ...freshSnap.cards.preparing, ...freshSnap.cards.ready].find(x => x.href === href);
            if (card && card.inputs[idx]) {
              realInp = card.inputs[idx];
              liveInputMap.set(inp.dataset.realInput, realInp);
            }
          }
          if (realInp && realInp.isConnected) {
            setNativeInputValue(realInp, inp.value);
            // Sync sibling action buttons' disabled state inside this card without losing input focus
            setTimeout(() => {
              const cardEl = inp.closest('.cr-card');
              if (!cardEl) return;
              cardEl.querySelectorAll('[data-real-click]').forEach(bEl => {
                const realB = liveBtnMap.get(bEl.dataset.realClick);
                if (realB && realB.isConnected) {
                  bEl.disabled = !!realB.disabled;
                }
              });
            }, 60);
          }
        });
        inp.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter') return;
          const cardEl = inp.closest('.cr-card');
          const primaryBtn = cardEl?.querySelector('[data-real-click]:not(:disabled)');
          if (primaryBtn) primaryBtn.click();
        });
      });
      shell.querySelectorAll('[data-open-href]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.closest('.cr-card')?.querySelector('.cr-card-id')?.textContent?.replace(/^#/, '') || '';
          openOrderDetailsModal(btn.dataset.openHref, cid);
        });
      });
    }

    // Alarm logic (runs even when user is viewing Menu/Reports!)
    const now = Date.now();
    newFirstSeenAt = nC > 0 ? (newFirstSeenAt || now) : null;
    confFirstSeenAt = cC > 0 ? (confFirstSeenAt || now) : null;
    window.crDash?.updateBadge({ newCount: nC, confirmedCount: cC });

    const banner = document.getElementById('crBanner');
    const bTxt = document.getElementById('crBannerText');
    const needNew = nC > 0;
    const needConf = cC > 0 && confFirstSeenAt && (now - confFirstSeenAt >= CONFIRMED_REMINDER_MS);

    if (needNew) {
      banner.className = 'cr-banner show';
      bTxt.textContent = `يوجد ${nC} طلب جديد بانتظار القبول — التنبيه مستمر حتى الاستجابة`;
      if (now >= snoozeUntil && now - lastAlarmAt >= ALARM_INTERVAL_MS) {
        lastAlarmAt = now; playToneOnce(selectedTone);
        window.crDash?.triggerAlert({ title: `طلب جديد (${nC})`, body: 'اضغط هنا لفتح CR Dash board وقبول الطلب الآن.', forceToast: !wasAlerting });
      }
      wasAlerting = true;
    } else if (needConf) {
      banner.className = 'cr-banner show warn';
      bTxt.textContent = `تذكير: يوجد ${cC} طلب مؤكد بانتظار تحويله إلى جارِ التحضير`;
      if (now >= snoozeUntil && now - lastAlarmAt >= ALARM_INTERVAL_MS) {
        lastAlarmAt = now; playToneOnce('ping');
        window.crDash?.triggerAlert({ title: 'تذكير: ابدأ التحضير', body: `يوجد ${cC} طلب مؤكد بانتظار التحضير — اضغط لفتحه.`, forceToast: !wasAlerting });
      }
      wasAlerting = true;
    } else {
      banner.className = 'cr-banner';
      if (wasAlerting) { wasAlerting = false; window.crDash?.clearAlert(); }
    }
  }

  async function checkPing() {
    const pingEl = document.getElementById('crPingBadge');
    const liveEl = document.getElementById('crLiveBadge');
    const ov = document.getElementById('crOfflineOverlay');
    if (!navigator.onLine) {
      failCount = 2;
      if (pingEl) { pingEl.className = 'cr-ping bad'; pingEl.textContent = 'Offline'; }
      if (liveEl) { liveEl.className = 'cr-live offline'; liveEl.innerHTML = '<span class="cr-dot"></span> غير متصل'; }
      wasOffline = true; if (ov) ov.classList.add('show');
      return;
    }
    const t0 = performance.now();
    try {
      await fetch('/favicon.ico?t=' + Date.now(), { method: 'HEAD', cache: 'no-store' });
      const ms = Math.max(1, Math.round(performance.now() - t0));
      failCount = 0;
      if (pingEl) { pingEl.className = 'cr-ping ' + (ms < 150 ? '' : ms < 350 ? 'med' : 'bad'); pingEl.textContent = ms + ' ms'; }
      if (liveEl) { liveEl.className = 'cr-live'; liveEl.innerHTML = '<span class="cr-dot"></span> متصل لايف'; }
      if (ov) ov.classList.remove('show');
      if (wasOffline) {
        wasOffline = false;
        showToast('عاد الاتصال بالإنترنت — جاري تحديث الطلبات...');
        setTimeout(() => location.reload(), 1200);
      }
    } catch {
      failCount++;
      if (pingEl) { pingEl.className = 'cr-ping bad'; pingEl.textContent = 'Err'; }
      if (failCount >= 2) {
        if (liveEl) { liveEl.className = 'cr-live offline'; liveEl.innerHTML = '<span class="cr-dot"></span> غير متصل'; }
        wasOffline = true; if (ov) ov.classList.add('show');
      }
    }
  }

  window.addEventListener('offline', checkPing);
  window.addEventListener('online', checkPing);
  let moTimer = null;
  try {
    const mo = new MutationObserver((muts) => {
      if (muts.every(m => isInsideOurUI(m.target))) return;
      if (moTimer) return;
      moTimer = setTimeout(() => { moTimer = null; tick(); }, 450);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  } catch {}
  setInterval(tick, 5000);
  setInterval(checkPing, 15000);
  setTimeout(tick, 500);
  setTimeout(checkPing, 1000);
})();
