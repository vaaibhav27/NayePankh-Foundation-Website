/* NayePankh Foundation - Interactive JavaScript Logic */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Switcher (Dark/Light Mode)
  initTheme();

  // 2. Sticky Glassmorphic Header & Active Link Tracking
  initHeader();

  // 3. Mobile Navigation Menu Toggle
  initMobileMenu();

  // 4. Scroll Reveal Animations (Intersection Observer)
  initScrollReveal();

  // 5. Stat Counter Animation
  initStatCounters();

  // 6. Testimonials / Activities Slideshow (if present)
  initSlideshow();

  // 7. Interactive Donation Calculator (Donate Page specific)
  if (document.querySelector('.donation-card')) {
    initDonationCalculator();
  }

  // 8. Contact Form Handling
  if (document.getElementById('contactForm')) {
    initContactForm();
  }

  // 9. Newsletter Form Handling
  initNewsletterForm();
});

/* ==========================================================================
   1. Theme Switcher Functions
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (!themeToggleBtn) return;

  const currentTheme = localStorage.getItem('theme');
  
  // Set initial theme based on localStorage
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
  } else {
    document.body.classList.remove('light-theme');
    themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
  }

  // Toggle theme click event
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    let theme = 'dark';
    if (document.body.classList.contains('light-theme')) {
      theme = 'light';
      themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
      themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    localStorage.setItem('theme', theme);
  });
}

/* ==========================================================================
   2. Sticky Glassmorphic Header
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Highlight active link based on current page URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   3. Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (!mobileToggle || !navLinks) return;

  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle between bar icon and times icon
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  // Close menu when clicking on a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = mobileToggle.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });
}

/* ==========================================================================
   4. Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });
}

/* ==========================================================================
   5. Stat Counters Animation
   ========================================================================== */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;

  const countUp = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const speed = 2000; // Total duration in ms
    const increment = target / (speed / 16); // 60 FPS approx

    let current = 0;

    const updateCount = () => {
      current += increment;
      if (current < target) {
        // Format numbers with commas if large
        counter.innerText = Math.ceil(current).toLocaleString('en-IN');
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target.toLocaleString('en-IN') + (counter.getAttribute('data-suffix') || '');
      }
    };

    updateCount();
  };

  const counterCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  };

  const counterObserver = new IntersectionObserver(counterCallback, {
    root: null,
    threshold: 0.5
  });

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

/* ==========================================================================
   6. Slideshow Functionality
   ========================================================================== */
function initSlideshow() {
  const slides = document.querySelectorAll('.slide-item');
  if (slides.length === 0) return;

  let currentSlide = 0;
  const slideInterval = 5000; // 5 seconds
  let autoPlayTimer;

  const dotsContainer = document.querySelector('.slide-dots');
  const nextBtn = document.querySelector('.slide-btn-next');
  const prevBtn = document.querySelector('.slide-btn-prev');

  // Create indicator dots dynamically
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('slide-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.slide-dot');

  function updateSlides() {
    slides.forEach((slide, index) => {
      slide.classList.remove('active');
      dots[index].classList.remove('active');
    });
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlides();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlides();
  }

  function goToSlide(index) {
    currentSlide = index;
    updateSlides();
    resetTimer();
  }

  function startTimer() {
    autoPlayTimer = setInterval(nextSlide, slideInterval);
  }

  function resetTimer() {
    clearInterval(autoPlayTimer);
    startTimer();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetTimer();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetTimer();
    });
  }

  startTimer();
}

/* ==========================================================================
   7. Donation Calculator Logic
   ========================================================================== */
