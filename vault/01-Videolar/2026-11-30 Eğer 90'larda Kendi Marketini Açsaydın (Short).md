---
status: üretim
tarih: 2026-11-30
format: short 9:16, ~47 sn, Türkçe seslendirme (Chatterbox) + müzik
---
# Eğer 90'larda Kendi Marketini Açsaydın? (Short)
Referans: "Senin Hikayen" — "Eğer 80'lerde Esnaf Lokantasında Çırak Olsaydın?" (11 dk, 16:9, 2D çizgi film illüstrasyon, "sen" anlatımı, ~60K). Aynı dizinin "80'lerde Sanayide Çırak" 720K, "90'larda Sanayide Kendi Dükkânını Açsaydın" 474K; "80'lerde Mahallenin Bakkalı" zaten var (100K) → bakkal yerine **90'larda market** + zincir market finali.
Kullanıcı seçimleri: 90'lar · Shorts 9:16 ~45 sn · Türkçe ses testi.

## Araştırma
Migros 1991 halka arz; CarrefourSA 1993 ilk hipermarket; Metro 1990, Makro 1991, Kipa 1994; BİM ve Şok 1995 (ekonomigazetesi, paradergi, Bilkent arşivi). 90'lar yüksek enflasyon → etiket değişimi.

## Sahneler
`video/src/videos/market90/scenes.json`: açılış → 06:00 kepenk/ekmek/süt → raf (eski öne) → hal → veresiye defteri → enflasyon etiketleri → gece kasa → karşıya zincir market + "Sen olsan ne yapardın?"
Görsel stil: sıcak, el çizimi 2D çizgi film; kendi karakterimiz (bıyıklı genç esnaf, beyaz gömlek + bej yelek) — referansın karakteri kopyalanmadı.

## Ses (Chatterbox Multilingual, MIT)
- Kurulum: `~/.venvs/tts` (python venv) `pip install chatterbox-tts "setuptools<81"` (perth filigranı pkg_resources ister). Betik: `scripts/audio/chatterbox_tts.py` (`SEED` env). CPU'da ~5 sn ses ≈ 15–25 sn.
- Doğrulama: faster-whisper small (numpy giriş; av sürüm hatası yüzünden dosya yolu verme).
- Tuzaklar: uzun yıl ("bin dokuz yüz doksan dört") bozuluyor → "Doksan dört yılındayız"; "altıda" → "Saat altı"; "Kâr küçük"/"Kazanç az" bozuluyor → "Para az"; bazen cümle sonuna anlamsız kuyruk ekliyor → Whisper ile kontrol, farklı SEED ile yeniden üret.
- Ses önizlemesi `out/market90-ses-onizleme.mp3` (47 sn) kullanıcıya gönderildi, onay bekleniyor.
- Komp. `Market90Short` (`video/src/videos/market90/index.tsx`): sahne süresi = ses + 0,7 sn; klip `public/market90/<id>.mp4` varsa oynar, yoksa TASLAK kartı (emoji). Taslak `out/market90-taslak.mp4` (48 sn) gönderildi. Kota dolu olduğu için FLUX görseli de üretilemedi (30 Kas 17:20 UTC).

## Kalan
8 AI klip (FLUX → Wan 2.2). Kota: Ebru'nun 6 klibi önce (hatırlatma 30 Kas 21:21 UTC), sonra market.
- **Kotasız görsel yolu (30 Kas):** `scripts/ai/setup_sdxl.sh` + `sdxl_generate.py` (SDXL base + SDXL-Lightning 4 adım, Open RAIL++-M, CPU, 768×1344 ≈ 40 sn/görsel). 1. tur "hand-drawn 2D" prompt'u renksiz boyama kitabı gibi çıktı → "colorful digital cartoon, full color, flat colors, cel shading" ile renkli oldu. Kusur: tabelalarda anlamsız yazı, katı poz. Test `out/market90-gorsel-test.jpg` gönderildi.
- **Kullanıcı kararı (1 Ara):** Görsel stil **B** (`raw/m1-sdxl-b_s12.png`: renkli dijital çizgi film, düz renk, cel shading). → Tüm ilk kareler SDXL ile bu stilde (`scenes.json` içindeki `sdxl` prompt'ları, seed 12), `raw/<id>.webp` olarak kaydediliyor; `wan_scenes.py` webp varsa FLUX'u atlar → ZeroGPU kotası sadece Wan hareketine gider. m1 = onaylı B görseli.
- **İlk kareler seçildi (1 Ara):** 8/8 `raw/<id>.webp` (SDXL, B stili). Yeniden üretilenler: m6 (v2 s21, etiket tabancası), m8 (v2 s21, dev market + balon + kalabalık; esnaf yok), m5 (v3 s32, tek kişi: tezgâhta defter). m2 ilk sürüm kaldı (kepenk çizilemedi; ekmek tepsisi). Özet `out/market90-kareler.jpg` gönderildi.
- SDXL dersleri: iki kişiyi bir sahnede çizmekte zayıf → tek kişilik kompozisyon yaz; aksiyonu prompt'un başına koy; tabelalarda anlamsız yazı çıkar; m6'daki kırmızı kutu bir markayı andırıyor → yayından önce bulanıklaştır/kırp.
- **Bash tuzağı:** `while read` döngüsünde `ffmpeg` stdin'i yer → dosya adının ilk harfleri düştü. Döngüde `ffmpeg -nostdin` ve python'a `</dev/null` ver.
- **Klipler (1 Ara 21:35 UTC):** m1, m2 hazır (Wan çizgi film stilini korudu). m3–m8 kota bekliyor (~3/gün → 2 gün). Komp.: klip 5 sn, sahne ses+0,7 sn → `playbackRate = min(1, 4,9 sn / sahne)` ile klip sahneyi doldurur.
- **2 Ara gece:** m3, m4, m5 klipleri hazır (m4'te kasa kaldırma çok iyi). 5/8. Kalan m6, m7, m8.
- **FİNAL (3 Ara 22:10 UTC):** 8/8 klip (m6 yorgun alın silme, m7 göz ovma, m8 kalabalık — iyi). m6'daki kola logosunu andıran kırmızı kutu ffmpeg boxblur ile bulanıklaştırıldı (bölge 470,1560 180×280; bulanıksız kopya `raw/m6-labels-upscaled-unblurred.mp4`). `out/market90.mp4` 48,1 sn, 48 kHz, -14 LUFS, TASLAK yok. Kullanıcıya gönderildi.
