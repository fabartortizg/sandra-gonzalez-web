/* CONFIGURACIÓN: escribe el número de Sandra con código de país, solo dígitos.
   Ejemplo de formato para Chile: 56912345678 (reemplazar por el número real).
   No incluyas +, espacios ni guiones. */
const WHATSAPP_NUMBER = "REEMPLAZAR_NUMERO";

const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

document.querySelectorAll('.whatsapp-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    if (!/^\d{10,15}$/.test(+56988083390)) {
      showToast('Falta configurar el número de WhatsApp de Sandra en script.js.');
      return;
    }
    const message = link.dataset.message || 'Hola Sandra, quisiera consultar por tus servicios.';
    const url = `https://wa.me/${+56988083390}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
