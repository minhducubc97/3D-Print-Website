// Basic helpers
const $ = (sel) => document.querySelector(sel);
const formatCurrency = (v) =>
  v.toLocaleString('en-CA', { style: 'currency', currency: 'CAD' });

// Dates
const now = new Date();
$('#year').textContent = String(now.getFullYear());
const asOf = now.toLocaleDateString('en-CA', {
  year: 'numeric',
  month: 'short',
});
const asOfEl = $('#asOfDate');
if (asOfEl) asOfEl.textContent = asOf;
const asOfEl2 = $('#asOfDate2');
if (asOfEl2) asOfEl2.textContent = asOf;

// Minimal script: dates + hero slider + mailto form
// (pricing config removed in brochure version)

// Hero slider (simple auto-advance)
(function initSlider() {
  const slides = document.querySelectorAll('.hero-slider .slide');
  let dotsContainer = document.getElementById('sliderDots');
  if (!slides.length) return;
  if (!dotsContainer) {
    dotsContainer = document.createElement('div');
    dotsContainer.id = 'sliderDots';
    dotsContainer.className = 'slider-dots';
    const hero = document.querySelector('.hero');
    if (hero) hero.appendChild(dotsContainer);
  }
  // If images are missing, show a placeholder
  slides.forEach((slide) => {
    const img = slide.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        slide.innerHTML =
          '<div class="placeholder">Add your photos to assets/wh40k*.jpg</div>';
      });
    }
  });
  let idx = 0;
  function render() {
    slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    dotsContainer
      .querySelectorAll('button')
      .forEach((b, i) => b.classList.toggle('is-active', i === idx));
  }
  slides.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.addEventListener('click', () => {
      idx = i;
      render();
    });
    dotsContainer.appendChild(btn);
  });
  render();
  setInterval(() => {
    idx = (idx + 1) % slides.length;
    render();
  }, 3000);
})();

// Quote form -> compose mailto
const form = document.getElementById('quoteForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subj = document.getElementById('subject').value.trim();
    const material = document.getElementById('materialSel').value;
    const resolution = document.getElementById('resolutionSel').value;
    const qty = document.getElementById('quantity').value || '1';
    const notes = document.getElementById('notes').value.trim();
    const link = document.getElementById('stlLink').value.trim();

    const subject = encodeURIComponent(subj || 'SLA 3D Print Quote Request');
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nMaterial: ${material}\nResolution: ${resolution}\nQuantity: ${qty}\nSTL Link: ${
        link || '(attach or share link)'
      }\n\nNotes:\n${notes}`
    );
    const to =
      form.getAttribute('data-recipient') || 'print@lower-mainland-sla.com';
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}
