# MAP_BRIEF — Yeni Osmanlı Odaklı Harita

**Hedef dosya:** `assets/map/wwi-map.png` (mevcut Avrupa haritası `assets/map/wwi-map.eu.png` olarak yedeklendi)

**Boyut:** 1920×1200 (16:10) veya 1920×1080 (16:9) — oyun canvas'ı 960×600 olduğundan en az 2× DPI önerilir.

## Coğrafi Kapsam (sol-üstten saat yönünde)

- Üst-batı: **Romanya, Galiçya** (Karpatlar)
- Sol kenar: **İtalya yarımadası** (sadece doğu kıyısı), **Sırbistan, Bulgaristan, Yunanistan**
- Üst-orta: **Karadeniz** (belirgin, geniş)
- Üst-doğu: **Kafkasya, Hazar Denizi** kuzey-batı kısmı
- Sağ-orta: **İran** (kuzey-batı), **Ermeni dağlık bölgesi**
- Sağ-alt: **Mezopotamya** (Dicle-Fırat), **Basra Körfezi** kuzey ucu, **Bağdat** bölgesi
- Alt-orta: **Suriye, Filistin, Sina yarımadası, Süveyş Kanalı**
- Alt-batı: **Doğu Akdeniz, Kıbrıs**
- Alt-doğu: **Arabistan yarımadası** kuzey yarısı (**Hicaz** — Mekke-Medine bölgesi)
- Tam merkez: **Anadolu** (Asya Minor) — Boğazlar, Ege, Kuzey Anadolu Dağları, Toroslar, Doğu Anadolu

## Belirgin Olması Gereken Coğrafi Detaylar

- **Çanakkale Boğazı** (Dardanelles) ve **İstanbul Boğazı** (Bosphorus) — küçük ama görünür
- **Süveyş Kanalı** — Sina'nın batı kenarında dar bir su yolu
- **Dicle-Fırat** — Bağdat bölgesinde çatallanan iki nehir
- **Karadeniz** — büyük ve belirgin (üst yarının yaklaşık %25'i)
- Akdeniz'in doğu havzası — alt-sol bölgede
- **Kafkas Dağları** — gölgeli sırt
- **Hicaz Dağları** — Arabistan kuzey-batısında

## Stil

- Mevcut [wwi-map.eu.png](assets/map/wwi-map.eu.png) ile **aynı estetik**: 3D hafif eğik, suluboyamış arazi rölyefi hissi, parşömen dokulu, askeri operasyon masası
- Alternatif: tam top-down (kuş bakışı) olabilir — eğik gerekmez
- Boyalı/elle çizilmiş hissi, fırça izi belli
- Hafif kağıt grain
- Kuzey okunu sağ-üste küçükçe (tercihen, oyun zaten kendi `Kuzey ↑` etiketini koyuyor)

## Renk Paleti (oyunla birebir)

- Aged paper: `#e8dec3`
- Ink (kıyı çizgisi, yazı yok): `#1a140d`
- Olive (ovalar, yeşillik): `#586e48`
- Sandy ochre (çöl, Arabia): `#b08a4a`
- Faded teal-blue (deniz): `#5a7a82`
- Mountain shadow: `#3a4630`
- Stamp red: **HARİTADA KULLANMA** (oyun kendi kırmızı durak işaretlerini ekleyecek; harita kırmızıdan uzak dursun)

## YASAKLAR

- **Hiçbir metin etiketi yok** — şehir adları, ülke adları, savaş adları, ok işaretleri, askeri sembolik işaretler **olmayacak**
- Modern sınırlar yok (ülke sınır çizgisi yok)
- Cephe okları yok, tank/uçak/asker silüeti yok
- Filigran, watermark, imza yok

## Çıktı

- `assets/map/wwi-map.png` olarak kaydet
- Herhangi bir oran çalışır; oyun 16:10 canvas içinde gösteriyor
- PNG format, transparan değil

## Üretim Promptu (Codex / GPT image 2 için hazır)

> Top-down stylized military strategy map painting, vintage 1914 atlas style, aged sepia parchment with subtle paper grain, hand-painted relief in the manner of an old military operations board. Geographic coverage: Anatolia centered, Balkans on left, Black Sea prominent at top, Caucasus and Caspian at upper-right, Mesopotamia (Tigris-Euphrates) at lower-right, Sinai with Suez Canal at lower-center, Levant (Syria-Palestine) above Sinai, northern Arabia (Hejaz) at bottom. Dardanelles and Bosphorus straits visible in center. Painted muted-olive plains, sandy ochre desert, dark brown mountain ridges, faded teal-blue seas. NO text labels, NO city names, NO country names, NO arrows, NO military markers, NO modern borders. Aged-paper feel. Color palette: paper #e8dec3, ink #1a140d, olive #586e48, ochre #b08a4a, teal #5a7a82. 16:10 aspect ratio, museum-quality archival map look.

## İstasyon Koordinatları (oyunda yer alacak — harita bu noktalara denk gelmeli)

Canvas 960×600, sol-üst (0,0). Bu koordinatlar harita üretildikten sonra `game.js` içinde son ayarını alacak — şimdilik aşağıdaki yaklaşık konumlar yazılı:

| # | İstasyon | (x, y) | Coğrafi referans |
|---|---|---|---|
| 1 | Temmuz Krizi | (245, 245) | Saraybosna |
| 2 | İttifaklar / Osmanlı Katılışı | (430, 285) | Boğazlar — İstanbul |
| 3 | Batı Cephesi | (110, 200) | Marne — Fransa kuzeydoğu |
| 4 | Çanakkale | (395, 305) | Gelibolu |
| 5 | Kafkas | (705, 215) | Erzurum / Kars |
| 6 | Süveyş - Sina - Filistin | (505, 460) | Sina yarımadası |
| 7 | Irak - Suriye | (740, 405) | Bağdat |
| 8 | Topyekûn Savaş ve Cephe Gerisi | (560, 320) | Anadolu içi (sembolik) |
| 9 | Ateşkes ve Antlaşmalar | (375, 335) | Ege — Limni / Mondros |
