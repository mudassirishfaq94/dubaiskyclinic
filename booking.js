/* ═══════════════════════════════════════════
   DUBAI SKY CLINIC — booking.js
   Full multi-step booking system logic
═══════════════════════════════════════════ */

// ── DATA ──────────────────────────────────
const SERVICES = [
  { id: 'veneers', name: 'Veneers', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/VENEERS.png' },
  { id: 'aligners', name: 'Clear Aligners', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/ALIGNERS.png' },
  { id: 'braces', name: 'Metal / Ceramic Braces', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/BRACES-e1744201704718.png' },
  { id: 'whitening', name: 'Teeth Whitening', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/TEETH-WHITENING.png' },
  { id: 'implants', name: 'Dental Implants', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/DENTAL-IMPLANTS.png' },
  { id: 'tmj', name: 'TMJ Treatment', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/TMJ-treatment.png' },
  { id: 'cleaning', name: 'Dental Cleaning', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/CLEANING.png' },
  { id: 'rct', name: 'Root Canal Treatment', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/RCT.png' },
  { id: 'crowns', name: 'Crowns & Bridges', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/CROWN-AND-BRIDGES.png' },
  { id: 'gum', name: 'Gum Treatment', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/GUM-TREATMENT.png' },
  { id: 'extraction', name: 'Wisdom Tooth Extraction', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/EXO.png' },
  { id: 'pediatric', name: 'Pediatric Dentistry', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/PEDIATRIC-DENTISTRY.png' },
  { id: 'cosmeticdentistry', name: 'Cosmetic Dentistry', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/VENEERS.png' },
  { id: 'consultation', name: 'General Consultation', icon: 'https://dubaiskyclinic.com/wp-content/uploads/2025/02/CLEANING.png' },
];

const DOCTORS = [
  { id: 'nader', name: 'Dr. Rabih Abi Nader', role: 'Oral Surgeon & Implantologist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2025/04/DAN.jpg', specialties: ['implants', 'extraction'] },
  { id: 'riewer', name: 'Dr. Maximilian Riewer', role: 'General Dentist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2025/04/DMR.jpg', specialties: ['veneers', 'cosmeticdentistry', 'whitening', 'consultation', 'cleaning'] },
  { id: 'mahfouz', name: 'Dr. Rabih Mahfouz', role: 'Specialist Orthodontist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2025/04/DRM.jpg', specialties: ['braces', 'aligners'] },
  { id: 'arabi', name: 'Dr. Wael Arabi', role: 'Specialist Endodontist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2025/04/DWA.jpg', specialties: ['rct'] },
  { id: 'pijevcevic', name: 'Dr. Vladimir Pijevcevic', role: 'General Dentist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2025/04/DVP.jpg', specialties: ['consultation', 'cleaning', 'crowns', 'gum'] },
  { id: 'fahmy', name: 'Dr. Amal Fahmy', role: 'General Dentist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2025/04/DAF.jpg', specialties: ['consultation', 'cleaning', 'pediatric'] },
  { id: 'khoumassi', name: 'Dr. Sari Al Khoumassi', role: 'General Dentist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2025/11/dsk.png', specialties: ['consultation', 'cleaning', 'tmj'] },
  { id: 'ghorayeb', name: 'Dr. Antoine Ghorayeb', role: 'Cosmetic & Restorative Dentist', img: 'https://dubaiskyclinic.com/wp-content/uploads/2026/01/C_DAG.jpg', specialties: ['veneers', 'cosmeticdentistry', 'crowns', 'whitening'] },
];

// ── STATE ─────────────────────────────────
const state = {
  step: 1,
  service: null,
  doctor: null,
  date: null,
  time: null,
  calYear: null,
  calMonth: null,
};

// ── INIT ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const now = new Date();
  state.calYear = now.getFullYear();
  state.calMonth = now.getMonth();

  renderServices(SERVICES);
  renderDoctors(DOCTORS);
  renderCalendar();

  document.getElementById('serviceSearch').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = SERVICES.filter(s => s.name.toLowerCase().includes(q));
    renderServices(filtered);
  });

  document.getElementById('calPrev').addEventListener('click', () => {
    const now = new Date();
    if (state.calYear === now.getFullYear() && state.calMonth === now.getMonth()) return;
    state.calMonth--;
    if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
    renderCalendar();
  });

  document.getElementById('calNext').addEventListener('click', () => {
    state.calMonth++;
    if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
    renderCalendar();
  });
});

// ── RENDER SERVICES ───────────────────────
function renderServices(list) {
  const container = document.getElementById('servicesList');
  container.innerHTML = '';

  if (list.length === 0) {
    container.innerHTML = '<p style="color:rgba(10,22,40,0.35);font-size:0.88rem;padding:12px 0;">No services match your search.</p>';
    return;
  }

  list.forEach(svc => {
    const el = document.createElement('div');
    el.className = 'service-item' + (state.service?.id === svc.id ? ' selected' : '');
    el.dataset.id = svc.id;
    el.innerHTML = `
      <div class="service-item-icon">
        <img src="${svc.icon}" alt="${svc.name}" />
      </div>
      <span class="service-item-name">${svc.name}</span>
      <div class="service-item-check">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M20 6L9 17l-5-5"/>
        </svg>
      </div>
    `;
    el.addEventListener('click', () => selectService(svc, el));
    container.appendChild(el);
  });
}

function selectService(svc, el) {
  document.querySelectorAll('.service-item').forEach(i => i.classList.remove('selected'));
  el.classList.add('selected');
  state.service = svc;
  document.getElementById('next1').disabled = false;

  // Update summary
  document.getElementById('sum-service-val').textContent = svc.name;
  document.getElementById('sum-service').style.display = 'flex';
  document.getElementById('sumEmpty').style.display = 'none';

  // Filter doctors for this service
  updateDoctorFilter();
}

// ── RENDER DOCTORS ────────────────────────
function renderDoctors(list, highlightSpecialty = null) {
  const container = document.getElementById('doctorsGrid');
  container.innerHTML = '';

  // "Any available" option at top
  const anyCard = document.createElement('div');
  anyCard.className = 'doctor-any-card' + (state.doctor?.id === 'any' ? ' selected' : '');
  anyCard.dataset.id = 'any';
  anyCard.innerHTML = `
    <div class="dac-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    </div>
    <div class="dac-text">
      <h4>Best Available Doctor</h4>
      <p>We'll assign the most suitable specialist for your treatment</p>
    </div>
  `;
  anyCard.addEventListener('click', () => selectDoctor({ id: 'any', name: 'Best Available Doctor', role: 'Assigned by clinic' }, anyCard));
  container.appendChild(anyCard);

  list.forEach(doc => {
    const isRecommended = highlightSpecialty && doc.specialties?.includes(highlightSpecialty);
    const el = document.createElement('div');
    el.className = 'doctor-item' + (state.doctor?.id === doc.id ? ' selected' : '');
    el.dataset.id = doc.id;
    el.innerHTML = `
      <div style="overflow:hidden;position:relative;">
        ${isRecommended ? `<div style="position:absolute;top:8px;left:8px;z-index:2;background:var(--gold);color:var(--navy);font-size:0.62rem;font-weight:700;padding:3px 8px;border-radius:20px;letter-spacing:0.06em;text-transform:uppercase;">Recommended</div>` : ''}
        <img class="doctor-item-img" src="${doc.img}" alt="${doc.name}" loading="lazy" />
      </div>
      <div class="doctor-item-body">
        <div class="doctor-selected-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <div class="doctor-item-name">${doc.name}</div>
        <div class="doctor-item-role">${doc.role}</div>
      </div>
    `;
    el.addEventListener('click', () => selectDoctor(doc, el));
    container.appendChild(el);
  });
}

function updateDoctorFilter() {
  if (!state.service) { renderDoctors(DOCTORS); return; }
  // Show recommended doctors first, then others
  const recommended = DOCTORS.filter(d => d.specialties?.includes(state.service.id));
  const others = DOCTORS.filter(d => !d.specialties?.includes(state.service.id));
  renderDoctors([...recommended, ...others], state.service.id);
}

function selectDoctor(doc, el) {
  document.querySelectorAll('.doctor-item, .doctor-any-card').forEach(i => i.classList.remove('selected'));
  el.classList.add('selected');
  state.doctor = doc;
  document.getElementById('next2').disabled = false;

  // Update summary
  document.getElementById('sum-doctor-val').textContent = doc.name;
  document.getElementById('sum-doctor').style.display = 'flex';
}

// ── CALENDAR ─────────────────────────────
function renderCalendar() {
  const label = document.getElementById('calMonthLabel');
  const grid = document.getElementById('calGrid');
  const months = ['January', 'February', 'March', 'April', 'May', 'June',
                  'July', 'August', 'September', 'October', 'November', 'December'];

  label.textContent = `${months[state.calMonth]} ${state.calYear}`;
  grid.innerHTML = '';

  const today = new Date();
  today.setHours(0,0,0,0);

  const firstDay = new Date(state.calYear, state.calMonth, 1).getDay();
  const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-day empty';
    grid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(state.calYear, state.calMonth, d);
    const day = document.createElement('div');
    day.className = 'cal-day';
    day.textContent = d;

    if (date < today) {
      day.classList.add('past');
    } else {
      if (date.toDateString() === today.toDateString()) day.classList.add('today');
      day.addEventListener('click', () => selectDate(date, day));
    }

    // Restore selected
    if (state.date && date.toDateString() === state.date.toDateString()) {
      day.classList.add('selected');
    }

    grid.appendChild(day);
  }

  // Update prev button state
  const prevBtn = document.getElementById('calPrev');
  prevBtn.style.opacity = (state.calYear === today.getFullYear() && state.calMonth === today.getMonth()) ? '0.3' : '1';
  prevBtn.style.pointerEvents = (state.calYear === today.getFullYear() && state.calMonth === today.getMonth()) ? 'none' : 'auto';
}

function selectDate(date, el) {
  document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
  el.classList.add('selected');
  state.date = date;
  state.time = null;
  renderTimeSlots(date);
}

// ── TIME SLOTS ────────────────────────────
function renderTimeSlots(date) {
  const container = document.getElementById('timeslots');
  const label = document.getElementById('timeslotLabel');
  container.innerHTML = '';

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  label.textContent = `${dayNames[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;

  // Generate time slots 8am - 8pm every 30 min
  const slots = [];
  for (let h = 8; h < 20; h++) {
    slots.push({ hour: h, min: 0 });
    slots.push({ hour: h, min: 30 });
  }

  // Randomly mark some as unavailable (simulate real booking)
  const seed = date.getDate() + date.getMonth() * 31;
  const unavailableSet = new Set();
  [2, 5, 9, 13, 17, 20].forEach(i => unavailableSet.add((seed + i) % slots.length));

  slots.forEach((slot, idx) => {
    const hour12 = slot.hour > 12 ? slot.hour - 12 : slot.hour;
    const period = slot.hour >= 12 ? 'PM' : 'AM';
    const minStr = slot.min === 0 ? '00' : '30';
    const displayTime = `${hour12}:${minStr}`;
    const fullTime = `${displayTime} ${period}`;

    const el = document.createElement('div');
    el.className = 'timeslot';
    el.innerHTML = `${displayTime}<span class="slot-period">${period}</span>`;

    if (unavailableSet.has(idx)) {
      el.classList.add('unavailable');
      el.title = 'Slot unavailable';
    } else {
      // Restore selection
      if (state.time === fullTime) el.classList.add('selected');

      el.addEventListener('click', () => {
        document.querySelectorAll('.timeslot').forEach(t => t.classList.remove('selected'));
        el.classList.add('selected');
        state.time = fullTime;
        document.getElementById('next3').disabled = false;

        // Update summary
        const months2 = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        const dateStr = `${date.getDate()} ${months2[date.getMonth()]} ${date.getFullYear()}, ${fullTime}`;
        document.getElementById('sum-date-val').textContent = dateStr;
        document.getElementById('sum-date').style.display = 'flex';
      });
    }

    container.appendChild(el);
  });
}

// ── STEP NAVIGATION ───────────────────────
function goToStep(n) {
  const current = state.step;

  // Validate current step before advancing
  if (n > current) {
    if (current === 1 && !state.service) return;
    if (current === 2 && !state.doctor) return;
    if (current === 3 && (!state.date || !state.time)) return;
  }

  // Hide current panel
  document.getElementById(`step${current}`).classList.remove('active');

  // Update step indicators
  const stepEls = document.querySelectorAll('.bk-step');
  const lines = document.querySelectorAll('.bk-step-line');

  stepEls.forEach((el, i) => {
    const s = i + 1;
    el.classList.remove('active', 'completed');
    if (s === n) el.classList.add('active');
    else if (s < n) el.classList.add('completed');
  });

  lines.forEach((line, i) => {
    line.classList.toggle('completed', i < n - 1);
  });

  // Show new panel
  state.step = n;
  document.getElementById(`step${n}`).classList.add('active');

  // If step 2, update doctor list based on service
  if (n === 2) updateDoctorFilter();

  // Mobile progress bar
  updateMobileProgress(n);

  // Scroll to top
  document.querySelector('.bk-main').scrollTo({ top: 0, behavior: 'smooth' });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateMobileProgress(step) {
  const pct = (step / 4) * 100;
  document.getElementById('mpFill').style.width = Math.min(pct, 100) + '%';
  const labels = ['Choose Service', 'Select Doctor', 'Pick Date & Time', 'Your Details'];
  document.getElementById('mpLabel').textContent = `Step ${step} of 4 — ${labels[step - 1] || 'Complete'}`;
}

// ── SUBMIT BOOKING ────────────────────────
function submitBooking() {
  const firstName = document.getElementById('f-first').value.trim();
  const lastName = document.getElementById('f-last').value.trim();
  const phone = document.getElementById('f-phone').value.trim();
  const consent = document.getElementById('f-consent').checked;
  const insurance = document.getElementById('f-insurance').value;
  const notes = document.getElementById('f-notes').value.trim();

  // Validation
  if (!firstName || !lastName) {
    shakeField('f-first');
    shakeField('f-last');
    return;
  }
  if (!phone) {
    shakeField('f-phone');
    return;
  }
  if (!consent) {
    shakeField('f-consent');
    return;
  }

  const patientType = document.querySelector('input[name="patientType"]:checked')?.value || 'new';
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const dateStr = state.date ? `${state.date.getDate()} ${months[state.date.getMonth()]} ${state.date.getFullYear()}` : '—';

  // Show confirmation step
  document.getElementById(`step4`).classList.remove('active');
  document.getElementById(`step5`).classList.add('active');
  state.step = 5;
  updateMobileProgress(5);

  // Fill confirmation details
  document.getElementById('confirm-name').textContent = `${firstName} ${lastName}`;

  const details = [
    { label: 'Service', value: state.service?.name || '—' },
    { label: 'Doctor', value: state.doctor?.name || '—' },
    { label: 'Date', value: dateStr },
    { label: 'Time', value: state.time || '—' },
    { label: 'Patient Type', value: patientType === 'new' ? 'New Patient' : 'Returning Patient' },
    ...(insurance ? [{ label: 'Insurance', value: insurance }] : []),
  ];

  document.getElementById('confirmDetails').innerHTML = details.map(d =>
    `<div class="cd-row"><span class="cd-label">${d.label}</span><span class="cd-val">${d.value}</span></div>`
  ).join('');

  // Prepare WhatsApp message
  const msg = encodeURIComponent(
    `Hello Dubai Sky Clinic,\n\nI'd like to book an appointment:\n\n` +
    `👤 Name: ${firstName} ${lastName}\n` +
    `📞 Phone: +971 ${phone}\n` +
    `🦷 Service: ${state.service?.name || '—'}\n` +
    `👨‍⚕️ Doctor: ${state.doctor?.name || '—'}\n` +
    `📅 Date: ${dateStr}\n` +
    `🕐 Time: ${state.time || '—'}\n` +
    `🏥 Patient Type: ${patientType === 'new' ? 'New Patient' : 'Returning Patient'}\n` +
    (insurance ? `💳 Insurance: ${insurance}\n` : '') +
    (notes ? `📝 Notes: ${notes}\n` : '') +
    `\nThank you!`
  );

  document.getElementById('waConfirmLink').href = `https://wa.me/97143558808?text=${msg}`;

  // Mark all steps completed
  document.querySelectorAll('.bk-step').forEach(el => {
    el.classList.remove('active');
    el.classList.add('completed');
  });

  // Scroll to top
  document.querySelector('.bk-main').scrollTo({ top: 0, behavior: 'smooth' });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function shakeField(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.borderColor = '#e53e3e';
  el.animate([
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(4px)' },
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(0)' },
  ], { duration: 300, easing: 'ease-out' });
  setTimeout(() => { el.style.borderColor = ''; }, 2000);
}

// ── RESET BOOKING ─────────────────────────
function resetBooking() {
  state.service = null;
  state.doctor = null;
  state.date = null;
  state.time = null;

  // Reset summary
  ['sum-service', 'sum-doctor', 'sum-date'].forEach(id => {
    document.getElementById(id).style.display = 'none';
  });
  document.getElementById('sumEmpty').style.display = '';

  // Reset form
  document.getElementById('patientForm').reset();

  // Reset step indicators
  document.querySelectorAll('.bk-step').forEach((el, i) => {
    el.classList.remove('active', 'completed');
    if (i === 0) el.classList.add('active');
  });
  document.querySelectorAll('.bk-step-line').forEach(l => l.classList.remove('completed'));

  // Hide step5, show step1
  document.getElementById('step5').classList.remove('active');
  state.step = 1;
  document.getElementById('step1').classList.add('active');

  // Reset services render
  renderServices(SERVICES);
  document.getElementById('serviceSearch').value = '';

  // Disable next buttons
  document.getElementById('next1').disabled = true;
  document.getElementById('next2').disabled = true;
  document.getElementById('next3').disabled = true;

  updateMobileProgress(1);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── MAKE goToStep GLOBAL ───────────────────
window.goToStep = goToStep;
window.submitBooking = submitBooking;
window.resetBooking = resetBooking;
