
document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.getElementById('toggle-contrast');
  const doc = document.documentElement;
  if(localStorage.getItem('theme') === 'dark') doc.setAttribute('data-theme','dark');
  toggle && toggle.addEventListener('click', function(){
    const isDark = doc.getAttribute('data-theme') === 'dark';
    if(isDark){ doc.removeAttribute('data-theme'); this.setAttribute('aria-pressed','false'); this.textContent='Modo oscuro'; localStorage.setItem('theme','light'); }
    else{ doc.setAttribute('data-theme','dark'); this.setAttribute('aria-pressed','true'); this.textContent='Modo claro'; localStorage.setItem('theme','dark'); }
  });

  // Skip link focus helper
  const skip = document.querySelector('.skip-link');
  if(skip){ skip.addEventListener('click', function(e){ const target = document.querySelector(this.getAttribute('href')); if(target){ target.setAttribute('tabindex','-1'); target.focus(); } }); }

  // Reservation form handling (client-side demo)
  const form = document.getElementById('reservation');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('guest-name').value.trim();
      const room = document.getElementById('room-type').value;
      const checkin = document.getElementById('checkin').value;
      const checkout = document.getElementById('checkout').value;
      const msg = document.getElementById('form-message');
      if(!name || !room || !checkin || !checkout){
        msg.classList.remove('visually-hidden'); msg.textContent = 'Por favor complete todos los campos obligatorios (*)';
        msg.setAttribute('role','status');
        return;
      }
      // Simple validation: checkout after checkin
      if(checkout <= checkin){ msg.classList.remove('visually-hidden'); msg.textContent = 'La fecha de salida debe ser posterior a la fecha de entrada.'; msg.setAttribute('role','status'); return; }
      msg.classList.remove('visually-hidden'); msg.textContent = 'Reserva registrada correctamente (demo).';
      msg.setAttribute('role','status');
      // In a real app, aquí se enviaría al servidor
      form.reset();
    });
  }
});
