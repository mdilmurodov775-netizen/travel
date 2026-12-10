
"use strict";

/* =====================================
   TRAVEL WORLD - MAIN JAVASCRIPT
===================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const storage = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

const money = n => new Intl.NumberFormat("uz-UZ").format(n) + " so'm";

const photo = id =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=850&q=85`;

/* =====================================
   DESTINATIONS - 40+ MANZIL
===================================== */

const destinations = [
  {id:1,name:"Parij",country:"Fransiya",region:"Europe",category:"City",price:12500000,rating:4.9,desc:"Eyfel minorasi, san'at va romantik ko'chalar shahri.",image:"1499856871958-5b9627545d1a"},
  {id:2,name:"Rim",country:"Italiya",region:"Europe",category:"History",price:11000000,rating:4.8,desc:"Qadimiy Rim tarixi va Kolizey bilan tanishing.",image:"1552832230-c0197dd311b5"},
  {id:3,name:"Venetsiya",country:"Italiya",region:"Europe",category:"Romantic",price:13000000,rating:4.9,desc:"Kanallar va tarixiy arxitektura shahri.",image:"1514890547357-a9ee288728e0"},
  {id:4,name:"London",country:"Angliya",region:"Europe",category:"City",price:15000000,rating:4.8,desc:"Big Ben, London Eye va mashhur muzeylar.",image:"1513635269975-59663e0ac1ad"},
  {id:5,name:"Barselona",country:"Ispaniya",region:"Europe",category:"Beach",price:13500000,rating:4.7,desc:"Arxitektura, plyajlar va ajoyib taomlar.",image:"1539037116277-4db20889f2d4"},
  {id:6,name:"Santorini",country:"Gretsiya",region:"Europe",category:"Romantic",price:16500000,rating:4.9,desc:"Oq uylar va moviy dengiz manzaralari.",image:"1533105079780-92b9be482077"},
  {id:7,name:"Shveysariya Alp tog'lari",country:"Shveysariya",region:"Europe",category:"Mountain",price:18000000,rating:5.0,desc:"Qorli tog'lar va go'zal tabiat manzaralari.",image:"1531366936337-7c912a4589a7"},
  {id:8,name:"Amsterdam",country:"Niderlandiya",region:"Europe",category:"City",price:14000000,rating:4.7,desc:"Kanallar, muzeylar va velosipedlar shahri.",image:"1512470876302-972faa2aa9a4"},
  {id:9,name:"Praga",country:"Chexiya",region:"Europe",category:"History",price:10500000,rating:4.8,desc:"Tarixiy ko'priklar va go'zal eski shahar.",image:"1541849546-216549ae216d"},
  {id:10,name:"Vena",country:"Avstriya",region:"Europe",category:"History",price:12000000,rating:4.8,desc:"Saroylar, musiqa va klassik arxitektura.",image:"1516550893923-42d28e5677af"},

  {id:11,name:"Tokio",country:"Yaponiya",region:"Asia",category:"City",price:19000000,rating:4.9,desc:"Texnologiya, zamonaviy hayot va an'analar.",image:"1540959733332-eab4deabeeaf"},
  {id:12,name:"Kioto",country:"Yaponiya",region:"Asia",category:"History",price:18500000,rating:4.9,desc:"Yapon ibodatxonalari va an'anaviy bog'lar.",image:"1493976040374-85c8e12f0c0e"},
  {id:13,name:"Seul",country:"Janubiy Koreya",region:"Asia",category:"City",price:17000000,rating:4.8,desc:"Zamonaviy shahar va koreys madaniyati.",image:"1538485399081-7191377e8241"},
  {id:14,name:"Bali",country:"Indoneziya",region:"Asia",category:"Beach",price:15500000,rating:4.9,desc:"Tropik tabiat, ibodatxonalar va sohillar.",image:"1537996194471-e657df975ab4"},
  {id:15,name:"Pxuket",country:"Tailand",region:"Asia",category:"Beach",price:12500000,rating:4.7,desc:"Dengiz, orollar va tropik dam olish.",image:"1507525428034-b723cf961d3e"},
  {id:16,name:"Maldiv orollari",country:"Maldiv",region:"Asia",category:"Luxury",price:24000000,rating:5.0,desc:"Moviy suvlar va hashamatli orol mehmonxonalari.",image:"1514282401047-d79a71a590e8"},
  {id:17,name:"Kapadokiya",country:"Turkiya",region:"Asia",category:"Adventure",price:9500000,rating:4.9,desc:"Sharlar va betakror qoyali manzaralar.",image:"1570939274717-7ad8a3f9f6f5"},
  {id:18,name:"Istanbul",country:"Turkiya",region:"Asia",category:"History",price:7500000,rating:4.8,desc:"Tarixiy masjidlar va Bosfor bo'g'ozi.",image:"1524231757912-21f4fe3a7200"},
  {id:19,name:"Singapur",country:"Singapur",region:"Asia",category:"Luxury",price:16000000,rating:4.8,desc:"Kelajak shahri va ajoyib bog'lar.",image:"1525625293386-3f8f99389edd"},
  {id:20,name:"Dubay",country:"BAA",region:"Asia",category:"Luxury",price:11500000,rating:4.9,desc:"Burj Khalifa va zamonaviy osmono'par binolar.",image:"1512453979798-5ea266f8880c"},

  {id:21,name:"Nyu-York",country:"AQSH",region:"America",category:"City",price:23000000,rating:4.8,desc:"Ozodlik haykali va Manxetten manzaralari.",image:"1496442226666-8d4d0e62e6e9"},
  {id:22,name:"Los-Anjeles",country:"AQSH",region:"America",category:"City",price:22500000,rating:4.7,desc:"Hollywood va Tinch okeani sohillari.",image:"1534190760961-74e8c1c5c3da"},
  {id:23,name:"Mayami",country:"AQSH",region:"America",category:"Beach",price:21000000,rating:4.7,desc:"Quyoshli plyajlar va okean bo'yi hayoti.",image:"1535498730771-e735b998cd64"},
  {id:24,name:"Grand Canyon",country:"AQSH",region:"America",category:"Adventure",price:19500000,rating:4.9,desc:"Tabiat yaratgan ulkan kanyon manzaralari.",image:"1474044159687-1ee9f3a51722"},
  {id:25,name:"Rio-de-Janeyro",country:"Braziliya",region:"America",category:"Beach",price:20500000,rating:4.8,desc:"Mashhur plyajlar va hayratlanarli tog'lar.",image:"1483729558449-99ef09a8c325"},
  {id:26,name:"Niagara sharsharasi",country:"Kanada",region:"America",category:"Nature",price:20000000,rating:4.9,desc:"Dunyodagi mashhur sharsharalardan biri.",image:"1503614472-8c93d56cd3b9"},
  {id:27,name:"Machu Picchu",country:"Peru",region:"America",category:"History",price:22000000,rating:5.0,desc:"Inklar sivilizatsiyasining qadimiy shahri.",image:"1526392060635-9d6019884377"},

  {id:28,name:"Qohira",country:"Misr",region:"Africa",category:"History",price:8500000,rating:4.7,desc:"Qadimiy Misr madaniyati va muzeylar.",image:"1503177119275-0aa32b3a9368"},
  {id:29,name:"Giza piramidalari",country:"Misr",region:"Africa",category:"History",price:9000000,rating:4.9,desc:"Qadimgi dunyoning mashhur piramidalari.",image:"1539650116574-75c0c6d73f6e"},
  {id:30,name:"Keyptaun",country:"Janubiy Afrika",region:"Africa",category:"Nature",price:19000000,rating:4.9,desc:"Table Mountain va okean manzaralari.",image:"1580060839134-75a5edca2e99"},
  {id:31,name:"Marokash",country:"Marokash",region:"Africa",category:"Desert",price:12500000,rating:4.8,desc:"Rang-barang bozorlar va sahro sarguzashti.",image:"1539020140153-e479b8c22e70"},
  {id:32,name:"Zanzibar",country:"Tanzaniya",region:"Africa",category:"Beach",price:17000000,rating:4.9,desc:"Oq qumli sohillar va moviy okean.",image:"1510414842594-a61c69b5ae57"},

  {id:33,name:"Sidney",country:"Avstraliya",region:"Oceania",category:"City",price:25000000,rating:4.9,desc:"Opera teatri va mashhur port.",image:"1506973035872-a4ec16b8e8d9"},
  {id:34,name:"Melburn",country:"Avstraliya",region:"Oceania",category:"City",price:24500000,rating:4.8,desc:"San'at, kafe va zamonaviy shahar hayoti.",image:"1514395462725-fb4566210144"},
  {id:35,name:"Buyuk to'siq rifi",country:"Avstraliya",region:"Oceania",category:"Adventure",price:26000000,rating:5.0,desc:"Dengiz osti dunyosining ajoyib mo'jizasi.",image:"1500375592092-40eb2168fd21"},
  {id:36,name:"Oklend",country:"Yangi Zelandiya",region:"Oceania",category:"Nature",price:24000000,rating:4.8,desc:"Yashil tabiat va vulqon manzaralari.",image:"1507699622108-4e123fa4a8a0"},

  {id:37,name:"Samarqand",country:"O'zbekiston",region:"Uzbekistan",category:"History",price:1800000,rating:5.0,desc:"Registon va Buyuk Ipak yo'lining tarixiy merosi.",image:"1603565816030-6b389eeb23cb"},
  {id:38,name:"Buxoro",country:"O'zbekiston",region:"Uzbekistan",category:"History",price:1500000,rating:4.9,desc:"Ark qal'asi va qadimiy me'morchilik.",image:"1596402184320-417e7178b2cd"},
  {id:39,name:"Xiva",country:"O'zbekiston",region:"Uzbekistan",category:"History",price:1700000,rating:4.9,desc:"Ichan qal'a va qadimiy sharq shahri.",image:"1590050752117-23a9d7fc1e1e"},
  {id:40,name:"Toshkent",country:"O'zbekiston",region:"Uzbekistan",category:"City",price:900000,rating:4.7,desc:"Zamonaviy shahar va milliy madaniyat.",image:"1577083552431-6e5fd01aa342"},
  {id:41,name:"Shahrisabz",country:"O'zbekiston",region:"Uzbekistan",category:"History",price:1300000,rating:4.8,desc:"Amir Temur vatani va tarixiy obidalar.",image:"1594736797933-d0401ba2fe65"},
  {id:42,name:"Chimgan",country:"O'zbekiston",region:"Uzbekistan",category:"Mountain",price:1200000,rating:4.9,desc:"Tog' havosi va ajoyib tabiat manzaralari.",image:"1519681393784-d120267933ba"},
  {id:43,name:"Chorvoq",country:"O'zbekiston",region:"Uzbekistan",category:"Nature",price:1000000,rating:4.9,desc:"Tog'lar orasidagi moviy suv ombori.",image:"1501785888041-af3ef285b470"}
];

