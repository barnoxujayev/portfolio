// =========================================================
// 0. YORDAMCHI SOZLAMALAR
// =========================================================

// Sahifa tili: <html lang="en"> bo'lsa ingliz tilidagi matnlar ishlatiladi.
// t('o'zbekcha', 'english') ikki matndan keraklisini qaytaradi
const EN = document.documentElement.lang === 'en';
const t = (uz, en) => (EN ? en : uz);

// Foydalanuvchi tizimda "animatsiyalarni kamaytirish"ni yoqganmi? (true / false)
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Qurilmada sichqoncha bormi? (telefonda "hover" bo'lmaydi)
const canHover = matchMedia('(hover: hover)').matches;

// Ekran pastida qisqa xabar (toast) ko'rsatadigan funksiya
const toast = document.getElementById('toast');
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('on');
  clearTimeout(toastTimer);                                   // oldingi taymerni bekor qilamiz
  toastTimer = setTimeout(() => toast.classList.remove('on'), 3200);
}


// =========================================================
// 1. MA'LUMOTLAR: ko'nikmalar, loyihalar, aloqa
// =========================================================
const core = t('Asosiy', 'Core');
const skills = [
  { n: 'HTML', v: 85, t: core },
  { n: 'CSS', v: 80, t: core },
  { n: t('Responsive dizayn', 'Responsive design'), v: 70, t: core },
  { n: 'JavaScript', v: 30, t: t("O'rganilmoqda", 'Learning'), l: true },
  { n: 'Word, Excel', v: 80, t: core }
];

const projects = [
  { t: t('Shaxsiy portfolio', 'Personal portfolio'),
    d: t("Siz hozir ko'rib turgan sayt. HTML va CSS'da, telefonga moslashgan.", 'The site you are looking at right now. Built with HTML and CSS, adapted for phones.'),
    c: '#1f4fff', s: t('Tayyor', 'Done'), done: true },
  { t: t('Kafe uchun sayt', 'Cafe website'),
    d: t('Aroma kafesi uchun prototip: menyu, joy band qilish, ish vaqti va manzil.', 'A prototype for the Aroma cafe: menu, table booking, opening hours and address.'),
    c: '#e8743b', s: t('Prototip', 'Prototype'), done: true, u: 'projects/kafe.html' },
  { t: t("O'quv markazi landing page", 'Learning center landing page'),
    d: t("Namuna sayt: kurslar, o'qish yo'li va ro'yxatdan o'tish formasi.", 'A sample site: courses, learning path and a sign-up form.'),
    c: '#5b34f2', s: t('Prototip', 'Prototype'), done: true, u: 'projects/markaz.html' }
];

// Aloqa ma'lumotlari js/contacts.js faylidan keladi (inglizcha sahifada u ulanmagan, ro'yxat bo'sh bo'ladi)
const contacts = window.CONTACTS || [];

// Faqat inglizcha sahifada: haqiqiy skrinshotli kartochkalar va uchta demo loyiha.
// Rasm yo'llari en/index.html ga nisbatan yoziladi ("../" = bir papka yuqoriga)
if (EN) {
  projects[1].img = '../images/kafe-1.jpg';
  projects[1].alt = 'Screenshot of the Aroma cafe website';
  projects[2].img = '../images/markaz-1.jpg';
  projects[2].alt = 'Screenshot of the learning center website';
  projects.push(
    { t: 'Coffee shop landing page', d: 'A landing page for a coffee shop: story, menu with prices and opening hours.',
      c: '#3b2418', s: 'Demo project', done: true, u: 'demos/coffee/',
      img: '../images/demo-coffee.jpg', alt: 'Screenshot of the coffee shop demo landing page' },
    { t: 'Fitness gym landing page', d: 'A bold landing page for a gym: classes, membership plans and a weekly schedule.',
      c: '#0d0f12', s: 'Demo project', done: true, u: 'demos/gym/',
      img: '../images/demo-gym.jpg', alt: 'Screenshot of the fitness gym demo landing page' },
    { t: 'Restaurant menu page', d: 'A menu page with sections you can filter, prices and dietary notes.',
      c: '#1f3a2e', s: 'Demo project', done: true, u: 'demos/restaurant/',
      img: '../images/demo-restaurant.jpg', alt: 'Screenshot of the restaurant menu demo page' }
  );
}

