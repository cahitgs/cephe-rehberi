# INTRO_VOICE — Açılış Seslendirme Metni

Toplam süre: **36 saniye**, 30 fps, 1080 frame.

Aşağıdaki metin sahne zamanlamasıyla hizalandı. Sen kayıt yaptıktan sonra dosyayı `intro/public/voice.mp3` olarak kaydet — Remotion bu dosyayı introda otomatik kullanır (script'e ekleyeceğim adım: `<Audio>` etiketiyle).

## Tam metin (kesintisiz okuma)

> **[0:00 — 0:03]** *(sessiz · classified bar açılır)*
>
> **[0:03 — 0:11]** *(başlık görünürken)*
> Bin dokuz yüz on dört. Bin dokuz yüz on sekiz.
> Cephe Rehberi.
>
> **[0:11 — 0:16]** *(altyazı yazılırken)*
> Saha tarihçisinin günlüğünden — dokuz cephe, bir savaş, çoğul anlatılar.
>
> **[0:16 — 0:27]** *(harita ve mühürler tek tek vururken)*
> Saraybosna. Boğazlar. Marne. Çanakkale. Erzurum. Anadolu. Bağdat. Mondros. Sina.
> Her durakta, savaş başka bir yüzünü gösterir.
>
> **[0:27 — 0:32]** *(göstergeler animasyonu)*
> Toplum morali, kaynak dengesi, diplomatik gerilim.
> Her seçim, üç sütuna birden yazılır.
>
> **[0:32 — 0:36]** *(end card — Başla mühürü)*
> Saha tarihçisi seni bekliyor.

## Sahne sahne tempo

| Süre | Sahne | Söylenen | Not |
|---|---|---|---|
| 0:00-0:03 | Classified bar | — | Sessiz; sadece atmosfer |
| 0:03-0:08 | Tarih damgası | "1914 — 1918" | Stencil, kısa |
| 0:08-0:11 | Başlık | "Cephe Rehberi." | Vurgulu, sakin |
| 0:11-0:16 | Altyazı | "Saha tarihçisinin günlüğünden — dokuz cephe, bir savaş, çoğul anlatılar." | Daktilo hızında |
| 0:16-0:24 | Harita / mühürler | "Saraybosna. Boğazlar. Marne. Çanakkale. Erzurum. Anadolu. Bağdat. Mondros. Sina." | Her isim yaklaşık 0.9 sn — mühür düşüşüyle senkron |
| 0:24-0:27 | Harita kapanış | "Her durakta, savaş başka bir yüzünü gösterir." | Yumuşak |
| 0:27-0:32 | Göstergeler | "Toplum morali, kaynak dengesi, diplomatik gerilim. Her seçim, üç sütuna birden yazılır." | Net |
| 0:32-0:36 | Başla mühürü | "Saha tarihçisi seni bekliyor." | Davetkâr, sakin biten |

## Ton

- **Düşük tempolu, derinden konuşan ses** — bir arşiv anlatıcısı gibi
- Drama yok, propaganda yok — tarihçi tonu
- "Bin dokuz yüz on dört" gibi rakam okurken yavaş; tarih hissi katsın
- Şehir/cephe isimlerini söylerken her birinden sonra **kısa duraklama** (~0.4 sn)

## Çıktı

- Tercih: `MP3` 192 kbps stereo
- Yedek: `WAV` 44.1 kHz
- Konum: `intro/public/voice.mp3`

## Müzik

İntro'nun arka planında oyunda kullanılan ambient (`wwi_game/public/assets/audio/ambient.mp3`) loop olarak çalabilir. Sen ister kullan ister boş bırak — script'i hazırladığımda hem ambient + VO hem sadece VO destekli iki versiyon olacak.

## Sonraki adım

1. Bu metni kaydet (kendi sesin / başka biri / TTS — fark etmez)
2. `intro/public/voice.mp3` olarak yerleştir
3. Bana haber ver — `<Audio>` etiketini scriptte aktive ederim ve gerekirse zamanlamada milimetrik ayar yaparız.
