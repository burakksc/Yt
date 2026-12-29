---
tags: [video, cozy, ambiyans]
durum: gönderildi
tarih: 2026-12-28
---
# Cozy Çatı Katı — New York (4K, 1 saat)
- Kaynak görsel: kullanıcının kendi fotoğrafı (teras, NYC silueti). Plate: alevler OpenCV inpaint → `roof_plate_v2.png`, 4K için Real-ESRGAN → `roof_plate_4k.jpg`.
- Hareket: Mixkit gerçek alev klipleri (TV şöminesi 17158, mumlar 48919) screen blend + relight; bulut, uçak, pencere ışıkları, uçak ikaz ışığı, ısıtıcı, ampuller, perde esintisi, buhar, kamera nefesi. 60 sn kusursuz döngü × 60.
- Ses (kullanıcı seçti "C + ince piyano"): Mixkit SFX 2678 (gece şehir), 2658 (rüzgâr), 1329 (ateş çıtırtısı, çok kısık) + Mixkit müzik "Silent Descent" (Eugenio Mininni), -26 LUFS.
- Kontrol (kullanıcı: "göndermeden saniye saniye kontrol et"): 1800 döngü karesi blok bazlı tarandı → 791. karede boyanmamış siyah bölge bulundu ve yeniden render edildi; 3600 saniyenin her biri döngü karesiyle eşleşti; ses boşluk/sıçrama yok.
- Script: `scripts/queue/run_roof_1h.sh`, glitch tarayıcı `scripts/queue/fix_frames.py`.

## Ses v2 (2026-12-29)
- Kullanıcı: ilk ses (şehir+rüzgâr+ateş+piyano) "kötü". 4 seçenek görüntü üstünde dinletildi → **A: "Bossa Antigua" (Kevin MacLeod, CC BY 4.0)**, "biraz daha kısık": -25 LUFS, altında -19 dB şehir uğultusu (Mixkit 2678). 275 sn kusursuz müzik döngüsü.
