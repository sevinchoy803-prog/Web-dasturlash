// Tungi rejim (localStorage), mobil hamburger menyu va aloqa formasi
const tema = {
  oqi() { try { return localStorage.getItem("tema"); } catch (e) { return null; } },
  yoz(v) { try { localStorage.setItem("tema", v); } catch (e) {} }
};
function temaniQoy(v) {
  document.documentElement.dataset.theme = v;
  const b = document.getElementById("tema-btn");
  if (b) b.textContent = v === "dark" ? "☀️" : "🌙";
}
temaniQoy(tema.oqi() || "light");

document.addEventListener("DOMContentLoaded", () => {
  temaniQoy(document.documentElement.dataset.theme);
  document.getElementById("tema-btn").addEventListener("click", () => {
    const yangi = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    temaniQoy(yangi); tema.yoz(yangi);
  });
  const menyu = document.getElementById("menyu"), bg = document.getElementById("burger");
  bg.addEventListener("click", () => {
    const och = menyu.classList.toggle("ochiq");
    bg.setAttribute("aria-expanded", och);
  });

  const forma = document.getElementById("forma");
  if (!forma) return;
  const qoidalar = {
    ism: (v) => v.trim().length >= 2 || "Ism kamida 2 ta belgidan iborat bo'lsin",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Email noto'g'ri (masalan: ism@mail.uz)",
    tel: (v) => /^\+998\d{9}$/.test(v) || "Telefon +998XXXXXXXXX ko'rinishida bo'lsin",
    xabar: (v) => (v.trim().length >= 10 && v.length <= 300) || "Xabar 10 dan 300 gacha belgi bo'lsin"
  };
  const tekshir = (id) => {
    const f = document.getElementById(id), x = document.getElementById("x-" + id);
    const n = qoidalar[id](f.value);
    x.textContent = n === true ? "" : n;
    f.classList.toggle("xato", n !== true);
    return n === true;
  };
  Object.keys(qoidalar).forEach((id) => document.getElementById(id).addEventListener("input", () => {
    tekshir(id);
    if (id === "xabar") document.getElementById("hisob").textContent = document.getElementById("xabar").value.length + "/300";
  }));
  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const hammasi = Object.keys(qoidalar).map(tekshir).every(Boolean);
    const nat = document.getElementById("natija");
    nat.textContent = hammasi ? "Rahmat! Xabaringiz yuborildi ✅" : "Iltimos, xatolarni tuzating.";
    nat.className = "natija " + (hammasi ? "ok" : "yoq");
    if (hammasi) { forma.reset(); document.getElementById("hisob").textContent = "0/300"; }
  });
});
