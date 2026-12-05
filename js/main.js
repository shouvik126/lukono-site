/**
 * LUKONO - Interactive Client Logic & Utilities
 * Provides Password Generator, 2FA Simulation, FAQ Accordion, and Mobile Navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHeaderScroll();
  initPasswordGenerator();
  initTotpTicker();
  initFaqAccordion();
  initScreenshotTour();
});

/* ==========================================================================
   Mobile Navigation
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const isOpen = navMenu.classList.contains('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
    toggleBtn.innerHTML = isOpen ? '✕' : '☰';
  });

  // Close menu when clicking link
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      toggleBtn.innerHTML = '☰';
    });
  });
}

/* ==========================================================================
   Sticky Header on Scroll
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   Interactive Password Generator (Mirrors CryptoService in Lukono)
   ========================================================================== */
function initPasswordGenerator() {
  const outputField = document.getElementById('pwdOutput');
  const copyBtn = document.getElementById('copyPwdBtn');
  const regenerateBtn = document.getElementById('regenerateBtn');
  const lengthSlider = document.getElementById('pwdLength');
  const lengthVal = document.getElementById('lengthVal');
  const incUppercase = document.getElementById('incUppercase');
  const incLowercase = document.getElementById('incLowercase');
  const incNumbers = document.getElementById('incNumbers');
  const incSymbols = document.getElementById('incSymbols');
  const strengthMeterFill = document.getElementById('strengthFill');

  if (!outputField || !lengthSlider) return;

  const charSets = {
    upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ', // Omitting confusing characters
    lower: 'abcdefghijkmnopqrstuvwxyz',
    numbers: '23456789',
    symbols: '!@#$%^&*()-_=+[]{}<>?'
  };

  function generatePassword() {
    let charset = '';
    if (incUppercase && incUppercase.checked) charset += charSets.upper;
    if (incLowercase && incLowercase.checked) charset += charSets.lower;
    if (incNumbers && incNumbers.checked) charset += charSets.numbers;
    if (incSymbols && incSymbols.checked) charset += charSets.symbols;

    if (!charset) {
      charset = charSets.lower + charSets.numbers;
      if (incLowercase) incLowercase.checked = true;
    }

    const length = parseInt(lengthSlider.value, 10);
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    let password = '';
    for (let i = 0; i < length; i++) {
      password += charset[array[i] % charset.length];
    }

    outputField.value = password;
    updateStrength(password, charset.length);
  }

  function updateStrength(password, poolSize) {
    if (!strengthMeterFill) return;
    const entropy = password.length * Math.log2(poolSize || 2);
    let percentage = Math.min(100, Math.round((entropy / 100) * 100));

    strengthMeterFill.style.width = `${percentage}%`;
    if (percentage > 75) {
      strengthMeterFill.style.backgroundColor = '#10b981'; // Emerald
    } else if (percentage > 45) {
      strengthMeterFill.style.backgroundColor = '#f59e0b'; // Amber
    } else {
      strengthMeterFill.style.backgroundColor = '#ef4444'; // Red
    }
  }

  lengthSlider.addEventListener('input', (e) => {
    if (lengthVal) lengthVal.textContent = e.target.value;
    generatePassword();
  });

  [incUppercase, incLowercase, incNumbers, incSymbols].forEach(cb => {
    if (cb) cb.addEventListener('change', generatePassword);
  });

  if (regenerateBtn) regenerateBtn.addEventListener('click', generatePassword);

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!outputField.value) return;
      navigator.clipboard.writeText(outputField.value).then(() => {
        showToast('Password copied to clipboard!');
      }).catch(() => {
        outputField.select();
        document.execCommand('copy');
        showToast('Password copied!');
      });
    });
  }

  // Initial generation
  generatePassword();
}

/* ==========================================================================
   Live 2FA / TOTP Authenticator Simulation
   ========================================================================== */
function initTotpTicker() {
  const totpCodes = document.querySelectorAll('.dynamic-totp');
  if (totpCodes.length === 0) return;

  function refreshTotp() {
    totpCodes.forEach(elem => {
      const randomCode = Math.floor(100000 + Math.random() * 900000);
      const formatted = `${randomCode.toString().substring(0, 3)} ${randomCode.toString().substring(3, 6)}`;
      elem.textContent = formatted;
    });
  }

  refreshTotp();
  setInterval(refreshTotp, 30000); // 30-second standard TOTP step
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   Toast Notification Helper
   ========================================================================== */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
    <span>${message}</span>
  `;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// Global expose for inline helpers if needed
window.showToast = showToast;

/* ==========================================================================
   Interactive App Screenshot Tour
   ========================================================================== */
function initScreenshotTour() {
  const activeImg = document.getElementById('tourActiveImg');
  const counter = document.getElementById('tourCounter');
  const prevBtn = document.getElementById('tourPrevBtn');
  const nextBtn = document.getElementById('tourNextBtn');
  const steps = Array.from(document.querySelectorAll('.tour-step'));
  const thumbs = Array.from(document.querySelectorAll('.tour-thumb'));

  if (!activeImg || steps.length === 0) return;

  let currentIndex = 0;

  function selectStep(index) {
    currentIndex = (index + steps.length) % steps.length;
    const step = steps[currentIndex];
    const nextSrc = step.getAttribute('data-src');
    const nextAlt = step.getAttribute('data-alt') || '';

    steps.forEach((s, i) => {
      const isSelected = i === currentIndex;
      s.classList.toggle('active', isSelected);
      s.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    thumbs.forEach((t, i) => {
      t.classList.toggle('active', i === currentIndex);
    });

    if (counter) {
      counter.textContent = `${currentIndex + 1} / ${steps.length}`;
    }

    if (nextSrc && activeImg.getAttribute('src') !== nextSrc) {
      activeImg.style.opacity = '0.35';
      setTimeout(() => {
        activeImg.setAttribute('src', nextSrc);
        activeImg.setAttribute('alt', nextAlt);
        activeImg.style.opacity = '1';
      }, 90);
    }
  }

  steps.forEach((step, idx) => {
    step.addEventListener('click', () => selectStep(idx));
  });

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => selectStep(idx));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => selectStep(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => selectStep(currentIndex + 1));
  }
}
