const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ui = {
  toast: document.getElementById("toast"),
  eventDialog: document.getElementById("eventDialog"),
  visitedCount: document.getElementById("visitedCount"),
  interactButton: document.getElementById("interactButton"),
  cardDate: document.getElementById("cardDate"),
  cardTitle: document.getElementById("cardTitle"),
  cardText: document.getElementById("cardText"),
  cardInfographic: document.getElementById("cardInfographic"),
  cardInfographicImg: document.getElementById("cardInfographicImg"),
  choiceList: document.getElementById("choiceList"),
  timelineList: document.getElementById("timelineList"),
  moraleValue: document.getElementById("moraleValue"),
  resourceValue: document.getElementById("resourceValue"),
  tensionValue: document.getElementById("tensionValue"),
  moraleBar: document.getElementById("moraleBar"),
  resourceBar: document.getElementById("resourceBar"),
  tensionBar: document.getElementById("tensionBar"),
  resultDialog: document.getElementById("resultDialog"),
  resultTitle: document.getElementById("resultTitle"),
  resultText: document.getElementById("resultText"),
  resultStats: document.getElementById("resultStats"),
  restartButton: document.getElementById("restartButton"),
  audioToggle: document.getElementById("audioToggle"),
  ambientAudio: document.getElementById("ambientAudio"),
};

// =============== SES SİSTEMİ ===============
const audio = {
  enabled: false,
  ambient: ui.ambientAudio,
  sfx: {
    paper: new Audio("public/assets/audio/sfx/paper_flip.wav"),
    telegraph: new Audio("public/assets/audio/sfx/telegraph_beep.wav"),
    key: new Audio("public/assets/audio/sfx/key_tap.wav"),
    stamp: new Audio("public/assets/audio/sfx/stamp_seal.wav"),
    horn: new Audio("public/assets/audio/sfx/finale_horn.wav"),
  },
};
audio.ambient.volume = 0.32;
audio.sfx.paper.volume = 0.55;
audio.sfx.telegraph.volume = 0.38;
audio.sfx.key.volume = 0.4;
audio.sfx.stamp.volume = 0.65;
audio.sfx.horn.volume = 0.55;

function playSfx(name) {
  if (!audio.enabled) return;
  const original = audio.sfx[name];
  if (!original) return;
  try {
    const node = original.cloneNode();
    node.volume = original.volume;
    node.play().catch(() => {});
  } catch (_) {
    /* no-op */
  }
}

function setAudio(on) {
  audio.enabled = on;
  ui.audioToggle.dataset.on = String(on);
  ui.audioToggle.setAttribute("aria-pressed", String(on));
  ui.audioToggle.querySelector(".audio-state").textContent = on ? "Ses · Açık" : "Ses · Kapalı";
  if (on) {
    audio.ambient.play().catch(() => {});
  } else {
    audio.ambient.pause();
  }
}

const sprite = new Image();
sprite.src = "assets/field-historian.png";

const mapImage = new Image();
mapImage.src = "assets/map/wwi-map.png";

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const CELL = 96;
const PLAYER_DRAW = 78;
const NEAR_DISTANCE = 54;

const dirRows = {
  down: 0,
  left: 1,
  right: 2,
  up: 3,
};

