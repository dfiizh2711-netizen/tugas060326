document.addEventListener('DOMContentLoaded', () => {
  // 1. Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        // Optional: unobserve if you only want the animation to happen once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));

  // 2. Header Scroll Effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNavMenu = document.getElementById('mobile-nav-menu');
  const mobileNavCloseBtn = document.getElementById('mobile-nav-close-btn');

  if (mobileMenuBtn && mobileNavMenu && mobileNavCloseBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNavMenu.classList.add('open');
    });

    mobileNavCloseBtn.addEventListener('click', () => {
      mobileNavMenu.classList.remove('open');
    });
    
    // Close mobile menu when a link is clicked
    const mobileLinks = mobileNavMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNavMenu.classList.remove('open');
      });
    });
  }

  // 4. Hero Section Tabs (if on index page)
  const glassTabs = document.querySelectorAll('.glass-tab');
  const heroSection = document.getElementById('hero');
  
  if (glassTabs.length > 0 && heroSection) {
    glassTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Remove active class from all
        glassTabs.forEach(t => t.classList.remove('active'));
        // Add active to clicked
        tab.classList.add('active');
        // Change background
        const bgPath = tab.getAttribute('data-bg');
        if (bgPath) {
          heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url('${bgPath}')`;
        }
      });
    });
  }

  // 5. Contact Form Submit (if on contact page)
  const contactForm = document.getElementById('contact-form');
  const successAlert = document.getElementById('success-alert');
  
  if (contactForm && successAlert) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Show success alert
      successAlert.classList.add('show');
      // Hide after 5 seconds
      setTimeout(() => {
        successAlert.classList.remove('show');
      }, 5000);
      // Reset form
      contactForm.reset();
    });
  }
  
  // 6. Newsletter Form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm && successAlert) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const messageEl = document.getElementById('success-message');
      const originalMsg = messageEl ? messageEl.innerText : '';
      if (messageEl) messageEl.innerText = "Berhasil berlangganan newsletter!";
      successAlert.classList.add('show');
      
      setTimeout(() => {
        successAlert.classList.remove('show');
        setTimeout(() => { 
          if (messageEl) messageEl.innerText = originalMsg; 
        }, 500);
      }, 3000);
      newsletterForm.reset();
    });
  }
});
