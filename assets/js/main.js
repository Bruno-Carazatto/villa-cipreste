function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function getStatusLabel(status) {
  const labels = {
    available: 'Disponível',
    unavailable: 'Indisponível',
    consult: 'Consulte datas'
  };
  return labels[status] || 'Consulte datas';
}

function getStatusClass(status) {
  return `status-${status || 'consult'}`;
}

function chaletCard(chalet, compact = false) {
  const amenities = chalet.amenities.slice(0, compact ? 3 : 5).map(item => `<li>${item}</li>`).join('');
  return `
    <article class="chalet-card h-100 reveal">
      <img src="${chalet.cover}" alt="${chalet.name}" loading="lazy">
      <div class="body">
        <div class="d-flex justify-content-between align-items-start gap-3 mb-3">
          <h3 class="mb-0">${chalet.name}</h3>
          <span class="status-pill ${getStatusClass(chalet.status)}">${getStatusLabel(chalet.status)}</span>
        </div>
        <p class="text-muted mb-2">Até ${chalet.capacity} hóspede${chalet.capacity > 1 ? 's' : ''} · ${chalet.beds} · ${chalet.baths} banheiro${chalet.baths > 1 ? 's' : ''}</p>
        <p class="mb-3"><strong>${formatCurrency(chalet.price)}</strong> / diária</p>
        <ul class="amenity-list mb-4">${amenities}</ul>
        <div class="d-flex flex-wrap gap-2">
          <a class="btn btn-villa" href="reserva.html?chale=${chalet.id}">Reservar</a>
          <a class="btn btn-outline-dark rounded-pill px-4" href="chales.html#${chalet.id}">Ver detalhes</a>
        </div>
      </div>
    </article>
  `;
}

function renderHomeChalets() {
  const target = document.querySelector('[data-home-chalets]');
  if (!target) return;
  target.innerHTML = VILLA_DATA.chalets.slice(0, 3).map(chalet => `
    <div class="col-md-4">${chaletCard(chalet, true)}</div>
  `).join('');
}

function renderAllChalets() {
  const target = document.querySelector('[data-all-chalets]');
  if (!target) return;
  target.innerHTML = VILLA_DATA.chalets.map(chalet => `
    <div class="col-lg-4 col-md-6" id="${chalet.id}">${chaletCard(chalet)}</div>
  `).join('');
}

function renderGallery() {
  const target = document.querySelector('[data-gallery]');
  if (!target) return;
  target.innerHTML = VILLA_DATA.gallery.map((src, index) => `
    <a href="${src}" target="_blank" aria-label="Abrir imagem ${index + 1} da galeria">
      <img src="${src}" alt="Villa Cipreste galeria ${index + 1}" loading="lazy">
    </a>
  `).join('');
}

function renderMap() {
  const target = document.querySelector('[data-map]');
  if (!target) return;
  target.src = VILLA_DATA.settings.mapEmbed;
}

function bindNavbar() {
  const navbar = document.querySelector('.navbar-villa');
  if (!navbar) return;
  const update = () => navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function bindReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  elements.forEach(element => observer.observe(element));
}

function bindWhatsApp() {
  const links = document.querySelectorAll('[data-whatsapp]');
  links.forEach(link => {
    const text = encodeURIComponent('Olá, Villa Cipreste. Gostaria de tirar uma dúvida sobre reservas.');
    link.href = `https://wa.me/${VILLA_DATA.settings.whatsapp}?text=${text}`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHomeChalets();
  renderAllChalets();
  renderGallery();
  renderMap();
  bindNavbar();
  bindWhatsApp();
  setTimeout(bindReveal, 50);
});