// Lentadagi so'zlar (xizmatlaringiz va texnologiyalaringiz)
const words = EN
  ? ['Landing page', 'Responsive design', 'Updates and fixes', 'HTML', 'CSS', 'JavaScript', 'Fast loading']
  : ['Landing page', 'Moslashuvchan dizayn', 'Yangilash va tuzatish', 'HTML', 'CSS', 'JavaScript', 'Tez yuklanish'];


// =========================================================
// 2. MA'LUMOTLARDAN HTML YASASH
// Bu fayl bosh sahifada ham, loyiha sahifalarida ham ulanadi.
// Loyiha sahifasida "skills" kabi bloklar yo'q, shuning uchun har biridan oldin
// "if (blok)" bilan tekshiramiz: blok bo'lmasa (null), o'sha qism o'tkazib yuboriladi.
// =========================================================
// Inglizcha sahifada bo'lim id'si "skills", ro'yxat bloki esa "skills-list"
const skillsBox = document.getElementById('skills-list') || document.getElementById('skills');
const projBox = document.getElementById('proj');
const box = document.getElementById('cl');
const track = document.getElementById('track');

// Ko'nikmalar. Kenglik hozircha 0, uni "data-v" ichida saqlab qo'yamiz
if (skillsBox) skillsBox.innerHTML = skills.map((s, i) => `
  <div class="sk reveal" style="--d:${i * 0.08}s">
    <b>${s.n}</b>
    <div class="bar"><i class="${s.l ? 'learn' : ''}" data-v="${s.v}"></i></div>
    <small>${s.t}</small>
  </div>`).join('');

