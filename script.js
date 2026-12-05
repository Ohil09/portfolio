const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const smallScreen = window.matchMedia('(max-width: 700px)');

function setMenu(open) {
  menu.hidden = !smallScreen.matches;
  nav.hidden = smallScreen.matches && !open;
  menu.setAttribute('aria-expanded', String(smallScreen.matches && open));
}
menu.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && smallScreen.matches && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});
smallScreen.addEventListener('change', () => setMenu(false));
setMenu(false);

const sections = [...document.querySelectorAll('main > section[id]')];
const header = document.querySelector('.site-header');
const navLinks = [...nav.querySelectorAll('a')];
function highlightSection() {
  const threshold = header.offsetHeight + 32;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) current = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }
  for (const link of navLinks) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

document.querySelector('#year').textContent = new Date().getFullYear();
const form = document.querySelector('#ContactForm');
const send = form.querySelector('button[type="submit"]');
const statusLine = document.querySelector('#form-status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (send.disabled) return;
  send.disabled = true;
  statusLine.textContent = 'Sending your message…';
  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('Message delivery failed');
    form.reset();
    statusLine.textContent = 'Thanks for getting in touch. Your message has been sent.';
  } catch {
    statusLine.textContent = 'Your message could not be sent. Please try again or use the email link.';
  } finally {
    send.disabled = false;
  }
});
