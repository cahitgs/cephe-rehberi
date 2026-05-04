# INFOGRAPHIC_BRIEFS — Cephe Rehberi 9 İstasyon

Her istasyon kartının üstünde yer alan infografik için brief'ler. Codex / GPT image 2 ile üreteceksin.

## Genel Yönergeler (hepsine uygulanır)

- **Boyut:** 1200×600 px (kart içinde 2:1 olarak gösterilecek; max yükseklik 280 px)
- **Format:** PNG, transparan değil
- **Hedef klasör:** `assets/infographics/<id>.png`
- **Stil:** Eski parşömen + gravür + askeri arşiv. Mevcut oyun estetiğiyle birebir.
- **Renk paleti (kesin):**
  - Aged paper: `#e8dec3`
  - Ink (kontur, başlıklar): `#1a140d`
  - Stamp red (vurgu noktaları): `#7a1e1e`
  - Brass (ikincil vurgu): `#8a6a32`
  - Olive (yeşil alan, başarı): `#586e48`
  - Faded teal-blue (su, deniz): `#5a7a82`
- **Tipografi:** Stencil (Special Elite tarzı) etiketler ve tarihler için. Display serif (Fraunces/Garamond italik) kalın başlık varsa.
- **Doku:** Hafif kağıt grain, fırça izi, hairline rules. Gradient/parlak/3D efekt **yok**. Modern UI hissi **yok**. "Vintage map / war diary" hissi.
- **YASAK:** Modern tipografi (Inter, Helvetica, Sans), parlak gradyanlar, photo-real foto, modern infografik klişeleri (3D pasta grafik vb.), watermark, AI imzası.

## Genel Prompt Kalıbı (her brief'te tekrar kullan)

> Vintage 1914-1918 archival infographic, hand-drawn military diary style, aged sepia parchment with subtle paper grain and faint coffee stains. Color palette: paper #e8dec3, ink #1a140d, stamp red #7a1e1e, brass #8a6a32, olive #586e48, teal-blue #5a7a82. Typography: vintage stencil for labels, classical serif for headings. Style references: WWI field journals, museum archival placards, Edward Tufte minimal data graphics, hand-engraved illustrations. NO modern UI, NO 3D, NO glossy gradients, NO photographs. Hairline rules and small dotted lines for connections. 1200×600 horizontal layout.

---

## 1. Temmuz Krizi (`temmuz-krizi.png`)

**İçerik:**
- Sol blok (1/3): Saraybosna haritası küçük gravür + suikast tarihi "28.06.1914" stamp etiketi. Franz Ferdinand silüet portresi (klasik gravür, sadece kontur).
- Orta blok: Üst tarafta iki ittifak bloğu kutu olarak: **ÜÇLÜ İTTİFAK** (Almanya · Avusturya-Macaristan · İtalya) ve **ÜÇLÜ ENTENTE** (İngiltere · Fransa · Rusya). Aralarında dikey kırmızı yıldırım.
- Sağ blok: Domino zinciri / kronolojik akış: 28.06 Suikast → 23.07 Ültimatom → 28.07 Avusturya savaş ilanı → 01.08 Almanya seferberliği. Her aşama küçük stamp/mühür ile.

**Vurgu:** Tek bir suikast değil, ittifak zinciri.

---

## 2. İttifaklar ve Osmanlı'nın Katılışı (`ittifaklar-osmanli.png`)

**İçerik:**
- Sol: İki blok (Merkez Devletler vs İtilaf) bayrakları stilize halde, gravür silüet.
- Orta: Boğazlar bölgesi minyatür haritası — Çanakkale ve İstanbul Boğazı vurgulu, kırmızı kapı sembolü "BOĞAZLAR KAPATILDI · 1914".
- Sağ: Goeben ve Breslau gemilerinin gravür silüeti, alttaki yazı: "Yavuz · Midilli — 29.10.1914 Karadeniz baskını"
- Alt şerit: Osmanlı'nın savaşa girme nedenleri 4 madde halinde küçük stamp etiketler — Kayıp toprakları geri alma · Alman askeri yardımı · Ekonomik bağımlılık · Pan-İslam stratejisi

---

## 3. Batı Cephesi (`bati-cephesi.png`)

**İçerik:**
- Üst kesit: Belçika kıyısından İsviçre sınırına uzanan siper hattı (yan kesit/profil çizimi). İki tarafta dikenli tel, ortada "no man's land" çamur dokulu, kafatası küçük sembol.
- Alt kısım: 4 büyük muharebe küçük etiketle — Marne 1914, Verdun 1916, Somme 1916, Cambrai 1917 — her biri tarih + mühür rozet
- Sağ alt köşe: Yeni teknolojiler grid'i, 4 küçük gravür ikon: Makineli tüfek · Tank · Zehirli gaz · Uçak

---

## 4. Çanakkale Cephesi (`canakkale.png`)

**İçerik:**
- Sol blok: Çanakkale Boğazı haritası, Gelibolu yarımadası belirgin. İtilaf donanma rotası mavi noktalı, batan gemiler kırmızı X (Bouvet, Irresistible, Ocean — 18 Mart 1915).
- Orta-üst: "18 MART · DENİZ ZAFERİ" stamp.
- Orta-alt: Tarih şeridi: 25.04.1915 Çıkarmalar → Conkbayırı → Anafartalar → 09.01.1916 İtilaf çekildi.
- Sağ blok: 2 küçük gravür silüet (üstte yazılı): **Mustafa Kemal** (Albay, 19. Tümen) ve **Seyit Onbaşı** (276 kg mermi sahnesi minyatür).
- Alt şerit: Kayıp sayıları stamp'lar — "Osmanlı: ~250.000 · İtilaf: ~250.000"

