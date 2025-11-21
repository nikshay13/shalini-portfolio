function toggleNav() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('open');
}

function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name')?.value || '';
  alert(`Thanks, ${name}! Your message has been received.`);
  e.target.reset();
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});