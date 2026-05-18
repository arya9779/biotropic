import './style.css';
import { initI18n, getCurrentLang } from './i18n.js';
import { productSpecs, translations } from './translations.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize i18n
  initI18n();

  // Burger menu toggle
  const burgerMenu = document.getElementById('burgerMenu');
  const navLinks = document.querySelector('.nav-links');
  if (burgerMenu && navLinks) {
    burgerMenu.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Scroll reveal animation
  const reveals = document.querySelectorAll('.reveal');

  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Modal logic for products page
  const modal = document.getElementById('productModal');
  
  if (modal) {
    // Expose openProduct and closeModal to window so inline onclick handlers work
    window.openProduct = function(key) {
      window.currentProductKey = key; // Store to update on lang change
      renderModal(key);
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    };

    window.closeModal = function() {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
      window.currentProductKey = null;
    };

    // Close modal on click outside
    window.onclick = function(event) {
      if (event.target == modal) {
        window.closeModal();
      }
    };
  }
});

// Re-render modal when language changes if it's open
window.addEventListener('languageChanged', (e) => {
  const modal = document.getElementById('productModal');
  if (modal && modal.style.display === 'flex' && window.currentProductKey) {
    renderModal(window.currentProductKey);
  }
});

function renderModal(key) {
  const lang = getCurrentLang();
  const p = productSpecs[key] && productSpecs[key][lang] ? productSpecs[key][lang] : null;
  if (!p) return;

  const t = translations[lang];
  const body = document.getElementById('modalBody');
  
  // Re-build image URL based on key
  let img = "";
  if(key === 'ca') img = '/ca.png';
  else if(key === 'mg') img = '/mg.png';
  else if(key === 'mn') img = '/mn.png';
  else if(key === 'zn') img = '/zn.png';
  else if(key === 'osmotic') img = '/osmoticgs.png';
  else if(key === 'alghum') img = '/alghumgs.png';
  else if(key === 'humic') img = '/humic85gs.png';
  else if(key === 'chlorophyl') img = '/chlorophylgs.png';
  else if(key === 'size') img = '/sizegs.png';
  else if(key === 'fer6') img = '/6gs.png';
  else if(key === 'complex') img = '/complexgs.png';

  // Get name from html card or construct it (we can just use title caps or hardcode it since it's limited)
  // Or we can add name to productSpecs. Let's add it dynamically based on the key if missing, but it's easier to hardcode or get it from the clicked element.
  // Actually, we can just look up the name from translations if we wanted, but let's just use standard names.
  const names = {
    ca: "Disper Ca Sinergy", mg: "Disper Mg Synergy", mn: "Disper Mn Sinergy", zn: "Disper Zn Synergy",
    osmotic: "Disper Osmotic GS", alghum: "Disper Alghum GS", humic: "Disper Humic 85% GS",
    chlorophyl: "Disper Chlorophyl GS", size: "Disper Size GS", fer6: "Disper Fer 6% GS", complex: "Disper Complex GS"
  };
  const name = names[key];

  body.innerHTML = `
    <div class="modal-grid">
      <div style="background: #f8f8f8; padding: 1rem; border-radius: 8px;">
        <img src="${img}" alt="${name}" style="width: 100%; height: auto; mix-blend-mode: multiply;">
      </div>
      <div>
        <h2 style="font-family: var(--font-display); color: var(--base); margin-bottom: 0.5rem;">${name}</h2>
        <p style="color: var(--primary); font-weight: 900; letter-spacing: 0.1em; margin-bottom: 1.5rem;">${p.subtitle}</p>
        
        <div style="margin-bottom: 1.5rem;">
          <h4 style="color: var(--base); margin-bottom: 0.5rem; border-bottom: 1px solid var(--primary); display: inline-block;">${t['modal.desc']}</h4>
          <p style="font-size: 0.95rem; line-height: 1.6;">${p.desc}</p>
        </div>

        <div style="margin-bottom: 1.5rem;">
          <h4 style="color: var(--base); margin-bottom: 0.5rem; border-bottom: 1px solid var(--primary); display: inline-block;">${t['modal.rec']}</h4>
          <p style="font-size: 0.95rem; line-height: 1.6;">${p.rec}</p>
        </div>

        <div class="spec-grid">
          <div>
            <h4 style="color: var(--base); margin-bottom: 0.5rem; border-bottom: 1px solid var(--primary); display: inline-block;">${t['modal.dosis']}</h4>
            <p style="font-size: 0.9rem;">${p.dosis}</p>
          </div>
          <div>
            <h4 style="color: var(--base); margin-bottom: 0.5rem; border-bottom: 1px solid var(--primary); display: inline-block;">${t['modal.envase']}</h4>
            <p style="font-size: 0.9rem;">${p.envase}</p>
          </div>
        </div>

        <div style="margin-top: 2rem;">
          <a href="/#cotizacion" class="btn" style="display: inline-block;" onclick="closeModal()">${t['modal.quoteBtn']}</a>
        </div>
      </div>
    </div>
  `;
}
