---
status: üretim
tarih: 2026-11-27
format: short 9:16, ~35 sn, EN ekran yazısı, seslendirme yok
---
# How Pilates Was Invented (Short)
Kullanıcı isteği: "Pilates nasıl bulundu" videosu, AI hareketli görsel yöntemiyle (FLUX → Wan 2.2).

## Araştırma
- Belgeli: 1883 Almanya doğumlu, hastalıklı çocuk (astım, raşitizm, romatizmal ateş — çok tekrarlanıyor, birincil belge zayıf); WWI'da İngiltere'de "enemy alien" olarak gözaltı (Lancaster → 1915 Knockaloe, Man Adası); 1926 New York, 939 8th Ave stüdyo; yöntemin adı "Contrology"; dansçılar müşteri.
- Belgesiz: hastane yataklarına yay bağlama (Knockaloe vakfı: kanıt yok) → videoda "THE STORY GOES…". 1918 grip efsanesi → kullanılmadı.
- Kaynaklar: en.wikipedia.org/wiki/Joseph_Pilates · nationalgeographic.com/premium/article/exercise-prisoner-war-camp-pilates · knockaloe.im/profile_428812.html · popsci.com/health/how-pilates-started/

## Üretim
- Komp. `PilatesShort` → `video/src/videos/pilates/` (`scenes.json` = prompt'lar). Üretim: `python3 -I scripts/ai/wan_scenes.py video/src/videos/pilates/scenes.json video/public/pilates/raw` (yapılanları atlar) → ffmpeg 1080×1920 30 fps → `public/pilates/<id>.mp4`.
- Müzik: `make_music_bed.py --seconds 35 --bpm 84 --whoosh 5,10,15,20,25,30 --seed 11`.
- Durum (2026-11-29): 7/7 sahne hazır, tam render `out/pilates.mp4` (35 sn) kullanıcıya gönderildi. Kota: 5 sn klip ≈ 65–76 sn GPU; günlük ücretsiz kota ≈ 3–4 klip.
- Yayında: "değiştirilmiş veya sentetik içerik" işaretlenecek; ekranda "AI reconstruction" etiketi var.
- **Seslendirme eklendi (2 Ara, kullanıcı: "E ses yok?"):** İngilizce anlatım Chatterbox (`LANG_ID=en`, `scripts/audio/chatterbox_tts.py`), `public/<video>/voice/<id>.wav`; `scenes.json`'da `narration` + `voiceSec`. Sahne = max(klip, ses+0,6 sn), klip `playbackRate` ile yavaşlar. Müzik 0,35, final `loudnorm I=-14` (ffmpeg, render sonrası). Tuzak: "Pilates" → "Pilots" okunuyor; "Pi-LAH-tees" yazımı çalıştı (s1). "forgers" → "foragers" → "to fight forgery".
- **Telaffuz (3 Ara):** Kullanıcı: 4 yazım denemesinin hiçbiri doğru değil. Sözlük: Merriam-Webster pə-ˈlä-tēz, Britannica /pəˈlɑːtiz/ — Chatterbox yazımdan bağımsız yanlış söylüyor. Commons'ta gerçek kayıt var: `File:En-us-Pilates.ogg` (Sylvanmoon, CC BY-SA 4.0) ama upload.wikimedia.org 429 verdi, indirilemedi. Çözüm: anlatımdan isim tamamen çıkarıldı (s1 "One of the world's most popular workouts…", s2 "Its inventor, Joseph…", s7 "…the whole world knows it by his name." — kuyruk Whisper kelime zamanıyla kesildi). **FİNAL:** `out/pilates-final.mp4` (38 sn, 48 kHz, -14 LUFS).
- **Ders:** TTS'in yanlış söylediği özel isimleri anlatımda kullanma; ekranda yaz. Whisper telaffuzu düzelterek yazar — telaffuz kontrolünde Whisper'a güvenme, kullanıcıya dinlet.
