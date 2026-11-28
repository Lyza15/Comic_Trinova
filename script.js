const scheduleData = {
  day1: [
    ["10:30 — 11:00","Opening Speech","Q&A Session With Gilang Novrizal san"],
    ["11:30 — 12:30","Muse Indonesia","Anime Screening: Wandering Witch Elaina S2"],
    ["13:00 — 14:00","BanG Dream! Girls Band Party!","Talk Stage with Aiba Aina (Voice of Yukina Minato)"],
    ["14:20 — 15:30","Cosplay Competition","Cosplay competition for public"],
    ["15:30 — 17:30","Main Stage Closed","Main Stage Hall 6 closed for public"],
    ["17:30 — 19:00","Concert","BanG Dream! Girls Band Party! Live Performance Roselia"]
  ],
  day2: [
    ["12:00 — 13:00","Hololive Talkshow","Talk Stage with Motoaki Yanigo (Yagoo)"],
    ["13:00 — 14:00","Stage Talkshow","Ploopy animation: from sketch to screen"],
    ["13:30 — 14:30","Hotpot Cinema","Animation talkshow with Hotpot Cinema"],
    ["14:20 — 15:30","Stage Panel","Vestia Zeta & Kaela Kovalskia Talkshow"],
    ["16:30 — 17:30","Main Stage Closed","Main Stage Hall 6 closed for public"],
    ["17:30 — 19:00","Concert","Hololive Indonesia 7th anniversary Live"]
  ]
};
const schedule = document.querySelector("#schedule");
function renderSchedule(day){
  schedule.innerHTML = scheduleData[day].map(item => `<article class="event-row"><div class="event-time">${item[0]}</div><div class="event-info"><h3>${item[1]}</h3><p>${item[2]}</p></div></article>`).join("");
}
renderSchedule("day1");
document.querySelectorAll(".day-tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".day-tab").forEach(t => {t.classList.remove("active");t.setAttribute("aria-selected","false")});
  tab.classList.add("active");tab.setAttribute("aria-selected","true");renderSchedule(tab.dataset.day);
}));

const circles = [
  {name:"Egan Nursavero",type:"Original",work:"Original Illustration",mark:"EN"},
  {name:"KyouHobbyShop",type:"Goods",work:"Official Merchandise",mark:"KH"},
  {name:"Nanaken",type:"Illustration",work:"Artbook & Goods",mark:"NK"},
  {name:"Neon Canvas",type:"Doujinshi",work:"Acrylic Standee, Keychain, Doujinshi",mark:"NC"},
  {name:"Oishikunare",type:"Doujinshi",work:"Doujinshi, Sticker, Postcard",mark:"OK"},
  {name:"Dream Atelier",type:"Original",work:"OC Commission Art",mark:"DA"},
  {name:"Phoenix Gramedia",type:"Illustration",work:"Artbook, Manga, Goods",mark:"PG"},
  {name:"Yumekawaya",type:"Goods",work:"Goods",mark:"YK"}
];
const circleGrid = document.querySelector("#circle-grid");
let activeFilter = "All";
function renderCircles(){
  const q = document.querySelector("#circle-search").value.toLowerCase().trim();
  const found = circles.filter(c => (activeFilter === "All" || c.type === activeFilter) && `${c.name} ${c.type} ${c.work}`.toLowerCase().includes(q));
  circleGrid.innerHTML = found.length ? found.map(c => `<article class="circle-card"><div class="circle-art"><span>${c.mark}</span></div><div class="circle-meta"><small>${c.type.toUpperCase()}</small><h3>${c.name}</h3><p>${c.work}</p></div></article>`).join("") : `<div class="empty-state">Belum ada circle yang cocok. Coba kata kunci atau kategori lain.</div>`;
}
renderCircles();
document.querySelector("#circle-search").addEventListener("input",renderCircles);
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");activeFilter=btn.dataset.filter;renderCircles();
}));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");
}));

// Registration form: client-side validation and clear integration notice.
const registrationForm = document.querySelector("#registration-form");
if (registrationForm) {
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = document.querySelector("#form-feedback");
    if (!registrationForm.reportValidity()) return;
    feedback.textContent = "Form berhasil divalidasi di browser. Data belum terkirim ke panitia karena backend pendaftaran belum dihubungkan.";
    feedback.scrollIntoView({behavior:"smooth", block:"nearest"});
  });
}