const stations = [
  {
    id: "temmuz-krizi",
    x: 105,
    y: 135,
    date: "28 Haziran – 28 Temmuz 1914",
    shortDate: "1914",
    title: "Temmuz Krizi",
    infographic: "assets/infographics/temmuz-krizi.png",
    voice: "public/assets/audio/voice/temmuz-krizi.mp3",
    timeline: "1914 · Saraybosna suikastı Avrupa savaşına dönüştü.",
    effects: { morale: 3, resources: 0, tension: -8, knowledge: 2 },
    note:
      "Tarih: 28 Haziran 1914. Yer: Saraybosna. Avusturya-Macaristan veliahdı Franz Ferdinand, Sırp milliyetçisi Gavrilo Princip tarafından öldürüldü.\n\nAma asıl mesele şu: bu suikast tek başına bir dünya savaşını açıklamaz. Avusturya'nın Sırbistan'a verdiği sert ültimatom kabul edilmedi. Üçlü İttifak ve Üçlü Entente blokları zincirleme harekete geçti. Arkasında milliyetçilik, sömürge rekabeti, silahlanma yarışı ve hızlı seferberlik planları yatıyordu.\n\nBir suikastı tek suçlu olarak yazmak kolaydır; ama eksik kalır. Yerel bir kriz, birbirini büyüten kararlarla bir Avrupa savaşına dönüştü.",
  },
  {
    id: "ittifaklar-osmanli",
    x: 355,
    y: 170,
    date: "Ağustos – Kasım 1914",
    shortDate: "1914",
    title: "İttifaklar ve Osmanlı'nın Katılışı",
    infographic: "assets/infographics/ittifaklar-osmanli.png",
    voice: "public/assets/audio/voice/ittifaklar-osmanli.mp3",
    timeline: "1914 · Osmanlı Merkez Devletler safında savaşa girdi.",
    effects: { morale: 2, resources: 1, tension: -6, knowledge: 2 },
    note:
      "Avrupa iki bloğa bölündü: Üçlü İttifak — Almanya, Avusturya-Macaristan, İtalya. Üçlü Entente — İngiltere, Fransa, Rusya.\n\nOsmanlı kararsız bir denklemdeydi. Ekonomik bağımlılık, kaybedilen toprakları geri alma umudu ve Almanya'nın askerî desteği Merkez Devletler safını çekici kılıyordu. İngilizlerden kaçan Goeben ve Breslau adlı iki Alman gemisi İstanbul'a sığındı. Yavuz ve Midilli adlarını alan bu gemiler, Karadeniz'de Rus limanlarını topa tutunca Osmanlı resmen savaşa girmiş oldu — Kasım 1914.\n\nBoğazlar kapatıldı. Rusya'nın deniz yolu ikmali kesildi. Bu karar tek bir paşanın değil, koca bir yapısal basıncın sonucudur.",
  },
  {
    id: "bati-cephesi",
    x: 60,
    y: 60,
    date: "1914 – 1918",
    shortDate: "1914-18",
    title: "Batı Cephesi",
    infographic: "assets/infographics/bati-cephesi.png",
    voice: "public/assets/audio/voice/bati-cephesi.mp3",
    timeline: "1914-18 · Batı Cephesi uzun bir siper ve yıpratma savaşı oldu.",
    effects: { morale: 4, resources: -2, tension: -4, knowledge: 2 },
    note:
      "1914. Almanya'nın hızlı zafer hayali, Schlieffen Planı, Marne'de durduruldu.\n\nCephe kısa sürede Belçika kıyısından İsviçre sınırına uzanan binlerce kilometrelik bir siper hattına kilitlendi. Makineli tüfek, ağır topçu, dikenli tel, zehirli gaz, tank — yeni teknolojiler savaşı yıpratmaya çevirdi. Verdun ve Somme'da milyonlarca asker kaybedildi.\n\nGündelik hayat çamurla, hastalıkla, sürekli bombardımanla şekillendi. Cephe yalnızca harita çizgisi değildi; insanların yaşadığı ağır bir ortamdı. Asker artık sadece kahraman değil, hayatta kalmaya çalışan bir insandı.",
  },
  {
    id: "canakkale",
    x: 305,
    y: 200,
    date: "Mart 1915 – Ocak 1916",
    shortDate: "1915",
    title: "Çanakkale Cephesi",
    infographic: "assets/infographics/canakkale.png",
    voice: "public/assets/audio/voice/canakkale.mp3",
    timeline: "1915 · Çanakkale'de boğazlar ve ikmal direnişi belirledi.",
    effects: { morale: 5, resources: -2, tension: -5, knowledge: 2 },
    note:
      "Mart 1915. İtilaf Devletleri Çanakkale Boğazı'nı zorlayıp İstanbul'u almayı, Rusya'ya deniz yolunu açmayı hedefliyordu.\n\n18 Mart günü donanma harekâtı ağır kayıplarla püskürtüldü. Üç zırhlı battı, üçü ağır yara aldı. Seyit Onbaşı'nın 276 kilogramlık top mermisini sırtlamasıyla simgeleşen direniş, donanmayı geri çekilmeye zorladı. Kara çıkarmalarında Mustafa Kemal'in komuta ettiği 19. Tümen, Conkbayırı ve Anafartalar'da kritik rol oynadı.\n\nSefer 1916 başında İtilaf'ın çekilmesiyle bitti. Cesaret kabul edilir; ama coğrafya, ikmal ve insan bedeli de aynı sahnenin parçasıdır.",
  },
  {
    id: "kafkas",
    x: 640,
    y: 175,
    date: "1914 – Mart 1918",
    shortDate: "1914-18",
    title: "Kafkas Cephesi",
    infographic: "assets/infographics/kafkas.png",
    voice: "public/assets/audio/voice/kafkas.mp3",
    timeline: "1914-18 · Kafkasya'da Sarıkamış faciası ve Brest-Litovsk geri alımı.",
    effects: { morale: 3, resources: 1, tension: -4, knowledge: 2 },
    note:
      "Aralık 1914. Enver Paşa, kışın ağır şartlarında yeterli lojistik desteği olmadan Sarıkamış'a taarruz emri verdi. On binlerce asker donarak öldü.\n\n1916'da Ruslar Erzurum, Trabzon, Erzincan ve Bitlis'e ilerledi. Sonra beklenmedik bir dönüş geldi. 1917 Ekim Devrimi'nin ardından Sovyet Rusya savaştan çekildi. Mart 1918'de Brest-Litovsk Antlaşması ile Kars, Ardahan ve Batum — yani Elviye-i Selâse — Osmanlı'ya geri verildi.\n\nAynı cephede hem stratejik bir hata hem nadir bir kazanım yan yana okunur. Tarih, basit zafer-yenilgi anlatısına sığmaz.",
  },
  {
    id: "suveys-filistin",
    x: 400,
    y: 470,
    date: "1914 – 1918",
    shortDate: "1915-18",
    title: "Süveyş – Sina – Filistin",
    infographic: "assets/infographics/suveys-filistin.png",
    voice: "public/assets/audio/voice/suveys-filistin.mp3",
    timeline: "1915-18 · Süveyş'te taarruz, Filistin'de büyük geri çekilme.",
    effects: { morale: 2, resources: -3, tension: -5, knowledge: 2 },
    note:
      "Ocak 1915. Cemal Paşa komutasındaki ordu Süveyş Kanalı'na taarruz etti. Çöl şartları ve İngiliz savunması girişimi başarısız kıldı. Cephe savunmaya geçti.\n\n1916'da Şerif Hüseyin önderliğinde başlayan Arap İsyanı, Hicaz'dan kuzeye yayıldı. İngilizlerle birlikte hareket etti. 1917'de Kudüs, 1918'de Şam ve Halep İngilizlerin eline geçti. Filistin Cephesi, Osmanlı'nın güneydeki tüm pozisyonlarını yitirdiği yer oldu.\n\nBu çöküş yalnızca askerî değildi. Sykes-Picot gibi gizli antlaşmalar ve İngiliz sömürge planları sahnenin merkezindeydi.",
  },
  {
    id: "irak-suriye",
    x: 700,
    y: 380,
    date: "1914 – 1918",
    shortDate: "1916-18",
    title: "Irak – Mezopotamya Cephesi",
    infographic: "assets/infographics/irak-suriye.png",
    voice: "public/assets/audio/voice/irak-suriye.mp3",
    timeline: "1916 · Kut'ül-Amare zaferi; 1917 · Bağdat'ın düşüşü.",
    effects: { morale: 4, resources: 0, tension: -4, knowledge: 2 },
    note:
      "1914. İngilizler Basra'yı alarak Irak'a girdi ve Bağdat'a yöneldi.\n\nAralık 1915 — Nisan 1916. Halil Paşa komutasındaki Osmanlı kuvvetleri, Kut'ül-Amare'de İngiliz General Townshend'in tüm tümenini esir aldı. On üç bin İngiliz askeri esir düştü. Bu, savaşın Osmanlı için en büyük taktik zaferlerinden biriydi.\n\nAma 1917'de Bağdat İngilizlerin eline geçti. Cephe geri çekilerek savaşın sonuna kadar devam etti. Kut zaferini hatırlamak haklıdır; Bağdat'ın düşüşünü unutmak yanıltıcıdır. Lojistik üstünlüğü, uzun vadede sonucu belirler.",
  },
  {
    id: "topyekun-cephe-gerisi",
    x: 490,
    y: 230,
    date: "1915 – 1918",
    shortDate: "1915-18",
    title: "Topyekûn Savaş ve Cephe Gerisi",
    infographic: "assets/infographics/topyekun-cephe-gerisi.png",
    voice: "public/assets/audio/voice/topyekun-cephe-gerisi.mp3",
    timeline: "1915-18 · Topyekûn savaş ekonomi ve gündelik hayatı dönüştürdü.",
    effects: { morale: 5, resources: 4, tension: -4, knowledge: 2 },
    note:
      "Birinci Dünya Savaşı, cepheyle fabrika, tarla, liman ve ev arasındaki sınırı azalttı.\n\nİngiliz ablukası Almanya'da kıtlığa yol açtı. Osmanlı'da ekmek karneye bağlandı, gazeteler sansürlendi, propaganda gündelik hayata sızdı. Kadınlar fabrikalarda, hastanelerde, tarımda yer aldı. Anadolu'da zorunlu göçler, salgın hastalıklar — özellikle 1918 İspanyol gribi — ve kıtlık sivil hayatı yıprattı.\n\nSavaş artık yalnızca ön cephe değildi. Tüm toplum tarafından yaşanıyordu.",
  },
  {
    id: "ateskes-antlasmalar",
    x: 245,
    y: 220,
    date: "1918 – 1920",
    shortDate: "1918+",
    title: "Ateşkes ve Antlaşmalar",
    infographic: "assets/infographics/ateskes-antlasmalar.png",
    voice: "public/assets/audio/voice/ateskes-antlasmalar.mp3",
    timeline: "1918-20 · Mondros → Versay → Sevr; yeni krizler doğdu.",
    effects: { morale: 5, resources: 2, tension: -8, knowledge: 2 },
    note:
      "30 Ekim 1918. Mondros Mütarekesi Limni adasında imzalandı. Boğazlar açıldı, Osmanlı orduları terhis edildi.\n\n11 Kasım 1918. Almanya da ateşkes imzaladı. 1919 Versay Konferansı yeni Avrupa düzenini kurdu — Almanya'ya tazminat, Avusturya-Macaristan'ın dağılması.\n\nOsmanlı için ise 10 Ağustos 1920 tarihli Sevr Antlaşması Anadolu'yu paylaştırıyordu. Bu antlaşma, Mustafa Kemal liderliğindeki Millî Mücadele'yi tetikledi.\n\nBitiş kalıcı bir barış değildi. Sevr sonrası onlarca yıl süren krizler, savaşın asıl uzun mirasıdır.",
  },
];

