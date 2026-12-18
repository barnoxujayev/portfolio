const courses = {
  ingliz: ['Ingliz tili', "Noldan boshlab erkin gaplashishgacha: grammatika, lug'at va suhbat mashqlari", '6 oy', 'Haftada 3 marta', "300 000 so'm"],
  matem: ['Matematika', 'Maktab dasturini mustahkamlash va kirish imtihonlariga tayyorgarlik', '9 oy', 'Haftada 3 marta', "280 000 so'm"],
  komp: ['Kompyuter', "Word, Excel va internetda xavfsiz ishlashni noldan o'rganish", '3 oy', 'Haftada 1 marta', "200 000 so'm"]
};

// Kurs almashtirish: "tomchi" suriladi, kartochka matni yangilanadi
const tabs = [...document.querySelectorAll('.tabs button')];
const card = document.getElementById('course');
tabs.forEach((button, index) => button.addEventListener('click', () => {
  tabs.forEach(b => b.classList.toggle('on', b === button));
  document.querySelector('.pill').style.translate = index * 100 + '% 0';
  ['c-name', 'c-text', 'c-time', 'c-week', 'c-price'].forEach((id, i) => {
    document.getElementById(id).textContent = courses[button.dataset.k][i];
  });
  form.elements.kurs.value = courses[button.dataset.k][0];
  card.classList.remove('swap');
  void card.offsetWidth;               // animatsiyani qayta boshlash uchun
  card.classList.add('swap');
}));

// Sichqoncha ortidan yuradigan yorug'lik
document.querySelectorAll('.card').forEach(el => el.addEventListener('pointermove', e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', e.clientX - r.left + 'px');
  el.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// Aylantirganda paydo bo'lish
document.documentElement.classList.add('js');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('show');
  observer.unobserve(entry.target);
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Arizani serverga yuborish
const form = document.getElementById('form');
const msg = document.getElementById('msg');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true;
  msg.textContent = 'Yuborilmoqda';
  try {
    const res = await fetch('/api/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    if (res.ok) { form.reset(); msg.textContent = 'Arizangiz qabul qilindi'; }
    else msg.textContent = data.error;
  } catch (err) {
    // GitHub Pages'da server yo'q: foydalanuvchiga rostini aytamiz
    msg.textContent = 'Bu namoyish nusxasi: server ulanmagan, ariza yuborilmadi';
  }
  button.disabled = false;
});

// Inglizcha portfoliodan kelgan mehmon uchun "qaytish" havolasi inglizcha sahifaga olib boradi
if (location.search.includes('from=en')) {
  const back = document.querySelector('footer a');
  back.href = '../../en/projects/markaz.html';
  back.textContent = 'Back to portfolio';
}