// Loyihalar. "u" (havola) bor loyihada "Batafsil" tugmasi chiqadi
if (projBox) projBox.innerHTML = projects.map((p, i) => `
  <article class="pc tilt reveal" style="--d:${i * 0.12}s">
    ${p.img
      ? `<div class="shot has-img" style="background:${p.c}"><img src="${p.img}" alt="${p.alt || ''}" width="1600" height="1000" loading="lazy"></div>`
      : `<div class="shot" style="background:${p.c}">
      <div class="top"><i></i><i></i><i></i></div>
      <div class="mock">
        <span style="width:55%;height:14px"></span>
        <span></span>
        <span style="width:80%"></span>
        <span style="width:35%;height:24px;background:${p.c}"></span>
      </div>
    </div>`}
    <div class="info">
      <h3>${p.t}</h3>
      <p>${p.d}</p>
      <div class="pc-foot">
        <span class="st ${p.done ? 'done' : ''}">${p.s}</span>
        ${p.u ? `<a class="more" href="${p.u}">${t('Batafsil', 'Details')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : ''}
      </div>
    </div>
  </article>`).join('');

// Aloqa kartochkalari
if (box) box.innerHTML = contacts.map((c, i) => `
  <div class="ci">
    <small>${c.k}</small>
    <a href="${c.h}" ${c.h.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${c.v}</a>
    <button type="button" data-i="${i}">${t('Nusxa olish', 'Copy')}</button>
  </div>`).join('');

// Lenta: so'zlar orasiga chaqmoq belgisi. Ikki marta takrorlaymiz,
// shunda lenta yarmigacha surilganda "uzilish" ko'rinmaydi
const bolt = '<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';
const line = words.map(w => `<span>${w}${bolt}</span>`).join('');
if (track) track.innerHTML = line + line;


// =========================================================
// 3. AYLANTIRGANDA PAYDO BO'LISH (IntersectionObserver)
// IntersectionObserver = "element ekranga kirdimi?" deb kuzatib turuvchi yordamchi
// =========================================================
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;          // hali ko'rinmasa, hech narsa qilmaymiz
    const el = entry.target;
    el.classList.add('show');                   // CSS shu klassni ko'rib, elementni chiqaradi

    // Agar bu ko'nikma qatori bo'lsa, chiziqni to'ldiramiz
    const bar = el.querySelector('.bar i');
    if (bar) bar.style.width = bar.dataset.v + '%';

    revealObserver.unobserve(el);               // bir marta chiqdi, endi kuzatish shart emas
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// =========================================================
// 4. MENYU: o'qish chizig'i, soya, "yuqoriga" tugmasi
// =========================================================
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');
let ticking = false;

function onScroll() {
  const y = scrollY;                                            // qancha pastga tushdik
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty('--p', max > 0 ? y / max : 0);     // 0 dan 1 gacha
  nav.classList.toggle('scrolled', y > 10);
  toTop.classList.toggle('on', y > innerHeight * 0.8);
  ticking = false;
}

// requestAnimationFrame: hisobni sekundiga ~60 martadan oshirmaydi, sayt qotmaydi
addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();

// Hozir qaysi bo'lim ekranda bo'lsa, menyudagi havolasini belgilaymiz
const links = document.querySelectorAll('#menu a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => sectionObserver.observe(s));


// =========================================================
// 5. BURGER MENYU (telefonda)
// =========================================================
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);            // ekran o'quvchi dasturlar uchun
  burger.setAttribute('aria-label', open ? t('Menyuni yopish', 'Close menu') : t('Menyuni ochish', 'Open menu'));
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });      // havola bosilsa yopiladi
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });          // Esc bosilsa yopiladi
document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); }); // tashqariga bosilsa yopiladi


// =========================================================
// 6. YORUG' / QORONG'I MAVZU
// =========================================================
const themeBtn = document.getElementById('theme');

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}   // tanlovni eslab qolamiz
  };

  // Brauzer View Transitions'ni bilmasa, shunchaki almashtiramiz
  if (!document.startViewTransition || reduceMotion) { apply(); return; }

  // Doira tugma joyidan boshlab ochilsin: markaz koordinatasini CSS'ga beramiz
  const r = themeBtn.getBoundingClientRect();
  document.documentElement.style.setProperty('--tx', r.left + r.width / 2 + 'px');
  document.documentElement.style.setProperty('--ty', r.top + r.height / 2 + 'px');
  document.startViewTransition(apply);
});


// =========================================================
// 7. SICHQONCHAGA JAVOB BERUVCHI EFFEKTLAR (faqat kompyuterda)
// =========================================================
if (canHover && !reduceMotion) {

  // 7a. Kartochkalar qiyshayadi va ustida "nur" yuradi
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;     // 0 (chap) ... 1 (o'ng)
      const y = (e.clientY - r.top) / r.height;     // 0 (tepa) ... 1 (past)
      card.style.setProperty('--x', x * 100 + '%');
      card.style.setProperty('--y', y * 100 + '%');
      card.style.transform =
        `perspective(800px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // 7b. "Magnit" tugmalar: sichqoncha tomonga biroz tortiladi
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.25}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });

  // 7c. Elektr sxemasi sichqonchaga qarab 3D buriladi
  const hero = document.querySelector('.hero');
  const sch = document.getElementById('sch');
  if (sch) {                                         // sxema faqat bosh sahifada bor
    hero.addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - 0.5;       // -0.5 ... 0.5
      const y = e.clientY / innerHeight - 0.5;
      sch.style.setProperty('--ry', x * 10 + 'deg');
      sch.style.setProperty('--rx', -y * 8 + 'deg');
    });
    hero.addEventListener('pointerleave', () => {
      sch.style.setProperty('--ry', '0deg');
      sch.style.setProperty('--rx', '0deg');
    });
  }
}