const initialStats = {
  morale: 52,
  resources: 48,
  tension: 58,
  knowledge: 0,
};

let state;
let lastTime = performance.now();
let toastTimer = 0;

function resetState() {
  state = {
    player: {
      x: 470,
      y: 295,
      direction: "down",
      stepFrame: 0,
      stepClock: 0,
      target: null,
      moving: false,
    },
    keys: new Set(),
    touch: new Set(),
    visited: new Set(),
    timeline: [],
    stats: { ...initialStats },
    nearStation: null,
    openStation: null,
    ended: false,
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function showToast(message, hold = 1800) {
  ui.toast.textContent = message;
  ui.toast.classList.add("visible");
  toastTimer = hold;
}

function updateToast(delta) {
  if (toastTimer <= 0) return;
  toastTimer -= delta;
  if (toastTimer <= 0) {
    ui.toast.classList.remove("visible");
  }
}

function setInfographic(path) {
  if (!ui.cardInfographic || !ui.cardInfographicImg) return;
  if (!path) {
    ui.cardInfographic.hidden = true;
    ui.cardInfographicImg.removeAttribute("src");
    return;
  }
  ui.cardInfographicImg.src = path;
  ui.cardInfographicImg.alt = `${ui.cardTitle.textContent} infografiği`;
  ui.cardInfographicImg.onerror = () => {
    ui.cardInfographic.hidden = true;
  };
  ui.cardInfographicImg.onload = () => {
    ui.cardInfographic.hidden = false;
  };
  ui.cardInfographic.hidden = false;
}

function setIntroCard() {
  ui.cardDate.textContent = "Başlangıç";
  ui.cardTitle.textContent = "Haritaya Çık";
  ui.cardText.textContent =
    "Amaç savaş kazanmak değil; kararların toplum, kaynaklar ve diplomasi üzerindeki sonuçlarını anlamak. İşaretli durakları gez, kartları aç ve tarihsel bağlamı güçlendir.";
  ui.choiceList.innerHTML = "";
  setInfographic(null);
}

function renderMeters() {
  const { morale, resources, tension } = state.stats;
  ui.moraleValue.textContent = Math.round(morale);
  ui.resourceValue.textContent = Math.round(resources);
  ui.tensionValue.textContent = Math.round(tension);
  ui.moraleBar.style.width = `${clamp(morale, 0, 100)}%`;
  ui.resourceBar.style.width = `${clamp(resources, 0, 100)}%`;
  ui.tensionBar.style.width = `${clamp(tension, 0, 100)}%`;
  ui.visitedCount.textContent = `${state.visited.size} / ${stations.length}`;
}

function renderTimeline() {
  ui.timelineList.innerHTML = "";
  if (state.timeline.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "İlk tarih durağı bekleniyor.";
    ui.timelineList.append(li);
    return;
  }

  state.timeline.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    ui.timelineList.append(li);
  });
}

