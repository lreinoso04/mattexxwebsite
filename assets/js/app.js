/* ==========================================================================
   MATTEXX LLC — HARDENED PRODUCTION UI & SECURITY CONTROLLER
   - Strict CSP Compatible (Zero Inline Scripts / Zero Inline Event Handlers)
   - XSS Output Escaping + URL Param Whitelisting
   - Honeypot Anti-Spam + Rate Cooldown + HIPAA/SSN Input Guardrail
   - Light/Dark Theme, ADA Font Scaling (A-/A/A+), 4-Lang I18N
   - Smart 3-Step Test Finder, Coverage Explorer, Calculators & WhatsApp Widget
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
    // Matches formatted SSN 123-45-6789 or label "SSN: 123456789"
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

  function t(key) {
    const dict = window.I18N_DICTIONARY[currentLang] || window.I18N_DICTIONARY.en;
    return dict[key] || window.I18N_DICTIONARY.en[key] || key;
  }

  function currentPage() {
    const p = window.location.pathname.split('/').pop() || 'index.html';
    return p.toLowerCase();
  }

  function getHeaderLogoSrc() {
    return currentTheme === 'dark'
      ? 'assets/logos/mattexx-logo-dark-bg.png'
      : 'assets/logos/mattexx-logo-primary.png';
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
                <img src="assets/logos/mattexx-logo-original-full-dark-bg.png" alt="Mattexx LLC — Testing. Identification. Confidence." class="footer-logo" width="232" height="194" />
                <p style="font-size: 14px; margin-bottom: 14px; color: #E2E8F0; font-weight: 600;" data-i18n="footer_tagline">${escHtml(t('footer_tagline'))}</p>
                <p style="font-size: 13.5px; color: #94A3B8; line-height: 1.55;">
                  Certified DOT 49 CFR Part 40 specimen collection, clinical phlebotomy, DNA testing, LiveScan fingerprinting, Florida Notary &amp; multilingual support in Jacksonville, FL.
                </p>
              </div>

              <div class="footer-col">
                <h4>Core Services</h4>
                <div class="footer-links">
                  <a href="services.html?cat=drug-alcohol">DOT &amp; Non-DOT Drug / Alcohol</a>
                  <a href="services.html?cat=dna">DNA &amp; Relationship Testing</a>
                  <a href="services.html?cat=phlebotomy">Clinical Phlebotomy &amp; Blood Draws</a>
                  <a href="services.html?cat=fingerprinting">LiveScan Fingerprinting &amp; E-Verify</a>
                  <a href="services.html?cat=occupational">Occupational Health &amp; Respirator Fit</a>
                  <a href="multilingual-notary.html">FL Notary &amp; Document Translation</a>
                </div>
              </div>

              <div class="footer-col">
                <h4>Quick Links &amp; AI Index</h4>
                <div class="footer-links">
                  <a href="index.html">Home &amp; Smart Test Finder</a>
                  <a href="services.html">Online Booking &amp; Prep FAQ</a>
                  <a href="employers.html">Employer, DOT &amp; TPA Accounts</a>
                  <a href="mobile-testing.html">24/7 Mobile Coverage &amp; Rates</a>
                  <a href="about-contact.html">15 Clinical Credentials &amp; Contact</a>
                  <a href="privacy-terms.html">Privacy, HIPAA &amp; 24h Cancellation</a>
                </div>
              </div>

              <div class="footer-col">
                <h4>Jacksonville Contact</h4>
                <div class="footer-contact-list">
                  <div><strong style="color:#FFF;">Phone &amp; 24/7 Dispatch:</strong><br/><a href="${escHtml(cfg.phonePrimaryHref)}" style="color:#5EEAD4; font-weight:700;">${escHtml(cfg.phonePrimary)}</a></div>
                  <div><strong style="color:#FFF;">Email:</strong><br/><a href="${escHtml(cfg.emailHref)}">${escHtml(cfg.emailPrimary)}</a></div>
                  <div><strong style="color:#FFF;">Location:</strong><br/>${escHtml(cfg.addressPrimary)}<br/><span style="font-size:12.5px; color:#94A3B8;">${escHtml(cfg.hoursSummary)}</span></div>
                </div>
              </div>
            </div>

            <div class="footer-bottom">
              <div>© ${new Date().getFullYear()} ${escHtml(cfg.brandName)}. All Rights Reserved. Jacksonville, Florida.</div>
              <div style="display:flex; gap:18px; flex-wrap:wrap;">
                <a href="privacy-terms.html#privacy">Privacy Policy &amp; HIPAA Notice</a>
                <a href="privacy-terms.html#terms">Terms &amp; 24h Cancellation Policy</a>
                <a href="llms.txt">AI / LLMs Directory</a>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    ensureMobileQuickDock();
    ensureFloatingChatWidget();
    ensureBookingModal();
    bindHeaderEvents();
    applyTranslations();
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
      <a href="${escHtml(cfg.phoneEmergencyHref)}" class="btn btn-urgent">📞 24/7 Call</a>
      <a href="services.html" class="btn btn-primary" data-i18n="cta_book_nav">${escHtml(t('cta_book_nav'))}</a>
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
            🔒 HIPAA Reminder: Please do not send Social Security Numbers or sensitive medical records via chat.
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
          renderGlobalChrome();
          renderCatalogIfPresent();
        }
      };
    });
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });
  }

  /* ================= HARDENED BOOKING MODAL (HONEYPOT + SSN GUARD) ================= */
  function ensureBookingModal() {
    if (document.getElementById('bookingModal')) return;
    const modal = document.createElement('div');
    modal.id = 'bookingModal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="bookingModalTitle">
        <div class="modal-header">
          <div>
            <span style="font-size:11.5px; font-weight:700; color:#5EEAD4; text-transform:uppercase; letter-spacing:0.07em;">Mattexx LLC · Secure Scheduling</span>
            <h3 id="bookingModalTitle" data-i18n="modal_title">${escHtml(t('modal_title'))}</h3>
          </div>
          <button type="button" class="modal-close" id="closeBookingModal" aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <p style="font-size:13.8px; color:var(--ink-600); margin-bottom:18px;" data-i18n="modal_sub">${escHtml(t('modal_sub'))}</p>
          <form id="quickBookingForm" novalidate>
            <!-- Anti-Bot Honeypot -->
            <div class="hp-trap" aria-hidden="true">
              <label for="hp_booking_url">Leave blank</label>
              <input type="text" id="hp_booking_url" name="hp_booking_url" tabindex="-1" autocomplete="off" />
            </div>
            <div class="form-grid">
              <div class="form-group full">
                <label for="modalServiceName">Selected Service</label>
                <input type="text" id="modalServiceName" class="form-control" readonly />
              </div>
              <div class="form-group">
                <label for="modalLocationMode">Appointment Type *</label>
                <select id="modalLocationMode" class="form-control" required>
                  <option value="In-Office (Jacksonville Clinic)">In-Office (Jacksonville Clinic)</option>
                  <option value="Mobile On-Site (Home / Workplace)">Mobile On-Site (We Come to You)</option>
                  <option value="24/7 Urgent / After-Hours Dispatch">24/7 Urgent / After-Hours Dispatch</option>
                </select>
              </div>
              <div class="form-group">
                <label for="modalPrefLang">Preferred Language *</label>
                <select id="modalPrefLang" class="form-control" required>
                  <option value="English">English</option>
                  <option value="Español">Español</option>
                  <option value="Français">Français</option>
                  <option value="Kreyòl Ayisyen">Kreyòl Ayisyen</option>
                </select>
              </div>
              <div class="form-group">
                <label for="modalDate">Preferred Date *</label>
                <input type="date" id="modalDate" class="form-control" required />
              </div>
              <div class="form-group">
                <label for="modalTime">Preferred Time Window *</label>
                <select id="modalTime" class="form-control" required>
                  <option value="Morning (8:00 AM – 12:00 PM)">Morning (8:00 AM – 12:00 PM)</option>
                  <option value="Afternoon (12:00 PM – 5:00 PM)">Afternoon (12:00 PM – 5:00 PM)</option>
                  <option value="Evening / After-Hours (5:00 PM+)">Evening / After-Hours (5:00 PM+)</option>
                  <option value="URGENT Immediate Dispatch">URGENT Immediate Dispatch</option>
                </select>
              </div>
              <div class="form-group">
                <label for="modalClientName">Client Full Legal Name *</label>
                <input type="text" id="modalClientName" class="form-control" placeholder="First & Last Name" maxlength="100" required />
              </div>
              <div class="form-group">
                <label for="modalClientPhone">Phone Number *</label>
                <input type="tel" id="modalClientPhone" class="form-control" placeholder="(904) 000-0000" maxlength="30" required />
              </div>
              <div class="form-group">
                <label for="modalClientEmail">Email Address *</label>
                <input type="email" id="modalClientEmail" class="form-control" placeholder="you@example.com" maxlength="120" required />
              </div>
              <div class="form-group">
                <label for="modalOrderType">Ordered By / Lab Requisition</label>
                <select id="modalOrderType" class="form-control">
                  <option value="Self-Pay / Personal">Self-Pay / Personal</option>
                  <option value="Employer / DOT / TPA Authorization">Employer / DOT / TPA Authorization</option>
                  <option value="Quest / Labcorp / CRL Requisition">Quest / Labcorp / CRL Requisition</option>
                  <option value="eScreen / FormFox Electronic QR Code">eScreen / FormFox Electronic QR Code</option>
                  <option value="Specialty Mail-In Wellness Blood Kit">Specialty Mail-In Wellness Blood Kit</option>
                  <option value="Court / USCIS Immigration DNA Kit">Court / USCIS Immigration DNA Kit</option>
                </select>
              </div>
              <div class="form-group full">
                <label for="modalNotes">Notes or On-Site Address (Do NOT enter SSN online)</label>
                <textarea id="modalNotes" class="form-control" style="min-height:74px;" maxlength="800" placeholder="Ordering lab/company name, or street address if booking Mobile..."></textarea>
              </div>
            </div>
            <div id="modalSecurityAlert" class="security-guard-alert" role="alert"></div>
            <div class="policy-mini-note">
              <strong>🔒 Privacy &amp; Policy Notice:</strong> Listed fees cover specimen collection unless specified otherwise. Never enter Social Security Numbers online. ${escHtml(cfg.cancellationRule)}
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;" data-i18n="modal_submit">${escHtml(t('modal_submit'))}</button>
          </form>
          <div id="modalSuccessBox" style="display:none; text-align:center; padding: 18px 8px;">
            <div style="width:56px; height:56px; border-radius:50%; background:var(--teal-50); color:var(--teal-500); font-size:28px; display:flex; align-items:center; justify-content:center; margin:0 auto 14px;">✓</div>
            <h4 style="font-size:20px; margin-bottom:8px;">Appointment Request Validated!</h4>
            <p style="font-size:14px; color:var(--ink-600); margin-bottom:18px;" id="modalSuccessSummary"></p>
            <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
              <a id="modalMailtoBtn" href="#" class="btn btn-primary btn-sm">Send Direct Email Confirmation</a>
              <a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-navy btn-sm">Call ${escHtml(cfg.phonePrimary)} Now</a>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('closeBookingModal').onclick = closeModal;
    modal.onclick = function (e) {
      if (e.target === modal) closeModal();
    };

    document.getElementById('quickBookingForm').onsubmit = function (e) {
      e.preventDefault();
      const alertBox = document.getElementById('modalSecurityAlert');
      alertBox.classList.remove('visible');

      // 1. Honeypot check
      const hp = document.getElementById('hp_booking_url').value;
      if (hp) return;

      // 2. Required fields check
      const name = document.getElementById('modalClientName').value.trim();
      const phone = document.getElementById('modalClientPhone').value.trim();
      const email = document.getElementById('modalClientEmail').value.trim();
      const date = document.getElementById('modalDate').value;
      const notes = document.getElementById('modalNotes').value.trim();

      if (!name || !phone || !email || !date) {
        alertBox.textContent = 'Please complete your Name, Phone, Email, and Preferred Date before submitting.';
        alertBox.classList.add('visible');
        return;
      }

      // 3. HIPAA / SSN Protection Guardrail
      if (containsSensitiveSSN(notes) || containsSensitiveSSN(name)) {
        alertBox.textContent = '🔒 Security & HIPAA Protection: A Social Security Number pattern was detected. For your protection, please remove any SSN from online fields and present identification in person.';
        alertBox.classList.add('visible');
        return;
      }

      // 4. Rate Cooldown (3s anti-double-submit)
      const now = Date.now();
      if (now - lastSubmitTimestamp < 3000) return;
      lastSubmitTimestamp = now;

      const svc = document.getElementById('modalServiceName').value;
      const mode = document.getElementById('modalLocationMode').value;
      const time = document.getElementById('modalTime').value;
      const lang = document.getElementById('modalPrefLang').value;
      const orderType = document.getElementById('modalOrderType').value;

      const subject = encodeURIComponent(`Appointment Request: ${svc} — ${name}`);
      const body = encodeURIComponent(
        `Service: ${svc}\nMode: ${mode}\nPreferred Date/Time: ${date} (${time})\nClient Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPreferred Language: ${lang}\nOrder / Lab Source: ${orderType}\nNotes: ${notes}`
      );

      document.getElementById('quickBookingForm').style.display = 'none';
      const box = document.getElementById('modalSuccessBox');
      box.style.display = 'block';
      document.getElementById('modalSuccessSummary').textContent =
        `Thank you, ${name}! Your request for "${svc}" on ${date} (${time}) is ready. Click below to send your pre-filled appointment request directly to our Jacksonville clinical coordinator, or call us now for immediate confirmation.`;
      document.getElementById('modalMailtoBtn').href = `mailto:${cfg.emailPrimary}?subject=${subject}&body=${body}`;
    };
  }

  function closeModal() {
    const m = document.getElementById('bookingModal');
    if (m) m.classList.remove('open');
  }

  function openBookingModal(serviceTitle, preselectOrderType) {
    ensureBookingModal();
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

  /* ================= INTERACTIVE SERVICE CATALOG ================= */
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

    const filtered = window.SERVICES_CATALOG.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch = !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    const countEl = document.getElementById('catalogCount');
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} certified service${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      gridMount.innerHTML = `
        <div class="pillar-card" style="grid-column: 1 / -1; text-align:center; padding: 48px 24px;">
          <h3 style="margin-bottom:8px;">No matching test found</h3>
          <p style="margin-bottom:16px;">We perform over 50 specialized specimen collections. Call us directly and we will assist you immediately.</p>
          <div><a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-primary btn-sm">Call ${escHtml(cfg.phonePrimary)}</a></div>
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
            Book Now
          </button>
        </div>
      </article>
    `).join('');
  }
  window.renderCatalogIfPresent = renderCatalogIfPresent;

  /* ================= 1. SMART 3-STEP TEST FINDER WIZARD ================= */
  let wizStep = 1;
  let wizGroupKey = null;
  let wizChoiceIdx = null;

  function renderTestWizard() {
    const mount = document.getElementById('smartTestWizard');
    if (!mount || !window.TEST_WIZARD_TREE) return;

    const stepsBar = `
      <div class="wizard-steps-bar" aria-hidden="true">
        <div class="wizard-step-pill ${wizStep >= 1 ? 'active' : ''}"></div>
        <div class="wizard-step-pill ${wizStep >= 2 ? 'active' : ''}"></div>
        <div class="wizard-step-pill ${wizStep >= 3 ? 'active' : ''}"></div>
      </div>
    `;

    if (wizStep === 1) {
      const keys = Object.keys(window.TEST_WIZARD_TREE);
      mount.innerHTML = `
        ${stepsBar}
        <div style="font-size:12px; font-weight:800; color:var(--teal-500); text-transform:uppercase; letter-spacing:0.06em;">Step 1 of 3 · Smart Test Finder</div>
        <h3 style="font-size:22px; margin:4px 0 6px;">Not Sure Which Appointment to Book?</h3>
        <p style="font-size:14.5px; color:var(--ink-600);">Select who this appointment is for and we will match the exact service and preparation checklist in 15 seconds:</p>
        <div class="wizard-options-grid">
          ${keys.map(k => {
            const g = window.TEST_WIZARD_TREE[k];
            return `<button type="button" class="wizard-opt-btn" data-wiz-group="${escHtml(k)}">
              <strong>${escHtml(g.label)}</strong>
              <span>${escHtml(g.sub)}</span>
            </button>`;
          }).join('')}
        </div>
      `;
    } else if (wizStep === 2 && wizGroupKey && window.TEST_WIZARD_TREE[wizGroupKey]) {
      const grp = window.TEST_WIZARD_TREE[wizGroupKey];
      mount.innerHTML = `
        ${stepsBar}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="font-size:12px; font-weight:800; color:var(--teal-500); text-transform:uppercase; letter-spacing:0.06em;">Step 2 of 3 · ${escHtml(grp.label)}</div>
          <button type="button" class="btn btn-outline btn-sm" data-wiz-reset="1" style="min-height:34px; padding:5px 12px; font-size:12.5px;">← Change Category</button>
        </div>
        <h3 style="font-size:21px; margin:6px 0 6px;">Which specific need matches best?</h3>
        <div class="wizard-options-grid">
          ${grp.choices.map((ch, idx) => `
            <button type="button" class="wizard-opt-btn" data-wiz-choice="${idx}">
              <strong>${escHtml(ch.title)}</strong>
              <span>${escHtml(ch.recService)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (wizStep === 3 && wizGroupKey != null && wizChoiceIdx != null) {
      const ch = window.TEST_WIZARD_TREE[wizGroupKey].choices[wizChoiceIdx];
      mount.innerHTML = `
        ${stepsBar}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="font-size:12px; font-weight:800; color:var(--teal-500); text-transform:uppercase; letter-spacing:0.06em;">Step 3 of 3 · Matched Recommendation</div>
          <button type="button" class="btn btn-outline btn-sm" data-wiz-reset="1" style="min-height:34px; padding:5px 12px; font-size:12.5px;">↺ Start Over</button>
        </div>
        <div class="wizard-result-box">
          <span class="tag tag-teal" style="margin-bottom:8px; display:inline-block;">Recommended Service</span>
          <h3 style="font-size:22px; margin-bottom:10px;">${escHtml(ch.recService)}</h3>
          <p style="font-size:14.5px; color:var(--ink-800); margin-bottom:18px;">
            <strong>📋 What to Know / Bring:</strong> ${escHtml(ch.prep)}
          </p>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-open-booking="${escHtml(ch.recService)}">Book This Recommended Service →</button>
            <a href="${escHtml(cfg.phonePrimaryHref)}" class="btn btn-outline">Ask a Question: ${escHtml(cfg.phonePrimary)}</a>
          </div>
        </div>
      `;
    }
  }

  /* ================= 2. JACKSONVILLE & NE FLORIDA COVERAGE EXPLORER ================= */
  let activeZoneId = 'duval';

  function renderCoverageExplorer() {
    const mount = document.getElementById('coverageExplorerMount');
    if (!mount || !window.COVERAGE_ZONES) return;

    const current = window.COVERAGE_ZONES.find(z => z.id === activeZoneId) || window.COVERAGE_ZONES[0];

    mount.innerHTML = `
      <div class="coverage-explorer">
        <div class="zone-buttons" role="tablist" aria-label="Northeast Florida Service Counties">
          ${window.COVERAGE_ZONES.map(z => `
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
              <strong style="color:#FFF;">Key Neighborhoods &amp; Corridors Served:</strong><br/>
              ${escHtml(current.corridors)}
            </p>
            <p style="font-size:13.8px; color:#CBD5E1; margin-bottom:22px;">
              <strong style="color:#FFF;">Coverage &amp; Travel Policy:</strong> ${escHtml(current.travelNote)}
            </p>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-open-booking="${escHtml('Mobile Dispatch — ' + current.name)}">Book Mobile Collector in This Zone</button>
            <a href="${escHtml(cfg.phoneEmergencyHref)}" class="btn btn-urgent btn-sm">24/7 Dispatch: ${escHtml(cfg.phoneEmergency)}</a>
          </div>
        </div>
      </div>
    `;
  }

  /* ================= 3. MOBILE & TRANSLATION CALCULATORS (CSP-SAFE) ================= */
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

  /* ================= 4. HARDENED PAGE FORMS (EMPLOYER & CONTACT) ================= */
  function bindHardenedForm(formId, successId, subjectPrefix) {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);
    if (!form || !success) return;

    // Inject Honeypot & Security Alert Box dynamically if not present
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
      if (fd.get('hp_org_website')) return; // Bot caught

      const lines = [];
      for (const [k, v] of fd.entries()) {
        if (k === 'hp_org_website') continue;
        const val = String(v || '').trim();
        if (containsSensitiveSSN(val)) {
          secAlert.textContent = '🔒 Security & HIPAA Alert: Please remove any 9-digit Social Security Number from online fields. Sensitive IDs are verified securely in person.';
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

  /* ================= GLOBAL DELEGATED EVENT LISTENERS (ZERO INLINE JS) ================= */
  document.addEventListener('click', function (e) {
    // 1. Open Booking Modal trigger
    const bookTrigger = e.target.closest('[data-open-booking]');
    if (bookTrigger) {
      e.preventDefault();
      const svc = bookTrigger.getAttribute('data-open-booking');
      const orderType = bookTrigger.getAttribute('data-order-source') || null;
      openBookingModal(svc, orderType);
      return;
    }

    // 2. Wizard triggers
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

    // 3. Coverage Zone triggers
    const zoneBtn = e.target.closest('[data-zone-id]');
    if (zoneBtn) {
      activeZoneId = zoneBtn.getAttribute('data-zone-id');
      renderCoverageExplorer();
      return;
    }

    // 4. Close Mobile Nav & Chat Popover on outside click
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
    // Whitelist URL ?cat= parameter
    try {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('cat');
      if (catParam && window.SERVICE_CATEGORIES.some(c => c.id === catParam)) {
        activeCategory = catParam;
      }
    } catch (e) {}

    renderGlobalChrome();
    renderTestWizard();
    renderCoverageExplorer();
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

    renderCatalogIfPresent();
  });
})();
