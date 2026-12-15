'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigationDrawerAndViews();
  initScrollReveal();
  initProjectFilters();
  initGalleryLightbox();
  initContactForm();
  initCopyEmail();
  initCvDownload();
  initDynamicYear();
});

/**
 * Dark / Light Mode Toggle with localStorage persistence
 */
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const iconEl = document.getElementById('theme-icon');

  if (!toggleBtn || !iconEl) return;

  const updateIcon = (theme) => {
    if (theme === 'light') {
      iconEl.classList.remove('fa-sun');
      iconEl.classList.add('fa-moon');
    } else {
      iconEl.classList.remove('fa-moon');
      iconEl.classList.add('fa-sun');
    }
  };

  const currentTheme = htmlEl.getAttribute('data-theme') || 'dark';
  updateIcon(currentTheme);

  toggleBtn.addEventListener('click', () => {
    const activeTheme = htmlEl.getAttribute('data-theme');
    const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateIcon(nextTheme);
  });
}

/**
 * Single-View Section Switching & Slide-Over Hamburger Drawer
 */
function initNavigationDrawerAndViews() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sectionTriggers = document.querySelectorAll('[data-section-target]');
  const sections = document.querySelectorAll('main > section[data-view]');

  if (!sections.length) return;

  let activeSection = 'home';

  const closeMenu = () => {
    if (!hamburger || !navMenu) return;
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    navMenu.classList.remove('open');
    navMenu.setAttribute('aria-hidden', 'true');
    if (navBackdrop) {
      navBackdrop.classList.remove('open');
      navBackdrop.hidden = true;
    }
  };

  const openMenu = () => {
    if (!hamburger || !navMenu) return;
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
    navMenu.classList.add('open');
    navMenu.setAttribute('aria-hidden', 'false');
    if (navBackdrop) {
      navBackdrop.hidden = false;
      requestAnimationFrame(() => navBackdrop.classList.add('open'));
    }
  };

  const setActiveSection = (nextSection) => {
    const targetExists = Array.from(sections).some(
      (sec) => sec.getAttribute('data-view') === nextSection
    );
    if (!targetExists) return;

    activeSection = nextSection;

    sections.forEach((sec) => {
      const isMatch = sec.getAttribute('data-view') === activeSection;
      sec.classList.toggle('is-active', isMatch);
      sec.hidden = !isMatch;

      if (isMatch) {
        sec.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-section') === activeSection;
      link.classList.toggle('active', isMatch);
    });

    closeMenu();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = link.getAttribute('data-section');
      if (target) setActiveSection(target);
    });
  });

  sectionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const target = trigger.getAttribute('data-section-target');
      if (target) setActiveSection(target);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // Initialize default view
  setActiveSection(activeSection);
}

/**
 * Subtle Scroll-Reveal Animations using IntersectionObserver
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Interactive Project Category Filter
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || category === selectedFilter;
        card.classList.toggle('is-hidden', !shouldShow);
        if (shouldShow) {
          card.classList.add('visible');
        }
      });
    });
  });
}

let toastTimeoutId;

/**
 * Display a brief toast notification
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/**
 * One-Click Copy Email with Toast Notification
 */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email');
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard!');
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      showToast('Email copied to clipboard!');
    }
  });
}

/**
 * One-Click A4 PDF CV Generator with Print Fallback
 */
function initCvDownload() {
  const downloadButtons = document.querySelectorAll('[data-download-cv]');
  const cvElement = document.getElementById('printable-cv');

  if (!downloadButtons.length || !cvElement) return;

  const setButtonsBusy = (isBusy) => {
    downloadButtons.forEach((btn) => {
      btn.disabled = isBusy;
    });
  };

  const handleDownload = async () => {
    if (typeof html2pdf === 'undefined') {
      window.print();
      return;
    }

    setButtonsBusy(true);
    showToast('Generating A4 PDF CV...');

    const options = {
      margin: [10, 10, 10, 10],
      filename: 'Md_Sayadul_Islam_CV.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        scrollY: 0,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    try {
      await html2pdf().set(options).from(cvElement).save();
      showToast('CV downloaded as Md_Sayadul_Islam_CV.pdf');
    } catch {
      window.print();
    } finally {
      setButtonsBusy(false);
    }
  };

  downloadButtons.forEach((btn) => {
    btn.addEventListener('click', handleDownload);
  });
}

/**
 * Certificates & Gallery Lightbox Modal
 */
function initGalleryLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-image');
  const modalBadge = document.getElementById('lightbox-badge');
  const modalCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const triggers = document.querySelectorAll('[data-lightbox-src]');
  const closeTargets = document.querySelectorAll('[data-lightbox-close]');

  if (!modal || !modalImg || !modalCaption || !triggers.length) return;

  let lastFocusedEl = null;

  const openModal = (trigger) => {
    const src = trigger.getAttribute('data-lightbox-src');
    const title = trigger.getAttribute('data-lightbox-title') || '';
    const badge = trigger.getAttribute('data-lightbox-badge') || '';

    lastFocusedEl = trigger;
    modalImg.src = src;
    modalImg.alt = title;
    modalCaption.textContent = title;
    if (modalBadge) {
      modalBadge.textContent = badge;
      modalBadge.style.display = badge ? 'inline-block' : 'none';
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    modalImg.src = '';
    document.body.style.overflow = '';
    if (lastFocusedEl) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger));
  });

  closeTargets.forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/**
 * Contact Form Submission via Web3Forms API
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const statusEl = document.getElementById('contact-form-status');

  if (!form || !submitBtn) return;

  const defaultBtnHtml = submitBtn.innerHTML;
  const fallbackEmail = 'mdsayadulislamsayad2626@gmail.com';

  const setStatus = (type, html) => {
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.className = `form-status form-status--${type}`;
    statusEl.innerHTML = html;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const botcheck = form.querySelector('input[name="botcheck"]');
    if (botcheck && botcheck.checked) return;

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      setStatus(
        'error',
        '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Please fill in your name, email, and message.</span>'
      );
      return;
    }

    if (statusEl) {
      statusEl.hidden = true;
      statusEl.textContent = '';
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>Sending...</span>';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'a2314124-1bb4-403f-a770-04a33629aad2',
          from_name: 'Portfolio Contact Form',
          name,
          email,
          subject,
          message,
        }),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus(
          'success',
          '<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Message sent successfully! I\'ll get back to you soon.</span>'
        );
        showToast("Message sent successfully! I'll get back to you soon.");
        form.reset();
      } else {
        setStatus(
          'error',
          `<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Failed to send message. Please email me directly at <a href="mailto:${fallbackEmail}">${fallbackEmail}</a>.</span>`
        );
        showToast(result.message || 'Failed to send message. Please try again.');
      }
    } catch {
      setStatus(
        'error',
        `<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>Network error while sending your message. Please email me directly at <a href="mailto:${fallbackEmail}">${fallbackEmail}</a>.</span>`
      );
      showToast('Network error. Please email me directly instead.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = defaultBtnHtml;
    }
  });
}

/**
 * Dynamic Copyright Year
 */
function initDynamicYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