function renderStationCard(station) {
  // geriye dönük çağrılar için takeNote'a yönlendiriyor
  takeNote(station);
}

function openStationDialog(station) {
  state.openStation = station.id;
  ui.cardDate.textContent = station.date;
  ui.cardTitle.textContent = station.title;
  ui.cardText.textContent = "";
  ui.choiceList.innerHTML = "";
  setInfographic(station.infographic || null);
  openEventDialog();
}

function openEventDialog() {
  if (typeof ui.eventDialog.showModal === "function" && !ui.eventDialog.open) {
    ui.eventDialog.showModal();
    playSfx("paper");
  }
}

let typewriterAbort = null;

function typewrite(target, text, { charDelay = 22, sfxEvery = 3 } = {}) {
  return new Promise((resolve) => {
    if (typewriterAbort) typewriterAbort();
    let cancelled = false;
    typewriterAbort = () => {
      cancelled = true;
      target.textContent = text;
    };

    target.textContent = "";
    const cursor = document.createElement("span");
    cursor.className = "journal-cursor";
    cursor.textContent = "▌";
    target.append(cursor);

    let i = 0;
    let lastSfx = 0;

    const step = () => {
      if (cancelled) {
        cursor.remove();
        resolve();
        return;
      }
      if (i >= text.length) {
        // bitirince imleci kısa süre sonra yumuşatarak kaldır
        window.setTimeout(() => {
          cursor.remove();
          typewriterAbort = null;
          resolve();
        }, 450);
        return;
      }
      const char = text[i++];
      cursor.before(document.createTextNode(char));
      // sıkışık ardışık küçük tuş sesleri rahatsız edici olur — boşluk ve noktalama'da hızlı geç
      const skipSfx = char === " " || char === "\n" || /[.,;:!?]/.test(char);
      if (!skipSfx && audio.enabled && i - lastSfx >= sfxEvery) {
        playSfx("key");
        lastSfx = i;
      }
      // satır sonunda küçük "carriage return" duraksaması
      const wait = char === "\n" ? charDelay * 6 : char === "." ? charDelay * 3 : charDelay;
      window.setTimeout(step, wait);
    };
    step();
  });
}

