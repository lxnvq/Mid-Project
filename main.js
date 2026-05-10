/* ============================================
   VALENCIA TJANDRA — PORTFOLIO JAVASCRIPT
   Features:
   1. Navbar scroll effect & active link
   2. Scroll fade-in animation
   3. Gallery filter
   4. Contact form validation
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ==========================================
     1. NAVBAR — scroll shadow + active link
     ========================================== */
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    // Scroll shadow
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Auto-highlight active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /* ==========================================
     2. SCROLL FADE-IN ANIMATION
     ========================================== */
  const fadeEls = document.querySelectorAll('.fade-in');

  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate only once
        }
      });
    }, { threshold: 0.12 });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ==========================================
     3. GALLERY FILTER
     ========================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryMain = document.querySelector('.gallery-main');

  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        // Update active button
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        if (filter === 'all') {
          // Kembali ke layout asli
          if (galleryMain) galleryMain.classList.remove('filtered');
          galleryItems.forEach(function (item) {
            item.classList.remove('hidden', 'hidden-by-filter');
            item.style.opacity = '0';
            item.style.transform = 'translateY(16px)';
            setTimeout(function () {
              item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            }, 50);
          });
        } else {
          // Grid 4 kolom, sembunyikan yang tidak sesuai kategori
          if (galleryMain) galleryMain.classList.add('filtered');
          galleryItems.forEach(function (item) {
            const category = item.getAttribute('data-category');
            if (category === filter) {
              item.classList.remove('hidden', 'hidden-by-filter');
              item.style.opacity = '0';
              item.style.transform = 'translateY(16px)';
              setTimeout(function () {
                item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
              }, 50);
            } else {
              item.classList.add('hidden-by-filter');
              item.classList.remove('hidden');
              item.style.opacity = '';
              item.style.transform = '';
              item.style.transition = '';
            }
          });
        }
      });
    });
  }

  /* ==========================================
     4. CONTACT FORM VALIDATION
     ========================================== */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const successMsg = document.getElementById('formSuccess');

    function showError(inputId, msgId) {
      const input = document.getElementById(inputId);
      const msg   = document.getElementById(msgId);
      if (input) input.classList.add('error');
      if (msg)   msg.classList.add('show');
    }

    function clearError(inputId, msgId) {
      const input = document.getElementById(inputId);
      const msg   = document.getElementById(msgId);
      if (input) input.classList.remove('error');
      if (msg)   msg.classList.remove('show');
    }

    // Clear error on input
    ['nama', 'email', 'subjek', 'pesan'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', function () {
          clearError(id, id + 'Error');
        });
      }
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      // Nama
      const nama = document.getElementById('nama');
      if (!nama || nama.value.trim().length < 2) {
        showError('nama', 'namaError');
        valid = false;
      } else {
        clearError('nama', 'namaError');
      }

      // Email
      const email = document.getElementById('email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email.value.trim())) {
        showError('email', 'emailError');
        valid = false;
      } else {
        clearError('email', 'emailError');
      }

      // Subjek
      const subjek = document.getElementById('subjek');
      if (!subjek || subjek.value.trim().length < 3) {
        showError('subjek', 'subjekError');
        valid = false;
      } else {
        clearError('subjek', 'subjekError');
      }

      // Pesan
      const pesan = document.getElementById('pesan');
      if (!pesan || pesan.value.trim().length < 10) {
        showError('pesan', 'pesanError');
        valid = false;
      } else {
        clearError('pesan', 'pesanError');
      }

      if (valid) {
        // Show success message
        contactForm.style.display = 'none';
        if (successMsg) {
          successMsg.classList.add('show');
        }
      }
    });
  }

}); // end DOMContentLoaded