/* =====================================
   DOM ELEMENTS
===================================== */

const grid = $("#destinationGrid");
const modal = $("#modal");
const modalContent = $("#modalContent");
let activeRegion = "all";
let activeCategory = null;
let currentSlide = 0;
let reviewIndex = 0;

let favorites = storage.get("tw_favorites", []);
let bookings = storage.get("tw_bookings", []);
let user = storage.get("tw_user", null);
let theme = storage.get("tw_theme", "light");

const toast = message => {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => element.classList.remove("show"), 2600);
};

/* =====================================
   INTRO
===================================== */

window.addEventListener("load", () => {
  setTimeout(() => $("#intro").classList.add("hide"), 1700);
  revealElements();
});

/* =====================================
   IMAGE HELPER
===================================== */

function imageElement(src, alt, className = "") {
  return `<img class="${className}" src="${photo(src)}" alt="${alt}" loading="lazy"
    onerror="this.style.display='none';this.parentElement.classList.add('image-missing')">`;
}

/* =====================================
   DESTINATION CARDS
===================================== */

function renderDestinations() {
  const query = ($("#destinationInput").value || "").toLowerCase().trim();

  const list = destinations.filter(item => {
    const matchesRegion = activeRegion === "all" || item.region === activeRegion;
    const matchesQuery = `${item.name} ${item.country}`.toLowerCase().includes(query);
    const matchesCategory = !activeCategory || item.category === activeCategory;
    return matchesRegion && matchesQuery && matchesCategory;
  });

  grid.innerHTML = list.map(item => `
    <article class="destination-card reveal">
      <div class="card-image">
        ${imageElement(item.image, `${item.name}, ${item.country}`)}
        <span class="card-region">${item.country}</span>
        <button class="favorite-heart ${favorites.includes(item.id) ? "active" : ""}"
          data-favorite="${item.id}" aria-label="Sevimlilarga qo'shish">
          ${favorites.includes(item.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="card-body">
        <h3>${item.name}</h3>
        <span class="card-country">📍 ${item.country}</span>
        <p class="card-description">${item.desc}</p>
        <div class="card-meta">
          <span class="rating">★ ${item.rating}</span>
          <span class="price">${money(item.price)}</span>
        </div>
        <div class="card-actions">
          <button class="details-btn" data-details="${item.id}">Batafsil</button>
          <button class="book-btn" data-book="${item.id}">Buyurtma</button>
        </div>
      </div>
    </article>
  `).join("");

  $("#destinationEmpty").classList.toggle("hidden", list.length > 0);
  revealElements();
  fillDestinationOptions();
}