let activeVoice = null;

function stopActiveVoice() {
  if (activeVoice) {
    try { activeVoice.pause(); } catch (_) {}
    activeVoice = null;
  }
}

// Sesi yükle, süresini öğren, oynat. Süre yoksa null döner.
function startVoice(station) {
  return new Promise((resolve) => {
    stopActiveVoice();
    if (!station.voice || !audio.enabled) {
      resolve(null);
      return;
    }
    const vo = new Audio(station.voice);
    vo.volume = 0.95;
    vo.preload = "auto";
    activeVoice = vo;

    let settled = false;
    const finalize = (duration) => {
      if (settled) return;
      settled = true;
      // metadata geldiyse sesi başlat; gelmediyse vazgeç
      if (duration) {
        vo.play().catch(() => {
          if (activeVoice === vo) activeVoice = null;
        });
      } else {
        if (activeVoice === vo) activeVoice = null;
      }
      resolve(duration);
    };

    vo.addEventListener("loadedmetadata", () => {
      const d = isFinite(vo.duration) ? vo.duration : null;
      finalize(d);
    }, { once: true });

    vo.addEventListener("error", () => finalize(null), { once: true });

    // dosya yoksa veya geç gelirse 1.5s sonra fallback
    window.setTimeout(() => finalize(null), 1500);
  });
}

