"""
Wonders: server qismi. Faqat Python kerak, hech narsa o'rnatilmaydi.
Ishga tushirish:  python server.py
Sayt:             http://localhost:8010
Admin panel:      http://localhost:8010/admin
Parol:            ADMIN_PASSWORD o'zgaruvchisidan olinadi. Berilmasa, har safar
                  yangi parol yaratiladi va terminalda ko'rsatiladi.
"""
import hmac
import json
import os
import re
import secrets
import sqlite3
import sys
import webbrowser
from contextlib import closing
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE = Path(__file__).resolve().parent
DB = BASE / "data" / "wonders.db"
PORT = int(os.environ.get("PORT", "8010"))
def load_password():
    """Parol data/parol.txt faylida saqlanadi (bu papka GitHub'ga yuklanmaydi).
    Fayl bo'lmasa, tasodifiy parol yaratiladi. Uni o'zgartirish uchun faylni tahrirlang."""
    if os.environ.get("ADMIN_PASSWORD"):
        return os.environ["ADMIN_PASSWORD"]
    file = DB.parent / "parol.txt"
    file.parent.mkdir(exist_ok=True)
    if not file.exists() or not file.read_text(encoding="utf-8").strip():
        file.write_text(secrets.token_urlsafe(9), encoding="utf-8")
    return file.read_text(encoding="utf-8-sig").strip()


PASSWORD = load_password()
COURSES = ("Ingliz tili", "Matematika", "Kompyuter")

# Faqat shu fayllar tashqariga beriladi (server.py va baza yuklab olinmaydi)
FILES = {
    "/": ("index.html", "text/html"),
    "/index.html": ("index.html", "text/html"),
    "/admin": ("admin.html", "text/html"),
    "/admin.html": ("admin.html", "text/html"),
    "/style.css": ("style.css", "text/css"),
    "/script.js": ("script.js", "application/javascript"),
    "/admin.js": ("admin.js", "application/javascript"),
}


def run(sql, args=()):
    """So'rovni bajaradi va natija qatorlarini qaytaradi."""
    with closing(sqlite3.connect(DB, timeout=10)) as con, con:
        con.row_factory = sqlite3.Row
        return [dict(r) for r in con.execute(sql, args)]


class Handler(BaseHTTPRequestHandler):
    def reply(self, status, body, ctype="application/json"):
        if not isinstance(body, bytes):
            body = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", ctype + "; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def is_admin(self):
        given = self.headers.get("X-Password", "")
        return hmac.compare_digest(given.encode("utf-8"), PASSWORD.encode("utf-8"))

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/apply":
            if not self.is_admin():
                return self.reply(401, {"error": "Parol noto'g'ri"})
            return self.reply(200, {"items": run("SELECT * FROM apply ORDER BY id DESC")})
        if path in FILES:
            name, ctype = FILES[path]
            return self.reply(200, (BASE / name).read_bytes(), ctype)
        self.reply(404, {"error": "Topilmadi"})

    def do_POST(self):
        if self.path != "/api/apply":
            return self.reply(404, {"error": "Topilmadi"})
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 2000:
                raise ValueError
            data = json.loads(self.rfile.read(size))
            name = str(data["ism"]).strip()
            phone = re.sub(r"\D", "", str(data["tel"]))
            course = data["kurs"]
        except (ValueError, KeyError, TypeError):
            return self.reply(400, {"error": "Noto'g'ri so'rov"})
        if not 2 <= len(name) <= 60:
            return self.reply(400, {"error": "Ismni to'g'ri yozing"})
        if not re.fullmatch(r"998\d{9}", phone):
            return self.reply(400, {"error": "Telefonni +998 bilan to'liq yozing"})
        if course not in COURSES:
            return self.reply(400, {"error": "Kursni tanlang"})
        run("INSERT INTO apply (ism, tel, kurs, vaqt) VALUES (?, ?, ?, ?)",
            (name, "+" + phone, course, datetime.now().strftime("%d.%m.%Y %H:%M")))
        self.reply(201, {"ok": True})

    def do_DELETE(self):
        match = re.fullmatch(r"/api/apply/(\d+)", self.path)
        if not match:
            return self.reply(404, {"error": "Topilmadi"})
        if not self.is_admin():
            return self.reply(401, {"error": "Parol noto'g'ri"})
        run("DELETE FROM apply WHERE id = ?", (match.group(1),))
        self.reply(200, {"ok": True})

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    DB.parent.mkdir(exist_ok=True)
    run("CREATE TABLE IF NOT EXISTS apply (id INTEGER PRIMARY KEY AUTOINCREMENT, ism TEXT, tel TEXT, kurs TEXT, vaqt TEXT)")
    # Windows'da bitta portda ikkita server ochilib qolmasin
    ThreadingHTTPServer.allow_reuse_address = os.name != "nt"
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"Sayt:   http://localhost:{PORT}")
    print(f"Admin:  http://localhost:{PORT}/admin")
    print(f"Parol:  {PASSWORD}")
    print("To'xtatish: Ctrl + C")
    if "--open" in sys.argv:
        webbrowser.open(f"http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