function fillDestinationOptions() {
  $("#destinationOptions").innerHTML = destinations.map(d =>
    `<option value="${d.name}">${d.country}</option>`
  ).join("");
}

/* =====================================
   REGION FILTER
===================================== */

$("#destinationFilters").addEventListener("click", e => {
  const button = e.target.closest("[data-region]");
  if (!button) return;

  activeRegion = button.dataset.region;
  activeCategory = null;

  $$(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  renderDestinations();
});

/* =====================================
   CATEGORY FILTER
===================================== */

$("#categoryGrid").addEventListener("click", e => {
  const button = e.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  const categoryRegions = {
    Beach:["Beach"],
    Mountain:["Mountain"],
    City:["City"],
    Luxury:["Luxury"],
    Family:["Beach","Nature","City"],
    Adventure:["Adventure"],
    History:["History"],
    Nature:["Nature"],
    Camping:["Mountain","Nature"],
    Cruise:["Beach"],
    Desert:["Desert"],
    Romantic:["Romantic"]
  };

  if (categoryRegions[activeCategory]) {
    const allowed = categoryRegions[activeCategory];
    grid.innerHTML = destinations.filter(d => allowed.includes(d.category)).map(item => `
      <article class="destination-card">
        <div class="card-image">
          ${imageElement(item.image, item.name)}
          <span class="card-region">${item.country}</span>
        </div>
        <div class="card-body">
          <h3>${item.name}</h3>
          <p class="card-description">${item.desc}</p>
          <div class="card-meta">
            <span class="rating">★ ${item.rating}</span>
            <span class="price">${money(item.price)}</span>
          </div>
          <div class="card-actions">
            <button class="details-btn" data-details="${item.id}">Batafsil</button>
            <button class="book-btn" data-book="${item.id}">Buyurtma</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  $("#destinations").scrollIntoView({behavior:"smooth"});
});

/* =====================================
   SEARCH
===================================== */

$("#destinationInput").addEventListener("input", () => {
  activeRegion = "all";
  activeCategory = null;
  $$(".filter").forEach(b => b.classList.toggle("active", b.dataset.region === "all"));
  renderDestinations();
});

$("#travelSearch").addEventListener("submit", e => {
  e.preventDefault();

  const destination = $("#destinationInput").value.trim();
  const departure = $("#departureDate").value;
  const returning = $("#returnDate").value;

  if (!destination) {
    toast("Iltimos, boradigan joyni kiriting.");
    return;
  }

  if (departure && returning && returning < departure) {
    toast("Qaytish sanasi ketish sanasidan oldin bo'lmasin.");
    return;
  }

  activeRegion = "all";
  activeCategory = null;
  renderDestinations();

  $("#destinations").scrollIntoView({behavior:"smooth"});
  toast("Qidiruv natijalari yangilandi.");
});

/* =====================================
   MODAL HELPERS
===================================== */

function openModal(content) {
  modalContent.innerHTML = content;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

/* =====================================
   DESTINATION DETAILS
===================================== */

function showDetails(id) {
  const item = destinations.find(d => d.id === Number(id));
  if (!item) return;

  openModal(`
    ${imageElement(item.image, item.name, "modal-image")}
    <span class="eyebrow">${item.country}</span>
    <h2>${item.name}</h2>
    <p>${item.desc}</p>
    <p>📍 Mintaqa: ${item.region}</p>
    <p>⭐ Reyting: ${item.rating}/5</p>
    <p>💰 Taxminiy boshlang'ich narx: <strong>${money(item.price)}</strong></p>
    <p>🗓 Tavsiya: safar oldidan ob-havo, viza va kirish qoidalarini tekshiring.</p>
    <button class="btn btn-primary" data-book="${item.id}" style="width:100%;margin-top:15px">
      Sayohatni buyurtma qilish →
    </button>
  `);
}

/* =====================================
   BOOKING SYSTEM
===================================== */

function showBooking(id) {
  const item = destinations.find(d => d.id === Number(id));
  if (!item) return;

  const today = new Date().toISOString().split("T")[0];

  openModal(`
    <span class="eyebrow">TRAVEL WORLD BOOKING</span>
    <h2>Sayohatni buyurtma qilish</h2>
    <p>Tanlangan manzil: <strong>${item.name}, ${item.country}</strong></p>
    <p>Taxminiy narx: <strong>${money(item.price)}</strong></p>

    <form id="bookingForm" class="modal-form">
      <input name="name" placeholder="Ism va familiya" required minlength="3">
      <input name="phone" type="tel" placeholder="+998 90 123 45 67" required>
      <input name="email" type="email" placeholder="Email manzil">
      <label>Ketish sanasi
        <input type="date" name="departure" min="${today}" required>
      </label>
      <label>Qaytish sanasi
        <input type="date" name="return" min="${today}" required>
      </label>
      <label>Sayohatchilar soni
        <select name="people">
          <option value="1">1 kishi</option>
          <option value="2" selected>2 kishi</option>
          <option value="3">3 kishi</option>
          <option value="4">4 kishi</option>
          <option value="5">5 kishi</option>
        </select>
      </label>
      <textarea name="note" placeholder="Qo'shimcha izoh..." rows="3"></textarea>
      <button class="btn btn-primary" type="submit">Buyurtmani tasdiqlash</button>
    </form>
    <p><small>Bu demo buyurtma. Haqiqiy bron uchun server integratsiyasi kerak.</small></p>
  `);
}

/* =====================================
   FAVORITES
===================================== */

function toggleFavorite(id) {
  id = Number(id);

  if (favorites.includes(id)) {
    favorites = favorites.filter(x => x !== id);
    toast("Sevimlilardan olib tashlandi.");
  } else {
    favorites.push(id);
    toast("Sevimlilarga qo'shildi ♥");
  }

  storage.set("tw_favorites", favorites);
  renderDestinations();
}

function showFavorites() {
  const items = destinations.filter(d => favorites.includes(d.id));

  openModal(`
    <span class="eyebrow">SIZ TANLAGAN MANZILLAR</span>
    <h2>Sevimli joylar ♥</h2>
    ${items.length ? items.map(d => `
      <div style="display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--border)">
        ${imageElement(d.image,d.name,'modal-image')}
        <div>
          <strong>${d.name}</strong>
          <p>${d.country}</p>
          <button class="text-link" data-details="${d.id}">Batafsil →</button>
          <button class="text-link" data-favorite="${d.id}">O'chirish</button>
        </div>
      </div>
    `).join("") : "<p>Hozircha sevimli joylar yo'q.</p>"}
  `);
}

/* =====================================
   DELEGATED BUTTON EVENTS
===================================== */

document.addEventListener("click", e => {
  const details = e.target.closest("[data-details]");
  const booking = e.target.closest("[data-book]");
  const favorite = e.target.closest("[data-favorite]");

  if (details) showDetails(details.dataset.details);
  if (booking) showBooking(booking.dataset.book);
  if (favorite) toggleFavorite(favorite.dataset.favorite);
});

$("#favoriteBtn").addEventListener("click", showFavorites);

/* =====================================
   TOUR PACKAGES - 20+
===================================== */

const tourGrid = $("#tourGrid");

const tourDestinations = destinations.slice(0,20);

const tours = tourDestinations.map((d,index) => ({
  id:index+1,
  destination:d,
  days:5 + (index % 5),
  discount:10 + (index % 4) * 5,
  type:index % 2 ? "Premium" : "Standard"
}));

function renderTours() {
  tourGrid.innerHTML = tours.map(t => `
    <article class="tour-card reveal">
      <div class="card-image">
        ${imageElement(t.destination.image,t.destination.name)}
        <span class="card-region">${t.discount}% chegirma</span>
      </div>
      <div class="tour-info">
        <h3>${t.destination.name} sayohati</h3>
        <p>📍 ${t.destination.country}</p>
        <div class="tour-features">
          <span>🗓 ${t.days} kun</span>
          <span>✈️ Avia tur</span>
          <span>🏨 ${t.type}</span>
        </div>
        <div class="card-meta">
          <span class="rating">★ ${t.destination.rating}</span>
          <span class="price">${money(t.destination.price * (1-t.discount/100))}</span>
        </div>
        <button class="book-btn" style="width:100%;padding:11px;border-radius:9px"
          data-book="${t.destination.id}">Paketni tanlash →</button>
      </div>
    </article>
  `).join("");
}

/* =====================================
   HOTEL SECTION - 15 DEMO HOTELS
===================================== */

const hotels = [
  ["Grand Palace Hotel","Parij",4.9,1250000,"photo-1566073771259-6a8506099945"],
  ["Royal Garden Resort","Maldiv",5.0,3500000,"photo-1571896349842-33c89424de2d"],
  ["Skyline Luxury","Dubay",4.8,1800000,"photo-1542314831-068cd1dbfeeb"],
  ["Alpine View Hotel","Shveysariya",4.9,2200000,"photo-1518732714860-b62714ce0c59"],
  ["Ocean Blue Resort","Bali",4.8,1500000,"photo-1582719508461-905c673771fd"],
  ["City Lights Hotel","Tokio",4.7,1900000,"photo-1564501049412-61c2a3083791"],
  ["Venice Grand Stay","Venetsiya",4.8,1700000,"photo-1549294413-26f195200c16"],
  ["Istanbul Heritage","Istanbul",4.8,1100000,"photo-1564013799919-ab600027ffc6"],
  ["London Crown","London",4.9,2400000,"photo-1578683010236-d716f9a3f461"],
  ["Santorini Sea View","Santorini",5.0,2800000,"photo-1584132967334-10e028bd69f7"],
  ["New York Central","Nyu-York",4.7,2600000,"photo-1590490360182-c33d57733427"],
  ["Cape Town Escape","Keyptaun",4.8,1750000,"photo-1566073771259-6a8506099945"],
  ["Samarkand Heritage Stay","Samarqand",4.9,850000,"photo-1611892440504-42a792e24d32"],
  ["Bukhara Boutique","Buxoro",4.8,750000,"photo-1578683010236-d716f9a3f461"],
  ["Sydney Harbour Stay","Sidney",4.9,2300000,"photo-1564501049412-61c2a3083791"]
];

function renderHotels() {
  $("#hotelGrid").innerHTML = hotels.map((h,i) => `
    <article class="hotel-card reveal">
      <div class="card-image">
        ${imageElement(h[4],h[0])}
        <span class="card-region">★ ${h[2]}</span>
      </div>
      <div class="hotel-info">
        <h3>${h[0]}</h3>
        <p>📍 ${h[1]}</p>
        <div class="card-meta">
          <span class="price">${money(h[3])}</span>
          <small style="color:var(--muted)">/ kecha</small>
        </div>
        <button class="book-btn" style="width:100%;padding:10px;border-radius:9px"
          data-hotel="${i}">Mehmonxonani tanlash →</button>
      </div>
    </article>
  `).join("");
}

$("#hotelGrid").addEventListener("click", e => {
  const button = e.target.closest("[data-hotel]");
  if (!button) return;
  const h = hotels[Number(button.dataset.hotel)];

  openModal(`
    <span class="eyebrow">HOTEL BOOKING</span>
    <h2>${h[0]}</h2>
    <p>📍 ${h[1]}</p>
    <p>⭐ ${h[2]} reyting</p>
    <p>Bir kecha: <strong>${money(h[3])}</strong></p>
    <form class="modal-form" id="hotelForm">
      <input name="name" placeholder="Ismingiz" required>
      <input name="phone" placeholder="Telefon raqamingiz" required>
      <label>Kelish sanasi<input type="date" name="date" required></label>
      <label>Mehmonlar soni
        <select name="people"><option>1</option><option selected>2</option><option>3</option><option>4</option></select>
      </label>
      <button class="btn btn-primary">Demo bronni yuborish</button>
    </form>
    <p>Bu namoyish bronidir. Mehmonxona bilan haqiqiy tasdiqlash amalga oshirilmaydi.</p>
  `);
});

/* =====================================
   FLIGHTS - DEMO SEARCH
===================================== */

$("#flightSearch").addEventListener("submit", e => {
  e.preventDefault();

  const from = $("#flightFrom").value.trim();
  const to = $("#flightTo").value.trim();
  const date = $("#flightDate").value;
  const passengers = Number($("#flightPassengers").value);

  if (!from || !to || !date) {
    toast("Barcha maydonlarni to'ldiring.");
    return;
  }

  const sample = [
    ["Uzbekistan Airways","HY-271","06:30","10:45",3200000],
    ["Turkish Airlines","TK-369","12:20","17:10",4100000],
    ["Air Astana","KC-127","18:00","21:25",2900000]
  ];

  $("#flightResults").classList.remove("hidden");
  $("#flightResults").innerHTML = `
    <h3>Demo reyslar: ${from} → ${to}</h3>
    <p>${date} · ${passengers} nafar yo'lovchi</p>
    <p style="color:#9b6c19;font-size:12px;margin:10px 0">
      Eslatma: quyidagi reyslar namuna ma'lumotlari, real jadval emas.
    </p>
    ${sample.map(f => `
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;border-top:1px solid #ddd;padding:14px 0">
        <div><strong>${f[0]}</strong><p>${f[1]}</p></div>
        <div>${f[2]} → ${f[3]}</div>
        <strong>${money(f[4] * passengers)}</strong>
      </div>
    `).join("")}
  `;
});

/* =====================================
   CAROUSEL
===================================== */

const slides = [
  {location:"Maldiv orollari",title:"Tropik jannat",image:"photo-1514282401047-d79a71a590e8",id:16},
  {location:"Parij, Fransiya",title:"Romantika shahri",image:"photo-1499856871958-5b9627545d1a",id:1},
  {location:"Shveysariya",title:"Tog'lar bag'rida",image:"photo-1531366936337-7c912a4589a7",id:7},
  {location:"Bali, Indoneziya",title:"Tabiat bilan uyg'unlik",image:"photo-1537996194471-e657df975ab4",id:14},
  {location:"Dubay, BAA",title:"Kelajak shahri",image:"photo-1512453979798-5ea266f8880c",id:20}
];

function updateSlide() {
  const slide = slides[currentSlide];
  $("#carouselImage").style.backgroundImage = `url("${photo(slide.image)}")`;
  $("#slideLocation").textContent = slide.location;
  $("#slideTitle").textContent = slide.title;
  $("#slideCounter").textContent =
    `${String(currentSlide+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
  $("#slideBook").dataset.book = slide.id;
}

function nextSlide() {
  currentSlide = (currentSlide+1) % slides.length;
  updateSlide();
}
function previousSlide() {
  currentSlide = (currentSlide-1+slides.length) % slides.length;
  updateSlide();
}

$("#nextSlide").addEventListener("click",nextSlide);
$("#prevSlide").addEventListener("click",previousSlide);

let carouselTimer = setInterval(nextSlide,5000);

$("#featured").addEventListener("mouseenter",() => clearInterval(carouselTimer));
$("#featured").addEventListener("mouseleave",() => {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(nextSlide,5000);
});

let touchStart = 0;
$("#carouselImage").addEventListener("touchstart",e => {
  touchStart = e.changedTouches[0].screenX;
},{passive:true});

$("#carouselImage").addEventListener("touchend",e => {
  const difference = e.changedTouches[0].screenX - touchStart;
  if (Math.abs(difference) > 45) {
    difference < 0 ? nextSlide() : previousSlide();
  }
},{passive:true});

/* =====================================
   PROFILE / AUTH DEMO
===================================== */

function showProfile() {
  if (user) {
    openModal(`
      <span class="eyebrow">SHAXSIY KABINET</span>
      <h2>Xush kelibsiz, ${user.name}!</h2>
      <p>📧 ${user.email}</p>
      <p>📞 ${user.phone || "Telefon kiritilmagan"}</p>
      <h3 style="margin-top:20px">Buyurtmalarim</h3>
      ${bookings.filter(b => b.email === user.email).map(b =>
        `<p>${b.destination} · ${b.date} · ${b.status}</p>`
      ).join("") || "<p>Hozircha buyurtmalar mavjud emas.</p>"}
      <button class="btn btn-outline" id="logoutBtn" style="color:var(--text);border-color:var(--border);margin-top:15px">Chiqish</button>
    `);
  } else {
    openModal(`
      <span class="eyebrow">TRAVEL WORLD ACCOUNT</span>
      <h2>Profilga kirish</h2>
      <form id="registerForm" class="modal-form">
        <input name="name" placeholder="Ism va familiya" required minlength="3">
        <input name="email" type="email" placeholder="Email" required>
        <input name="phone" type="tel" placeholder="Telefon raqami">
        <button class="btn btn-primary">Ro'yxatdan o'tish</button>
      </form>
      <p>Demo profil ma'lumotlari ushbu brauzerda saqlanadi. Bu haqiqiy xavfsiz autentifikatsiya emas.</p>
    `);
  }
}

$("#profileBtn").addEventListener("click",showProfile);

document.addEventListener("click",e => {
  if (e.target.id === "logoutBtn") {
    user = null;
    storage.set("tw_user",null);
    closeModal();
    toast("Profilingizdan chiqdingiz.");
  }
});

/* =====================================
   FORM SUBMISSION
===================================== */

document.addEventListener("submit",e => {
  if (e.target.id === "bookingForm") {
    e.preventDefault();

    const form = new FormData(e.target);
    const date = form.get("departure");
    const returning = form.get("return");

    if (returning < date) {
      toast("Qaytish sanasi noto'g'ri.");
      return;
    }

    const booking = {
      id:Date.now(),
      name:form.get("name"),
      phone:form.get("phone"),
      email:form.get("email"),
      destination:modalContent.querySelector("h2").textContent,
      date,
      returning,
      people:form.get("people"),
      status:"Demo buyurtma"
    };

    bookings.push(booking);
    storage.set("tw_bookings",bookings);

    if (!user && booking.email) {
      user = {
        name:booking.name,
        email:booking.email,
        phone:booking.phone
      };
      storage.set("tw_user",user);
    }

    openModal(`
      <div style="text-align:center;padding:25px 0">
        <div style="font-size:55px">✓</div>
        <h2>Buyurtma qabul qilindi!</h2>
        <p>${booking.destination} uchun demo buyurtmangiz saqlandi.</p>
        <p>Buyurtma raqami: #${booking.id}</p>
        <button class="btn btn-primary" id="successClose">Yopish</button>
      </div>
    `);
  }

  if (e.target.id === "registerForm") {
    e.preventDefault();
    const data = new FormData(e.target);

    user = {
      name:data.get("name"),
      email:data.get("email"),
      phone:data.get("phone")
    };

    storage.set("tw_user",user);
    closeModal();
    toast("Profil muvaffaqiyatli yaratildi!");
  }

  if (e.target.id === "hotelForm") {
    e.preventDefault();
    const data = new FormData(e.target);

    const hotelBooking = {
      id:Date.now(),
      hotel:modalContent.querySelector("h2").textContent,
      name:data.get("name"),
      phone:data.get("phone"),
      date:data.get("date"),
      status:"Demo bron"
    };

    const hotelBookings = storage.get("tw_hotels",[]);
    hotelBookings.push(hotelBooking);
    storage.set("tw_hotels",hotelBookings);

    openModal(`
      <h2>Bron saqlandi! ✓</h2>
      <p>${hotelBooking.hotel} uchun demo bron yaratildi.</p>
      <button class="btn btn-primary" id="successClose">Yopish</button>
    `);
  }

  if (e.target.id === "newsletterForm") {
    e.preventDefault();
    const email = new FormData(e.target).get("email");
    const list = storage.get("tw_newsletter",[]);
    if (!list.includes(email)) {
      list.push(email);
      storage.set("tw_newsletter",list);
    }
    e.target.reset();
    toast("Obuna muvaffaqiyatli saqlandi!");
  }
});

document.addEventListener("click",e => {
  if (e.target.id === "successClose") closeModal();
});

/* =====================================
   DARK / LIGHT MODE
===================================== */

function applyTheme() {
  document.body.classList.toggle("dark",theme === "dark");
  $("#themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
}

$("#themeBtn").addEventListener("click",() => {
  theme = theme === "dark" ? "light" : "dark";
  storage.set("tw_theme",theme);
  applyTheme();
  toast(theme === "dark" ? "Tun rejimi yoqildi." : "Kun rejimi yoqildi.");
});

/* =====================================
   MOBILE MENU
===================================== */

$("#menuBtn").addEventListener("click",() => {
  $("#navbar").classList.toggle("open");
});

$("#navbar").addEventListener("click",e => {
  if (e.target.closest("a")) $("#navbar").classList.remove("open");
});

/* =====================================
   TESTIMONIAL SLIDER
===================================== */

const reviews = [
  ["Aziza M.","Sayohatni rejalashtirish juda qulay bo'ldi. Ajoyib taassurotlar bilan qaytdik!"],
  ["Javohir K.","Samarqanddan Istanbulgacha bo'lgan safarimiz juda qiziqarli o'tdi."],
  ["Madina R.","Oilaviy dam olish uchun juda ko'p foydali g'oyalarni topdim."],
  ["Sardor A.","Sayohat tanlash va paketlarni solishtirish juda oson."]
];

function updateReview() {
  $("#reviewName").textContent = reviews[reviewIndex][0];
  $("#reviewText").textContent = `"${reviews[reviewIndex][1]}"`;
}

$("#nextReview").addEventListener("click",() => {
  reviewIndex = (reviewIndex+1)%reviews.length;
  updateReview();
});

$("#prevReview").addEventListener("click",() => {
  reviewIndex = (reviewIndex-1+reviews.length)%reviews.length;
  updateReview();
});

/* =====================================
   SCROLL EFFECTS
===================================== */

function revealElements() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.08});

  $$(".reveal:not(.visible)").forEach(el => observer.observe(el));
}

window.addEventListener("scroll",() => {
  $("#scrollTop").classList.toggle("show",window.scrollY > 500);
});

$("#scrollTop").addEventListener("click",() => {
  window.scrollTo({top:0,behavior:"smooth"});
});

/* =====================================
   SHOW ALL
===================================== */

$("#showAllBtn").addEventListener("click",e => {
  e.preventDefault();
  activeRegion = "all";
  activeCategory = null;
  $("#destinationInput").value = "";
  $$(".filter").forEach(b => b.classList.toggle("active",b.dataset.region === "all"));
  renderDestinations();
});

/* =====================================
   INITIALIZATION
===================================== */

function init() {
  applyTheme();
  renderDestinations();
  renderTours();
  renderHotels();
  updateSlide();
  updateReview();
  fillDestinationOptions();

  const today = new Date().toISOString().split("T")[0];
  $("#departureDate").min = today;
  $("#returnDate").min = today;
  $("#flightDate").min = today;

  revealElements();
}

init();