async function takeNote(station) {
  const isRevisit = state.visited.has(station.id);
  openStationDialog(station);

  // saha günlüğü kutusu
  const journal = document.createElement("div");
  journal.className = "journal-entry";
  journal.dataset.date = station.shortDate;
  ui.choiceList.append(journal);

  if (isRevisit) {
    // tekrar açılışta animasyon yok, ses yok — metin doğrudan görünür
    journal.textContent = station.note;
    return;
  }

  state.visited.add(station.id);
  const eff = station.effects || {};
  state.stats.morale = clamp(state.stats.morale + (eff.morale || 0), 0, 100);
  state.stats.resources = clamp(state.stats.resources + (eff.resources || 0), 0, 100);
  state.stats.tension = clamp(state.stats.tension + (eff.tension || 0), 0, 100);
  state.stats.knowledge += (eff.knowledge || 0);
  state.timeline.push(`${station.shortDate}: ${station.timeline}`);

  renderMeters();
  renderTimeline();
  showToast(`${station.title} — saha günlüğüne not ekleniyor…`, 2200);

  // VO süresini bekle, daktilo hızını ona göre ayarla
  const duration = await startVoice(station);

  let charDelay = 26;
  let sfxEvery = 3;
  if (duration && duration > 3) {
    // typewrite içinde "." 3×, "\n" 6× bekler; bu ağırlıklı toplam üzerinden hesapla
    let weighted = 0;
    for (const ch of station.note) {
      weighted += ch === "\n" ? 6 : ch === "." ? 3 : 1;
    }
    weighted = Math.max(1, weighted);
    // metin VO'nun ~%94'ünde bitsin (son 0.5-2 saniye sessiz nefes)
    const targetMs = duration * 1000 * 0.94;
    charDelay = Math.max(20, Math.min(140, targetMs / weighted));
    // daktilo yavaşladığı için tuş sesini de seyrekleştir
    sfxEvery = Math.max(5, Math.round(charDelay / 7));
  }

  await typewrite(journal, station.note, { charDelay, sfxEvery });

  if (state.visited.size === stations.length) {
    state.ended = true;
    window.setTimeout(showResults, 1200);
  }
}

function showResults() {
  if (ui.eventDialog.open) {
    ui.eventDialog.close();
  }

  const { morale, resources, tension, knowledge } = state.stats;
  const insight = Math.round((knowledge / (stations.length * 2)) * 100);
  const balance = Math.round((morale + resources + (100 - tension)) / 3);
  const title =
    insight >= 86 && balance >= 58
      ? "Güçlü Tarih Okuması"
      : insight >= 58
        ? "Bağlam Kuruldu"
        : "Tekrar Keşif Gerekli";

  const text =
    insight >= 86
      ? "Savaşı tek bir cephe veya tek bir kahramanlık anlatısına indirgemeden, diplomasi, toplum, ekonomi ve sonuçlarıyla birlikte okudun."
      : insight >= 58
        ? "Ana durakları tamamladın. Bazı kararlar savaşın toplumsal etkisini görünür kıldı; birkaç durakta daha dengeli kaynak okuması yapılabilir."
        : "Haritayı bitirdin ama kararların bir kısmı savaşı dar bir açıdan anlattı. Yeniden oynayıp sivil etkiler ve neden-sonuç bağlarına odaklanabilirsin.";

  ui.resultTitle.textContent = title;
  ui.resultText.textContent = text;
  ui.resultStats.innerHTML = "";

  [
    ["Kavrayış", insight],
    ["Moral", Math.round(morale)],
    ["Kaynak", Math.round(resources)],
    ["Gerilim", Math.round(tension)],
  ].forEach(([label, value]) => {
    const box = document.createElement("div");
    box.className = "stat-box";
    box.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
    ui.resultStats.append(box);
  });

  if (typeof ui.resultDialog.showModal === "function") {
    ui.resultDialog.showModal();
    playSfx("horn");
  } else {
    alert(`${title}\n\n${text}`);
  }
}

