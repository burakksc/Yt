---
tags: [skill-feedback]
skill: yt-video
date: 2026-12-09
type: correction
---
Kulübe 44 (1 saat cozy): kullanıcı "görüntüler güzel fakat ses kötü". Ses `make_fire_ambience.py` ile tamamen sentetikti.
Ders: cozy videolarda ateş sesi **gerçek kayıt** olmalı (BigSoundBank CC0 fireplace s2855/s2856, Mixkit SFX 1329/1330) → `make_fire_from_samples.py`. Render'dan önce 40 sn ses örnekleri gönder, kullanıcı seçsin.
BigSoundBank sayfaları Cloudflare 403 veriyor; mp3 doğrudan çalışıyor: https://bigsoundbank.com/UPLOAD/mp3/<id>.mp3

## Kar içeride yağıyor gibi (2026-12-09)
Pencere dikdörtgenine kar çizmek çerçeve ve duvar üstüne de düşürür → "kar evin içinde yağıyor". Çözüm: görselden cam pikselleri maskesi (mavi>kırmızı, parlak) → `glass_mask.png`, kar katmanına CSS mask. Hep böyle yap.
