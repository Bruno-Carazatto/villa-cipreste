const state = {
  step: 1,
  chaletId: new URLSearchParams(window.location.search).get('chale') || '',
  checkin: '',
  checkout: '',
  guest: {},
  payment: 'pix'
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function selectedChalet() {
  return VILLA_DATA.chalets.find(chalet => chalet.id === state.chaletId);
}

function nightsBetween(start, end) {
  if (!start || !end) return 0;
  const day = 1000 * 60 * 60 * 24;
  return Math.max(0, Math.round((new Date(end) - new Date(start)) / day));
}

function reservationTotal() {
  const chalet = selectedChalet();
  const nights = nightsBetween(state.checkin, state.checkout);
  if (!chalet || !nights) return { nights: 0, subtotal: 0, taxes: 0, total: 0 };
  const subtotal = chalet.price * nights;
  const taxes = Math.round(subtotal * VILLA_DATA.settings.taxRate);
  const total = subtotal + taxes + VILLA_DATA.settings.cleaningFee;
  return { nights, subtotal, taxes, total };
}

function dateToIso(date) {
  return date.toISOString().slice(0, 10);
}

function isBlocked(dateIso) {
  if (!state.chaletId) return false;
  return (VILLA_DATA.blockedDates[state.chaletId] || []).includes(dateIso);
}

function updateStepper() {
  $$('.step').forEach(step => step.classList.toggle('active', Number(step.dataset.step) === state.step));
  $$('.reservation-step').forEach(panel => panel.classList.toggle('d-none', Number(panel.dataset.step) !== state.step));
}

function renderChaletOptions() {
  const target = $('[data-reservation-chalets]');
  target.innerHTML = VILLA_DATA.chalets.map(chalet => `
    <label class="soft-panel d-block p-3 mb-3 ${state.chaletId === chalet.id ? 'border border-success' : ''}">
      <input class="form-check-input me-2" type="radio" name="chalet" value="${chalet.id}" ${state.chaletId === chalet.id ? 'checked' : ''}>
      <strong>${chalet.name}</strong>
      <span class="text-muted"> · até ${chalet.capacity} hóspedes · ${formatCurrency(chalet.price)}/diária</span>
      <span class="status-pill ${getStatusClass(chalet.status)} float-end">${getStatusLabel(chalet.status)}</span>
    </label>
  `).join('');

  $$('input[name="chalet"]').forEach(input => {
    input.addEventListener('change', event => {
      state.chaletId = event.target.value;
      state.checkin = '';
      state.checkout = '';
      renderChaletOptions();
      renderCalendar();
      renderSummary();
    });
  });
}

function renderCalendar() {
  const target = $('[data-calendar]');
  if (!target) return;
  const start = new Date('2026-06-10T00:00:00');
  const days = Array.from({ length: 35 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });

  target.innerHTML = days.map(date => {
    const iso = dateToIso(date);
    const blocked = isBlocked(iso);
    const selected = iso === state.checkin || iso === state.checkout;
    return `<button type="button" class="calendar-day ${blocked ? 'blocked' : ''} ${selected ? 'selected' : ''}" data-date="${iso}" ${blocked ? 'disabled' : ''}>${date.getDate()}</button>`;
  }).join('');

  $$('.calendar-day:not(.blocked)').forEach(button => {
    button.addEventListener('click', () => {
      const date = button.dataset.date;
      if (!state.checkin || (state.checkin && state.checkout)) {
        state.checkin = date;
        state.checkout = '';
      } else if (new Date(date) > new Date(state.checkin)) {
        state.checkout = date;
      } else {
        state.checkin = date;
        state.checkout = '';
      }
      renderCalendar();
      renderSummary();
    });
  });
}

function renderSummary() {
  const target = $('[data-summary]');
  const chalet = selectedChalet();
  const total = reservationTotal();
  target.innerHTML = `
    <div class="soft-panel p-4">
      <span class="eyebrow">Resumo</span>
      <h3 class="mt-2">${chalet ? chalet.name : 'Escolha um chalé'}</h3>
      <p class="text-muted mb-2">Check-in: ${state.checkin || '—'} · Check-out: ${state.checkout || '—'}</p>
      <p class="text-muted mb-2">Noites: ${total.nights || '—'}</p>
      <hr>
      <p class="mb-1">Diárias: ${formatCurrency(total.subtotal)}</p>
      <p class="mb-1">Taxa de limpeza: ${formatCurrency(total.nights ? VILLA_DATA.settings.cleaningFee : 0)}</p>
      <p class="mb-3">Impostos simulados: ${formatCurrency(total.taxes)}</p>
      <h4>Total: ${formatCurrency(total.total)}</h4>
    </div>
  `;
}

function validateStep() {
  if (state.step === 1 && !state.chaletId) return 'Selecione um chalé para continuar.';
  if (state.step === 2) {
    const total = reservationTotal();
    if (!state.checkin || !state.checkout) return 'Selecione check-in e check-out.';
    if (total.nights < VILLA_DATA.settings.minNights) return `A estadia mínima é de ${VILLA_DATA.settings.minNights} noites.`;
  }
  if (state.step === 3) {
    const required = ['guestName', 'guestCpf', 'guestEmail', 'guestPhone', 'guestCount'];
    const empty = required.some(id => !$(`#${id}`).value.trim());
    if (empty) return 'Preencha os dados obrigatórios.';
    if (!$('#terms').checked) return 'Aceite os termos de reserva para continuar.';
  }
  return '';
}

function bindNavigation() {
  $$('[data-next]').forEach(button => button.addEventListener('click', () => {
    const error = validateStep();
    const alert = $('[data-alert]');
    if (error) {
      alert.textContent = error;
      alert.classList.remove('d-none');
      return;
    }
    alert.classList.add('d-none');
    if (state.step < 4) state.step += 1;
    updateStepper();
    renderSummary();
  }));

  $$('[data-prev]').forEach(button => button.addEventListener('click', () => {
    if (state.step > 1) state.step -= 1;
    updateStepper();
  }));

  $('#confirmReservation').addEventListener('click', () => {
    const code = `VC-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = reservationTotal();
    $('[data-reservation-result]').innerHTML = `
      <div class="alert alert-success">
        <h4>Reserva simulada enviada.</h4>
        <p class="mb-1"><strong>Número:</strong> ${code}</p>
        <p class="mb-1"><strong>Chalé:</strong> ${selectedChalet().name}</p>
        <p class="mb-1"><strong>Período:</strong> ${state.checkin} até ${state.checkout}</p>
        <p class="mb-0"><strong>Total:</strong> ${formatCurrency(total.total)}</p>
      </div>
      <p class="text-muted">Em produção real, a reserva só seria confirmada após pagamento aprovado pelo gateway.</p>
    `;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderChaletOptions();
  renderCalendar();
  renderSummary();
  updateStepper();
  bindNavigation();
});
