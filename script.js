// Muestra el mensaje que recibiría la clínica. La propuesta no envía nada.
const formulario = document.querySelector('#formulario');
const mensaje = document.querySelector('#mensaje');

const hoy = new Date();
formulario.dia.min = [hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate()]
  .map((n) => String(n).padStart(2, '0'))
  .join('-');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const { nombre, mascota, motivo, dia } = Object.fromEntries(new FormData(formulario));
  const fecha = new Date(`${dia}T00:00`).toLocaleDateString('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long',
  });
  mensaje.textContent =
    `Hola, soy ${nombre}. Quiero una cita para ${mascota} (${motivo.toLowerCase()}) el ${fecha}. ` +
    'Esta es una muestra: el mensaje no se envió.';
});

// Tarjetas de adopción: un toque gira, otro regresa.
document.querySelectorAll('.adoption_card').forEach((tarjeta) => {
  tarjeta.addEventListener('click', () => {
    tarjeta.setAttribute('aria-pressed', tarjeta.getAttribute('aria-pressed') !== 'true');
  });
});

// Aparición al hacer scroll. Los elementos de una misma fila entran escalonados.
const observador = new IntersectionObserver((entradas) => {
  entradas.filter((e) => e.isIntersecting).forEach((e, i) => {
    e.target.style.transitionDelay = `${i * 80}ms`;
    e.target.classList.add('is-visible');
    observador.unobserve(e.target);
    setTimeout(() => { e.target.style.transitionDelay = ''; }, 900);
  });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => observador.observe(el));

// Abierto o cerrado según el horario de ejemplo, en hora del centro de México.
const ahora = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Mexico_City' }));
const cierre = [0, 20, 20, 20, 20, 20, 17][ahora.getDay()];
const abierto = ahora.getHours() >= 10 && ahora.getHours() < cierre;
const estado = document.querySelector('#estado');
estado.classList.add(abierto ? 'is-open' : 'is-closed');
estado.textContent = `${abierto ? 'Abierto ahora' : 'Cerrado ahora'} (horario de ejemplo)`;
