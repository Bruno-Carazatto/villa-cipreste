function renderAdminStats() {
  const confirmed = VILLA_DATA.reservations.filter(item => item.status === 'confirmed');
  const revenue = confirmed.reduce((sum, item) => sum + item.total, 0);
  const target = document.querySelector('[data-admin-stats]');
  target.innerHTML = `
    <div class="col-md-4"><div class="admin-stat"><span class="eyebrow">Reservas</span><h2>${VILLA_DATA.reservations.length}</h2><p class="text-muted mb-0">Simuladas no mês</p></div></div>
    <div class="col-md-4"><div class="admin-stat"><span class="eyebrow">Confirmadas</span><h2>${confirmed.length}</h2><p class="text-muted mb-0">Após pagamento aprovado</p></div></div>
    <div class="col-md-4"><div class="admin-stat"><span class="eyebrow">Faturamento</span><h2>${formatCurrency(revenue)}</h2><p class="text-muted mb-0">Demonstrativo</p></div></div>
  `;
}

function renderAdminReservations() {
  const target = document.querySelector('[data-admin-reservations]');
  target.innerHTML = VILLA_DATA.reservations.map(item => {
    const chalet = VILLA_DATA.chalets.find(chalet => chalet.id === item.chaletId);
    return `<tr><td>${item.code}</td><td>${chalet.name}</td><td>${item.guest}</td><td>${item.checkin}</td><td>${item.checkout}</td><td>${item.status}</td><td>${formatCurrency(item.total)}</td></tr>`;
  }).join('');
}

function renderAdminBlocks() {
  const target = document.querySelector('[data-admin-blocks]');
  target.innerHTML = VILLA_DATA.manualBlocks.map(item => {
    const chalet = VILLA_DATA.chalets.find(chalet => chalet.id === item.chaletId);
    return `<tr><td>${chalet.name}</td><td>${item.from}</td><td>${item.to}</td><td>${item.note}</td></tr>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderAdminStats();
  renderAdminReservations();
  renderAdminBlocks();
});
