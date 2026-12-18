// Menyu bo'limlarini filtrlash: JavaScript o'chiq bo'lsa, hammasi ko'rinib turadi
const tabs = document.querySelectorAll('.tabs button');
const courses = document.querySelectorAll('.course');

tabs.forEach(button => button.addEventListener('click', () => {
  const cat = button.dataset.cat;
  tabs.forEach(b => b.classList.toggle('on', b === button));
  courses.forEach(c => { c.hidden = cat !== 'all' && c.dataset.cat !== cat; });
}));
