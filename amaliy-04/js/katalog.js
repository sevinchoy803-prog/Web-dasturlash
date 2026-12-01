const $ = (s) => document.querySelector(s);
const holat = { qidiruv: "", kategoriya: "hammasi", saralash: "standart" };
const somga = (n) => n.toLocaleString("ru-RU") + " so'm";

// reduce + find
function statistikaniChiqar() {
  const jami = taomlar.length;
  const ortacha = Math.round(taomlar.reduce((y, t) => y + t.narx, 0) / jami);
  const eng = taomlar.reduce((m, t) => Math.max(m, t.narx), 0);
  const qimmat = taomlar.find((t) => t.narx === eng);
  $("#st-jami").textContent = jami;
  $("#st-ortacha").textContent = somga(ortacha);
  $("#st-eng").textContent = somga(eng);
  $("#st-qimmat").innerHTML = `<button class="link" data-id="${qimmat.id}">${qimmat.nomi}</button>`;
}

// map
function kategoriyalarniTuzish() {
  const nomlar = [...new Set(taomlar.map((t) => t.kategoriya))];
  const sel = $("#kategoriya");
  nomlar.forEach((n) => {
    const o = document.createElement("option");
    o.value = n; o.textContent = n;
    sel.appendChild(o);
  });
}

// filter + sort (nusxa ustida, asl massiv buzilmaydi)
function yangila() {
  let r = taomlar.filter((t) =>
    (holat.kategoriya === "hammasi" || t.kategoriya === holat.kategoriya) &&
    t.nomi.toLowerCase().includes(holat.qidiruv));
  r = [...r];
  if (holat.saralash === "narx-osish") r.sort((a, b) => a.narx - b.narx);
  else if (holat.saralash === "narx-kamayish") r.sort((a, b) => b.narx - a.narx);
  else if (holat.saralash === "nom") r.sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
  chiqar(r);
}

// forEach + createElement
function chiqar(royxat) {
  const kat = $("#katalog");
  kat.innerHTML = "";
  $("#soni").textContent = `Topildi: ${royxat.length} ta`;
  $("#bosh").hidden = royxat.length > 0;
  royxat.forEach((t) => {
    const k = document.createElement("article");
    k.className = "karta";
    k.dataset.id = t.id;
    const img = document.createElement("img");
    img.src = t.rasm; img.alt = t.nomi; img.loading = "lazy";
    const b = document.createElement("div");
    b.className = "karta-tana";
    const h = document.createElement("h3"); h.textContent = t.nomi;
    const m = document.createElement("p"); m.className = "meta";
    m.textContent = `${t.kategoriya} · ${t.vaqt} daqiqa`;
    const n = document.createElement("p"); n.className = "narx";
    n.textContent = somga(t.narx);
    const bd = document.createElement("span");
    bd.className = "badge " + (t.mavjud ? "ok" : "yoq");
    bd.textContent = t.mavjud ? "Retsept tayyor" : "Tez orada";
    b.append(h, m, n, bd);
    k.append(img, b);
    kat.appendChild(k);
  });
}

// modal
function modalOch(t) {
  $("#m-rasm").src = t.rasm; $("#m-rasm").alt = t.nomi;
  $("#m-nom").textContent = t.nomi;
  $("#m-tavsif").textContent = t.tavsif;
  $("#m-info").textContent = `${t.kategoriya} · ${t.vaqt} daqiqa · ${somga(t.narx)}`;
  const tg = $("#m-teglar"); tg.innerHTML = "";
  t.teglar.forEach((x) => { const s = document.createElement("span"); s.className = "teg"; s.textContent = "#" + x; tg.appendChild(s); });
  $("#modal").hidden = false;
}
const modalYop = () => { $("#modal").hidden = true; };

document.addEventListener("DOMContentLoaded", () => {
  statistikaniChiqar();
  kategoriyalarniTuzish();
  yangila();
  $("#qidiruv").addEventListener("input", (e) => { holat.qidiruv = e.target.value.trim().toLowerCase(); yangila(); });
  $("#kategoriya").addEventListener("change", (e) => { holat.kategoriya = e.target.value; yangila(); });
  $("#saralash").addEventListener("change", (e) => { holat.saralash = e.target.value; yangila(); });
  // event delegation: karta va statistikadagi tugma
  document.addEventListener("click", (e) => {
    if (e.target.id === "modal" || e.target.closest("#m-yop")) return modalYop();
    const el = e.target.closest("[data-id]");
    if (el && !$("#modal").contains(e.target)) modalOch(taomlar.find((t) => t.id === Number(el.dataset.id)));
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") modalYop(); });
});