// =========================================================
// 8. "NUSXA OLISH" TUGMASI
// =========================================================
if (box) box.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  try {
    await navigator.clipboard.writeText(contacts[b.dataset.i].v);
    b.textContent = t('Nusxa olindi', 'Copied');
    b.classList.add('ok');
    showToast(contacts[b.dataset.i].k + t(' nusxalandi', ' copied'));
    setTimeout(() => { b.textContent = t('Nusxa olish', 'Copy'); b.classList.remove('ok'); }, 1800);
  } catch (err) {
    b.textContent = t("Qo'lda belgilang", 'Select it manually');
  }
});


// =========================================================
// 9. ALOQA FORMASI: tekshirish va Telegram'ga yuborish
// =========================================================
const form = document.getElementById('form');
const phone = document.getElementById('f-phone');

// Telefon yozilayotganda o'zi chiroyli formatlanadi: +998 90 123 45 67
if (phone) phone.addEventListener('input', () => {
  let d = phone.value.replace(/\D/g, '');          // faqat raqamlarni qoldiramiz
  if (d.startsWith('998')) d = d.slice(3);         // davlat kodini olib tashlaymiz
  d = d.slice(0, 9);                               // O'zbekistonda kod 998 dan keyin 9 ta raqam
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  phone.value = '+998 ' + parts.join(' ');
});

// Har bir maydon uchun qoida: to'g'ri bo'lsa true, xato bo'lsa xato matni qaytadi
const rules = {
  name: v => v.trim().length >= 2 || t('Ismingizni yozing, kamida 2 ta harf', 'Enter your name, at least 2 letters'),
  phone: v => /^\+998\d{9}$/.test(v.replace(/\s/g, '')) || t("Raqamni to'liq yozing, masalan +998 90 123 45 67", 'Enter the full number, for example +998 90 123 45 67'),
  msg: v => v.trim().length >= 10 || t("Xabar kamida 10 ta belgidan iborat bo'lsin", 'The message must be at least 10 characters')
};

// Bitta maydonni tekshiradi va xatoni ostida ko'rsatadi
function check(field) {
  const result = rules[field.name](field.value);
  const ok = result === true;
  const wrap = field.closest('.field');
  wrap.classList.toggle('bad', !ok);
  field.setAttribute('aria-invalid', !ok);
  document.getElementById('e-' + field.name).textContent = ok ? '' : result;
  return ok;
}

// Bir marta xato chiqqach, foydalanuvchi yozishi bilan qayta tekshirib boramiz
if (form) form.addEventListener('input', e => {
  if (e.target.closest('.field.bad')) check(e.target);
});

if (form) form.addEventListener('submit', async e => {
  e.preventDefault();                               // sahifa qayta yuklanmasin

  const fields = [form.elements.name, form.elements.phone, form.elements.msg];
  const results = fields.map(check);                // hammasini tekshiramiz
  if (results.includes(false)) {
    fields[results.indexOf(false)].focus();         // birinchi xato maydonga o'tamiz
    return;
  }

  const text = EN
    ? `Hello. My name is ${form.elements.name.value.trim()}.\nPhone: ${form.elements.phone.value}\n\n` + form.elements.msg.value.trim()
    : `Assalomu alaykum. Ismim ${form.elements.name.value.trim()}.\n` +
      `Telefon: ${form.elements.phone.value}\n\n` +
      form.elements.msg.value.trim();

  // Matnni nusxalab ham qo'yamiz: agar Telegram uni o'zi qo'ymasa, joylashtirish oson bo'ladi
  try { await navigator.clipboard.writeText(text); } catch (err) {}

  // encodeURIComponent = bo'sh joy, yangi qator kabi belgilarni havolaga mos ko'rinishga o'giradi
  window.open('https://t.me/' + window.TELEGRAM_USER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');

  showToast(t("Telegram ochilmoqda. Xabar matni nusxalandi, kerak bo'lsa joylashtiring", 'Opening Telegram. The message text was copied, paste it if needed'));
  form.reset();
  phone.value = '+998 ';
});


// =========================================================
// 10. FOOTER: joriy yil
// =========================================================
document.getElementById('yr').textContent = new Date().getFullYear();
