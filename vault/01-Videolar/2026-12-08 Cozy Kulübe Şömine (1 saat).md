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
