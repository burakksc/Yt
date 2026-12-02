---
status: üretim
tarih: 2026-11-27
format: short 9:16, ~35 sn, EN ekran yazısı, seslendirme yok
---
# How Ottomans Painted on Water — Ebru (Short)
Kullanıcı isteği (2026-11-27): Pilates ile birlikte ikinci video, ebru. Talep ölçümü: ebru ortanca ~194K.

## Araştırma
- UNESCO Somut Olmayan Kültürel Miras, 2014 (ich.unesco.org/en/RL/00644): kitreyle koyulaştırılmış su, öd (ox gall) katılmış doğal boyalar yüzer, desen kâğıda alınır.
- İstanbul'da ilk ebru atölyeleri 1562–1575 (Nedim Sönmez'e atıfla); "Türk kâğıdı" ilk yazılı kayıt 1586.
- Fırça: at kılı + gül dalı (birden çok kaynak). Kalem/biz ile desen (lale vb.).
- Sahteciliğe karşı resmi belgelerde ebru: birden çok kaynak (tarih aralığı 15.–19. yy tartışmalı) → videoda tarih verilmedi.
- Kaynaklar: ich.unesco.org/en/RL/ebru-turkish-art-of-marbling-00644 · istanbultarihi.ist/631-ebru-in-istanbul · paper.gatech.edu/index.php/artifact/turkish-ebru-marbled-paper

## Üretim
- Komp. `EbruShort` → `video/src/videos/ebru/` (`scenes.json` prompt'lar). Aynı akış: `scripts/ai/wan_scenes.py` → ffmpeg 1080×1920 → `public/ebru/<id>.mp4`.
- Müzik: `make_music_bed.py --seconds 35 --bpm 72 --no-drums --whoosh 5,10,15,20,25,30 --seed 21`.
- **Durum (2026-12-01): TAMAM.** 7/7 klip, `out/ebru.mp4` (28 sn) render edilip kullanıcıya gönderildi. Not: e7 katibin başlığı Arap puşisine benziyor (Osmanlı kavuk/sarık değil) — istenirse yeniden üret; e4 damlalar şeffaf, e5 lale gerçek çiçek gibi.

## Kota planı (ücretsiz ZeroGPU ≈ 4 sahne/gün)
Gün 1: Pilates s5–s7 + Ebru e1 · Gün 2: e2–e5 · Gün 3: e6–e7 → iki video biter.
- **Seslendirme eklendi (2 Ara, kullanıcı: "E ses yok?"):** İngilizce anlatım Chatterbox (`LANG_ID=en`, `scripts/audio/chatterbox_tts.py`), `public/<video>/voice/<id>.wav`; `scenes.json`'da `narration` + `voiceSec`. Sahne = max(klip, ses+0,6 sn), klip `playbackRate` ile yavaşlar. Müzik 0,35, final `loudnorm I=-14` (ffmpeg, render sonrası). Tuzak: "Pilates" → "Pilots" okunuyor; "Pi-LAH-tees" yazımı çalıştı (s1). "forgers" → "foragers" → "to fight forgery".
- **e7 değişti (2 Ara, kullanıcı: "Kur'an gibi görünüyor"):** Ciltli sayfa + tezhip + Arap harfi = Mushaf çağrışımı. SDXL "yazan katip" ve "ferman" denemelerinde ısrarla açık kitap / tezhipli sayfa çizdi → dini çağrışım riski. Çözüm: insansız, yazısız yakın çekim — ebru kâğıdını kazıyan bıçak (`raw/e7-sdxl-d_s62.png` → `raw/e7-scribe.webp`). Şimdilik zoompan klibi (`public/ebru/e7-scribe.mp4`), bu gece Wan ile hareketli klip. Gönderilen: `out/ebru-yeni-son-sahne.mp4`.
- **Ders:** Osmanlı/İslam dönemi sahnelerinde Arap harfli kitap, tezhip, rahle gösterme (Kur'an algısı) — belge gerekirse yazısız/yakın çekim kullan.
- **2 Ara gece:** e7 Wan klibi bozuk çıktı (bıçakta diş/kabarcık, uçta alev) → `raw/e7-scribe-wan-bozuk.mp4`, kullanılmadı. Final e7 = zoompan (SDXL kare). **Ebru FİNAL:** `out/ebru-sesli.mp4` (= ebru-yeni-son-sahne.mp4, 48 kHz). Ders: Wan ince metal objeleri (bıçak) bozuyor; hareket istenirse kamera hareketi tarif et, obje hareketi değil.
