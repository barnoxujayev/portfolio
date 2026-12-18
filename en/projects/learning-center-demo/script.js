// Course data (sample values)
const courses = {
  english: ['English', 'From zero to confident speaking: grammar, vocabulary and conversation practice', '6 months', '3 times a week', '300,000 UZS'],
  math: ['Math', 'Strengthen the school curriculum and prepare for entrance exams', '9 months', '3 times a week', '280,000 UZS'],
  computers: ['Computers', 'Learn Word, Excel and safe internet use from scratch', '3 months', 'Once a week', '200,000 UZS']
};

const form = document.getElementById('form');
const msg = document.getElementById('msg');

// Switching courses: the pill slides and the card text updates
const tabs = [...document.querySelectorAll('.tabs button')];
const card = document.getElementById('course');
tabs.forEach((button, index) => button.addEventListener('click', () => {
  tabs.forEach(b => b.classList.toggle('on', b === button));
  document.querySelector('.pill').style.translate = index * 100 + '% 0';
  ['c-name', 'c-text', 'c-time', 'c-week', 'c-price'].forEach((id, i) => {
    document.getElementById(id).textContent = courses[button.dataset.k][i];
  });
  form.elements.course.value = courses[button.dataset.k][0];
  card.classList.remove('swap');
  void card.offsetWidth;               // restart the animation
  card.classList.add('swap');
}));

// A soft light follows the pointer over the cards
document.querySelectorAll('.card').forEach(el => el.addEventListener('pointermove', e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', e.clientX - r.left + 'px');
  el.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// Reveal on scroll. Without JavaScript everything stays visible
document.documentElement.classList.add('js');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('show');
  observer.unobserve(entry.target);
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// This is a demo: the form only checks the fields and sends nothing anywhere
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.elements.name.value.trim();
  const digits = form.elements.phone.value.replace(/\D/g, '');
  if (name.length < 2) { msg.textContent = 'Please enter your name'; form.elements.name.focus(); return; }
  if (digits.length < 9) { msg.textContent = 'Please enter your phone number'; form.elements.phone.focus(); return; }
  msg.textContent = `Thank you, ${name}. This is a demo, so nothing was sent.`;
  form.reset();
});
