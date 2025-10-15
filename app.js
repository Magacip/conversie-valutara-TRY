
const amountEl = document.getElementById('tryAmount');
const ronEl = document.getElementById('ron');
const eurEl = document.getElementById('eur');
const statusEl = document.getElementById('status');
const updateBtn = document.getElementById('updateBtn');
const rateRonEl = document.getElementById('rateRon');
const rateEurEl = document.getElementById('rateEur');
const saveBtn = document.getElementById('saveRates');

const KEY = 'TRY_RATES_V1';

function loadRates() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.TRY_RON && saved.TRY_EUR) {
      rateRonEl.value = saved.TRY_RON;
      rateEurEl.value = saved.TRY_EUR;
      statusEl.textContent = `Curs local: 1 TRY = ${(+saved.TRY_RON).toFixed(4)} RON, ${(+saved.TRY_EUR).toFixed(4)} EUR`;
    }
  } catch {}
}
function saveRates(ron, eur) {
  const data = { TRY_RON: +ron, TRY_EUR: +eur, ts: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(data));
  loadRates();
  convert();
}

function convert() {
  const a = parseFloat(amountEl.value);
  const ron = parseFloat(rateRonEl.value);
  const eur = parseFloat(rateEurEl.value);
  if (!isFinite(a) || !isFinite(ron) || !isFinite(eur)) { ronEl.textContent='RON: -'; eurEl.textContent='EUR: -'; return; }
  ronEl.textContent = 'RON: ' + (a*ron).toFixed(2);
  eurEl.textContent = 'EUR: ' + (a*eur).toFixed(2);
}

amountEl.addEventListener('input', convert);
rateRonEl.addEventListener('input', convert);
rateEurEl.addEventListener('input', convert);
saveBtn.addEventListener('click', () => saveRates(rateRonEl.value, rateEurEl.value));

updateBtn.addEventListener('click', async () => {
  statusEl.textContent = 'Se încarcă...';
  try {
    const ronRes = await fetch('https://api.frankfurter.app/latest?from=TRY&to=RON');
    const eurRes = await fetch('https://api.frankfurter.app/latest?from=TRY&to=EUR');
    const ronJson = await ronRes.json();
    const eurJson = await eurRes.json();
    const ron = ronJson.rates.RON;
    const eur = eurJson.rates.EUR;
    saveRates(ron, eur);
    statusEl.textContent = `Curs actualizat: 1 TRY = ${ron.toFixed(4)} RON, ${eur.toFixed(4)} EUR`;
  } catch (e) {
    statusEl.textContent = 'Eroare la actualizare: ' + e;
  }
});

loadRates();
