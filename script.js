/* =====================================================================
   BURADAN KOLAYCA DÜZENLEYEBİLİRSİN (TÜM KİŞİSEL METİNLER & VERİLER)
   ===================================================================== */
const SITE_CONFIG = {
  // Kapak (Hediye Paketi)
  kapak: {
    ustYazi: 'pişt, Özlem',
    baslik: 'Cem senin için bir şey paketledi'
  },

  // Slayt 1: Toplam Mesaj
  slayt1: {
    tarihAraligi: '7 AĞUSTOS – 31 ARALIK 2026',
    toplamMesaj: 17339,
    gunlukOrtalama: 118,
    toplamKelime: 53502
  },

  // Slayt 2: Sohbeti Kim Taşıyor
  slayt2: {
    baslik: 'Cem daha<br />çok<br />yazıyor.',
    solIsim: 'Cem',
    solSayi: 8945,
    solYuzde: 51.6,
    sagIsim: 'Özlem',
    sagSayi: 8394,
    sagYuzde: 48.4,
    altMetin: 'Her yüz mesajdan 52 tanesini Cem attı. Kalan 48 tanesi beklemeye değerdi.'
  },

  // Slayt 3: En Sevdiğiniz Saat
  slayt3: {
    zirveSaat: '21:00',
    zirveIndex: 21,
    saatlikDagilim: [
      760, 5, 0, 0, 0, 3, 7, 95, 124, 311, 474, 628,
      679, 449, 703, 593, 729, 612, 978, 1466, 2016, 2906, 2261, 1540
    ],
    geceMesajSayisi: 765,
    enYogunGun: 'Perşembe'
  },

  // Slayt 4: Seni Seviyorum
  slayt4: {
    sayi: 24,
    altNot: 'Daha nice seni seviyorum diyeceğimiz günlere'
  },

  // Slayt 5: En Çok Kullanılan Kelimeler
  slayt5: {
    kelimeler: [
      { kelime: 'ne', sayi: 933 },
      { kelime: 'ya', sayi: 756 },
      { kelime: 'yok', sayi: 638 },
      { kelime: 'hee', sayi: 425 },
      { kelime: 'he', sayi: 238 }
    ]
  },

  // Slayt 6: Emojileriniz
  slayt6: {
    birinci: { emoji: '🥰', sayi: 10 },
    digerleri: [
      { emoji: '🥲', sayi: 6 },
      { emoji: '❄️', sayi: 5 },
      { emoji: '😔', sayi: 4 },
      { emoji: '🫠', sayi: 3 }
    ],
    espriNotu: 'Emoji konusunda biraz cimriyiz, kabul edelim — ama kahkahalarımız randomlara sığmadı.'
  },

  // Slayt 7: En Uzun Seri
  slayt7: {
    seriGun: 41,
    gunaydin: 85,
    iyiGeceler: 92
  },

  // Slayt 8: En Yoğun Gününüz
  slayt8: {
    tarihSatir1: '4 Aralık',
    tarihSatir2: '2026',
    mesajSayisi: 684,
    medyaSayisi: 998
  },

  // Slayt 9: Önce Bunu Aç (Mektup)
  slayt9: {
    zarfYazisi: "Özlem için, mühre dokun",
    mektupParagraflari: [
      "Özlem,",
      "İyi ki seni tanımışım, iyi ki okulda onca karmaşa içinde karşılaşmışız ve birbirimizi sevmişiz. O koşturmacanın, yorgunluğun ortasında yollarımızın kesişmesi bu yılın bana verdiği en güzel şey oldu.",
      "Seninle saatlerce konuşmak, en sıradan günleri bile gülmekten yorulduğumuz anılara çevirmek her şeye değer. Ne zaman kafam dağılsa ya da yorulsam, varlığınla günümü güzelleştirmeyi hep başardın.",
      "2026 bana seni getirdi; yeni yılda da aynı heyecanla, yan yana nice güzel anılar biriktirelim.",
      "Hep seninim,<br />Cem"
    ]
  },


  // Slayt 10: Her Şeyin Başladığı Yer
  slayt10: {
    tarih: '21 Temmuz 2026',
    gonderen: 'Cem',
    mesaj: 'selam, o guide kız sen misin',
    altYazi: 've şimdi şu halimize bak.'
  },

  // Slayt 11: İlk Fotoğrafınız
  slayt11: {
    dosyaYolu: 'assets/ilk-fotografimiz.jpg',
    altYazi: 'Beraber ilk fotoğrafımız'
  },

  // Slayt 12: Zamanı Gelince Aç (3 Zarf)
  slayt12: {
    zarflar: [
      {
        baslik: 'Beni özlediğinde aç',
        icerik: 'Saat kaç olursa olsun hiç düşünmeden yaz ya da ara. Büyük ihtimalle ben de o an seni düşünüyorumdur. Ne zaman istersen bir mesaj uzağındayım.'
      },
      {
        baslik: 'Uyuyamadığında aç',
        icerik: 'Tavana bakıp uykunun gelmesini bekleme, hemen bana yaz. Gözlerin kapanana kadar seninle saatlerce konuşurum, yeter ki yalnız kalma.'
      },
      {
        baslik: 'Kavga ettiysek aç',
        icerik: 'Ne kadar inatlaşmış olursak olalım, büyük ihtimalle çoktan pişman olmuşumdur. Benim için haklı olmak değil, seninle iyi olmak önemli.'
      }
    ]
  },

  // Slayt 13: Kazı Kazan Gizli Mesajı
  slayt13: {
    gizliMesajHtml: 'Yeni yıl dileğim belli:<br />Seninle geçecek her gün.'
  },

  // Slayt 14: Yılbaşı Final Mesajı
  slayt14: {
    rozet: 'HOŞ GELDİN 2027',
    baslik: 'Mutlu Yıllar,<br />Güzelimmm',
    mesaj: '2026\'nın bana getirdiği en güzel tesadüf sendin. Yeni yılda daha nice kahkahamız, bitmeyen sohbetlerimiz ve yan yana geçecek güzel anılarımız olsun.',
    imza: 'İyi ki varsın — Cem'
  }
};

