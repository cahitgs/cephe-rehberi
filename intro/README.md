# Cephe Rehberi · Intro (Remotion)

Cephe Rehberi: 1914-1918 oyununun açılış videosu. Remotion 4.x ile programatik üretim. **36 saniye**, 1920×1080, 30 fps.

## Sahne planı (1080 frame)

| Frame | Süre | Sahne |
|---|---|---|
| 0-90 | 0-3 sn | **ClassifiedBar** — diyagonal şerit yukarıdan iner, kırmızı nabız atar |
| 60-330 | 2-11 sn | **Title** — "1914 — 1918" stencil + "Cephe & Rehberi" yumuşak büyüyerek girer |
| 270-510 | 9-17 sn | **Subtitle** — saha tarihçisi tagline daktilo |
| 420-840 | 14-28 sn | **MapStations** — harita kartı + 9 kırmızı mühür sırayla damgalanır |
| 720-1020 | 24-34 sn | **Meters** — toplum / kaynak / gerilim sütunları dolar |
| 870-1080 | 29-36 sn | **EndCard** — "Saha tarihçisi seni bekliyor." + ▣ Başla mühürü |

## Estetik

Oyunla **birebir aynı palet ve tipografi**:
- Fraunces (display serif), Special Elite (stencil), EB Garamond (italic body)
- Renkler: ink `#1a140d`, paper `#e8dec3`, stamp `#7a1e1e`, brass `#8a6a32`, olive `#3a4630`
- SVG fractal-noise grain + radyal vinyet + repeating linear-gradient tarama çizgileri

## Kurulum

```bash
cd wwi_game/intro
npm install
```

İlk kurulumda bir kerelik chromium-headless-shell indirilir (~150 MB).

## Önizleme (canlı geliştirme studio)

```bash
npm run studio
```

**http://localhost:3008** açılır (oyun 3007'de — çakışmaması için 3008 seçildi). Sahne boyutlandırma, frame frame oynatma, anlık değişiklik desteği var.

## Render — MP4

```bash
npm run build
```

Çıktı: `intro/out/intro.mp4` (~30-60 sn, makineye göre)

## Render — WebM (oyun içine gömmek için daha uygun)

```bash
npm run build-webm
```

Çıktı: `intro/out/intro.webm`

## Tek karelik poster

```bash
npm run build-still
```

Title sahnesinin ortasında bir frame yakalar — oyun açılış kapağı için kullanılabilir.

## Voice-over ekleme

1. [INTRO_VOICE.md](INTRO_VOICE.md) dosyasındaki metni kaydet
2. `intro/public/voice.mp3` olarak bırak
3. `src/Intro.tsx` içine `<Audio src={staticFile("voice.mp3")} />` ekle (sen söyle, ben aktive ederim)
4. Yeniden render

## Yapı

```
intro/
├── package.json
├── remotion.config.ts
├── tsconfig.json
├── public/
│   └── wwi-map.png       (oyundan kopyalandı)
├── src/
│   ├── index.ts          (registerRoot)
│   ├── Root.tsx          (Composition tanımı)
│   ├── Intro.tsx         (sahne dizilimi)
│   ├── theme.ts          (palet + font + boyut sabitleri)
│   └── scenes/
│       ├── PaperBackground.tsx
│       ├── Vignette.tsx
│       ├── ClassifiedBar.tsx
│       ├── Title.tsx
│       ├── Subtitle.tsx
│       ├── MapStations.tsx
│       ├── Meters.tsx
│       └── EndCard.tsx
└── INTRO_VOICE.md
```

## Notlar

- Harita üstündeki istasyon koordinatları oyun ile birebir aynı — game.js'teki `stations[i].x/y` değerleri ×1.56 ölçeklenerek gösteriliyor
- Mühür damgalanma sırası 9 istasyonu kapsar; her mühürle birlikte "spring" animasyon + genişleyen halka var
- Göstergeler oyundakiyle eşit görsel diliyle dolar (gold→olive ve gold→stamp gradyanlar)
- End card'taki "Başla" mühürü ölçek üzerinden düşer ve 4° eğik kalır

Sen sesi hazırladığında bana haber ver, `<Audio>` ekleyip ufak zamanlama düzeltmelerini yaparım.
