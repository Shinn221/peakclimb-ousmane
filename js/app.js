const form = document.getElementById('callback-form');
const feedback = document.getElementById('form-feedback');

if (form && feedback) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = 'Demande enregistrée. Un moniteur PeakClimb vous rappellera sous peu.';
    form.reset();
  });
}

const favBtn = document.getElementById('fav-btn');
if (favBtn) {
  favBtn.addEventListener('click', () => {
    favBtn.textContent = favBtn.textContent === '★' ? '✓' : '★';
  });
}

const helpBtn = document.getElementById('help-btn');
if (helpBtn) {
  helpBtn.addEventListener('click', () => {
    alert('PeakClimb Toulouse - Ouvert tous les jours de 09h à 23h.');
  });
}
