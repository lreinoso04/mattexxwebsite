/* ==========================================================================
   MATTEXX LLC — HARDENED PRODUCTION UI, 100% 4-LANG ENGINE & FEATURE CONTROLLER
   - Strict CSP Compatible (Zero Inline Scripts / Zero Inline Event Handlers)
   - XSS Output Escaping + URL Param Whitelisting
   - Honeypot Anti-Spam + Rate Cooldown + HIPAA/SSN Input Guardrail
   - Light/Dark Theme, ADA Font Scaling (A-/A/A+), Full 4-Lang I18N (EN/ES/FR/HT)
   - Smart Test Finder, 5-County Explorer, Calculators, Turnaround Timeline,
     Interactive Map & GPS (Google/Apple/Waze), Corporate Bundles, Photo/PDF Quote, & Smart 404
   ========================================================================== */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG;

  /* Security Helper: Strict HTML Escaping against XSS */
  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Security Helper: Detect accidental SSN (XXX-XX-XXXX) or 9-digit Tax/SSN entry */
  function containsSensitiveSSN(text) {
    if (!text) return false;
    if (/\b(?!000|666|9\d{2})\d{3}[-\s](?!00)\d{2}[-\s](?!0000)\d{4}\b/.test(text)) {
      return true;
    }
    if (/\b(?:ssn|social\s*security)\s*[:#]?\s*\d{9}\b/i.test(text)) {
      return true;
    }
    return false;
  }

  let lastSubmitTimestamp = 0;

  /* 1. Initialize Theme */
  let currentTheme = 'light';
  try {
    const savedTheme = localStorage.getItem('mattexx_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      currentTheme = savedTheme;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      currentTheme = 'dark';
    }
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', currentTheme);

  /* 2. Initialize ADA Font Scale */
  let currentFontScale = 'md';
  try {
    const savedScale = localStorage.getItem('mattexx_font_scale');
    if (['sm', 'md', 'lg', 'xl'].includes(savedScale)) {
      currentFontScale = savedScale;
    }
  } catch (e) {}
  if (currentFontScale !== 'md') {
    document.documentElement.setAttribute('data-font-scale', currentFontScale);
  }

  /* 3. Initialize Language */
  let currentLang = 'en';
  try {
    const savedLang = localStorage.getItem('mattexx_lang');
    if (savedLang && Object.prototype.hasOwnProperty.call(window.I18N_DICTIONARY, savedLang)) {
      currentLang = savedLang;
    }
  } catch (e) {}
  document.documentElement.setAttribute('lang', currentLang);

  function t(key) {
    const dict = window.I18N_DICTIONARY[currentLang] || window.I18N_DICTIONARY.en;
    return dict[key] || window.I18N_DICTIONARY.en[key] || key;
  }

  function tc(key) {
    const chrome = (window.CHROME_I18N && window.CHROME_I18N[currentLang]) || (window.CHROME_I18N && window.CHROME_I18N.en) || {};
    const enChrome = (window.CHROME_I18N && window.CHROME_I18N.en) || {};
    return chrome[key] || enChrome[key] || key;
  }

  function getLocalizedCatalogItem(item) {
    if (currentLang === 'en' || !window.CATALOG_I18N || !window.CATALOG_I18N[currentLang]) {
      return item;
    }
    const tr = window.CATALOG_I18N[currentLang][item.id];
    if (!tr) return item;
    return {
      id: item.id,
      category: item.category,
      badge: tr.badge || item.badge,
      name: tr.name || item.name,
      duration: tr.duration || item.duration,
      price: tr.price || item.price,
      priceNote: tr.priceNote || item.priceNote,
      desc: tr.desc || item.desc,
      origName: item.name,
      origDesc: item.desc
    };
  }

  function currentPage() {
    const p = window.location.pathname.split('/').pop() || 'index.html';
    return p.toLowerCase();
  }

  function getHeaderLogoSrc() {
    return currentTheme === 'dark'
      ? 'assets/logos/mattexx-logo-dark-bg.png?v=6'
      : 'assets/logos/mattexx-logo-primary.png?v=6';
  }

  /* ================= GLOBAL HEADER, FOOTER & ACCESSIBILITY ================= */
  function renderGlobalChrome() {
    const page = currentPage();
    const headerMount = document.getElementById('global-header');
    if (headerMount) {
      headerMount.innerHTML = `
        <a href="#main-content" class="skip-link">Skip to Main Content</a>
        <div class="utility-bar">
          <div class="container utility-inner">
            <div class="utility-left">
              <span class="urgent-badge" data-i18n="urgent_pill">${escHtml(t('urgent_pill'))}</span>
              <a href="${escHtml(cfg.phoneEmergencyHref)}" class="utility-link">
                <span class="utility-text-label" data-i18n="urgent_text">${escHtml(t('urgent_text'))}</span>
                <strong>${escHtml(cfg.phoneEmergency)}</strong>
              </a>
            </div>
            <div class="utility-right">
              <a href="${escHtml(cfg.emailHref)}" class="utility-link utility-email-link">✉ ${escHtml(cfg.emailPrimary)}</a>
              <div class="a11y-Controls" role="group" aria-label="Text Size Accessibility">
                <button type="button" class="a11y-btn ${currentFontScale === 'sm' ? 'active' : ''}" data-font="sm" title="Smaller Text">A-</button>
                <button type="button" class="a11y-btn ${currentFontScale === 'md' ? 'active' : ''}" data-font="md" title="Default Text Size">A</button>
                <button type="button" class="a11y-btn ${currentFontScale === 'lg' ? 'active' : ''}" data-font="lg" title="Larger Text">A+</button>
              </div>
              <div class="lang-switcher" role="group" aria-label="Language Selector">
                ${['en', 'es', 'fr', 'ht'].map(code => `
                  <button type="button" class="lang-btn ${currentLang === code ? 'active' : ''}" data-lang="${code}">
                    ${code.toUpperCase()}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <header class="site-header">
          <div class="container header-inner">
            <a href="index.html" class="brand-logo" aria-label="Mattexx LLC Home">
              <img id="headerBrandLogo" src="${escHtml(getHeaderLogoSrc())}" alt="Mattexx LLC — Testing. Identification. Confidence." width="220" height="50" />
            </a>

            <nav class="nav-menu" id="mainNav" aria-label="Primary Navigation">
              <a href="index.html" class="nav-link ${page === 'index.html' || page === '' ? 'active' : ''}" data-i18n="nav_home">${escHtml(t('nav_home'))}</a>
              <a href="services.html" class="nav-link ${page === 'services.html' ? 'active' : ''}" data-i18n="nav_services">${escHtml(t('nav_services'))}</a>
              <a href="employers.html" class="nav-link ${page === 'employers.html' ? 'active' : ''}" data-i18n="nav_employers">${escHtml(t('nav_employers'))}</a>
              <a href="mobile-testing.html" class="nav-link ${page === 'mobile-testing.html' ? 'active' : ''}" data-i18n="nav_mobile">${escHtml(t('nav_mobile'))}</a>
              <a href="multilingual-notary.html" class="nav-link ${page === 'multilingual-notary.html' ? 'active' : ''}" data-i18n="nav_multilingual">${escHtml(t('nav_multilingual'))}</a>
              <a href="about-contact.html" class="nav-link ${page === 'about-contact.html' ? 'active' : ''}" data-i18n="nav_about">${escHtml(t('nav_about'))}</a>
            </nav>

            <div class="header-actions">
              <button type="button" class="theme-toggle" id="themeToggleBtn" aria-label="Toggle Dark or Light Mode" title="${currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}">
                ${currentTheme === 'dark' ? '☀️' : '🌙'}
              </button>
              <a href="services.html" class="btn btn-primary btn-sm header-book-btn" data-i18n="cta_book_nav">${escHtml(t('cta_book_nav'))}</a>
              <button type="button" class="mobile-toggle" id="mobileMenuBtn" aria-label="Toggle Navigation Menu" aria-expanded="false">☰</button>
            </div>
          </div>
        </header>
      `;
    }

    const mainFirst = document.querySelector('section');
    if (mainFirst && !document.getElementById('main-content')) {
      mainFirst.id = 'main-content';
    }

    const footerMount = document.getElementById('global-footer');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <img src="assets/logos/mattexx-logo-original-full-dark-bg.png?v=6" alt="Mattexx LLC — Testing. Identification. Confidence." class="footer-logo" width="232" height="194" />
                <p style="font-size: 14px; margin-bottom: 14px; color: #E2E8F0; font-weight: 600;">${escHtml(t('footer_tagline'))}</p>
                <p style="font-size: 13.5px; color: #94A3B8; line-height: 1.55;">
                  ${escHtml(tc('footer_desc'))}
                </p>
              </div>

              <div class="footer-col">
                <h4>${escHtml(tc('footer_col_services'))}</h4>
                <div class="footer-links">
                  <a href="services.html?cat=drug-alcohol">${escHtml(tc('footer_svc_1'))}</a>
                  <a href="services.html?cat=dna">${escHtml(tc('footer_svc_2'))}</a>
                  <a href="services.html?cat=phlebotomy">${escHtml(tc('footer_svc_3'))}</a>
                  <a href="services.html?cat=fingerprinting">${escHtml(tc('footer_svc_4'))}</a>
                  <a href="services.html?cat=occupational">${escHtml(tc('footer_svc_5'))}</a>
                  <a href="multilingual-notary.html">${escHtml(tc('footer_svc_6'))}</a>
                </div>
              </div>

              <div class="footer-col">
                <h4>${escHtml(tc('footer_col_links'))}</h4>
                <div class="footer-links">
                  <a href="index.html">${escHtml(tc('footer_lnk_1'))}</a>
                  <a href="services.html">${escHtml(tc('footer_lnk_2'))}</a>
                  <a href="employers.html">${escHtml(tc('footer_lnk_3'))}</a>
                  <a href="mobile-testing.html">${escHtml(tc('footer_lnk_4'))}</a>
                  <a href="about-contact.html">${escHtml(tc('footer_lnk_5'))}</a>
                  <a href="privacy-terms.html">${escHtml(tc('footer_lnk_6'))}</a>
                </div>
              </div>

              <div class="footer-col">
                <h4>${escHtml(tc('footer_col_contact'))}</h4>
                <div class="footer-contact-list">
                  <div><strong style="color:#FFF;">${escHtml(tc('footer_phone_lbl'))}</strong><br/><a href="${escHtml(cfg.phonePrimaryHref)}" style="color:#5EEAD4; font-weight:700;">${escHtml(cfg.phonePrimary)}</a></div>
                  ${cfg.faxPrimary ? `<div><strong style="color:#FFF;">${escHtml(tc('footer_fax_lbl'))}</strong> ${escHtml(cfg.faxPrimary)}</div>` : ''}
                  <div><strong style="color:#FFF;">${escHtml(tc('footer_email_lbl'))}</strong><br/><a href="${escHtml(cfg.emailHref)}">${escHtml(cfg.emailPrimary)}</a></div>
                  <div><strong style="color:#FFF;">${escHtml(tc('footer_loc_lbl'))}</strong><br/>${escHtml(cfg.addressPrimary)}<br/><span style="font-size:12.5px; color:#94A3B8;">${escHtml(tc('footer_hours'))}</span></div>
                  <div style="margin-top:4px;"><a href="about-contact.html#clinic-map" style="display:inline-flex; align-items:center; gap:6px; padding:7px 12px; border-radius:9px; background:rgba(20,184,166,0.16); border:1px solid rgba(94,234,212,0.35); color:#5EEAD4; font-size:12.5px; font-weight:700;">${escHtml(tc('footer_gps_btn'))}</a></div>
                </div>
              </div>
            </div>

            ${renderFooterWebNoteHtml()}

            <div class="footer-bottom">
              <div>© ${new Date().getFullYear()} ${escHtml(cfg.brandName)}. ${escHtml(tc('footer_rights'))}</div>
              <div style="display:flex; gap:18px; flex-wrap:wrap; align-items:center;">
                <a href="privacy-terms.html#privacy">${escHtml(tc('footer_priv'))}</a>
                <a href="privacy-terms.html#terms">${escHtml(tc('footer_terms'))}</a>
                <a href="llms.txt">${escHtml(tc('footer_ai'))}</a>
                <button type="button" data-open-web-promo="1" style="background:none; border:none; color:#5EEAD4; font-size:12.8px; font-weight:700; cursor:pointer; padding:0; font-family:inherit;">${escHtml(((window.WEB_STUDIO_PROMO && window.WEB_STUDIO_PROMO[currentLang]) || (window.WEB_STUDIO_PROMO && window.WEB_STUDIO_PROMO.en) || {}).mini_link || '✨ Web Design')}</button>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    const dismissBtn = document.getElementById('dismissWebNoteBtn');
    if (dismissBtn) {
      dismissBtn.onclick = function () {
        try { sessionStorage.setItem('mattexx_hide_web_note', '1'); } catch (e) {}
        const noteBox = document.getElementById('footerWebPromoNote');
        if (noteBox) noteBox.style.display = 'none';
      };
    }

    ensureMobileQuickDock();
    ensureFloatingChatWidget();
    ensureBookingModal(true);
    ensureWebPromoModal(true);
    bindHeaderEvents();
  }

  /* ================= MOBILE QUICK DOCK ================= */
  function ensureMobileQuickDock() {
    let dock = document.getElementById('mobileQuickDock');
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'mobileQuickDock';
      dock.className = 'mobile-quick-dock';
      document.body.appendChild(dock);
    }
    dock.innerHTML = `
      <a href="${escHtml(cfg.phoneEmergencyHref)}" class="btn btn-urgent">${escHtml(tc('dock_call'))}</a>
      <a href="services.html" class="btn btn-primary">${escHtml(t('cta_book_nav'))}</a>
    `;
  }

  /* ================= FLOATING MULTILINGUAL WHATSAPP / SMS WIDGET ================= */
  function ensureFloatingChatWidget() {
    let wrap = document.getElementById('floatingChatWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'floatingChatWrap';
      wrap.className = 'floating-chat-wrap';
      document.body.appendChild(wrap);
    }
    const cg = (window.CHAT_GREETINGS && window.CHAT_GREETINGS[currentLang]) || window.CHAT_GREETINGS.en;
    const waUrl = `https://wa.me/${encodeURIComponent(cfg.whatsappDigits)}?text=${encodeURIComponent(cg.prefill)}`;
    const smsUrl = `${cfg.smsHref}?body=${encodeURIComponent(cg.prefill)}`;

    wrap.innerHTML = `
      <div class="chat-popover" id="chatPopover" role="dialog" aria-label="Quick Contact Options">
        <div class="chat-pop-head">
          <div>
            <h4>${escHtml(cg.headTitle)}</h4>
            <div style="font-size:11.5px; color:#CCFBF1;">${escHtml(cg.headSub)}</div>
          </div>
          <button type="button" class="modal-close" id="closeChatPopBtn" style="width:28px; height:28px; font-size:14px;" aria-label="Close Chat Menu">✕</button>
        </div>
        <div class="chat-pop-body">
          <a href="${escHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="chat-action-link">
            <span>${escHtml(cg.waLabel)}</span><span>→</span>
          </a>
          <a href="${escHtml(smsUrl)}" class="chat-action-link">
            <span>${escHtml(cg.smsLabel)}</span><span>→</span>
          </a>
          <a href="${escHtml(cfg.phoneEmergencyHref)}" class="chat-action-link">
            <span>${escHtml(cg.callLabel)}</span><span>${escHtml(cfg.phoneEmergency)}</span>
          </a>
          <div style="font-size:11.5px; color:var(--ink-500); line-height:1.4; padding-top:2px;">
            ${escHtml(tc('chat_hipaa'))}
          </div>
        </div>
      </div>
      <button type="button" class="chat-fab" id="chatFabBtn" aria-expanded="false" aria-label="${escHtml(cg.fabLabel)}">
        <span>💬</span><span class="fab-text">${escHtml(cg.fabLabel)}</span>
      </button>
    `;

    const fab = document.getElementById('chatFabBtn');
    const pop = document.getElementById('chatPopover');
    const closePop = document.getElementById('closeChatPopBtn');
    if (fab && pop) {
      fab.onclick = function (e) {
        e.stopPropagation();
        const open = pop.classList.toggle('open');
        fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
    }
    if (closePop && pop) {
      closePop.onclick = function () {
        pop.classList.remove('open');
      };
    }
  }

  /* ================= THEME & ADA FONT SCALING ================= */
  function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    try { localStorage.setItem('mattexx_theme', currentTheme); } catch (e) {}

    const logo = document.getElementById('headerBrandLogo');
    if (logo) logo.src = getHeaderLogoSrc();

    const tBtn = document.getElementById('themeToggleBtn');
    if (tBtn) {
      tBtn.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
      tBtn.title = currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
  }

  function setFontScale(scale) {
    if (!['sm', 'md', 'lg'].includes(scale)) return;
    currentFontScale = scale;
    if (scale === 'md') {
      document.documentElement.removeAttribute('data-font-scale');
    } else {
      document.documentElement.setAttribute('data-font-scale', scale);
    }
    try { localStorage.setItem('mattexx_font_scale', scale); } catch (e) {}
    document.querySelectorAll('.a11y-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-font') === scale);
    });
  }

  function refreshAllLocalizedUI() {
    document.documentElement.setAttribute('lang', currentLang);
    renderGlobalChrome();
    renderTestWizard();
    renderCoverageExplorer();
    renderCatalogIfPresent();
    renderTurnaroundTimeline();
    renderClinicMapDirections();
    renderCorporateBundles();
    renderDocUploadModules();
    renderSmart404Rescue();
    applyTranslations();
  }

  function bindHeaderEvents() {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('mainNav');
    if (btn && nav) {
      btn.onclick = function (e) {
        e.stopPropagation();
        const isOpen = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        btn.textContent = isOpen ? '✕' : '☰';
      };
    }

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) themeBtn.onclick = toggleTheme;

    document.querySelectorAll('.a11y-btn').forEach(b => {
      b.onclick = function () {
        setFontScale(b.getAttribute('data-font'));
      };
    });

    document.querySelectorAll('.lang-btn').forEach(b => {
      b.onclick = function () {
        const lang = b.getAttribute('data-lang');
        if (Object.prototype.hasOwnProperty.call(window.I18N_DICTIONARY, lang)) {
          currentLang = lang;
          try { localStorage.setItem('mattexx_lang', lang); } catch (e) {}
          refreshAllLocalizedUI();
        }
      };
    });
  }

  /* ================= 100% FULL-SITE 4-LANGUAGE TREEWALKER ENGINE ================= */
  const DYNAMIC_SKIP_IDS = new Set([
    'global-header', 'global-footer', 'bookingModal', 'webPromoModal', 'floatingChatWrap', 'mobileQuickDock',
    'smartTestWizard', 'coverageExplorerMount', 'catalogTabs', 'catalogGrid', 'catalogCount',
    'turnaroundTimelineMount', 'clinicDirectionsMount', 'corporateBundlesMount',
    'docQuoteUploadMount', 'labOrderUploadMount', 'smart404Mount'
  ]);

  function isInsideDynamicMount(node) {
    let cur = node.parentElement;
    while (cur && cur !== document.body) {
      if (cur.id && DYNAMIC_SKIP_IDS.has(cur.id)) return true;
      const tag = cur.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function applyTranslations() {
    // 1. Explicit data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });

    // 2. Placeholders across static inputs & textareas
    const phMap = (window.PLACEHOLDER_I18N && window.PLACEHOLDER_I18N[currentLang]) || null;
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
      if (isInsideDynamicMount(el)) return;
      if (!Object.prototype.hasOwnProperty.call(el.dataset, 'origPh')) {
        el.dataset.origPh = el.getAttribute('placeholder') || '';
      }
      const orig = el.dataset.origPh;
      if (currentLang === 'en' || !phMap) {
        el.setAttribute('placeholder', orig);
      } else if (phMap[orig]) {
        el.setAttribute('placeholder', phMap[orig]);
      }
    });

    // 3. Zero-XSS Text-Node TreeWalker across all static sections
    const nodeDict = (window.TEXT_NODE_I18N && window.TEXT_NODE_I18N[currentLang]) || null;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let n;
    while ((n = walker.nextNode())) {
      if (isInsideDynamicMount(n)) continue;
      if (n.parentElement && n.parentElement.hasAttribute('data-i18n')) continue;

      if (n.__origVal === undefined) {
        n.__origVal = n.nodeValue;
      }
      const rawOrig = n.__origVal;
      if (!rawOrig || !rawOrig.trim()) continue;

      if (currentLang === 'en' || !nodeDict) {
        if (n.nodeValue !== rawOrig) n.nodeValue = rawOrig;
        continue;
      }

      const normKey = rawOrig.replace(/\s+/g, ' ').trim();
      const translated = nodeDict[normKey];
      if (translated) {
        const leadMatch = rawOrig.match(/^\s+/);
        const trailMatch = rawOrig.match(/\s+$/);
        const lead = leadMatch ? ' ' : '';
        const trail = trailMatch ? ' ' : '';
        n.nodeValue = lead + translated + trail;
      } else if (n.nodeValue !== rawOrig) {
        n.nodeValue = rawOrig;
      }
    }
  }

  /* ================= HARDENED BOOKING MODAL (HONEYPOT + SSN GUARD + 4-LANG) ================= */
  function ensureBookingModal(forceRefresh) {
    let modal = document.getElementById('bookingModal');
    const wasOpen = modal && modal.classList.contains('open');
    const prevSvc = modal && document.getElementById('modalServiceName') ? document.getElementById('modalServiceName').value : '';
    if (modal && !forceRefresh) return;
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'bookingModal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
    }

    const prefLangDefault = currentLang === 'es' ? 'Español' : currentLang === 'fr' ? 'Français' : currentLang === 'ht' ? 'Kreyòl Ayisyen' : 'English';

    modal.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="bookingModalTitle">
        <div class="modal-header">
          <div>
            <span style="font-size:11.5px; font-weight:700; color:#5EEAD4; text-transform:uppercase; letter-spacing:0.07em;">${escHtml(tc('modal_badge'))}</span>
            <h3 id="bookingModalTitle">${escHtml(t('modal_title'))}</h3>
          </div>
          <button type="button" class="modal-close" id="closeBookingModal" aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <p style="font-size:13.8px; color:var(--ink-600); margin-bottom:18px;">${escHtml(t('modal_sub'))}</p>
          <form id="quickBookingForm" novalidate>
            <div class="hp-trap" aria-hidden="true">
              <label for="hp_booking_url">Leave blank</label>
              <input type="text" id="hp_booking_url" name="hp_booking_url" tabindex="-1" autocomplete="off" />
            </div>
            <div class="form-grid">
              <div class="form-group full">
                <label for="modalServiceName">${escHtml(tc('modal_lbl_svc'))}</label>
                <input type="text" id="modalServiceName" class="form-control" value="${escHtml(prevSvc)}" readonly />
              </div>
              <div class="form-group">
                <label for="modalLocationMode">${escHtml(tc('modal_lbl_mode'))}</label>
                <select id="modalLocationMode" class="form-control" required>
                  <option value="In-Office (Jacksonville Clinic)">${escHtml(tc('modal_opt_office'))}</option>
                  <option value="Mobile On-Site (Home / Workplace)">${escHtml(tc('modal_opt_mobile'))}</option>
                  <option value="24/7 Urgent / After-Hours Dispatch">${escHtml(tc('modal_opt_urgent'))}</option>
                </select>
              </div>
              <div class="form-group">
                <label for="modalPrefLang">${escHtml(tc('modal_lbl_lang'))}</label>
                <select id="modalPrefLang" class="form-control" required>
                  <option value="English" ${prefLangDefault === 'English' ? 'selected' : ''}>English</option>
                  <option value="Español" ${prefLangDefault === 'Español' ? 'selected' : ''}>Español</option>
                  <option value="Français" ${prefLangDefault === 'Français' ? 'selected' : ''}>Français</option>
                  <option value="Kreyòl Ayisyen" ${prefLangDefault === 'Kreyòl Ayisyen' ? 'selected' : ''}>Kreyòl Ayisyen</option>
                </select>
              </div>
              <div class="form-group">
                <label for="modalDate">${escHtml(tc('modal_lbl_date'))}</label>
                <input type="date" id="modalDate" class="form-control" required />
              </div>
              <div class="form-group">
                <label for="modalTime">${escHtml(tc('modal_lbl_time'))}</label>
                <select id="modalTime" class="form-control" required>
                  <option value="Morning (8:00 AM – 12:00 PM)">${escHtml(tc('modal_opt_morn'))}</option>
                  <option value="Afternoon (12:00 PM – 5:00 PM)">${escHtml(tc('modal_opt_aft'))}</option>
                  <option value="Evening / After-Hours (5:00 PM+)">${escHtml(tc('modal_opt_eve'))}</option>
                  <option value="URGENT Immediate Dispatch">${escHtml(tc('modal_opt_now'))}</option>
                </select>
              </div>
              <div class="form-group">
                <label for="modalClientName">${escHtml(tc('modal_lbl_name'))}</label>
                <input type="text" id="modalClientName" class="form-control" placeholder="${escHtml(tc('modal_ph_name'))}" maxlength="100" required />
              </div>
              <div class="form-group">
                <label for="modalClientPhone">${escHtml(tc('modal_lbl_phone'))}</label>
                <input type="tel" id="modalClientPhone" class="form-control" placeholder="(904) 000-0000" maxlength="30" required />
              </div>
              <div class="form-group">
                <label for="modalClientEmail">${escHtml(tc('modal_lbl_email'))}</label>
                <input type="email" id="modalClientEmail" class="form-control" placeholder="${escHtml(tc('modal_ph_email'))}" maxlength="120" required />
              </div>
              <div class="form-group">
                <label for="modalOrderType">${escHtml(tc('modal_lbl_order'))}</label>
                <select id="modalOrderType" class="form-control">
                  <option value="Self-Pay / Personal">${escHtml(tc('modal_ord_1'))}</option>
                  <option value="Employer / DOT / TPA Authorization">${escHtml(tc('modal_ord_2'))}</option>
                  <option value="Quest / Labcorp / CRL Requisition">${escHtml(tc('modal_ord_3'))}</option>
                  <option value="eScreen / FormFox Electronic QR Code">${escHtml(tc('modal_ord_4'))}</option>
                  <option value="Specialty Mail-In Wellness Blood Kit">${escHtml(tc('modal_ord_5'))}</option>
                  <option value="Court / USCIS Immigration DNA Kit">${escHtml(tc('modal_ord_6'))}</option>
                </select>
              </div>
              <div class="form-group full">
                <label for="modalNotes">${escHtml(tc('modal_lbl_notes'))}</label>
                <textarea id="modalNotes" class="form-control" style="min-height:74px;" maxlength="800" placeholder="${escHtml(tc('modal_ph_notes'))}"></textarea>
              </div>
            </div>
            <div id="modalSecurityAlert" class="security-guard-alert" role="alert"></div>
            <div class="policy-mini-note">
              <strong>${escHtml(tc('modal_policy_prefix'))}</strong> ${escHtml(tc('modal_policy_body'))}
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">${escHtml(t('modal_submit'))}</button>
          </form>
          <div id="modalSuccessBox" style="display:none; text-align:center; padding: 18px 8px;">
            <div style="width:56px; height:56px; border-radius:50%; background:var(--teal-50); color:var(--teal-500); font-size:28px; display:flex; align-items:center; justify-content:center; margin:0 auto 14px;">✓</div>
            <h4 style="font-size:20px; margin-bottom:8px;">${escHtml(tc('modal_ok_title'))}</h4>
            <p style="font-size:14px; color:var(--ink-600); margin-bottom:18px;" id="modalSuccessSummary"></p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <a id="modalMailtoBtn" href="#" class="btn btn-primary btn-sm">${escHtml(tc('modal_ok_mail'))}</a>
              <a id="modalWhatsappBtn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escHtml(tc('modal_ok_wa'))}</a>
              <a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-navy btn-sm">${escHtml(tc('modal_ok_call'))}</a>
            </div>
          </div>
        </div>
      </div>
    `;
    if (wasOpen) modal.classList.add('open');

    document.getElementById('closeBookingModal').onclick = closeModal;
    modal.onclick = function (e) {
      if (e.target === modal) closeModal();
    };

    document.getElementById('quickBookingForm').onsubmit = function (e) {
      e.preventDefault();
      const alertBox = document.getElementById('modalSecurityAlert');
      alertBox.classList.remove('visible');

      if (document.getElementById('hp_booking_url').value) return;

      const name = document.getElementById('modalClientName').value.trim();
      const phone = document.getElementById('modalClientPhone').value.trim();
      const email = document.getElementById('modalClientEmail').value.trim();
      const date = document.getElementById('modalDate').value;
      const notes = document.getElementById('modalNotes').value.trim();

      if (!name || !phone || !email || !date) {
        alertBox.textContent = tc('modal_err_req');
        alertBox.classList.add('visible');
        return;
      }

      if (containsSensitiveSSN(notes) || containsSensitiveSSN(name)) {
        alertBox.textContent = tc('modal_err_ssn');
        alertBox.classList.add('visible');
        return;
      }

      const now = Date.now();
      if (now - lastSubmitTimestamp < 3000) return;
      lastSubmitTimestamp = now;

      const svc = document.getElementById('modalServiceName').value;
      const mode = document.getElementById('modalLocationMode').value;
      const time = document.getElementById('modalTime').value;
      const lang = document.getElementById('modalPrefLang').value;
      const orderType = document.getElementById('modalOrderType').value;

      const plainDetails = `Service: ${svc}\nMode: ${mode}\nPreferred Date/Time: ${date} (${time})\nClient Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPreferred Language: ${lang}\nOrder / Lab Source: ${orderType}\nNotes: ${notes}`;
      const subject = encodeURIComponent(`Appointment Request: ${svc} — ${name}`);
      const body = encodeURIComponent(plainDetails);

      document.getElementById('quickBookingForm').style.display = 'none';
      const box = document.getElementById('modalSuccessBox');
      box.style.display = 'block';
      document.getElementById('modalSuccessSummary').textContent =
        tc('modal_summary_tpl')
          .replace('{name}', name)
          .replace('{svc}', svc)
          .replace('{date}', date)
          .replace('{time}', time);
      document.getElementById('modalMailtoBtn').href = `mailto:${cfg.emailPrimary}?subject=${subject}&body=${body}`;
      const waBtn = document.getElementById('modalWhatsappBtn');
      if (waBtn) {
        waBtn.href = `https://wa.me/${encodeURIComponent(cfg.whatsappDigits)}?text=${encodeURIComponent('Mattexx LLC Appointment Request:\n' + plainDetails)}`;
      }
    };
  }

  function closeModal() {
    const m = document.getElementById('bookingModal');
    if (m) m.classList.remove('open');
  }

  function openBookingModal(serviceTitle, preselectOrderType) {
    ensureBookingModal(false);
    const m = document.getElementById('bookingModal');
    document.getElementById('quickBookingForm').style.display = 'block';
    document.getElementById('modalSuccessBox').style.display = 'none';
    const alertBox = document.getElementById('modalSecurityAlert');
    if (alertBox) alertBox.classList.remove('visible');

    document.getElementById('modalServiceName').value = serviceTitle || 'General Clinical / Testing Appointment';
    if (preselectOrderType) {
      const sel = document.getElementById('modalOrderType');
      if (sel) {
        for (let i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === preselectOrderType) {
            sel.selectedIndex = i;
            break;
          }
        }
      }
    }
    const dateInput = document.getElementById('modalDate');
    if (dateInput && !dateInput.value) {
      dateInput.valueAsDate = new Date();
    }
    m.classList.add('open');
  }
  window.openBookingModal = openBookingModal;

  /* ================= INTERACTIVE SERVICE CATALOG (4-LANG) ================= */
  let activeCategory = 'all';
  let searchQuery = '';

  function renderCatalogIfPresent() {
    const tabsMount = document.getElementById('catalogTabs');
    const gridMount = document.getElementById('catalogGrid');
    if (!tabsMount || !gridMount) return;

    tabsMount.innerHTML = window.SERVICE_CATEGORIES.map(cat => {
      const label = cat.label[currentLang] || cat.label.en;
      return `<button type="button" class="cat-tab ${activeCategory === cat.id ? 'active' : ''}" data-cat="${escHtml(cat.id)}">
        ${escHtml(cat.icon)} ${escHtml(label)}
      </button>`;
    }).join('');

    tabsMount.querySelectorAll('.cat-tab').forEach(btn => {
      btn.onclick = function () {
        const c = btn.getAttribute('data-cat');
        if (window.SERVICE_CATEGORIES.some(x => x.id === c)) {
          activeCategory = c;
          renderCatalogIfPresent();
        }
      };
    });

    const localizedList = window.SERVICES_CATALOG.map(getLocalizedCatalogItem);
    const filtered = localizedList.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch = !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        (item.origName && item.origName.toLowerCase().includes(q)) ||
        (item.origDesc && item.origDesc.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    const countEl = document.getElementById('catalogCount');
    if (countEl) {
      countEl.textContent = filtered.length === 1
        ? tc('cat_count_one')
        : tc('cat_count_many').replace('{n}', String(filtered.length));
    }

    if (filtered.length === 0) {
      gridMount.innerHTML = `
        <div class="pillar-card" style="grid-column: 1 / -1; text-align:center; padding: 48px 24px;">
          <h3 style="margin-bottom:8px;">${escHtml(tc('cat_empty_title'))}</h3>
          <p style="margin-bottom:16px;">${escHtml(tc('cat_empty_desc'))}</p>
          <div><a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-primary btn-sm">📞 ${escHtml(cfg.phonePrimary)}</a></div>
        </div>
      `;
      return;
    }

    gridMount.innerHTML = filtered.map(item => `
      <article class="service-card">
        <div>
          <div class="service-meta">
            <span class="tag tag-teal">${escHtml(item.badge)}</span>
            <div class="service-price" style="text-align:right;">
              ${escHtml(item.price)}
              <small>${escHtml(item.priceNote)}</small>
            </div>
          </div>
          <h3>${escHtml(item.name)}</h3>
          <p>${escHtml(item.desc)}</p>
        </div>
        <div class="service-footer">
          <span class="duration-pill">⏱ ${escHtml(item.duration)}</span>
          <button type="button" class="btn btn-primary btn-sm" data-open-booking="${escHtml(item.name + ' (' + item.price + ')')}">
            ${escHtml(tc('cat_book_btn'))}
          </button>
        </div>
      </article>
    `).join('');
  }
  window.renderCatalogIfPresent = renderCatalogIfPresent;

  /* ================= 1. SMART 3-STEP TEST FINDER WIZARD (4-LANG) ================= */
  let wizStep = 1;
  let wizGroupKey = null;
  let wizChoiceIdx = null;

  function renderTestWizard() {
    const mount = document.getElementById('smartTestWizard');
    if (!mount || !window.TEST_WIZARD_TREE) return;

    const wz = (window.WIZARD_I18N && window.WIZARD_I18N[currentLang]) || (window.WIZARD_I18N && window.WIZARD_I18N.en);
    const tree = (wz && wz.tree) || window.TEST_WIZARD_TREE;

    const stepsBar = `
      <div class="wizard-steps-bar" aria-hidden="true">
        <div class="wizard-step-pill ${wizStep >= 1 ? 'active' : ''}"></div>
        <div class="wizard-step-pill ${wizStep >= 2 ? 'active' : ''}"></div>
        <div class="wizard-step-pill ${wizStep >= 3 ? 'active' : ''}"></div>
      </div>
    `;

    if (wizStep === 1) {
      const keys = Object.keys(tree);
      mount.innerHTML = `
        ${stepsBar}
        <div style="font-size:12px; font-weight:800; color:var(--teal-500); text-transform:uppercase; letter-spacing:0.06em;">${escHtml(wz.step1_eyebrow)}</div>
        <h3 style="font-size:22px; margin:4px 0 6px;">${escHtml(wz.step1_title)}</h3>
        <p style="font-size:14.5px; color:var(--ink-600);">${escHtml(wz.step1_sub)}</p>
        <div class="wizard-options-grid">
          ${keys.map(k => {
            const g = tree[k];
            return `<button type="button" class="wizard-opt-btn" data-wiz-group="${escHtml(k)}">
              <strong>${escHtml(g.label)}</strong>
              <span>${escHtml(g.sub)}</span>
            </button>`;
          }).join('')}
        </div>
      `;
    } else if (wizStep === 2 && wizGroupKey && tree[wizGroupKey]) {
      const grp = tree[wizGroupKey];
      mount.innerHTML = `
        ${stepsBar}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="font-size:12px; font-weight:800; color:var(--teal-500); text-transform:uppercase; letter-spacing:0.06em;">${escHtml(wz.step2_prefix + grp.label)}</div>
          <button type="button" class="btn btn-outline btn-sm" data-wiz-reset="1" style="min-height:34px; padding:5px 12px; font-size:12.5px;">${escHtml(wz.step2_back)}</button>
        </div>
        <h3 style="font-size:21px; margin:6px 0 6px;">${escHtml(wz.step2_title)}</h3>
        <div class="wizard-options-grid">
          ${grp.choices.map((ch, idx) => `
            <button type="button" class="wizard-opt-btn" data-wiz-choice="${idx}">
              <strong>${escHtml(ch.title)}</strong>
              <span>${escHtml(ch.recService)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (wizStep === 3 && wizGroupKey != null && wizChoiceIdx != null && tree[wizGroupKey]) {
      const ch = tree[wizGroupKey].choices[wizChoiceIdx] || tree[wizGroupKey].choices[0];
      mount.innerHTML = `
        ${stepsBar}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="font-size:12px; font-weight:800; color:var(--teal-500); text-transform:uppercase; letter-spacing:0.06em;">${escHtml(wz.step3_eyebrow)}</div>
          <button type="button" class="btn btn-outline btn-sm" data-wiz-reset="1" style="min-height:34px; padding:5px 12px; font-size:12.5px;">${escHtml(wz.step3_reset)}</button>
        </div>
        <div class="wizard-result-box">
          <span class="tag tag-teal" style="margin-bottom:8px; display:inline-block;">${escHtml(wz.step3_tag)}</span>
          <h3 style="font-size:22px; margin-bottom:10px;">${escHtml(ch.recService)}</h3>
          <p style="font-size:14.5px; color:var(--ink-800); margin-bottom:18px;">
            <strong>${escHtml(wz.step3_prep_lbl)}</strong> ${escHtml(ch.prep)}
          </p>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-open-booking="${escHtml(ch.recService)}">${escHtml(wz.step3_book)}</button>
            <a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-outline">${escHtml(wz.step3_ask + cfg.phonePrimary)}</a>
          </div>
        </div>
      `;
    }
  }

  /* ================= 2. JACKSONVILLE & NE FLORIDA COVERAGE EXPLORER (4-LANG) ================= */
  let activeZoneId = 'duval';

  function renderCoverageExplorer() {
    const mount = document.getElementById('coverageExplorerMount');
    if (!mount || !window.COVERAGE_ZONES) return;

    const zd = (window.ZONES_I18N && window.ZONES_I18N[currentLang]) || (window.ZONES_I18N && window.ZONES_I18N.en);
    const list = (zd && zd.zones) || window.COVERAGE_ZONES;
    const current = list.find(z => z.id === activeZoneId) || list[0];

    mount.innerHTML = `
      <div class="coverage-explorer">
        <div class="zone-buttons" role="tablist" aria-label="Northeast Florida Service Counties">
          ${list.map(z => `
            <button type="button" class="zone-btn ${z.id === current.id ? 'active' : ''}" data-zone-id="${escHtml(z.id)}" role="tab" aria-selected="${z.id === current.id ? 'true' : 'false'}">
              <div>
                <strong>${escHtml(z.name)}</strong>
                <span>${escHtml(z.eta)}</span>
              </div>
              <div style="font-size:18px;">→</div>
            </button>
          `).join('')}
        </div>

        <div class="zone-detail-panel" role="tabpanel">
          <div>
            <span class="eyebrow" style="margin-bottom:12px;">${escHtml(current.badge)}</span>
            <h3>${escHtml(current.name)}</h3>
            <div style="font-size:15px; color:#5EEAD4; font-weight:700; margin-bottom:14px;">⏱ ${escHtml(current.eta)}</div>
            <p style="font-size:14.5px; color:#E2E8F0; margin-bottom:14px;">
              <strong style="color:#FFF;">${escHtml(zd.corridors_lbl)}</strong><br/>
              ${escHtml(current.corridors)}
            </p>
            <p style="font-size:13.8px; color:#CBD5E1; margin-bottom:22px;">
              <strong style="color:#FFF;">${escHtml(zd.policy_lbl)}</strong> ${escHtml(current.travelNote)}
            </p>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-open-booking="${escHtml('Mobile Dispatch — ' + current.name)}">${escHtml(zd.book_btn)}</button>
            <a href="${escHtml(cfg.phoneEmergencyHref)}" class="btn btn-urgent btn-sm">${escHtml(zd.urgent_btn + cfg.phoneEmergency)}</a>
          </div>
        </div>
      </div>
    `;
  }

  /* ================= 3. RESULTS TURNAROUND TIMELINE (4-LANG) ================= */
  function renderTurnaroundTimeline() {
    const mount = document.getElementById('turnaroundTimelineMount');
    if (!mount || !window.TURNAROUND_DATA) return;
    const td = window.TURNAROUND_DATA[currentLang] || window.TURNAROUND_DATA.en;

    mount.innerHTML = `
      <div class="section-head center">
        <span class="eyebrow eyebrow-light">${escHtml(td.eyebrow)}</span>
        <h2>${escHtml(td.title)}</h2>
        <p>${escHtml(td.sub)}</p>
      </div>
      <div class="turnaround-grid">
        ${td.items.map(it => `
          <article class="turnaround-card">
            <div class="turnaround-head">
              <span class="turnaround-icon">${escHtml(it.icon)}</span>
              <span class="tag ${escHtml(it.badgeClass)}">${escHtml(it.speed)}</span>
            </div>
            <h3>${escHtml(it.service)}</h3>
            <p>${escHtml(it.detail)}</p>
          </article>
        `).join('')}
      </div>
      <div class="alert-notice" style="margin-top:22px; margin-bottom:0;">
        ${escHtml(td.note)}
      </div>
    `;
  }

  /* ================= 4. INTERACTIVE CLINIC MAP & GPS DIRECTIONS (GOOGLE / APPLE / WAZE) ================= */
  function renderClinicMapDirections() {
    const mount = document.getElementById('clinicDirectionsMount');
    if (!mount || !window.CLINIC_MAP_DATA) return;
    const md = window.CLINIC_MAP_DATA[currentLang] || window.CLINIC_MAP_DATA.en;

    const gmapsUrl = 'https://www.google.com/maps/dir/?api=1&destination=5218+Jammes+Rd+Suite+B+13,+Jacksonville,+FL';
    const appleUrl = 'https://maps.apple.com/?daddr=5218+Jammes+Rd+Suite+B+13,+Jacksonville,+FL';
    const wazeUrl  = 'https://waze.com/ul?q=5218%20Jammes%20Rd%20Suite%20B%2013%20Jacksonville%20FL&navigate=yes';
    const embedSrc = 'https://www.google.com/maps?q=5218+Jammes+Rd+Suite+B+13,+Jacksonville,+FL&output=embed';

    mount.innerHTML = `
      <div class="section-head center">
        <span class="eyebrow eyebrow-light">${escHtml(md.eyebrow)}</span>
        <h2>${escHtml(md.title)}</h2>
        <p>${escHtml(md.sub)}</p>
      </div>
      <div class="clinic-map-shell">
        <div style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
          <div>
            <div class="addr-copy-bar">
              <div>
                <div style="font-size:11.5px; font-weight:700; color:var(--teal-600); text-transform:uppercase;">${escHtml(md.addr_lbl)}</div>
                <div style="font-size:16.5px; font-weight:800; color:var(--heading-color);">${escHtml(cfg.addressPrimary)}</div>
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="copyClinicAddrBtn" style="min-height:36px; padding:6px 12px; font-size:12.5px;">${escHtml(md.copy_btn)}</button>
            </div>

            <div class="gps-actions-grid">
              <a href="${escHtml(gmapsUrl)}" target="_blank" rel="noopener noreferrer" class="gps-btn primary-gps">${escHtml(md.gmaps_btn)}</a>
              <a href="${escHtml(appleUrl)}" target="_blank" rel="noopener noreferrer" class="gps-btn">${escHtml(md.apple_btn)}</a>
              <a href="${escHtml(wazeUrl)}" target="_blank" rel="noopener noreferrer" class="gps-btn">${escHtml(md.waze_btn)}</a>
            </div>

            <h3 style="font-size:18px; margin-bottom:10px;">${escHtml(md.hours_title)}</h3>
            <ul style="display:grid; gap:9px; font-size:13.8px; color:var(--ink-600);">
              <li>${escHtml(md.hours_1)}</li>
              <li>${escHtml(md.hours_2)}</li>
              <li>${escHtml(md.hours_3)}</li>
            </ul>
          </div>

          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:8px;">
            <button type="button" class="btn btn-primary btn-sm" data-open-booking="In-Office Appointment — Jacksonville Clinic">${escHtml(md.book_here)}</button>
            <a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-navy btn-sm">📞 ${escHtml(cfg.phonePrimary)}</a>
          </div>
        </div>

        <div class="map-frame-box">
          <iframe
            title="Mattexx LLC Clinic Location — 5218 Jammes Rd Suite B 13, Jacksonville, FL 32218"
            src="${escHtml(embedSrc)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen></iframe>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById('copyClinicAddrBtn');
    if (copyBtn) {
      copyBtn.onclick = function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cfg.addressPrimary).catch(function () {});
        }
        copyBtn.textContent = md.copied_msg;
        setTimeout(function () {
          copyBtn.textContent = md.copy_btn;
        }, 2400);
      };
    }
  }

  /* ================= 5. ALL-IN-ONE CORPORATE NEW-HIRE BUNDLES (4-LANG) ================= */
  function renderCorporateBundles() {
    const mount = document.getElementById('corporateBundlesMount');
    if (!mount || !window.CORPORATE_BUNDLES_DATA) return;
    const bd = window.CORPORATE_BUNDLES_DATA[currentLang] || window.CORPORATE_BUNDLES_DATA.en;

    mount.innerHTML = `
      <div class="section-head center">
        <span class="eyebrow eyebrow-light">${escHtml(bd.eyebrow)}</span>
        <h2>${escHtml(bd.title)}</h2>
        <p>${escHtml(bd.sub)}</p>
      </div>
      <div class="bundles-grid">
        ${bd.bundles.map((b, idx) => `
          <article class="bundle-card ${idx === 0 ? 'featured' : ''}">
            <div>
              <span class="tag ${escHtml(b.badgeClass)}">${escHtml(b.badge)}</span>
              <h3 style="font-size:21px; margin-top:12px;">${escHtml(b.name)}</h3>
              <div class="bundle-price-row">
                <span class="bundle-price">${escHtml(b.price)}</span>
                <span style="font-size:12.8px; font-weight:700; color:var(--teal-600);">${escHtml(b.priceSub)}</span>
              </div>
              <p style="font-size:14px; color:var(--ink-600); margin:0;">${escHtml(b.desc)}</p>
              <ul class="bundle-list">
                ${b.features.map(f => `<li>${escHtml(f)}</li>`).join('')}
              </ul>
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;" data-open-booking="${escHtml(b.bookingName)}" data-order-source="Employer / DOT / TPA Authorization">
              ${escHtml(bd.cta_btn)}
            </button>
          </article>
        `).join('')}
      </div>
      <div class="alert-notice" style="margin-top:24px; margin-bottom:0;">
        ${escHtml(bd.volume_note)}
      </div>
    `;
  }

  /* ================= 6. PHOTO / PDF QUOTE & LAB ORDER UPLOADER (HOSTINGER PHP + WHATSAPP/EMAIL) ================= */
  function mountSingleUploadCard(mountId, presetKey) {
    const mount = document.getElementById(mountId);
    if (!mount || !window.DOC_UPLOAD_DATA) return;

    const ud = window.DOC_UPLOAD_DATA[currentLang] || window.DOC_UPLOAD_DATA.en;
    const cfgPreset = ud[presetKey] || ud.translation;
    const pfx = mountId;

    const directWaMsg = presetKey === 'laborder'
      ? 'Hello Mattexx LLC! I would like to send a photo/PDF of my lab order or blood kit for verification.'
      : 'Hello Mattexx LLC! I would like to send a photo/PDF of my document for an exact translation quote.';
    const directWaHref = `https://wa.me/${encodeURIComponent(cfg.whatsappDigits)}?text=${encodeURIComponent(directWaMsg)}`;

    mount.innerHTML = `
      <div class="pillar-card" style="padding:30px 26px; border:1.5px solid var(--teal-500);">
        <div class="grid-2" style="align-items:start; gap:28px;">
          <div>
            <span class="eyebrow eyebrow-light">${escHtml(cfgPreset.eyebrow)}</span>
            <h2 style="font-size:26px; margin-bottom:12px;">${escHtml(cfgPreset.title)}</h2>
            <p style="color:var(--ink-600); font-size:14.8px; margin-bottom:18px;">${escHtml(cfgPreset.sub)}</p>
            <a href="${escHtml(directWaHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
              ${escHtml(ud.wa_direct_btn)}
            </a>
          </div>

          <div>
            <form id="${pfx}_form" novalidate>
              <div class="hp-trap" aria-hidden="true">
                <input type="text" id="${pfx}_hp" name="hp_doc_trap" tabindex="-1" autocomplete="off" />
              </div>
              <div class="form-grid">
                <div class="form-group full">
                  <label for="${pfx}_type">${escHtml(cfgPreset.type_lbl)}</label>
                  <select id="${pfx}_type" name="doc_type" class="form-control">
                    ${cfgPreset.types.map(opt => `<option value="${escHtml(opt)}">${escHtml(opt)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label for="${pfx}_name">${escHtml(ud.name_lbl)}</label>
                  <input type="text" id="${pfx}_name" name="client_name" class="form-control" maxlength="100" required />
                </div>
                <div class="form-group">
                  <label for="${pfx}_phone">${escHtml(ud.phone_lbl)}</label>
                  <input type="tel" id="${pfx}_phone" name="client_phone" class="form-control" placeholder="(904) 000-0000" maxlength="30" required />
                </div>
                <div class="form-group full">
                  <label for="${pfx}_email">${escHtml(ud.email_lbl)}</label>
                  <input type="email" id="${pfx}_email" name="client_email" class="form-control" maxlength="120" required />
                </div>
                <div class="form-group full">
                  <label for="${pfx}_file">${escHtml(ud.file_lbl)}</label>
                  <div class="upload-dropzone">
                    <input type="file" id="${pfx}_file" name="attachment" accept=".pdf,image/jpeg,image/png,image/webp,.doc,.docx" />
                    <div style="font-weight:700; font-size:14px; color:var(--heading-color);">${escHtml(ud.drop_hint)}</div>
                    <div id="${pfx}_chip" style="display:none;" class="upload-file-chip"></div>
                  </div>
                </div>
                <div class="form-group full">
                  <label for="${pfx}_notes">${escHtml(ud.notes_lbl)}</label>
                  <input type="text" id="${pfx}_notes" name="notes" class="form-control" maxlength="500" placeholder="${escHtml(ud.notes_ph)}" />
                </div>
              </div>
              <div id="${pfx}_alert" class="security-guard-alert" role="alert"></div>
              <button type="submit" class="btn btn-primary" style="width:100%; margin-top:14px;">${escHtml(ud.submit_btn)}</button>
            </form>

            <div id="${pfx}_ok" style="display:none; text-align:center; padding:18px 8px;">
              <div style="width:52px; height:52px; border-radius:50%; background:var(--teal-50); color:var(--teal-500); font-size:26px; display:flex; align-items:center; justify-content:center; margin:0 auto 12px;">✓</div>
              <h4 id="${pfx}_ok_title" style="font-size:19px; margin-bottom:8px;"></h4>
              <p id="${pfx}_ok_desc" style="font-size:13.8px; color:var(--ink-600); margin-bottom:16px;"></p>
              <div id="${pfx}_ok_actions" style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                <a id="${pfx}_wa_btn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escHtml(ud.ok_wa_btn)}</a>
                <a id="${pfx}_mail_btn" href="#" class="btn btn-navy btn-sm">${escHtml(ud.ok_mail_btn)}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const fileInput = document.getElementById(`${pfx}_file`);
    const chip = document.getElementById(`${pfx}_chip`);
    const alertBox = document.getElementById(`${pfx}_alert`);
    const form = document.getElementById(`${pfx}_form`);

    if (fileInput && chip) {
      fileInput.onchange = function () {
        alertBox.classList.remove('visible');
        const f = fileInput.files && fileInput.files[0];
        if (!f) {
          chip.style.display = 'none';
          return;
        }
        const okExt = /\.(pdf|jpe?g|png|webp|docx?)$/i.test(f.name);
        if (!okExt) {
          alertBox.textContent = ud.err_file_type;
          alertBox.classList.add('visible');
          fileInput.value = '';
          chip.style.display = 'none';
          return;
        }
        if (f.size > 10 * 1024 * 1024) {
          alertBox.textContent = ud.err_file_size;
          alertBox.classList.add('visible');
          fileInput.value = '';
          chip.style.display = 'none';
          return;
        }
        const mb = (f.size / (1024 * 1024)).toFixed(2);
        chip.textContent = `📎 ${ud.file_ready} ${f.name} (${mb} MB)`;
        chip.style.display = 'inline-flex';
      };
    }

    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        alertBox.classList.remove('visible');
        if (document.getElementById(`${pfx}_hp`).value) return;

        const name = document.getElementById(`${pfx}_name`).value.trim();
        const phone = document.getElementById(`${pfx}_phone`).value.trim();
        const email = document.getElementById(`${pfx}_email`).value.trim();
        const docType = document.getElementById(`${pfx}_type`).value;
        const notes = document.getElementById(`${pfx}_notes`).value.trim();
        const f = fileInput && fileInput.files ? fileInput.files[0] : null;

        if (!name || !phone || !email) {
          alertBox.textContent = ud.err_req;
          alertBox.classList.add('visible');
          return;
        }
        if (containsSensitiveSSN(notes) || containsSensitiveSSN(name)) {
          alertBox.textContent = tc('modal_err_ssn');
          alertBox.classList.add('visible');
          return;
        }

        const fileLabel = f ? f.name : 'Document / Photo';
        const summaryText = `Request: ${docType}\nClient: ${name}\nPhone: ${phone}\nEmail: ${email}\nFile: ${fileLabel}\nNotes: ${notes}`;

        function showChannelFallback() {
          form.style.display = 'none';
          const okBox = document.getElementById(`${pfx}_ok`);
          okBox.style.display = 'block';
          document.getElementById(`${pfx}_ok_title`).textContent = ud.ok_ready_title;
          document.getElementById(`${pfx}_ok_desc`).textContent = ud.ok_ready_desc.replace('{file}', fileLabel);
          document.getElementById(`${pfx}_wa_btn`).href =
            `https://wa.me/${encodeURIComponent(cfg.whatsappDigits)}?text=${encodeURIComponent('Mattexx LLC Photo/PDF Submission:\n' + summaryText)}`;
          document.getElementById(`${pfx}_mail_btn`).href =
            `mailto:${cfg.emailPrimary}?subject=${encodeURIComponent(docType + ' — ' + name)}&body=${encodeURIComponent(summaryText + '\n\n(Please attach your file: ' + fileLabel + ')')}`;
        }

        // Try Hostinger PHP multipart endpoint first; gracefully fall back on GitHub Pages static host
        if (window.fetch && window.FormData) {
          const fd = new FormData(form);
          fetch('api/upload-quote.php', { method: 'POST', body: fd })
            .then(function (r) {
              if (!r.ok) throw new Error('Static host');
              return r.json();
            })
            .then(function (data) {
              if (data && data.ok) {
                form.style.display = 'none';
                const okBox = document.getElementById(`${pfx}_ok`);
                okBox.style.display = 'block';
                document.getElementById(`${pfx}_ok_title`).textContent = ud.ok_hostinger_title;
                document.getElementById(`${pfx}_ok_desc`).textContent = ud.ok_hostinger_desc;
                document.getElementById(`${pfx}_ok_actions`).style.display = 'none';
              } else {
                showChannelFallback();
              }
            })
            .catch(function () {
              showChannelFallback();
            });
        } else {
          showChannelFallback();
        }
      };
    }
  }

  function renderDocUploadModules() {
    mountSingleUploadCard('docQuoteUploadMount', 'translation');
    mountSingleUploadCard('labOrderUploadMount', 'laborder');
  }

  /* ================= 7. SMART 404 LEGACY GOOGLE URL RESCUE (4-LANG) ================= */
  function detectLegacyUrlRecommendation(rawPath) {
    const p = String(rawPath || '').toLowerCase();
    if (/dna|paternity|maternity|immigration|sibling|twin/.test(p)) {
      return { title: 'DNA & Relationship Testing (Legal, USCIS & Informational)', href: 'services.html?cat=dna' };
    }
    if (/blood|phlebotomy|titer|wellness|cbc|lipid|heavy-metal/.test(p)) {
      return { title: 'Clinical Phlebotomy, Specialty Kits & Lab Draws', href: 'services.html?cat=phlebotomy' };
    }
    if (/fingerprint|livescan|i-9|i9|everify|background/.test(p)) {
      return { title: 'Electronic LiveScan Fingerprinting & Form I-9 / E-Verify', href: 'services.html?cat=fingerprinting' };
    }
    if (/notary|translat|interpret|spanish|creole|french|courier/.test(p)) {
      return { title: 'Florida Notary Public, Document Translation & Multilingual Support', href: 'multilingual-notary.html' };
    }
    if (/respirator|fit-test|osha|glucose|blood-pressure/.test(p)) {
      return { title: 'Occupational Health & OSHA Respirator Fit Testing', href: 'services.html?cat=occupational' };
    }
    if (/mobile|emergency|after-hours|on-site/.test(p)) {
      return { title: '24/7 Emergency & Scheduled Mobile On-Site Testing', href: 'mobile-testing.html' };
    }
    if (/employer|corporate|tpa/.test(p)) {
      return { title: 'Employer, DOT & TPA Corporate Solutions', href: 'employers.html' };
    }
    if (/about-3|privacy|policy|cancel|terms/.test(p)) {
      return { title: 'Privacy Policy, HIPAA Confidentiality & 24h Cancellation Terms', href: 'privacy-terms.html' };
    }
    if (/contact|intake|about/.test(p)) {
      return { title: 'About Mattexx LLC, Jacksonville Map & Contact Intake', href: 'about-contact.html' };
    }
    if (/dot|drug|alcohol|urine|breath|hair|nail|saliva|booking|service|shop|product/.test(p)) {
      return { title: 'DOT & Non-DOT Drug, Alcohol & Clinical Booking Catalog', href: 'services.html' };
    }
    return null;
  }

  function renderSmart404Rescue() {
    const mount = document.getElementById('smart404Mount');
    if (!mount || !window.SMART_404_DATA) return;

    const sd = window.SMART_404_DATA[currentLang] || window.SMART_404_DATA.en;
    const matched = detectLegacyUrlRecommendation(window.location.pathname + ' ' + window.location.search);

    mount.innerHTML = `
      <div class="pillar-card" style="padding:36px 28px; max-width:920px; margin:0 auto;">
        <span class="eyebrow eyebrow-light">${escHtml(sd.eyebrow)}</span>
        <h1 style="font-size:32px; margin:8px 0 12px;">${escHtml(sd.title)}</h1>
        <p style="font-size:15.5px; color:var(--ink-600); margin-bottom:24px;">${escHtml(sd.sub)}</p>

        ${matched ? `
          <div class="rescue-match-box">
            <div>
              <span class="tag tag-teal" style="margin-bottom:6px; display:inline-block;">${escHtml(sd.match_tag)}</span>
              <h3 style="font-size:20px; margin:0;">${escHtml(matched.title)}</h3>
            </div>
            <a href="${escHtml(matched.href)}" class="btn btn-primary">${escHtml(sd.match_btn)}</a>
          </div>
        ` : ''}

        <div class="search-box" style="max-width:100%; margin-bottom:20px;">
          <span class="search-icon">🔍</span>
          <input type="text" id="rescue404Search" placeholder="${escHtml(sd.search_ph)}" maxlength="80" />
        </div>

        <div id="rescue404Results" class="grid-2" style="gap:14px; margin-bottom:26px;"></div>

        <div style="display:flex; gap:12px; flex-wrap:wrap; padding-top:18px; border-top:1px solid var(--border); justify-content:space-between; align-items:center;">
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="services.html" class="btn btn-primary">${escHtml(sd.cat_btn)}</a>
            <a href="index.html" class="btn btn-outline">${escHtml(sd.home_btn)}</a>
          </div>
          <div>
            <div style="font-size:12px; font-weight:700; color:var(--ink-500); margin-bottom:4px;">${escHtml(sd.urgent_lbl)}</div>
            <a href="${escHtml(cfg.phoneEmergencyHref)}" class="btn btn-urgent btn-sm">📞 ${escHtml(cfg.phoneEmergency)}</a>
          </div>
        </div>
      </div>
    `;

    const sInput = document.getElementById('rescue404Search');
    const rBox = document.getElementById('rescue404Results');

    function update404List(q) {
      if (!rBox || !window.SERVICES_CATALOG) return;
      const list = window.SERVICES_CATALOG.map(getLocalizedCatalogItem);
      const cleanQ = String(q || '').trim().toLowerCase();
      const topMatches = (cleanQ
        ? list.filter(it =>
            it.name.toLowerCase().includes(cleanQ) ||
            it.desc.toLowerCase().includes(cleanQ) ||
            (it.origName && it.origName.toLowerCase().includes(cleanQ)))
        : list.slice(0, 6)
      ).slice(0, 6);

      rBox.innerHTML = topMatches.map(it => `
        <a href="services.html?cat=${escHtml(it.category)}" class="chat-action-link" style="padding:14px 16px;">
          <div>
            <div style="font-size:14.5px; font-weight:800; color:var(--heading-color);">${escHtml(it.name)}</div>
            <div style="font-size:12.5px; color:var(--teal-600); font-weight:700;">${escHtml(it.price)} · ${escHtml(it.duration)}</div>
          </div>
          <span>→</span>
        </a>
      `).join('');
    }

    update404List('');
    if (sInput) {
      sInput.oninput = function (e) {
        update404List(e.target.value);
      };
    }
  }

  /* ================= 8. MOBILE & TRANSLATION CALCULATORS (CSP-SAFE) ================= */
  function initCalculators() {
    const estService = document.getElementById('estService');
    const estMiles = document.getElementById('estMiles');
    const estDonors = document.getElementById('estDonors');
    const estResult = document.getElementById('estResult');

    function updateMobileEst() {
      if (!estService || !estResult) return;
      const base = parseFloat(estService.value || 60);
      const miles = Math.max(0, Math.min(500, parseFloat(estMiles.value || 0)));
      const donors = Math.max(1, Math.min(200, parseInt(estDonors.value || 1, 10)));
      const total = base + ((donors - 1) * 35) + (miles * 0.55);
      estResult.textContent = '$' + total.toFixed(2);
    }

    if (estService && estMiles && estDonors) {
      estService.addEventListener('change', updateMobileEst);
      estMiles.addEventListener('input', updateMobileEst);
      estDonors.addEventListener('input', updateMobileEst);
      updateMobileEst();
    }

    const transType = document.getElementById('transType');
    const transWords = document.getElementById('transWords');
    const transRush = document.getElementById('transRush');
    const transTotal = document.getElementById('transTotal');

    function updateTransEst() {
      if (!transType || !transTotal) return;
      const minFee = parseFloat(transType.value || 25);
      const words = Math.max(0, Math.min(500000, parseInt(transWords.value || 0, 10)));
      const mult = parseFloat(transRush.value || 1);
      const total = Math.max(minFee, words * 0.10) * mult;
      transTotal.textContent = '$' + total.toFixed(2);
    }

    if (transType && transWords && transRush) {
      transType.addEventListener('change', updateTransEst);
      transWords.addEventListener('input', updateTransEst);
      transRush.addEventListener('change', updateTransEst);
      updateTransEst();
    }
  }

  /* ================= 9. HARDENED PAGE FORMS (EMPLOYER & CONTACT) ================= */
  function bindHardenedForm(formId, successId, subjectPrefix) {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);
    if (!form || !success) return;

    if (!form.querySelector('.hp-trap')) {
      const hpDiv = document.createElement('div');
      hpDiv.className = 'hp-trap';
      hpDiv.setAttribute('aria-hidden', 'true');
      hpDiv.innerHTML = `<label>Leave empty<input type="text" name="hp_org_website" tabindex="-1" autocomplete="off" /></label>`;
      form.prepend(hpDiv);
    }

    let secAlert = form.querySelector('.security-guard-alert');
    if (!secAlert) {
      secAlert = document.createElement('div');
      secAlert.className = 'security-guard-alert';
      secAlert.setAttribute('role', 'alert');
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) form.insertBefore(secAlert, submitBtn);
      else form.appendChild(secAlert);
    }

    form.onsubmit = function (e) {
      e.preventDefault();
      secAlert.classList.remove('visible');

      const fd = new FormData(form);
      if (fd.get('hp_org_website')) return;

      const lines = [];
      for (const [k, v] of fd.entries()) {
        if (k === 'hp_org_website') continue;
        const val = String(v || '').trim();
        if (containsSensitiveSSN(val)) {
          secAlert.textContent = tc('modal_err_ssn');
          secAlert.classList.add('visible');
          return;
        }
        if (val) lines.push(`${k}: ${val}`);
      }

      const now = Date.now();
      if (now - lastSubmitTimestamp < 3000) return;
      lastSubmitTimestamp = now;

      const subject = encodeURIComponent(subjectPrefix || 'Mattexx LLC Website Inquiry');
      const body = encodeURIComponent(lines.join('\n'));
      form.style.display = 'none';
      success.style.display = 'block';
      const mailLink = success.querySelector('[data-mailto]');
      if (mailLink) {
        mailLink.href = `mailto:${cfg.emailPrimary}?subject=${subject}&body=${body}`;
      }
    };
  }

  /* ================= DISCREET FOOTER NOTE & EXECUTIVE WEB STUDIO MODAL ================= */
  function renderFooterWebNoteHtml() {
    if (!window.WEB_STUDIO_PROMO) return '';
    try {
      if (sessionStorage.getItem('mattexx_hide_web_note') === '1') return '';
    } catch (e) {}
    const wp = window.WEB_STUDIO_PROMO[currentLang] || window.WEB_STUDIO_PROMO.en;
    return `
      <div class="web-promo-note" id="footerWebPromoNote" role="region" aria-label="Web Design Inquiry">
        <div class="web-promo-note-text">
          <strong style="color:#FFFFFF;">${escHtml(wp.note_q)}</strong>
          <span style="color:#94A3B8;">${escHtml(wp.note_sub)}</span>
        </div>
        <div class="web-promo-note-actions">
          <button type="button" class="btn-web-yes" data-open-web-promo="1">${escHtml(wp.btn_yes)}</button>
          <button type="button" class="btn-web-no" id="dismissWebNoteBtn">${escHtml(wp.btn_no)}</button>
        </div>
      </div>
    `;
  }

  function closeWebPromoModal() {
    const m = document.getElementById('webPromoModal');
    if (m) m.classList.remove('open');
  }

  function openWebPromoModal() {
    ensureWebPromoModal(false);
    const m = document.getElementById('webPromoModal');
    if (!m) return;
    const f = document.getElementById('webStudioLeadForm');
    const ok = document.getElementById('webStudioLeadOk');
    const al = document.getElementById('webStudioAlert');
    if (f) f.style.display = 'block';
    if (ok) ok.style.display = 'none';
    if (al) al.classList.remove('visible');
    m.classList.add('open');
  }

  function ensureWebPromoModal(forceRefresh) {
    if (!window.WEB_STUDIO_PROMO) return;
    let modal = document.getElementById('webPromoModal');
    const wasOpen = modal && modal.classList.contains('open');
    if (modal && !forceRefresh) return;
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'webPromoModal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
    }

    const wp = window.WEB_STUDIO_PROMO[currentLang] || window.WEB_STUDIO_PROMO.en;
    const waDirect = `https://wa.me/${encodeURIComponent(cfg.whatsappDigits)}?text=${encodeURIComponent(wp.wa_prefill)}`;
    const smsDirect = `${cfg.smsHref}?body=${encodeURIComponent(wp.wa_prefill)}`;

    modal.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="webPromoModalTitle">
        <div class="modal-header web-studio-header">
          <div>
            <span style="font-size:11.5px; font-weight:700; color:#A5F3FC; text-transform:uppercase; letter-spacing:0.06em;">${escHtml(wp.badge)}</span>
            <h3 id="webPromoModalTitle" style="margin-top:4px;">${escHtml(wp.title)}</h3>
          </div>
          <button type="button" class="modal-close" id="closeWebPromoBtn" aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <p style="font-size:14.2px; color:var(--ink-600); margin-bottom:14px;">${escHtml(wp.desc)}</p>

          <div class="web-studio-perks">
            <div>${escHtml(wp.perk_1)}</div>
            <div>${escHtml(wp.perk_2)}</div>
            <div>${escHtml(wp.perk_3)}</div>
          </div>

          <div class="web-studio-cta-grid">
            <a href="${escHtml(waDirect)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="justify-content:center;">${escHtml(wp.wa_btn)}</a>
            <a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-navy btn-sm" style="justify-content:center;">${escHtml(wp.call_btn)}</a>
          </div>
          <div style="text-align:center; margin-bottom:16px;">
            <a href="${escHtml(smsDirect)}" style="font-size:13px; font-weight:700; color:var(--teal-600); text-decoration:underline;">${escHtml(wp.sms_btn)}</a>
          </div>

          <div style="border-top:1px solid var(--border); padding-top:14px;">
            <div style="font-size:13.2px; font-weight:800; color:var(--heading-color); margin-bottom:10px;">${escHtml(wp.form_title)}</div>
            <form id="webStudioLeadForm" novalidate>
              <div class="hp-trap" aria-hidden="true">
                <input type="text" id="hp_web_studio" tabindex="-1" autocomplete="off" />
              </div>
              <div class="form-grid">
                <div class="form-group">
                  <label for="wsName">${escHtml(wp.lbl_name)}</label>
                  <input type="text" id="wsName" class="form-control" placeholder="${escHtml(wp.ph_name)}" maxlength="100" required />
                </div>
                <div class="form-group">
                  <label for="wsPhone">${escHtml(wp.lbl_phone)}</label>
                  <input type="tel" id="wsPhone" class="form-control" placeholder="(201) 877-9868" maxlength="30" required />
                </div>
                <div class="form-group full">
                  <label for="wsGoal">${escHtml(wp.lbl_goal)}</label>
                  <input type="text" id="wsGoal" class="form-control" placeholder="${escHtml(wp.ph_goal)}" maxlength="280" />
                </div>
              </div>
              <div id="webStudioAlert" class="security-guard-alert" role="alert"></div>
              <button type="submit" class="btn btn-outline" style="width:100%; margin-top:12px;">${escHtml(wp.submit_btn)}</button>
            </form>

            <div id="webStudioLeadOk" style="display:none; text-align:center; padding:14px 6px;">
              <div style="font-size:22px; color:var(--teal-500); font-weight:800; margin-bottom:6px;">✓ ${escHtml(wp.ok_title)}</div>
              <p style="font-size:13.5px; color:var(--ink-600); margin-bottom:14px;">${escHtml(wp.ok_desc)}</p>
              <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                <a id="wsOkWaBtn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escHtml(wp.ok_wa)}</a>
                <a id="wsOkMailBtn" href="#" class="btn btn-navy btn-sm">${escHtml(wp.ok_mail)}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    if (wasOpen) modal.classList.add('open');

    document.getElementById('closeWebPromoBtn').onclick = closeWebPromoModal;
    modal.onclick = function (e) {
      if (e.target === modal) closeWebPromoModal();
    };

    document.getElementById('webStudioLeadForm').onsubmit = function (e) {
      e.preventDefault();
      const al = document.getElementById('webStudioAlert');
      al.classList.remove('visible');
      if (document.getElementById('hp_web_studio').value) return;

      const name = document.getElementById('wsName').value.trim();
      const phone = document.getElementById('wsPhone').value.trim();
      const goal = document.getElementById('wsGoal').value.trim();

      if (!name || !phone) {
        al.textContent = wp.err_req;
        al.classList.add('visible');
        return;
      }

      const leadMsg = `[WEB DESIGN LEAD — Custom Website Inquiry]\nClient / Business: ${name}\nPhone / WhatsApp: ${phone}\nProject Idea: ${goal || 'Similar to Mattexx LLC website'}`;
      document.getElementById('webStudioLeadForm').style.display = 'none';
      document.getElementById('webStudioLeadOk').style.display = 'block';
      document.getElementById('wsOkWaBtn').href = `https://wa.me/${encodeURIComponent(cfg.whatsappDigits)}?text=${encodeURIComponent(leadMsg)}`;
      document.getElementById('wsOkMailBtn').href = `mailto:${cfg.emailPrimary}?subject=${encodeURIComponent('[WEB DESIGN INQUIRY] ' + name)}&body=${encodeURIComponent(leadMsg)}`;
    };
  }

  /* ================= GLOBAL DELEGATED EVENT LISTENERS (ZERO INLINE JS) ================= */
  document.addEventListener('click', function (e) {
    const webPromoTrigger = e.target.closest('[data-open-web-promo]');
    if (webPromoTrigger) {
      e.preventDefault();
      openWebPromoModal();
      return;
    }
    const bookTrigger = e.target.closest('[data-open-booking]');
    if (bookTrigger) {
      e.preventDefault();
      const svc = bookTrigger.getAttribute('data-open-booking');
      const orderType = bookTrigger.getAttribute('data-order-source') || null;
      openBookingModal(svc, orderType);
      return;
    }

    const wizGrpBtn = e.target.closest('[data-wiz-group]');
    if (wizGrpBtn) {
      wizGroupKey = wizGrpBtn.getAttribute('data-wiz-group');
      wizStep = 2;
      renderTestWizard();
      return;
    }
    const wizChoiceBtn = e.target.closest('[data-wiz-choice]');
    if (wizChoiceBtn) {
      wizChoiceIdx = parseInt(wizChoiceBtn.getAttribute('data-wiz-choice'), 10);
      wizStep = 3;
      renderTestWizard();
      return;
    }
    const wizResetBtn = e.target.closest('[data-wiz-reset]');
    if (wizResetBtn) {
      wizStep = 1;
      wizGroupKey = null;
      wizChoiceIdx = null;
      renderTestWizard();
      return;
    }

    const zoneBtn = e.target.closest('[data-zone-id]');
    if (zoneBtn) {
      activeZoneId = zoneBtn.getAttribute('data-zone-id');
      renderCoverageExplorer();
      return;
    }

    const nav = document.getElementById('mainNav');
    const menuBtn = document.getElementById('mobileMenuBtn');
    if (nav && nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menuBtn) {
      nav.classList.remove('open');
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      }
    }

    const pop = document.getElementById('chatPopover');
    const fab = document.getElementById('chatFabBtn');
    if (pop && pop.classList.contains('open') && !pop.contains(e.target) && (!fab || !fab.contains(e.target))) {
      pop.classList.remove('open');
      if (fab) fab.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeWebPromoModal();
      const nav = document.getElementById('mainNav');
      const btn = document.getElementById('mobileMenuBtn');
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (btn) btn.textContent = '☰';
      }
      const pop = document.getElementById('chatPopover');
      if (pop) pop.classList.remove('open');
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    try {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('cat');
      if (catParam && window.SERVICE_CATEGORIES.some(c => c.id === catParam)) {
        activeCategory = catParam;
      }
    } catch (e) {}

    refreshAllLocalizedUI();
    initCalculators();

    bindHardenedForm('employerForm', 'employerSuccess', 'B2B Employer / TPA Account Inquiry — Mattexx LLC');
    bindHardenedForm('contactIntakeForm', 'contactSuccess', 'Website Contact / Pre-Visit Intake — Mattexx LLC');

    const searchInput = document.getElementById('catalogSearch');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        searchQuery = String(e.target.value || '').slice(0, 80);
        renderCatalogIfPresent();
      });
    }
  });
})();
