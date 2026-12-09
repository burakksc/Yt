---
tags: [video, cozy, 4k]
durum: teslim edildi (2026-12-09)
---
# Cozy Kulübe Şömine (1 saat, 4K)
- Kaynak: kullanıcının ChatGPT görseli → hatalar düzeltilerek SDXL ile 4 varyasyon; kullanıcı **seed 44**'ü seçti.
- Düzeltmeler: sağdaki dolaptaki ikinci ateş → inpaint ile kapalı dolap/odunluk; boyalı ateş karartıldı, yerine gerçek ateş klibi (fire_loopA, sadece odunsuz üst alev kısmı, şömine ağzına kırpılı).
- Hareket: pencerelerde kar, mum titremesi, ateş ışığı, kıvılcımlar, hafif kamera nefesi. Comp: `CozyCabin44` (`video/src/videos/cozy-cabin/CozyCabin.tsx`).
- Ses: sentetik ateş (make_fire_ambience.py, piyanosuz, hiss 0, pops 0.12, roar 0.5) — telifsiz.
- Üretim: `scripts/queue/run_cabin44.sh` (idempotent) → `scripts/ambience/make_comp_1h.sh`.
- Ders: kamp ateşi klibinin odunları şöminede de çapraz çubuk gibi görünür → klibin sadece odunsuz üst alev bandını kullan.

## v2 ses (2026-12-09)
- v1 sentetik ateş → "ses kötü". Gerçek kayıt örnekleri (A–D) → "çok yüksek"; yumuşatılmış (E–G) → "uğultu çok fazla"; uğultusuz (H–J) → "çok yüksek ve rahatsız edici".
- Seçilen **M**: fısıltı kadar kısık gerçek ateş (BigSoundBank s2855 CC0; highpass 250 Hz, sert limiter, ortalama −44 dB) + Mixkit "Silent Descent" piyano (Eugenio Mininni, Mixkit Music Free License; ortalama −36 dB), parça sonrası 40 sn sessizlik.
- Ders: bu kullanıcı için cozy ses = çok kısık, uğultusuz, çıtırtısı bastırılmış; piyano iyi karşılanıyor.

## v3 (2026-12-09) — teslim
- Kar artık sadece cam arkasında (glass_mask.png). Döngü: video/out/keep/cabin44_loop.mp4.
- Ses: kullanıcı "Kar fırtınası"nı seçti → BSB 2855 ateş (CC0) −46 dB + Mixkit sfx 1153 "Blizzard cold winds" (lowpass 1500) −34 dB. Script: scripts/queue/run_cabin44_blizzard.sh. 391 MiB.
