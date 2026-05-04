# Cephe Rehberi: 1914-1918

Tarayıcıda çalışan, **Birinci Dünya Savaşı**nı 9 cephede gezerek anlatan eğitsel tarih oyunu. Saha tarihçisi haritada hareket eder, kırmızı duraklara yaklaşıp **saha günlüğüne not** alır; her not toplum, kaynak ve diplomatik gerilim göstergelerine yansır.

> *— Saha tarihçisinin günlüğünden · Dokuz cephe, bir savaş, çoğul anlatılar —*

## Cepheler / Duraklar

| # | Durak | Dönem |
|---|---|---|
| 1 | Temmuz Krizi | 28 Haz – 28 Tem 1914 |
| 2 | İttifaklar ve Osmanlı'nın Katılışı | Ağu – Kas 1914 |
| 3 | Batı Cephesi | 1914-1918 |
| 4 | Çanakkale Cephesi | Mart 1915 – Ocak 1916 |
| 5 | Kafkas Cephesi | 1914 – Mart 1918 |
| 6 | Süveyş – Sina – Filistin | 1914-1918 |
| 7 | Irak – Mezopotamya | 1914-1918 |
| 8 | Topyekûn Savaş ve Cephe Gerisi | 1915-1918 |
| 9 | Ateşkes ve Antlaşmalar | 1918-1920 |

## Tasarım

Eski bir gazete kapağı estetiği:
- **Tipografi:** Fraunces (manşet), Special Elite (stencil etiket), EB Garamond (gövde)
- **Palet:** ink #1a140d · paper #e8dec3 · stamp red #7a1e1e · brass #8a6a32 · olive #3a4630
- **Doku:** SVG fractal-noise grain + radyal vinyet + repeating linear-gradient sütun çizgileri
- Masthead, edisyon şeridi, foto altyazısı, EKSTRA EDİSYON kart insertleri

## Ses

- Ambient orkestra loop (60sn, MiniMax)
- 5 SFX: paper flip, telegraph beep, key tap, stamp seal, finale horn
- Saha tarihçisi seslendirmesi (`public/assets/audio/voice/<id>.mp3`) — kullanıcı eklerken her durakta otomatik çalar; daktilo hızı VO süresine senkronize olur

## Yerel geliştirme

```bash
node serve.mjs
# → http://localhost:3007
```

Yardımcı scriptler:
- `screenshot.mjs` — sayfa snapshot
- `screenshot-canvas.mjs` — sadece canvas
- `screenshot-dialog.mjs` — modal açıkken

## Yapı

```
wwi_game/
├── index.html
├── styles.css
├── game.js
├── assets/
│   ├── field-historian.png      (4 yönlü sprite sheet)
│   ├── map/wwi-map.png          (Osmanlı odaklı harita)
│   └── infographics/<id>.png    (durak başlarındaki görseller)
├── public/
│   └── assets/audio/
│       ├── ambient.mp3
│       ├── sfx/*.wav
│       └── voice/<id>.mp3       (saha tarihçisi seslendirmesi)
├── VOICE_OVER_TEXTS.md          (seslendirme metinleri)
├── INFOGRAPHIC_BRIEFS.md        (infografik briefleri)
└── MAP_BRIEF.md                 (harita briefi)
```

## Deploy (Vercel)

Statik site. Hiçbir build adımı yok.

```bash
vercel --prod
```

`.vercelignore` dev scriptlerini, `intro/`'yu ve geçici dosyaları hariç tutar.

## Lisans

Eğitim amaçlıdır. Kaynak: [bilgininkalesi.com — I. Dünya Savaşı Ders Notu](https://bilgininkalesi.com/i-dunya-savasi-ders-notu/) referans alınarak yapılmıştır.
