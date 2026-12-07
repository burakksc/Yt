---
tags: [handoff]
tarih: 2026-12-06
---
# Devir notu (oturum sonu)

## Teslim edilenler
- N cozy v3 (göl ateş çukuru) gönderildi, kullanıcı beğenmedi → ASKIDA / en sona.
- Short: Isdal Woman (52 sn) gönderildi. Short: "En eski Noel pazarı" gönderildi, beğenilmedi → askıda.
- Gates of Hell, Isdal Woman: yayın metinleri sohbette verildi (Yayın Metinleri dosyasına eklenmedi).

## Süren iş
- **Oyun gerçekçiliği Short'u** (`game_realism`, comp `GizemGameReal`): ses+görsel hazır, render başlatıldı (`out/ready/game_realism.mp4`). Bitmediyse yeniden: `cd video && npx remotion render GizemGameReal out/gm_raw.mp4 --concurrency=2` → ffmpeg crf 23 → out/ready. Başlık fikri: "How Do Video Games Look So Real Now?". Kaynaklar: NVIDIA DLSS 5, IEEE Spectrum, NVIDIA UE5 blogu, Digital Trends. Photogrammetry anlatılmadı.

## Bekleyen
- Dyatlov Short: senaryo vault'ta (`2026-12-06 Dyatlov (Short).md`), stories.json'da `dyatlov` var; temizlikte görseller silindi → görselleri yeniden üret (prompts.json duruyor), ses wav'ları duruyor, comp `GizemDyatlov`.
- Kullanıcı "Manager'ı güncelle" dedi; ne olduğu belirsiz (projede "manager" yok) → sor.
- Noel şehirleri (Strazburg…), Evli Christmas, M ocak sahnesi: karar bekliyor.

## Kurallar (bu oturum)
- Shorts ≤60 sn (47 sn sınırı yok). Çarpıcı ilk kare. Gerçekçi foto, yüzsüz.
- Ateşli cozy sahnede bindirme hack'i yapma; tam kare gerçek ateş ya da ateşsiz.
- Kullanıcı "olmamış" derse hangisi olduğunu sor.
- Aynı anda tek render; kalan süreçleri pkill ile temizle.

## 2026-12-07
- Kullanıcı 3 Short istedi: woolpit, max_headroom, kaspar_hauser (zincir: /tmp/chain3.sh → make_short.sh). Sonra "Doğada hayatta kalma serisi" video fikri.
- Kullanıcı: önceki gizem listelerinin çoğunu zaten yapmış; yeni konu önerirken az bilinenlere bak.