---

## 5. Kafkas Cephesi (`kafkas.png`)

**İçerik:**
- Sol: Sarıkamış kar ve dağ minyatürü, donmuş asker silüetleri — üstte stamp "ARALIK 1914 · SARIKAMIŞ FELAKETİ · ~90.000 KAYIP". Renk: çok soluk teal-mavi, beyaz, gri tonlar.
- Orta: Kafkasya minyatür haritası — Erzurum, Trabzon, Erzincan kırmızı X (Rus ilerlemesi 1916).
- Sağ: "BREST-LİTOVSK · MART 1918" büyük ferman stilinde stamp; Kars · Ardahan · Batum üç kasaba küçük çizim, üstlerinde kırmızı kontur "GERİ ALINDI".

**Vurgu:** Aynı cephede iki uç — facia ve nadir kazanım.

---

## 6. Süveyş - Sina - Filistin (`suveys-filistin.png`)

**İçerik:**
- Sol: Süveyş Kanalı dar bir mavi şerit, üstünde Cemal Paşa silüet ve "OCAK 1915 · KANAL TAARRUZU — başarısız" stamp.
- Orta: Sina çölü gravür (pirinç-ochre tonlu) + Arabistan kuzeyi. **Şerif Hüseyin** silüet portre + "ARAP İSYANI · 1916" stamp.
- Sağ: Filistin haritası — Kudüs (1917 düşüş) ve Şam-Halep (1918 düşüş) kırmızı X. Allenby + Mustafa Kemal silüet karşı karşıya küçük rozet.
- Alt şerit: "Sykes-Picot · 1916" gizli antlaşma uyarı bandı (kırmızı stripe + yan yazı).

---

## 7. Irak - Mezopotamya Cephesi (`irak-suriye.png`)

**İçerik:**
- Sol blok: Irak haritası — Basra (kırmızı X 1914), Kut'ül-Amare (yeşil zafer rozetli 1916), Bağdat (kırmızı X 1917).
- Orta: "KUT'ÜL-AMARE KUŞATMASI" büyük stamp + minyatür kuşatma çizimi (sıra evler, dikenli tel halka).
- Sağ blok: Halil Paşa silüet portre + General Townshend silüet (esir alındı işareti — kırmızı zincir).
- Alt: Esir sayısı stamp "13.000 İNGİLİZ ESİR · 29 NİSAN 1916" + Bağdat'ın düşüşü tarihi.

---

## 8. Topyekûn Savaş ve Cephe Gerisi (`topyekun-cephe-gerisi.png`)

**İçerik:**
- Üst şerit: 4 küresel dert ikon grid'i — Abluka (gemi + dur işareti) · Karne (ekmek bonosu) · Sansür (siyaha boyalı gazete) · Salgın (kafatası 1918 İspanyol gribi).
- Sol-alt: Kadın işçi gravürü (fabrikada / hastanede) + "KADINLAR İŞ GÜCÜNDE" stamp.
- Orta-alt: Anadolu zorunlu göç haritası — küçük yaya kafileleri ok şeklinde.
- Sağ-alt: Üretim grafiği — silah üretimi yukarı, ekmek üretimi aşağı (basit eski okul çubuk grafik, sadece ink ve red).

**Vurgu:** Cephe yalnızca cephe değil — fabrika · tarla · ev.

---

## 9. Ateşkes ve Antlaşmalar (`ateskes-antlasmalar.png`)

**İçerik:**
- Sol blok: 30.10.1918 **Mondros Mütarekesi** — Limni adası minyatür harita + İngiliz ve Osmanlı bayrak silüetleri + "BOĞAZLAR AÇILDI · ORDULAR TERHİS" maddeleri.
- Orta blok: 11.11.1918 **Compiègne** — vagon silüeti (tarihi tren vagonu), Fransa · Almanya silüetleri.
- Sağ blok: 10.08.1920 **SEVR** büyük kırmızı stamp (yarı mürekkepli) + Anadolu paylaşım haritası — Yunan, Fransız, İtalyan, Ermeni, Kürt bölgeleri farklı tonlarda. Üstünde diagonal kırmızı bant: "TEPKİ · MİLLÎ MÜCADELE".
- Alt şerit: Versay (28.06.1919) küçük etiket, "Almanya'ya tazminat · Osmanlı için Sevr"

**Vurgu:** Bitiş değil, geçiş.

---

## Üretim Akışı

1. Brief'i kopyala → Codex / GPT image 2'ye yapıştır.
2. Genel prompt kalıbını başa ekle.
3. Üret. Çıktıyı `wwi_game/assets/infographics/<id>.png` olarak kaydet.
4. Oyunda kart açıldığında otomatik görünür. Eğer dosya yoksa slot gizlenir (kod hata vermez).

## Test

Tek bir infografik bile hazırsa, tarayıcıda ilgili durağa yaklaş → Durak Kartı → infografik görünür.

`canakkale.png` ile başlamanı öneririm — kaynağın en güçlü içeriği orada.
