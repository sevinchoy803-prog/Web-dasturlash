
**Talaba:** Sevinch, Urganch davlat universiteti
**Loyiha mavzusi:** «Xorazm milliy taomlari retseptlar sayti» (1-amaliy ishning davomi)

- `js/data.js` — 12 ta taomdan iborat massiv (id, nomi, kategoriya, narx, mavjud, rasm, teglar)
- Statistika bloki: jami soni, o'rtacha narx, eng qimmat taom
- `katalog.html` — kartalar massivdan `createElement` orqali yaratiladi
- Qidiruv (`input`), kategoriya filtri, saralash (narx ↑↓, nom A–Z) — birgalikda ishlaydi
- «Hech narsa topilmadi» xabari va ko'rsatilayotgan elementlar soni
- Modal oyna (×, fon, Escape bilan yopiladi) va event delegation
- `aloqa.html` — o'zim yozgan forma tekshiruvi (bo'sh maydon, email, +998XXXXXXXXX, matn uzunligi)
- Tanlov komponentlar: tungi rejim (`localStorage`) va mobil hamburger menyu

| Metod | Fayl | Vazifasi |
|---|---|---|
| `reduce` | `js/katalog.js`, `statistikaniChiqar()` | o'rtacha narx va eng katta narx |
| `find` | `js/katalog.js`, `statistikaniChiqar()` va delegation | eng qimmat taom; bosilgan taomni id bo'yicha topish |
| `map` | `js/katalog.js`, `kategoriyalarniTuzish()` | kategoriya nomlarini ro'yxatlash |
| `filter` | `js/katalog.js`, `yangila()` | qidiruv va kategoriya bo'yicha saralab olish |
| `sort` | `js/katalog.js`, `yangila()` | narx va nom bo'yicha tartiblash (nusxa ustida) |
| `forEach` | `js/katalog.js`, `chiqar()` | kartalarni sahifaga qo'shish |

`index.html`, `katalog.html`, `aloqa.html`, `css/style.css`, `js/data.js`, `js/katalog.js`, `js/ui.js`, `rasmlar/`
