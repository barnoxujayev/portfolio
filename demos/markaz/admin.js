// Kirish va arizalar ro'yxati. Parol faqat serverda tekshiriladi
const login = document.getElementById('login');
const list = document.getElementById('list');
const msg = document.getElementById('msg');
let password = '';

const api = (url, method = 'GET') => fetch(url, { method, headers: { 'X-Password': password } });

async function load() {
  const res = await api('/api/apply');
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  login.hidden = true;
  login.style.display = 'none';
  document.getElementById('title').textContent = 'Arizalar: ' + data.items.length;
  list.replaceChildren(...data.items.map(item => {
    const row = document.createElement('div');
    row.className = 'glass row';
    // textContent ishlatamiz: foydalanuvchi yozgan matn HTML bo'lib bajarilmaydi
    const info = document.createElement('span');
    info.textContent = `${item.ism}, ${item.kurs}, ${item.vaqt}`;
    const call = document.createElement('a');
    call.href = 'tel:' + item.tel;
    call.textContent = item.tel;
    const del = document.createElement('button');
    del.className = 'btn soft';
    del.textContent = "O'chirish";
    del.onclick = async () => {
      if (!confirm("Ariza o'chirilsinmi?")) return;
      await api('/api/apply/' + item.id, 'DELETE');
      load();
    };
    row.append(info, call, del);
    return row;
  }));
}

login.addEventListener('submit', async e => {
  e.preventDefault();
  // Sarlavhada faqat lotin belgilar yuboriladi
  password = login.elements.password.value;
  try { await load(); }
  catch (err) {
    msg.textContent = err.message.includes('Parol') ? err.message : 'Server ulanmagan. start.bat faylini ishga tushiring';
  }
});