function interact() {
  if (!state.nearStation) {
    showToast("Bir tarih durağına yaklaş.");
    return;
  }
  takeNote(state.nearStation);
}

function canvasPointFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * HEIGHT,
  };
}

function updatePlayer(deltaSeconds) {
  const player = state.player;
  let dx = 0;
  let dy = 0;

  if (state.keys.has("arrowup") || state.keys.has("w") || state.touch.has("up")) dy -= 1;
  if (state.keys.has("arrowdown") || state.keys.has("s") || state.touch.has("down")) dy += 1;
  if (state.keys.has("arrowleft") || state.keys.has("a") || state.touch.has("left")) dx -= 1;
  if (state.keys.has("arrowright") || state.keys.has("d") || state.touch.has("right")) dx += 1;

  if (dx !== 0 || dy !== 0) {
    player.target = null;
  } else if (player.target) {
    dx = player.target.x - player.x;
    dy = player.target.y - player.y;
    const targetDistance = Math.hypot(dx, dy);
    if (targetDistance < 5) {
      player.target = null;
      dx = 0;
      dy = 0;
    } else {
      dx /= targetDistance;
      dy /= targetDistance;
    }
  }

  const length = Math.hypot(dx, dy);
  player.moving = length > 0;
  if (!player.moving) {
    player.stepFrame = 0;
    return;
  }

  dx /= length || 1;
  dy /= length || 1;

  if (Math.abs(dx) > Math.abs(dy)) {
    player.direction = dx < 0 ? "left" : "right";
  } else {
    player.direction = dy < 0 ? "up" : "down";
  }

  const speed = 172;
  player.x = clamp(player.x + dx * speed * deltaSeconds, 54, WIDTH - 54);
  player.y = clamp(player.y + dy * speed * deltaSeconds, 94, HEIGHT - 56);
  player.stepClock += deltaSeconds;
  if (player.stepClock >= 0.15) {
    player.stepClock = 0;
    player.stepFrame = (player.stepFrame + 1) % 4;
  }
}

function updateNearbyStation() {
  let nearest = null;
  let nearestDistance = Infinity;

  stations.forEach((station) => {
    const d = distance(state.player, station);
    if (d < nearestDistance) {
      nearest = station;
      nearestDistance = d;
    }
  });

  const previous = state.nearStation;
  state.nearStation = nearestDistance <= NEAR_DISTANCE ? nearest : null;
  ui.interactButton.disabled = !state.nearStation;

  if (state.nearStation && state.nearStation !== previous) {
    const done = state.visited.has(state.nearStation.id) ? "tamamlandı" : "hazır";
    showToast(`${state.nearStation.title}: kart ${done}.`, 1400);
    playSfx("telegraph");
  }
}

function drawBackground() {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  if (mapImage.complete && mapImage.naturalWidth > 0) {
    ctx.drawImage(mapImage, 0, 0, WIDTH, HEIGHT);
  } else {
    ctx.fillStyle = "#b9d7dc";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }

  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = "rgba(32, 37, 34, 0.28)";
  ctx.fillRect(0, 0, WIDTH, 1);
  ctx.restore();
}

