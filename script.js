const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('quoteForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const area = document.getElementById('area').value.trim();
  const service = document.getElementById('service').value;
  const details = document.getElementById('details').value.trim();
  const error = document.getElementById('formError');
  if (!name || !phone || !area || !service) {
    error.textContent = 'Please complete all required fields.';
    return;
  }
  error.textContent = '';
  const message = `Hi Bright Tree Felling, I would like to request a FREE estimate.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AArea: ${encodeURIComponent(area)}%0AService needed: ${encodeURIComponent(service)}%0AAdditional details: ${encodeURIComponent(details || 'Not provided')}`;
  window.open(`https://wa.me/27694191377?text=${message}`, '_blank', 'noopener,noreferrer');
});