function initDonationCalculator() {
  const presetBtns = document.querySelectorAll('.preset-btn');
  const customInput = document.getElementById('customAmount');
  const impactIcon = document.getElementById('impactIcon');
  const impactTitle = document.getElementById('impactTitle');
  const impactDesc = document.getElementById('impactDesc');
  const donateSubmitBtn = document.getElementById('donateSubmitBtn');
  
  // Modals elements
  const donationModal = document.getElementById('donationModal');
  const thankYouModal = document.getElementById('thankYouModal');
  const closeButtons = document.querySelectorAll('.modal-close-btn');
  const modalBackdrops = document.querySelectorAll('.modal-backdrop');
  
  // Payment simulated components
  const donationForm = document.getElementById('donationForm');
  const modalAmountText = document.getElementById('modalAmountText');
  const confirmPaymentBtn = document.getElementById('confirmPaymentBtn');

  // Interactive impact mappings (in INR)
  const impacts = [
    { limit: 300, icon: 'fa-utensils', title: 'Food Kit Relief', text: 'Feeds 5 underprivileged children with full warm meals for a day.' },
    { limit: 800, icon: 'fa-book-reader', title: 'Educational Support', text: 'Provides text books, notebooks, and writing materials for a child for one term.' },
    { limit: 1500, icon: 'fa-female', title: 'Women Hygiene Kit', text: 'Provides 10 girls with eco-friendly sanitary napkins and menstrual health education.' },
    { limit: 3000, icon: 'fa-tshirt', title: 'Winter Clothing', text: 'Provides warm woolens, sweaters, and blankets to 8 homeless individuals.' },
    { limit: 10000, icon: 'fa-graduation-cap', title: 'Annual Scholarship', text: 'Sponsors the complete school tuition fee and materials for one student for an entire year.' },
    { limit: Infinity, icon: 'fa-hands-helping', title: 'Community Uplifting', text: 'Funds multi-dimensional development camps (education, medical & nourishment) in rural regions.' }
  ];

  function updateImpact(amount) {
    const value = parseInt(amount, 10) || 0;
    const impact = impacts.find(item => value <= item.limit);

    if (impact) {
      impactIcon.className = `fas ${impact.icon} impact-icon`;
      impactTitle.innerText = impact.title;
      impactDesc.innerText = impact.text;
    }
  }

  // Handle Presets selection
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const amount = btn.getAttribute('data-amount');
      customInput.value = amount;
      updateImpact(amount);
    });
  });

  // Handle Custom Input changes
  customInput.addEventListener('input', () => {
    presetBtns.forEach(btn => btn.classList.remove('active'));
    // Highlight if matching a preset
    const matchBtn = Array.from(presetBtns).find(b => b.getAttribute('data-amount') === customInput.value);
    if (matchBtn) matchBtn.classList.add('active');
    
    updateImpact(customInput.value);
  });

  // Initialize with the active preset
  const activePreset = document.querySelector('.preset-btn.active');
  if (activePreset) {
    updateImpact(activePreset.getAttribute('data-amount'));
  }

  // Open Checkout Modal
  donateSubmitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const amount = parseInt(customInput.value, 10) || 0;
    if (amount <= 0) {
      alert('Please enter a valid donation amount.');
      return;
    }

    const donorName = document.getElementById('donorName').value.trim();
    const donorEmail = document.getElementById('donorEmail').value.trim();
    const donorPhone = document.getElementById('donorPhone').value.trim();

    if (!donorName || !donorEmail || !donorPhone) {
      alert('Please fill out all donor details to claim 80G tax exemptions.');
      return;
    }

    // Set Modal texts
    modalAmountText.innerText = `₹${amount.toLocaleString('en-IN')}`;
    
    // Open payment modal
    openModal(donationModal);
  });

  // Simulated Payment confirmation
  confirmPaymentBtn.addEventListener('click', () => {
    confirmPaymentBtn.disabled = true;
    confirmPaymentBtn.innerText = 'Processing payment securely...';

    // Simulate Network latency (1.5 seconds)
    setTimeout(() => {
      closeModal(donationModal);
      confirmPaymentBtn.disabled = false;
      confirmPaymentBtn.innerText = 'Pay & Donate Now';
      
      // Clear forms
      donationForm.reset();
      customInput.value = '500';
      presetBtns.forEach(b => b.classList.remove('active'));
      document.querySelector('.preset-btn[data-amount="500"]').classList.add('active');
      updateImpact(500);

      // Open Thank you modal
      openModal(thankYouModal);
    }, 1800);
  });

  // Modals utilities
  function openModal(modal) {
    modal.style.display = 'flex';
    setTimeout(() => {
      modal.classList.add('open');
    }, 10);
  }

  function closeModal(modal) {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 400);
  }

  // Close modals clicking on buttons or background
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(donationModal);
      closeModal(thankYouModal);
    });
  });

  modalBackdrops.forEach(backdrop => {
    backdrop.addEventListener('click', () => {
      closeModal(donationModal);
      closeModal(thankYouModal);
    });
  });
}

/* ==========================================================================
   8. Contact Form Handling
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect values
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !subject || !message) {
      alert('Please fill out all fields.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending message...';

    // Simulate sending API message
    setTimeout(() => {
      // Create modern interactive toast notification
      showToast('Thank you! Your message has been sent successfully. Our team will get back to you within 24 hours.', 'success');
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerText = 'Send Message';
    }, 1500);
  });
}

/* ==========================================================================
   9. Newsletter Form Handling
   ========================================================================== */
function initNewsletterForm() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const email = input.value.trim();
      
      if (!email) return;

      const btn = form.querySelector('button');
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

      setTimeout(() => {
        showToast('Subscribed! Thank you for staying updated with NayePankh newsletters.', 'success');
        input.value = '';
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
      }, 1200);
    });
  });
}

/* ==========================================================================
   Global Toast Notification Utility
   ========================================================================== */
function showToast(message, type = 'success') {
  // Check if a toast container exists, if not, create one
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    // Style toast container dynamically via JS if not in CSS
    Object.assign(container.style, {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      zIndex: '15000',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    });
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-message ${type}`;
  
  // Style single toast
  Object.assign(toast.style, {
    background: type === 'success' ? '#20bf6b' : '#fc5185',
    color: 'white',
    padding: '16px 24px',
    borderRadius: '8px',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: '500',
    fontSize: '14px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    opacity: '0',
    transform: 'translateY(20px)',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    maxWidth: '380px'
  });

  const icon = document.createElement('i');
  icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
  icon.style.fontSize = '18px';
  toast.appendChild(icon);

  const textNode = document.createElement('span');
  textNode.innerText = message;
  toast.appendChild(textNode);

  container.appendChild(toast);

  // Animate toast entry
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  }, 10);

  // Remove toast after 4 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-20px)';
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}
