// ============================================
// GOOD FOUNDATION ENGLISH MEDIUM SCHOOL
// Main JavaScript File
// ============================================

// ============================================
// POPUP MANAGEMENT
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    // Show popup after 1.5s
    setTimeout(() => {
      const popup = document.getElementById('announcementPopup');
      if (popup) popup.classList.remove('hidden');
    }, 1500);
  
    initNavbar();
    initScrollReveal();
    initMVTabs();
    initFeesTabs();
    initProspectus();
  });
  
  function closePopup() {
    const popup = document.getElementById('announcementPopup');
    if (popup) {
      popup.style.opacity = '0';
      popup.style.transition = 'opacity 0.4s ease';
      setTimeout(() => popup.classList.add('hidden'), 400);
    }
  }
  
  // Close popup when clicking overlay
  document.addEventListener('click', (e) => {
    const popup = document.getElementById('announcementPopup');
    if (popup && e.target === popup) closePopup();
  });
  
  // ============================================
  // NAVBAR SCROLL BEHAVIOR
  // ============================================
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
  
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  
    // Active nav links on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
  
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });
  
      navLinks.forEach(link => {
        link.style.color = '';
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
          link.style.color = '#b8963e';
        }
      });
    }, { passive: true });
  }
  
  // ============================================
  // HAMBURGER MENU
  // ============================================
  function toggleMenu() {
    const nav = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    nav.classList.toggle('open');
  
    const spans = hamburger.querySelectorAll('span');
    if (nav.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  }
  
  function closeMenu() {
    const nav = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    nav.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
  
  // ============================================
  // SCROLL REVEAL ANIMATION
  // ============================================
  function initScrollReveal() {
    // Add reveal class to elements
    const targets = document.querySelectorAll(
      '.stat-item, .about-img-wrapper, .about-content-col, ' +
      '.subject-card, .hours-card, .facility-card, ' +
      '.fee-card, .staff-card, .contact-item, ' +
      '.admissions-info, .admissions-form-col, ' +
      '.sponsorship-banner, .staff-category'
    );
  
    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    });
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  
    targets.forEach(el => observer.observe(el));
  }
  
  // ============================================
  // MISSION / VISION / VALUES TABS
  // ============================================
  function initMVTabs() {
    // Auto-cycle tabs
    const tabs = ['mission', 'vision', 'values'];
    let currentIdx = 0;
  
    setInterval(() => {
      if (!document.querySelector('.mv-tab:hover')) {
        currentIdx = (currentIdx + 1) % tabs.length;
        showTab(tabs[currentIdx]);
      }
    }, 5000);
  }
  
  function showTab(name) {
    document.querySelectorAll('.mv-tab').forEach((tab, i) => {
      tab.classList.toggle('active', tab.textContent.toLowerCase().includes(name));
    });
    document.querySelectorAll('.mv-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    const target = document.getElementById(`tab-${name}`);
    if (target) target.classList.add('active');
  }
  
  // ============================================
  // FEE STRUCTURE TABS
  // ============================================
  function initFeesTabs() {
    // Already handled by showFees() below
  }
  
  function showFees(type) {
    document.querySelectorAll('.fee-panel').forEach(panel => panel.classList.remove('active'));
    document.querySelectorAll('.fee-tab').forEach(tab => tab.classList.remove('active'));
  
    const panel = document.getElementById(`fees-${type}`);
    if (panel) panel.classList.add('active');
  
    const tabs = document.querySelectorAll('.fee-tab');
    const tabMap = { monthly: 0, quarterly: 1, boarding: 2 };
    if (tabs[tabMap[type]]) tabs[tabMap[type]].classList.add('active');
  }
  
  // ============================================
  // PROSPECTUS UPLOAD & DOWNLOAD
  // ============================================
  function initProspectus() {
    // Check if prospectus is stored
    const stored = sessionStorage.getItem('gfems_prospectus_name');
    if (stored) {
      updateProspectusUI(stored, sessionStorage.getItem('gfems_prospectus_url'));
    }
  }
  
  function handleProspectusUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
  
    if (file.type !== 'application/pdf') {
      showToast('Please upload a PDF file only.', 'error');
      return;
    }
  
    if (file.size > 20 * 1024 * 1024) {
      showToast('File too large. Maximum 20MB.', 'error');
      return;
    }
  
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target.result;
      sessionStorage.setItem('gfems_prospectus_name', file.name);
      sessionStorage.setItem('gfems_prospectus_url', url);
      updateProspectusUI(file.name, url);
      showToast('Prospectus uploaded successfully!');
    };
    reader.readAsDataURL(file);
  }
  
  function updateProspectusUI(name, url) {
    const container = document.getElementById('prospectusContainer');
    if (!container) return;
  
    container.innerHTML = `
      <div style="display:flex; align-items:center; gap:1rem; flex-wrap:wrap; margin-top:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.5rem; background:#fff5f5; padding:0.6rem 1rem; border-radius:8px; border:1px solid #fed7d7;">
          <i class="fas fa-file-pdf" style="color:#e53e3e; font-size:1.2rem;"></i>
          <span style="font-size:0.85rem; color:#2c2c2c; font-weight:600;">${name}</span>
        </div>
        <a href="${url}" download="${name}" class="download-btn">
          <i class="fas fa-download"></i> Download Prospectus
        </a>
        <button onclick="removeProspectus()" style="background:none;border:none;color:#999;cursor:pointer;font-size:0.8rem;text-decoration:underline;">Remove</button>
      </div>
    `;
  }
  
  function removeProspectus() {
    sessionStorage.removeItem('gfems_prospectus_name');
    sessionStorage.removeItem('gfems_prospectus_url');
    const container = document.getElementById('prospectusContainer');
    if (container) {
      container.innerHTML = '<p class="no-prospectus"><em>No prospectus uploaded yet. Admin can upload one below.</em></p>';
    }
    showToast('Prospectus removed.');
  }
  
  // ============================================
  // ADMISSION ENQUIRY FORM
  // ============================================
  function submitEnquiry() {
    const inputs = document.querySelectorAll('.enquiry-form input[type="text"], .enquiry-form input[type="email"], .enquiry-form input[type="tel"]');
    let valid = true;
  
    inputs.forEach(input => {
      if (!input.value.trim()) {
        valid = false;
        input.style.borderColor = '#e53e3e';
        input.style.background = '#fff5f5';
        setTimeout(() => {
          input.style.borderColor = '';
          input.style.background = '';
        }, 2000);
      }
    });
  
    if (!valid) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
  
    // Simulate submission
    const btn = document.querySelector('.btn-primary.full-width');
    const original = btn.textContent;
    btn.textContent = '✓ Enquiry Submitted!';
    btn.style.background = '#38a169';
    btn.disabled = true;
  
    // Clear form
    setTimeout(() => {
      document.querySelectorAll('.enquiry-form input, .enquiry-form select, .enquiry-form textarea').forEach(el => {
        el.value = '';
      });
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  
    showToast('Thank you! We will contact you shortly. 🎓');
  }
  
  // ============================================
  // TOAST NOTIFICATION
  // ============================================
  function showToast(message, type = 'success') {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;
  
    toast.textContent = message;
    toast.style.background = type === 'error' ? '#c53030' : '#1a2e4a';
    toast.classList.add('show');
  
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
  
  // ============================================
  // SMOOTH SECTION ENTRY COUNTER ANIMATIONS
  // ============================================
  function animateNumbers() {
    // Placeholder for any future stat counters
  }
  
  // ============================================
  // KEYBOARD NAVIGATION
  // ============================================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePopup();
      closeMenu();
    }
  });
  
  // ============================================
  // PERFORMANCE: Lazy load images
  // ============================================
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          imgObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imgObserver.observe(img));
  }
  
  // ============================================
  // ACTIVE SECTION HIGHLIGHTING
  // ============================================
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const windowH = window.innerHeight;
  
    // Parallax on hero
    const hero = document.querySelector('.hero::before');
    if (hero && scrollPos < windowH) {
      document.querySelector('.hero').style.setProperty('--scroll', scrollPos + 'px');
    }
  }, { passive: true });