/* =====================================================================
   ÖZEL ÇİZİM STICKER SVG'LERİ
   ===================================================================== */
const STICKERS = {
  envelope: `
    <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="10" width="108" height="76" rx="14" fill="#fffaf3" stroke="#ffffff" stroke-width="6"/>
      <rect x="9" y="13" width="102" height="70" rx="11" fill="#f9efe3" stroke="#7d5a4f" stroke-width="2.5"/>
      <path d="M12 17 L60 54 L108 17" stroke="#7d5a4f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M12 80 L45 48 M108 80 L75 48" stroke="#c8b2a2" stroke-width="2" stroke-linecap="round"/>
      <circle cx="48" cy="30" r="2.2" fill="#4f362e"/>
      <circle cx="72" cy="30" r="2.2" fill="#4f362e"/>
      <circle cx="42" cy="34" r="3.5" fill="#f3a8a8" opacity="0.65"/>
      <circle cx="78" cy="34" r="3.5" fill="#f3a8a8" opacity="0.65"/>
      <path d="M56 32 Q60 36 64 32" stroke="#4f362e" stroke-width="2" stroke-linecap="round" fill="none"/>
      <circle cx="60" cy="54" r="11" fill="#b8382c" stroke="#8f2319" stroke-width="1.8"/>
      <path d="M60 59.5 C57.5 57.5, 54 55.2, 54 52.5 A3.2 3.2 0 0 1 60 50.8 A3.2 3.2 0 0 1 66 52.5 C66 55.2, 62.5 57.5, 60 59.5 Z" fill="#e5695c"/>
    </svg>`,

  heartBubble: `
    <svg viewBox="0 0 110 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M55 12 C28 12, 10 29, 10 50 C10 62, 17 73, 28 80 L22 92 L41 85 C46 86, 50 87, 55 87 C82 87, 100 71, 100 50 C100 29, 82 12, 55 12 Z" fill="#ffffff" stroke="#ffffff" stroke-width="6" stroke-linejoin="round"/>
      <path d="M55 14 C29 14, 12 30, 12 50 C12 61, 18 71, 29 78 L24 89 L41 83 C46 84, 50 85, 55 85 C81 85, 98 70, 98 50 C98 30, 81 14, 55 14 Z" fill="#fff9fa" stroke="#f082ab" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M55 68 C53 66, 36 55, 36 44 C36 37, 42 33, 47.5 33 C51.5 33, 54 36, 55 38.5 C56 36, 58.5 33, 62.5 33 C68 33, 74 37, 74 44 C74 55, 57 66, 55 68 Z" fill="#f7a8c4" stroke="#e45e92" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M43 44 L51 54 M48 40 L59 56 M55 41 L66 53" stroke="#e45e92" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
    </svg>`,

  bears: `
    <svg viewBox="0 0 120 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="46" fill="#ffffff" opacity="0.96"/>
      <path d="M48 25 C46 23, 39 19, 39 14.5 A4.2 4.2 0 0 1 48 13 A4.2 4.2 0 0 1 57 14.5 C57 19, 50 23, 48 25 Z" fill="#f4658b"/>
      <path d="M68 20 C67 19, 63 16.5, 63 14 A2.6 2.6 0 0 1 68 13 A2.6 2.6 0 0 1 73 14 C73 16.5, 69 19, 68 20 Z" fill="#f89bb3"/>
      <circle cx="32" cy="40" r="9" fill="#ffffff" stroke="#5b3d2e" stroke-width="2.4"/>
      <circle cx="52" cy="40" r="9" fill="#ffffff" stroke="#5b3d2e" stroke-width="2.4"/>
      <ellipse cx="42" cy="56" rx="20" ry="18" fill="#ffffff" stroke="#5b3d2e" stroke-width="2.5"/>
      <ellipse cx="42" cy="80" rx="16" ry="14" fill="#ffffff" stroke="#5b3d2e" stroke-width="2.5"/>
      <circle cx="36" cy="54" r="2.1" fill="#3c261c"/>
      <circle cx="48" cy="54" r="2.1" fill="#3c261c"/>
      <circle cx="31" cy="58" r="3.2" fill="#f8a4b4" opacity="0.75"/>
      <path d="M40 58 Q42 61 44 58" stroke="#3c261c" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="67" cy="43" r="8.5" fill="#c78b56" stroke="#5b3d2e" stroke-width="2.4"/>
      <circle cx="88" cy="45" r="8.5" fill="#c78b56" stroke="#5b3d2e" stroke-width="2.4"/>
      <ellipse cx="77" cy="59" rx="19" ry="17" fill="#c78b56" stroke="#5b3d2e" stroke-width="2.5"/>
      <ellipse cx="76" cy="81" rx="15" ry="14" fill="#c78b56" stroke="#5b3d2e" stroke-width="2.5"/>
      <ellipse cx="77" cy="63" rx="7" ry="5" fill="#edd0b2"/>
      <circle cx="71" cy="56" r="2.1" fill="#3c261c"/>
      <circle cx="83" cy="57" r="2.1" fill="#3c261c"/>
      <circle cx="77" cy="61" r="2" fill="#3c261c"/>
      <path d="M52 72 Q65 68 72 75" stroke="#5b3d2e" stroke-width="6" stroke-linecap="round"/>
      <path d="M52 72 Q65 68 72 75" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

  rose: `
    <svg viewBox="0 0 90 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 56 C44 76, 40 94, 34 114" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
      <path d="M46 56 C44 76, 40 94, 34 114" stroke="#2d6e35" stroke-width="5" stroke-linecap="round"/>
      <path d="M43 80 C24 72, 16 80, 22 92 C28 96, 38 90, 43 84 Z" fill="#3c8a45" stroke="#ffffff" stroke-width="3"/>
      <path d="M42 86 C58 76, 70 84, 64 96 C57 100, 47 94, 42 88 Z" fill="#2f7437" stroke="#ffffff" stroke-width="3"/>
      <circle cx="48" cy="36" r="26" fill="#ffffff"/>
      <path d="M48 14 C61 14, 70 24, 68 38 C66 51, 56 58, 46 58 C34 58, 26 48, 27 35 C28 22, 37 14, 48 14 Z" fill="#b80f1d"/>
      <path d="M48 19 C57 19, 63 26, 61 35 C59 44, 51 49, 44 48 C36 47, 32 40, 34 32 C36 24, 42 19, 48 19 Z" fill="#d91b2b"/>
      <path d="M48 25 C53 25, 56 29, 55 34 C54 39, 48 41, 44 39 C40 37, 40 31, 44 28 C47 26, 51 28, 50 32" stroke="#7d0912" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    </svg>`,

  retroHeart: `
    <svg viewBox="0 0 116 116" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 28 L19 20 L22 28 L30 31 L22 34 L19 42 L16 34 L8 31 Z" fill="#f7c852" stroke="#301818" stroke-width="1.5"/>
      <path d="M52 76 L46 94 M72 76 L79 94" stroke="#2a1616" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="42" cy="98" rx="13" ry="8" fill="#f2a93b" stroke="#2a1616" stroke-width="2.8"/>
      <ellipse cx="83" cy="98" rx="13" ry="8" fill="#f2a93b" stroke="#2a1616" stroke-width="2.8"/>
      <path d="M31 101 H53 M72 101 H94" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 82 C60 80, 24 58, 24 36 C24 22, 35 12, 47 12 C54 12, 59 16, 62 21 C65 16, 70 12, 77 12 C89 12, 100 22, 100 36 C100 58, 64 80, 62 82 Z" fill="#ef476f" stroke="#ffffff" stroke-width="7" stroke-linejoin="round"/>
      <path d="M62 82 C60 80, 24 58, 24 36 C24 22, 35 12, 47 12 C54 12, 59 16, 62 21 C65 16, 70 12, 77 12 C89 12, 100 22, 100 36 C100 58, 64 80, 62 82 Z" fill="#ef476f" stroke="#2a1616" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="52" cy="39" rx="6.5" ry="9.5" fill="#ffffff" stroke="#2a1616" stroke-width="2.4"/>
      <ellipse cx="70" cy="39" rx="6.5" ry="9.5" fill="#ffffff" stroke="#2a1616" stroke-width="2.4"/>
      <circle cx="54" cy="40" r="3.4" fill="#2a1616"/>
      <circle cx="72" cy="40" r="3.4" fill="#2a1616"/>
      <circle cx="55.5" cy="38.5" r="1.2" fill="#ffffff"/>
      <circle cx="73.5" cy="38.5" r="1.2" fill="#ffffff"/>
      <path d="M56 54 Q62 60 69 54" stroke="#2a1616" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="52" cy="60" r="8" fill="#ffffff" stroke="#2a1616" stroke-width="2.4"/>
      <circle cx="88" cy="58" r="8" fill="#ffffff" stroke="#2a1616" stroke-width="2.4"/>
    </svg>`,

  glossyHeart: `
    <svg viewBox="0 0 110 104" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ghGrad" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#ff4d57"/>
          <stop offset="45%" stop-color="#d40e1a"/>
          <stop offset="100%" stop-color="#7c050c"/>
        </radialGradient>
      </defs>
      <path d="M55 94 C52 91, 10 64, 10 34 C10 18, 22 8, 36 8 C45 8, 51 13, 55 19 C59 13, 65 8, 74 8 C88 8, 100 18, 100 34 C100 64, 58 91, 55 94 Z" fill="url(#ghGrad)" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>
      <path d="M24 34 C24 23, 31 18, 40 19" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
      <circle cx="25" cy="45" r="2.8" fill="#ffffff" opacity="0.65"/>
    </svg>`,

  cupid: `
    <svg viewBox="0 0 106 112" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="52" cy="58" r="42" fill="#ffffff" opacity="0.96"/>
      <path d="M36 52 C16 40, 14 58, 28 66 C18 70, 26 80, 40 72 Z" fill="#fff6eb" stroke="#a66f53" stroke-width="2"/>
      <ellipse cx="47" cy="70" rx="13" ry="16" fill="#ffd9c4" stroke="#8f5b43" stroke-width="2"/>
      <path d="M35 76 Q47 84 59 76 L57 86 Q47 92 37 86 Z" fill="#ffffff" stroke="#c9b4a8" stroke-width="1.8"/>
      <circle cx="46" cy="40" r="15" fill="#ffd9c4" stroke="#8f5b43" stroke-width="2"/>
      <path d="M31 36 C30 22, 42 18, 52 21 C60 22, 64 30, 58 36 C51 31, 40 31, 31 36 Z" fill="#c97a40" stroke="#7d4620" stroke-width="2"/>
      <circle cx="42" cy="42" r="1.8" fill="#3a2319"/>
      <circle cx="51" cy="42" r="1.8" fill="#3a2319"/>
      <path d="M44 47 Q47 50 50 47" stroke="#8f5b43" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M68 38 C82 48, 82 68, 68 78" stroke="#8a4b25" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <line x1="68" y1="38" x2="68" y2="78" stroke="#d9b498" stroke-width="1.5"/>
      <line x1="56" y1="58" x2="90" y2="58" stroke="#7d4620" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M96 58 C94 56.5, 88 53, 88 58 C88 63, 94 59.5, 96 58 Z" fill="#d41422"/>
      <circle cx="91" cy="56" r="3" fill="#d41422"/>
      <circle cx="91" cy="60" r="3" fill="#d41422"/>
    </svg>`
};

/* =====================================================================
   UYGULAMA DURUMU & DOM REFERANSLARI
   ===================================================================== */
const TOTAL_STORY_SLIDES = 14;
const AUTO_ADVANCE_MS = 8500;

let currentIndex = 0;
let isTransitioning = false;
let isPaused = false;
let isMuted = false;
let isPhotoZoomed = false;
let autoTimer = null;
let scratchInitialized = false;
let scratchRevealed = false;
let fireworksController = null;
let audioCtx = null;

const appShell = document.getElementById('appShell');
const topBar = document.getElementById('topBar');
const bottomNav = document.getElementById('bottomNav');
const storyDotsEl = document.getElementById('storyDots');
const pageCounterEl = document.getElementById('pageCounter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const nextBtnLabel = document.getElementById('nextBtnLabel');
const nextArrowIcon = document.getElementById('nextArrowIcon');
const restartIcon = document.getElementById('restartIcon');
const pauseBtn = document.getElementById('pauseBtn');
const pauseIcon = document.getElementById('pauseIcon');
const playIcon = document.getElementById('playIcon');
const soundBtn = document.getElementById('soundBtn');
const soundOnIcon = document.getElementById('soundOnIcon');
const soundOffIcon = document.getElementById('soundOffIcon');
const bgMusic = document.getElementById('bgMusic');
const cloudWipe = document.getElementById('cloudWipe');
const fxLayer = document.getElementById('fxLayer');
const photoLightbox = document.getElementById('photoLightbox');
const slides = Array.from(document.querySelectorAll('.slide'));

/* =====================================================================
   BAŞLANGIÇ KURULUMU
   ===================================================================== */
function initApp() {
  populateContent();
  injectStickers();
  buildStoryDots();
  bindNavigation();
  bindInteractiveSlides();
  updateChrome();
}

function formatNumber(n) {
  return Number(n).toLocaleString('tr-TR');
}

function populateContent() {
  // Kapak
  document.getElementById('coverWhisper').textContent = SITE_CONFIG.kapak.ustYazi;
  document.getElementById('coverTitle').textContent = SITE_CONFIG.kapak.baslik;

  // Slayt 1
  document.getElementById('s1DateRange').textContent = SITE_CONFIG.slayt1.tarihAraligi;
  document.getElementById('s1TotalMessages').dataset.target = SITE_CONFIG.slayt1.toplamMesaj;
  document.getElementById('s1SubCopy').innerHTML =
    `Bu, günde ortalama <strong>${formatNumber(SITE_CONFIG.slayt1.gunlukOrtalama)}</strong> mesaj ve toplamda <strong>${formatNumber(SITE_CONFIG.slayt1.toplamKelime)}</strong> kelime demek.`;

  // Slayt 2
  document.getElementById('s2Title').innerHTML = SITE_CONFIG.slayt2.baslik;
  document.getElementById('s2LeftName').textContent = SITE_CONFIG.slayt2.solIsim;
  document.getElementById('s2RightName').textContent = SITE_CONFIG.slayt2.sagIsim;
  document.getElementById('s2LeftCount').textContent = formatNumber(SITE_CONFIG.slayt2.solSayi);
  document.getElementById('s2RightCount').textContent = formatNumber(SITE_CONFIG.slayt2.sagSayi);
  document.getElementById('s2FooterCopy').textContent = SITE_CONFIG.slayt2.altMetin;

  // Slayt 3 (24 Saatlik Grafik)
  document.getElementById('s3PeakHour').textContent = SITE_CONFIG.slayt3.zirveSaat;
  const hourlyBars = document.getElementById('hourlyBars');
  const maxHourVal = Math.max(...SITE_CONFIG.slayt3.saatlikDagilim, 1);
  hourlyBars.innerHTML = '';
  SITE_CONFIG.slayt3.saatlikDagilim.forEach((val, idx) => {
    const bar = document.createElement('div');
    bar.className = 'hour-bar' + (idx === SITE_CONFIG.slayt3.zirveIndex ? ' peak' : '');
    const pct = val === 0 ? 5 : Math.max(8, Math.round((val / maxHourVal) * 100));
    bar.dataset.height = `${pct}%`;
    bar.title = `${String(idx).padStart(2, '0')}:00 — ${formatNumber(val)} mesaj`;
    hourlyBars.appendChild(bar);
  });
  document.getElementById('s3NightCopy').innerHTML =
    `Gece yarısından sonra <strong>${formatNumber(SITE_CONFIG.slayt3.geceMesajSayisi)}</strong> mesaj yazdınız. En çok <strong>${SITE_CONFIG.slayt3.enYogunGun}</strong> günleri konuşuyorsunuz.`;

  // Slayt 4
  document.getElementById('s4LoveCount').dataset.target = SITE_CONFIG.slayt4.sayi;
  document.getElementById('s4SubNote').textContent = SITE_CONFIG.slayt4.altNot;

  // Slayt 5 (Kelimeler)
  const wordList = document.getElementById('wordRankList');
  wordList.innerHTML = '';
  SITE_CONFIG.slayt5.kelimeler.forEach((item, idx) => {
    const li = document.createElement('li');
    li.className = 'word-rank-item';
    li.style.setProperty('--row-delay', `${0.16 + idx * 0.1}s`);
    li.innerHTML = `
      <span class="word-rank-num">${idx + 1}</span>
      <span class="word-rank-text">${item.kelime}</span>
      <span class="word-rank-count">${formatNumber(item.sayi)}</span>
    `;
    wordList.appendChild(li);
  });

  // Slayt 6 (Emojiler)
  document.getElementById('s6TopEmoji').textContent = SITE_CONFIG.slayt6.birinci.emoji;
  document.getElementById('s6TopEmojiCount').textContent = formatNumber(SITE_CONFIG.slayt6.birinci.sayi);
  const emojiGrid = document.getElementById('s6EmojiGrid');
  emojiGrid.innerHTML = '';
  SITE_CONFIG.slayt6.digerleri.forEach((item, idx) => {
    const pill = document.createElement('div');
    pill.className = 'emoji-pill';
    pill.style.setProperty('--pill-delay', `${0.26 + idx * 0.08}s`);
    pill.innerHTML = `
      <span class="emoji-pill-glyph">${item.emoji}</span>
      <span class="emoji-pill-count">${formatNumber(item.sayi)}</span>
    `;
    emojiGrid.appendChild(pill);
  });
  document.getElementById('s6Joke').textContent = SITE_CONFIG.slayt6.espriNotu;

  // Slayt 7
  document.getElementById('s7StreakCount').dataset.target = SITE_CONFIG.slayt7.seriGun;
  document.getElementById('s7SubCopy').textContent =
    `Tüm sohbet boyunca: ${SITE_CONFIG.slayt7.gunaydin} günaydın ve ${SITE_CONFIG.slayt7.iyiGeceler} iyi geceler.`;

  // Slayt 8
  document.getElementById('s8Date').innerHTML = `${SITE_CONFIG.slayt8.tarihSatir1}<br />${SITE_CONFIG.slayt8.tarihSatir2}`;
  document.getElementById('s8MessageCount').innerHTML =
    `Tek günde <strong>${formatNumber(SITE_CONFIG.slayt8.mesajSayisi)}</strong> mesaj.`;
  document.getElementById('s8MediaCopy').textContent =
    `Bir de: ${formatNumber(SITE_CONFIG.slayt8.medyaSayisi)} fotoğraf, video ve çıkartma gönderildi.`;

  // Slayt 9 (Mektup)
  document.getElementById('s9EnvelopeCaption').textContent = SITE_CONFIG.slayt9.zarfYazisi;
  document.getElementById('mainLetterContent').innerHTML =
    SITE_CONFIG.slayt9.mektupParagraflari.map((p) => `<p>${p}</p>`).join('');

  // Slayt 10
  document.getElementById('s10Date').textContent = SITE_CONFIG.slayt10.tarih;
  document.getElementById('s10Sender').textContent = SITE_CONFIG.slayt10.gonderen;
  document.getElementById('s10Text').textContent = SITE_CONFIG.slayt10.mesaj;
  document.getElementById('s10Afterword').textContent = SITE_CONFIG.slayt10.altYazi;

  // Slayt 11 (Fotoğraf + Büyütülmüş Görünüm)
  const photoImg = document.getElementById('s11Photo');
  const photoZoomImg = document.getElementById('s11PhotoZoom');
  const photoFallback = document.getElementById('photoFallback');
  photoImg.src = SITE_CONFIG.slayt11.dosyaYolu;
  photoZoomImg.src = SITE_CONFIG.slayt11.dosyaYolu;
  photoImg.addEventListener('error', () => {
    photoImg.classList.add('hidden');
    photoFallback.classList.remove('hidden');
  });
  document.getElementById('s11Caption').textContent = SITE_CONFIG.slayt11.altYazi;
  document.getElementById('s11ZoomCaption').textContent = SITE_CONFIG.slayt11.altYazi;

  // Slayt 12 (3 Mini Zarf — canlı görünüm & zarf katlama çizgileri)
  const miniGrid = document.getElementById('miniEnvelopesGrid');
  miniGrid.innerHTML = '';
  SITE_CONFIG.slayt12.zarflar.forEach((zarf, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mini-env-card';
    btn.innerHTML = `
      <svg class="mini-env-lines" viewBox="0 0 160 114" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="0" x2="80" y2="48" stroke="#e4d4be" stroke-width="1.8" />
        <line x1="160" y1="0" x2="80" y2="48" stroke="#e4d4be" stroke-width="1.8" />
      </svg>
      <span class="mini-seal">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 20s-7-4.3-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.7 12 20 12 20z"></path>
        </svg>
      </span>
      <span class="handwritten mini-env-label">${zarf.baslik}</span>
    `;
    btn.addEventListener('click', (e) => openMiniNote(idx, e));
    miniGrid.appendChild(btn);
  });

  // Slayt 13 (Kazı Kazan)
  document.getElementById('scratchSecret').innerHTML = SITE_CONFIG.slayt13.gizliMesajHtml;

  // Slayt 14 (Yılbaşı Finali)
  document.getElementById('s14Badge').textContent = SITE_CONFIG.slayt14.rozet;
  document.getElementById('s14Title').innerHTML = SITE_CONFIG.slayt14.baslik;
  document.getElementById('s14Message').textContent = SITE_CONFIG.slayt14.mesaj;
  document.getElementById('s14Sign').textContent = SITE_CONFIG.slayt14.imza;
}

function injectStickers() {
  document.querySelectorAll('[data-sticker]').forEach((el) => {
    const key = el.dataset.sticker;
    if (STICKERS[key]) el.innerHTML = STICKERS[key];
  });
}

function buildStoryDots() {
  storyDotsEl.innerHTML = '';
  for (let i = 1; i <= TOTAL_STORY_SLIDES; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'story-dot';
    dot.setAttribute('aria-label', `${i}. sayfaya git`);
    dot.addEventListener('click', () => {
      if (i !== currentIndex) goToSlide(i);
    });
    storyDotsEl.appendChild(dot);
  }
}

/* =====================================================================
   GEÇİŞLER & NAVİGASYON
   ===================================================================== */
function goToSlide(targetIndex, useWipe = true) {
  if (isTransitioning || targetIndex === currentIndex) return;
  if (targetIndex < 0 || targetIndex > TOTAL_STORY_SLIDES) return;

  isTransitioning = true;
  clearAutoTimer();

  const applySwitch = () => {
    if (isPhotoZoomed) closePhotoLightbox(false);

    const prevSlide = slides[currentIndex];
    if (prevSlide) prevSlide.classList.remove('active');

    if (currentIndex === 14 && fireworksController) {
      fireworksController.stop();
    }

    currentIndex = targetIndex;
    const nextSlide = slides[currentIndex];
    nextSlide.classList.add('active');

    const theme = nextSlide.dataset.theme || 'theme-cream';
    appShell.className = `app-shell ${theme}`;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = getComputedStyle(appShell).getPropertyValue('--bg').trim() || '#fbf8f3';
    }

    updateChrome();
    triggerSlideAnimations(currentIndex);
    scheduleAutoAdvance();
  };

  if (useWipe) {
    playSoftChime(520, 0.05);
    cloudWipe.classList.remove('animating');
    void cloudWipe.offsetWidth;
    cloudWipe.classList.add('animating');

    setTimeout(() => {
      applySwitch();
    }, 260);

    setTimeout(() => {
      cloudWipe.classList.remove('animating');
      isTransitioning = false;
    }, 690);
  } else {
    applySwitch();
    isTransitioning = false;
  }
}

function updateChrome() {
  const isCover = currentIndex === 0;
  const isFinale = currentIndex === TOTAL_STORY_SLIDES;

  topBar.classList.toggle('hidden', isCover);
  bottomNav.classList.toggle('hidden', isCover);

  if (isCover) return;

  const dots = storyDotsEl.querySelectorAll('.story-dot');
  dots.forEach((dot, idx) => {
    const slideNum = idx + 1;
    dot.classList.toggle('passed', slideNum < currentIndex);
    dot.classList.toggle('current', slideNum === currentIndex);
  });

  prevBtn.classList.toggle('invisible', currentIndex <= 1);
  pageCounterEl.textContent = `${currentIndex} / ${TOTAL_STORY_SLIDES}`;

  if (isFinale) {
    nextBtnLabel.textContent = 'Başa Dön';
    nextArrowIcon.classList.add('hidden');
    restartIcon.classList.remove('hidden');
  } else {
    nextBtnLabel.textContent = 'İleri';
    nextArrowIcon.classList.remove('hidden');
    restartIcon.classList.add('hidden');
  }
}

function triggerSlideAnimations(index) {
  const activeSlide = slides[index];
  activeSlide.querySelectorAll('.count-up').forEach((el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    animateCountUp(el, target, target > 500 ? 1150 : 750);
  });

  if (index === 2) {
    const leftBar = document.getElementById('s2LeftBar');
    const rightBar = document.getElementById('s2RightBar');
    leftBar.style.width = '0%';
    rightBar.style.width = '0%';
    requestAnimationFrame(() => {
      setTimeout(() => {
        leftBar.style.width = `${SITE_CONFIG.slayt2.solYuzde}%`;
        rightBar.style.width = `${SITE_CONFIG.slayt2.sagYuzde}%`;
      }, 180);
    });
  }

  if (index === 3) {
    const bars = document.querySelectorAll('#hourlyBars .hour-bar');
    bars.forEach((b) => { b.style.height = '4px'; });
    setTimeout(() => {
      bars.forEach((b, i) => {
        setTimeout(() => {
          b.style.height = b.dataset.height;
        }, i * 24);
      });
    }, 180);
  }

  if (index === 13 && !scratchInitialized) {
    setTimeout(initScratchCard, 120);
  }

  if (index === 14) {
    if (!fireworksController) {
      fireworksController = createHeartFireworks(document.getElementById('fireworksCanvas'));
    }
    fireworksController.start();
  }
}

function animateCountUp(el, target, duration) {
  const start = performance.now();
  el.textContent = '0';

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(eased * target);
    el.textContent = formatNumber(value);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* =====================================================================
   OTOMATİK İLERLEME & SES KONTROLLERİ
   ===================================================================== */
function clearAutoTimer() {
  if (autoTimer) {
    clearTimeout(autoTimer);
    autoTimer = null;
  }
}

function scheduleAutoAdvance() {
  clearAutoTimer();
  if (isPaused || isPhotoZoomed || currentIndex === 0 || currentIndex >= TOTAL_STORY_SLIDES) return;
  const activeSlide = slides[currentIndex];
  if (activeSlide && activeSlide.dataset.interactive === 'true') return;

  autoTimer = setTimeout(() => {
    if (!isPaused && !isPhotoZoomed && currentIndex < TOTAL_STORY_SLIDES) {
      goToSlide(currentIndex + 1);
    }
  }, AUTO_ADVANCE_MS);
}

function tryStartMusic() {
  if (isMuted || !bgMusic) return;
  bgMusic.volume = 0.45;
  bgMusic.play().catch(() => {});
}

function playSoftChime(freq = 580, vol = 0.05) {
  if (isMuted) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, audioCtx.currentTime + 0.14);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(vol, audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.22);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.24);
  } catch (_) {}
}

/* =====================================================================
   PARÇACIK / KALP PATLAMA EFEKTİ
   ===================================================================== */
function spawnHeartBurst(x, y, count = 14) {
  const rect = appShell.getBoundingClientRect();
  const relX = x - rect.left;
  const relY = y - rect.top;
  const symbols = ['❤️', '✨', '🩷', '💫', '♥'];

  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'fx-particle';
    span.textContent = symbols[i % symbols.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 55 + Math.random() * 85;
    span.style.left = `${relX}px`;
    span.style.top = `${relY}px`;
    span.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    span.style.setProperty('--ty', `${Math.sin(angle) * dist - 20}px`);
    span.style.setProperty('--tr', `${(Math.random() - 0.5) * 90}deg`);

    fxLayer.appendChild(span);
    setTimeout(() => span.remove(), 1000);
  }
}

/* =====================================================================
   BUTONLAR, KAYDIRMA (SWIPE) VE KLAVYE KONTROLLERİ
   ===================================================================== */
function bindNavigation() {
  const giftBoxBtn = document.getElementById('giftBoxBtn');
  giftBoxBtn.addEventListener('click', (e) => {
    if (giftBoxBtn.classList.contains('opening')) return;
    giftBoxBtn.classList.add('opening');
    tryStartMusic();
    playSoftChime(660, 0.08);
    spawnHeartBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 18);

    setTimeout(() => {
      goToSlide(1, true);
      setTimeout(() => giftBoxBtn.classList.remove('opening'), 750);
    }, 360);
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex === TOTAL_STORY_SLIDES) {
      resetInteractiveStates();
      goToSlide(0, true);
    } else {
      goToSlide(currentIndex + 1, true);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 1) goToSlide(currentIndex - 1, true);
  });

  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseIcon.classList.toggle('hidden', isPaused);
    playIcon.classList.toggle('hidden', !isPaused);
    if (isPaused) clearAutoTimer();
    else scheduleAutoAdvance();
  });

  soundBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    soundOnIcon.classList.toggle('hidden', isMuted);
    soundOffIcon.classList.toggle('hidden', !isMuted);
    if (isMuted) {
      bgMusic.pause();
    } else {
      tryStartMusic();
      playSoftChime(640, 0.06);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isPhotoZoomed) {
      closePhotoLightbox(true);
      return;
    }
    if (currentIndex === 0) return;
    if (e.key === 'ArrowRight' && currentIndex < TOTAL_STORY_SLIDES) {
      goToSlide(currentIndex + 1, true);
    } else if (e.key === 'ArrowLeft' && currentIndex > 1) {
      goToSlide(currentIndex - 1, true);
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  let ignoreSwipe = false;

  appShell.addEventListener('touchstart', (e) => {
    if (e.target.closest('#scratchCard') || e.target.closest('.letter-scroll')) {
      ignoreSwipe = true;
      return;
    }
    ignoreSwipe = false;
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  appShell.addEventListener('touchend', (e) => {
    if (ignoreSwipe || currentIndex === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && currentIndex < TOTAL_STORY_SLIDES) goToSlide(currentIndex + 1, true);
      if (dx > 0 && currentIndex > 1) goToSlide(currentIndex - 1, true);
    }
  }, { passive: true });
}

/* =====================================================================
   ETKİLEŞİMLİ SAYFALAR (MEKTUP, POLAROID BÜYÜTME, 3 ZARF, KAZI KAZAN)
   ===================================================================== */
function bindInteractiveSlides() {
  // Slayt 9: Zarfı aç / kapat
  const mainEnvBtn = document.getElementById('mainEnvelopeBtn');
  const mainLetterPaper = document.getElementById('mainLetterPaper');
  const closeMainLetterBtn = document.getElementById('closeMainLetterBtn');

  mainEnvBtn.addEventListener('click', (e) => {
    playSoftChime(700, 0.07);
    spawnHeartBurst(e.clientX, e.clientY, 16);
    mainEnvBtn.classList.add('hidden');
    mainLetterPaper.classList.remove('hidden');
  });

  closeMainLetterBtn.addEventListener('click', () => {
    playSoftChime(460, 0.05);
    mainLetterPaper.classList.add('hidden');
    mainEnvBtn.classList.remove('hidden');
  });

  // Slayt 11: Fotoğrafı büyüt / kapat
  const polaroidCardBtn = document.getElementById('polaroidCardBtn');
  const closePhotoLightboxBtn = document.getElementById('closePhotoLightboxBtn');

  polaroidCardBtn.addEventListener('click', () => {
    if (!document.getElementById('photoFallback').classList.contains('hidden')) return;
    openPhotoLightbox();
  });

  polaroidCardBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      polaroidCardBtn.click();
    }
  });

  closePhotoLightboxBtn.addEventListener('click', () => closePhotoLightbox(true));

  photoLightbox.addEventListener('click', (e) => {
    if (e.target === photoLightbox) closePhotoLightbox(true);
  });

  // Slayt 12: Geri katla
  document.getElementById('foldBackBtn').addEventListener('click', () => {
    playSoftChime(460, 0.05);
    document.getElementById('miniNotePaper').classList.add('hidden');
    document.getElementById('miniEnvelopesGrid').classList.remove('hidden');
  });

  // Slayt 13: "Kazıyamıyor musun? Göster"
  document.getElementById('revealScratchBtn').addEventListener('click', (e) => {
    revealScratchCard(e.clientX, e.clientY);
  });
}

function openPhotoLightbox() {
  isPhotoZoomed = true;
  clearAutoTimer();
  playSoftChime(620, 0.05);
  photoLightbox.classList.remove('hidden');
}

function closePhotoLightbox(resumeTimer = true) {
  isPhotoZoomed = false;
  photoLightbox.classList.add('hidden');
  if (resumeTimer) {
    playSoftChime(460, 0.04);
    scheduleAutoAdvance();
  }
}

function openMiniNote(index, event) {
  const zarf = SITE_CONFIG.slayt12.zarflar[index];
  if (!zarf) return;

  playSoftChime(680, 0.06);
  if (event) spawnHeartBurst(event.clientX, event.clientY, 10);

  document.getElementById('miniNoteTitle').textContent = zarf.baslik;
  document.getElementById('miniNoteBody').textContent = zarf.icerik;
  document.getElementById('miniEnvelopesGrid').classList.add('hidden');
  document.getElementById('miniNotePaper').classList.remove('hidden');
}

function resetInteractiveStates() {
  document.getElementById('mainEnvelopeBtn').classList.remove('hidden');
  document.getElementById('mainLetterPaper').classList.add('hidden');

  closePhotoLightbox(false);

  document.getElementById('miniNotePaper').classList.add('hidden');
  document.getElementById('miniEnvelopesGrid').classList.remove('hidden');

  scratchInitialized = false;
  scratchRevealed = false;
  const canvas = document.getElementById('scratchCanvas');
  canvas.classList.remove('revealed');
  document.getElementById('revealScratchBtn').classList.remove('hidden');
}

/* =====================================================================
   SLAYT 13: GERÇEKÇİ KAZI KAZAN KARTI (CANVAS)
   ===================================================================== */
function initScratchCard() {
  const card = document.getElementById('scratchCard');
  const canvas = document.getElementById('scratchCanvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const rect = card.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx.scale(dpr, dpr);

  const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
  grad.addColorStop(0, '#c8ac68');
  grad.addColorStop(0.32, '#e8d49c');
  grad.addColorStop(0.65, '#c7a963');
  grad.addColorStop(1, '#dfc686');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, rect.width, rect.height);

  ctx.fillStyle = 'rgba(122, 92, 34, 0.28)';
  const step = 14;
  for (let y = 10; y < rect.height; y += step) {
    for (let x = 10; x < rect.width; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = 'rgba(90, 66, 22, 0.85)';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('kazı beni', rect.width / 2, rect.height / 2);

  let isDrawing = false;
  let strokeCount = 0;

  const getPos = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const scratchAt = (x, y) => {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    strokeCount++;

    if (strokeCount % 12 === 0 && !scratchRevealed) {
      checkScratchProgress(canvas, ctx);
    }
  };

  canvas.onpointerdown = (e) => {
    if (scratchRevealed) return;
    isDrawing = true;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPos(e);
    scratchAt(x, y);
  };

  canvas.onpointermove = (e) => {
    if (!isDrawing || scratchRevealed) return;
    const { x, y } = getPos(e);
    scratchAt(x, y);
  };

  canvas.onpointerup = () => { isDrawing = false; };
  canvas.onpointercancel = () => { isDrawing = false; };

  scratchInitialized = true;
}

function checkScratchProgress(canvas, ctx) {
  const { width, height } = canvas;
  const imgData = ctx.getImageData(0, 0, width, height).data;
  let transparent = 0;
  const stride = 64;
  const totalSampled = Math.floor(imgData.length / (4 * stride));

  for (let i = 3; i < imgData.length; i += 4 * stride) {
    if (imgData[i] < 128) transparent++;
  }

  if (transparent / totalSampled > 0.46) {
    const r = canvas.getBoundingClientRect();
    revealScratchCard(r.left + r.width / 2, r.top + r.height / 2);
  }
}

function revealScratchCard(cx, cy) {
  if (scratchRevealed) return;
  scratchRevealed = true;
  document.getElementById('scratchCanvas').classList.add('revealed');
  document.getElementById('revealScratchBtn').classList.add('hidden');
  playSoftChime(780, 0.08);
  spawnHeartBurst(cx || window.innerWidth / 2, cy || window.innerHeight / 2, 18);
}

/* =====================================================================
   SLAYT 14: KALP ŞEKLİNDE HAVAİ FİŞEKLER (YILBAŞI FİNALİ)
   ===================================================================== */
function createHeartFireworks(canvas) {
  const ctx = canvas.getContext('2d');
  let rafId = null;
  let launchInterval = null;
  let width = 0;
  let height = 0;
  const rockets = [];
  const particles = [];

  const palettes = [
    ['#ff4d6d', '#ff8fa3', '#fff0f3'],
    ['#f6d365', '#fda085', '#fff8d6'],
    ['#e63946', '#ff758f', '#ffd6e0'],
    ['#f4a261', '#ffcad4', '#ffffff']
  ];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchRocket(targetX, targetY) {
    const startX = width * (0.22 + Math.random() * 0.56);
    const tx = targetX ?? width * (0.18 + Math.random() * 0.64);
    const ty = targetY ?? height * (0.18 + Math.random() * 0.36);

    rockets.push({
      x: startX,
      y: height + 10,
      vx: (tx - startX) / 28,
      vy: (ty - (height + 10)) / 28,
      targetY: ty,
      palette: palettes[Math.floor(Math.random() * palettes.length)]
    });
  }

  function explodeHeart(x, y, palette) {
    playSoftChime(420 + Math.random() * 240, 0.03);
    const count = 48;
    const scale = 0.14 + Math.random() * 0.07;

    for (let i = 0; i < count; i++) {
      const t = (Math.PI * 2 * i) / count;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const jitter = 0.92 + Math.random() * 0.16;

      particles.push({
        x,
        y,
        vx: hx * scale * jitter,
        vy: hy * scale * jitter,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.008,
        size: 2.1 + Math.random() * 1.6,
        color: palette[i % palette.length]
      });
    }

    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 0.5 + Math.random() * 1.5;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        alpha: 1,
        decay: 0.02,
        size: 1.8,
        color: '#fff4cc'
      });
    }
  }

  function loop() {
    ctx.fillStyle = 'rgba(20, 6, 10, 0.22)';
    ctx.fillRect(0, 0, width, height);

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx;
      r.y += r.vy;

      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe6a7';
      ctx.fill();

      if (r.y <= r.targetY) {
        explodeHeart(r.x, r.y, r.palette);
        rockets.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.028;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    explodeHeart(
      e.clientX - r.left,
      e.clientY - r.top,
      palettes[Math.floor(Math.random() * palettes.length)]
    );
  });

  return {
    start() {
      resize();
      ctx.clearRect(0, 0, width, height);
      launchRocket(width * 0.34, height * 0.25);
      setTimeout(() => launchRocket(width * 0.68, height * 0.22), 450);

      clearInterval(launchInterval);
      launchInterval = setInterval(() => {
        launchRocket();
      }, 1550);

      cancelAnimationFrame(rafId);
      loop();
    },
    stop() {
      clearInterval(launchInterval);
      cancelAnimationFrame(rafId);
      rockets.length = 0;
      particles.length = 0;
    }
  };
}

document.addEventListener('DOMContentLoaded', initApp);
