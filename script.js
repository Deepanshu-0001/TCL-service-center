/* ============================================================
   TCL SERVICE CENTER – MAIN JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* -------- Sticky Header -------- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* -------- Mobile Nav -------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  hamburger.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
    if (hamburger.classList.contains('active')) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close nav when clicking a link
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  /* -------- Scroll To Top -------- */
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* -------- Reveal on Scroll -------- */
  const revealElements = document.querySelectorAll(
    '.service-card, .step-card, .testi-card, .why-feat, .faq-item, .area-pill, .counter-card, .contact-detail, .cta-big-btn, .device-card'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, (entry.target.dataset.delay || 0) * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el, i) => {
    el.dataset.delay = i % 6;
    revealObserver.observe(el);
  });

  /* -------- Counter Animation -------- */
  const counters = document.querySelectorAll('.count');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          const duration = 1800;
          const start = performance.now();

          const update = (time) => {
            const elapsed = time - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(ease * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target.toLocaleString() + (el.closest('.counter-card').querySelector('span').textContent.includes('%') ? '' : '+');
          };

          requestAnimationFrame(update);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach(c => counterObserver.observe(c));

  /* -------- FAQ Accordion -------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* -------- Booking Form -------- */
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const product = document.getElementById('product').value;
      const service = document.getElementById('service').value;
      const area = document.getElementById('area').value.trim();

      // Basic validation
      if (!name || !phone || !product || !service || !area) {
        alert('Please fill in all required fields.');
        return;
      }
      if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s+\-]/g, ''))) {
        alert('Please enter a valid 10-digit Indian mobile number.');
        return;
      }

      // Simulate form submission (replace with actual API call)
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;

      setTimeout(() => {
        formSuccess.classList.add('show');
        bookingForm.reset();
        submitBtn.textContent = 'Book Service – Get Callback in 30 Min';
        submitBtn.disabled = false;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // WhatsApp redirect option
        const issue = document.getElementById('issue').value;
        const waText = encodeURIComponent(
          `Hi, I want to book a TCL service.\nName: ${name}\nPhone: ${phone}\nProduct: ${product}\nService: ${service}\nArea: ${area}\nIssue: ${issue || 'Not specified'}`
        );
        // Optionally auto-open WhatsApp:
        // window.open(`https://wa.me/919999999999?text=${waText}`, '_blank');
      }, 1200);
    });
  }

  /* -------- Smooth anchor scrolling with offset -------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* -------- Active nav link highlighting -------- */
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach(s => sectionObserver.observe(s));

  /* -------- Rating bars animate on scroll -------- */
  const bars = document.querySelectorAll('.bar-fill');
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.style.width; // trigger repaint
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  bars.forEach(b => {
    const target = b.style.width;
    b.style.width = '0';
    b.offsetWidth; // force reflow
    setTimeout(() => { b.style.width = target; }, 100);
    barObserver.observe(b);
  });

  /* -------- Chatbot / Support Widget (simple) -------- */
  // You can replace this with Tawk.to, Crisp, or Tidio embed code here
  // Example Tawk.to integration:
  /*
  var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
  (function(){
    var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = 'https://embed.tawk.to/YOUR_TAWK_ID/default';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    s0.parentNode.insertBefore(s1, s0);
  })();
  */

  /* -------- Google Analytics / Tag Manager placeholder -------- */
  // Replace GA_MEASUREMENT_ID with your actual ID
  /*
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
  */

  /* -------- Track CTA Clicks (for analytics) -------- */
  document.querySelectorAll('a[href^="tel:"]').forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('[Analytics] Call CTA clicked');
      // gtag('event', 'click', { event_category: 'CTA', event_label: 'Phone Call' });
    });
  });

  document.querySelectorAll('a[href*="wa.me"]').forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('[Analytics] WhatsApp CTA clicked');
      // gtag('event', 'click', { event_category: 'CTA', event_label: 'WhatsApp' });
    });
  });

});
