---
tags: [stil, shorts]
tarih: 2026-12-09
---
# Çizgisel (flat vektör) Short stili — kullanıcının istediği
Kullanıcı (2026-12-09): "İlk videolarımız çizgiseldi, sonra daha az dikkat çekici slayt işine döndük. Eskisi gibi çizgisel istiyorum."
Referans (kanalda): Snowflake 6 sides (QZ9H1LsSBB0) = `KarTanesiShortEN`, -100°C (YMd0nNxN14g) = `Eksi100EN`, Istanbul underground (Z3F6kfZoJvc) = `IstanbulAltiShortEN`. Kod: `video/src/videos/kar-tanesi`, `eksi-100`, `istanbul-alti`.

Özellikler (karelerden):
- Görseller **kodla çizilmiş düz vektör/SVG** (AI fotoğraf değil): kar tanesi, molekül, şehir silueti, elektrik direkleri, harita çizgileri, sarnıç sütunları.
- Koyu lacivert/siyah gece zemini, yağan kar noktaları, alt kısımda yumuşak tepe/zemin.
- Üstte büyük kalın başlık (bazı kelimeler sarı), altında **FACT / MYTH / MAYBE** rozetleri.
- Altta kelime kelime altyazı, vurgulu kelime sarı.
- Diyagram öğeleri: −2 °C etiketi, "=" / "≠", numaralı kırmızı hap etiket (1 · HUMANS), harita pinleri.
- Sahneler animasyonlu (çizgiler, nesneler hareket ediyor) — slayt+zoom değil.

## 2026-12-09 — kullanıcı çizgisel (kodla çizilmiş) stili BEĞENMEDİ
- Yeni seçim: **düz gradyan** (modern flat vector, yumuşak gradyanlar, geometrik, parlak vurgular). SDXL stil öneki:
  "modern flat vector illustration with soft gradients, geometric shapes, glowing accents, clean minimal style, no text, no letters, no faces"
- Slayt gibi durmasın: her sahnede hareket (yavaş itme/pan, kar/sis/ışık efekti) + başlık/rozet + kelime altyazı.
- Elenenler: çizgi roman, noir, yağlı boya, dosya panosu, kâğıt diorama, retro poster, anime, suluboya, sinematik 3D, gravür, kil.

## Hareket denemeleri (2026-12-09)
- Düz gradyan AI görsel + kamera kaydırma da reddedildi: "yine hareketsiz slayt gibi".
- 4 yol denendi (Baychimo giriş sahnesi, `StyleDemos.tsx`):
  1. 2.5D derinlik parallax (Depth Anything V2 Small, Apache-2.0 → `scripts/media/parallax25d.py`).
  2. AI resimden videoya (Wan 2.1): yapılamadı — HF ücretsiz kota token istiyor, burada GPU yok, disk ~3 GB.
  3. Tamamen kodla çizilmiş hareketli vektör (gradyan gökyüzü, sallanan gemi, kayan buzlar, kar).
  4. Mixkit gerçek stok video (720p; 1080 403 veriyor).
- Kullanıcının seçimi bekleniyor.

- Mix stili (demo 3+4) seçildi. Stok klipler video/public/gizem/stock/mk_<id>.mp4 (gitignore; indirme: https://assets.mixkit.co/videos/<id>/<id>-720.mp4). Baychimo: 48402, 34870, 27228, 25244, 1089, 27377 (kar, screen blend). Kod: MixKit.tsx, BaychimoMix.tsx.
