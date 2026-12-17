document.addEventListener('DOMContentLoaded', () => {
  const rootElement = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  // --- 1. Persistent Dark/Light Mode ---
  const applyTheme = (theme) => {
    rootElement.setAttribute('data-theme', theme);
    localStorage.setItem('portalTheme', theme);
    if (themeToggle) {
      themeToggle.textContent = theme === 'light' ? '🌙 Dark' : '☀️ Light';
    }
  };

  applyTheme(localStorage.getItem('portalTheme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = rootElement.getAttribute('data-theme');
      applyTheme(currentTheme === 'light' ? 'dark' : 'light');
    });
  }

  // --- 2. Mobile Hamburger Menu ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('nav-open');
      menuToggle.textContent = navMenu.classList.contains('nav-open') ? '✕' : '☰';
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('nav-open');
        menuToggle.textContent = '☰';
      });
    });
  }

  // --- 3. Custom Toast Helper ---
  const showToast = (message) => {
    const existingToast = document.querySelector('.custom-toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };

  setTimeout(() => showToast('👋 Welcome to Bareera’s Portfolio!'), 600);

  // --- 4. Click-to-Copy Email Button ---
  function copyEmail() {
  const email = "bareera.sharjeel3@gmail.com";
  const btn = document.getElementById("copyEmailBtn");
  const icon = document.getElementById("copyIcon");
  const text = document.getElementById("emailText");

  function showCopiedFeedback() {
    if (btn) btn.classList.add("copied");
    if (icon) icon.textContent = "✅";
    if (text) text.textContent = "Copied to clipboard!";

    setTimeout(() => {
      if (btn) btn.classList.remove("copied");
      if (icon) icon.textContent = "📋";
      if (text) text.textContent = email;
    }, 2000);
  }

  // Fallback method for file:// and older browsers
  function fallbackCopy() {
    const tempInput = document.createElement("textarea");
    tempInput.value = email;
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999);
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    showCopiedFeedback();
  }

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(showCopiedFeedback).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}


  // --- 5. Typewriter Effect in Hero ---
  const highlightEl = document.querySelector('.hero-content .highlight');
  if (highlightEl) {
    const roles = [
      'Frontend Developer',
      'UI/UX Builder',
      'Responsive Web Designer',
      'Clean Code Creator'
    ];
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    const typeEffect = () => {
      const currentRole = roles[roleIndex];
      charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
      highlightEl.textContent = currentRole.substring(0, charIndex);

      let typingSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400;
      }

      setTimeout(typeEffect, typingSpeed);
    };

    setTimeout(() => {
      isDeleting = true;
      typeEffect();
    }, 2000);
  }

  // --- 6. Scroll Progress Bar, Active Nav Scroll-Spy & Floating Top Button ---
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const scrollTopBtn = document.querySelector('.fab-top');

  const updateScrollState = () => {
    // Progress bar width
    if (scrollProgress) {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Show/hide round scroll-to-top arrow
    if (scrollTopBtn) {
      const isScrolled = window.scrollY > 250;
      scrollTopBtn.style.opacity = isScrolled ? '1' : '0';
      scrollTopBtn.style.pointerEvents = isScrolled ? 'auto' : 'none';
    }

    // Active section highlight in navbar
    const scrollY = window.scrollY + 160;
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${sectionId}`);
        });
      }
    });
  };

  window.addEventListener('scroll', updateScrollState);
  updateScrollState();

  // --- 7. Project Category Filter ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hide-card');
        } else {
          card.classList.add('hide-card');
        }
      });
    });
  });

  // --- 8. Project Quick-View Modal ---
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalTech = document.getElementById('modalTech');
  const modalDesc = document.getElementById('modalDesc');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const closeModal = document.getElementById('closeModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  document.querySelectorAll('.quick-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modal) return;
      if (modalTitle) modalTitle.textContent = btn.getAttribute('data-title');
      if (modalTech) modalTech.textContent = btn.getAttribute('data-tech');
      if (modalDesc) modalDesc.textContent = btn.getAttribute('data-desc');
      if (modalLiveLink) modalLiveLink.setAttribute('href', btn.getAttribute('data-url'));
      modal.classList.add('open');
    });
  });

  const hideModal = () => {
    if (modal) modal.classList.remove('open');
  };

  if (closeModal) closeModal.addEventListener('click', hideModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', hideModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) hideModal();
    });
  }

  // --- 9. Scroll-Reveal Animation ---
  const animatedElements = document.querySelectorAll(
    '.skill-card, .service-card, .timeline-item, .project-card, .contact-card, .section-title, .section-tag'
  );
  animatedElements.forEach((el) => el.classList.add('reveal-element'));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  animatedElements.forEach((el) => revealObserver.observe(el));

   // --- 10. Project Inquiry Form Submission (Opens Pre-Written Email) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const recipientEmail = 'bareera.sharjeel3@gmail.com';
      const name = document.getElementById('name')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const projectType = document.getElementById('projectType')?.value || '';
      const budget = document.getElementById('budget')?.value || '';
      const timeline = document.getElementById('timeline')?.value || '';
      const message = document.getElementById('message')?.value.trim() || '';

      const subject = encodeURIComponent(`Project Inquiry: ${projectType} — from ${name}`);
      const body = encodeURIComponent(
        `Hi Bareera,\n\n` +
        `I would like to discuss a project with you. Here are my details:\n\n` +
        `• Name: ${name}\n` +
        `• Reply Email: ${email}\n` +
        `• Project Type: ${projectType}\n` +
        `• Estimated Budget: ${budget}\n` +
        `• Preferred Timeline: ${timeline}\n\n` +
        `Project Description:\n${message}\n\n` +
        `Best regards,\n${name}`
      );

      showToast('✉️ Opening your email app...');
      contactForm.reset();

      setTimeout(() => {
        window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
      }, 500);
    });
  }
});

  document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));

      button.classList.add('active');
      document.getElementById(button.dataset.target).classList.add('active');
    });
  });