function drawStations() {
  stations.forEach((station) => {
    const visited = state.visited.has(station.id);
    const near = state.nearStation === station;
    ctx.save();
    ctx.translate(station.x, station.y);

    if (near) {
      ctx.fillStyle = "rgba(47, 111, 117, 0.18)";
      ctx.beginPath();
      ctx.arc(0, 0, NEAR_DISTANCE, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = visited ? "#416f4a" : "#a13d3d";
    ctx.strokeStyle = near ? "#202522" : "#ffffff";
    ctx.lineWidth = near ? 4 : 3;
    ctx.beginPath();
    ctx.arc(0, 0, near ? 15 : 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(visited ? "✓" : "!", 0, 1);

    ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
    const labelWidth = Math.max(82, ctx.measureText(station.shortDate).width + 18);
    ctx.fillRect(-labelWidth / 2, 20, labelWidth, 23);
    ctx.strokeStyle = "rgba(32, 37, 34, 0.14)";
    ctx.strokeRect(-labelWidth / 2, 20, labelWidth, 23);
    ctx.fillStyle = "#202522";
    ctx.font = "800 12px system-ui, sans-serif";
    ctx.fillText(station.shortDate, 0, 32);

    ctx.restore();
  });
}

function drawPlayer() {
  const player = state.player;
  const row = dirRows[player.direction];
  const col = player.stepFrame;
  const sx = col * CELL;
  const sy = row * CELL;
  const dx = Math.round(player.x - PLAYER_DRAW / 2);
  const dy = Math.round(player.y - PLAYER_DRAW + 12);

  ctx.save();
  ctx.fillStyle = "rgba(32, 37, 34, 0.22)";
  ctx.beginPath();
  ctx.ellipse(player.x, player.y - 2, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (sprite.complete && sprite.naturalWidth > 0) {
    ctx.drawImage(sprite, sx, sy, CELL, CELL, dx, dy, PLAYER_DRAW, PLAYER_DRAW);
  } else {
    ctx.fillStyle = "#2f6f75";
    ctx.fillRect(player.x - 12, player.y - 44, 24, 44);
  }
  ctx.restore();
}

function drawTarget() {
  if (!state.player.target) return;
  const { x, y } = state.player.target;
  ctx.save();
  ctx.strokeStyle = "rgba(47, 111, 117, 0.78)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 18, y);
  ctx.lineTo(x + 18, y);
  ctx.moveTo(x, y - 18);
  ctx.lineTo(x, y + 18);
  ctx.stroke();
  ctx.restore();
}

function draw() {
  drawBackground();
  drawTarget();
  drawStations();
  drawPlayer();
}

function tick(now) {
  const delta = Math.min(40, now - lastTime);
  lastTime = now;
  updatePlayer(delta / 1000);
  updateNearbyStation();
  updateToast(delta);
  draw();
  requestAnimationFrame(tick);
}

function bindInput() {
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
      event.preventDefault();
      state.keys.add(key);
    }
    if (key === "e" || key === " ") {
      event.preventDefault();
      interact();
    }
  });

  window.addEventListener("keyup", (event) => {
    state.keys.delete(event.key.toLowerCase());
  });

  canvas.addEventListener("pointerdown", (event) => {
    state.player.target = canvasPointFromEvent(event);
  });

  document.querySelectorAll("[data-move]").forEach((button) => {
    const direction = button.dataset.move;
    const start = (event) => {
      event.preventDefault();
      state.touch.add(direction);
      button.classList.add("active");
    };
    const stop = () => {
      state.touch.delete(direction);
      button.classList.remove("active");
    };
    button.addEventListener("pointerdown", start);
    button.addEventListener("pointerup", stop);
    button.addEventListener("pointercancel", stop);
    button.addEventListener("pointerleave", stop);
  });

  ui.interactButton.addEventListener("click", () => {
    playSfx("key");
    interact();
  });

  // diyalog kapandığında daktilo ve seslendirme dursun
  ui.eventDialog.addEventListener("close", () => {
    stopActiveVoice();
    if (typewriterAbort) typewriterAbort();
  });

  ui.restartButton.addEventListener("click", () => {
    playSfx("key");
    if (ui.resultDialog.open) ui.resultDialog.close();
    resetState();
    setIntroCard();
    renderMeters();
    renderTimeline();
    showToast("Yeni keşif başladı.", 1200);
  });

  ui.audioToggle.addEventListener("click", () => setAudio(!audio.enabled));

  // ilk kullanıcı etkileşiminde ambient'i otomatik aç (autoplay kısıtı için)
  const firstInteract = () => {
    if (!audio.enabled) setAudio(true);
    window.removeEventListener("pointerdown", firstInteract);
    window.removeEventListener("keydown", firstInteract);
  };
  window.addEventListener("pointerdown", firstInteract, { once: false });
  window.addEventListener("keydown", firstInteract, { once: false });
}

function boot() {
  resetState();
  setIntroCard();
  renderMeters();
  renderTimeline();
  ui.interactButton.disabled = true;
  bindInput();
  showToast("İlk durağa yaklaş: haritadaki kırmızı işaretler tarih kartıdır.", 2600);
  requestAnimationFrame(tick);
}

boot();
