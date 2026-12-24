---
name: yt-anti-algorithm
description: Her Short/video yayına çıkmadan önce iki şeyi kontrol eder - (1) YouTube'un "inauthentic content" (seri üretim, şablon, tekrarlayan içerik) para kazanma kuralına takılmamak için videonun gerçekten özgün olması, (2) Shorts algoritmasına uyum (ilk 1 sn kanca, döngü, izlenme süresi, başlık). Kullanıcı "anti algoritma", "anti antialgorithm", "algoritmaya takılmasın", "seri üretim gibi durmasın", "monetizasyon gitmesin", "tekrar eden içerik", "AI slop" dediğinde ve yeni bir Short üretilirken (yt-video/yt-shorts sonrası, yt-publish öncesi) kullan.
metadata:
  version: 1.0.0
---
# Anti-algoritma kontrolü (özgünlük + Shorts uyumu)

Amaç kuralı atlatmak DEĞİL: videoyu gerçekten özgün ve izlenir yapmak. YouTube'un kuralı
(2025-07-15'ten beri "inauthentic content"): şablonla, videolar arası çok az farkla, kolayca seri
üretilebilen içerik para kazanamaz. Aynı anlatımla sadece yüzeysel farklı slayt/hikâye videoları örnek
olarak geçiyor. AI kullanmak tek başına sorun değil; sorun özgün katkı olmaması.
Kaynak: support.google.com/youtube/answer/1311392 (YPP politikaları) - yayın öncesi metni bir kez aç, güncel mi bak.

## Önce hafıza
- `vault/02-Kanal/Kanal Analizi 2026-12-08.md` (ne tuttu, ne tutmadı)
- `vault/02-Kanal/Lisans ve Para Kazanma Kuralları.md`
- Son 5 video notu (`vault/01-Videolar/`): aynı kalıp, aynı açılış, aynı müzik üst üste mi?

## Adımlar
1. **Seri kıyası:** son 5 Short ile yan yana koy. Şunlardan en az 3'ü bu videoda farklı olmalı:
   açılış cümlesinin kalıbı · sahne sayısı/tempo · görsel dil (çizim / gerçek foto / harita / diyagram) ·
   renk paleti · bitiş sorusu kalıbı · başlık kalıbı. Aynıysa senaryoyu/sahneyi değiştir, sonra devam et.
2. **Özgün katkı:** videoda kanala ait en az bir şey olmalı: kendi hesap/karşılaştırma (ör. "1,670 km/h = ses hızından hızlı"),
   kaynaklar arası çelişkiyi açıklama, efsane ile kanıtı ayırma, kendi çizimimiz/animasyonumuz. "Wikipedia'yı okuma" yetmez.
3. **Gerçek ve kaynak:** her rakam en az bir güvenilir kaynakta doğrulandı; tartışmalı olan "scientists think / some say" ile verildi;
   açıklamada Sources satırı var. Görsel kaynağı ve lisansı (NASA PD, CC-BY atıf...) açıklamada yazılı.
4. **İlk 1 saniye:** ilk kare tek başına merak uyandırıyor mu (tek, net, çarpıcı nesne), ilk cümle soru ya da şok iddia mı?
   Başlık ekranda ilk 0.3 sn'de görünüyor mu?
5. **Tutma:** her 3–6 sn'de görsel değişiyor ya da hareket ediyor (slayt hissi yok); boş/durağan sahne yok;
   süre ≤60 sn, tercihen 40–55 sn; sondaki soru yorum davet ediyor.
6. **Döngü (loop):** son sahne/son cümle başa bağlanabiliyorsa bağla (ör. son kare = ilk karenin hali), Shorts tekrar izlenmeyi sayar.
7. **Ses:** anlatıcı + kısık müzik (yt-shorts kuralı); aynı müzik çok üst üste ise not düş (şu an tek yatak: Clean Soul).
8. **Başlık/açıklama:** emoji + #shorts; son 5 başlıkla aynı kalıp değil; açıklama 2–3 cümle özgün özet (kopyala-yapıştır değil).
9. **Studio beyanı:** sentetik içerik: Evet (AI ses/görsel varsa). Çocuklara özel: Hayır. Bu beyan saklanmaz, her zaman doğru verilir.
10. Sonucu teslim mesajına tek satır yaz: "Anti-algoritma: ✓ özgünlük (farklı olanlar: …) ✓ kanca ✓ döngü / ✗ …".

## Kalite kriterleri
- Son 5 videoyla en az 3 boyutta fark listelenmiş.
- En az 1 özgün katkı cümlesi adıyla gösterilmiş.
- Tüm rakamların kaynağı ve görsellerin lisansı açıklamada.
- İlk kare + ilk cümle kontrol edilmiş (kareye bakarak).
- Kural "atlatma" yöntemi önerilmemiş (sahte çeşitlilik, metadata oyunu, beyanı gizleme YOK).

## Sonra
- Video notuna "Anti-algoritma" satırı ekle (vault-memory). Aynı kalıp 3. kez tekrarlandıysa `retro` ile not düş.
- Sıradaki: `yt-publish`.

## Öğrenilenler
- 2026-12: "Ya … olsaydı?" formatı (Dünya dursaydı, -100°C) en iyi tutanlar; seri olarak devam ediliyor → seri içinde de açılış ve görsel dili değiştir.
- Kullanıcı slayt hissini sevmiyor; gerçek foto kullanılırsa üstüne mutlaka hareketli katman.

## Changelog
- 1.0.0 (2026-12-24): ilk sürüm — kaynak: kullanıcı isteği ("anti antialgorithm ekle", "skill olarak"), YouTube inauthentic content politikası (2025-07), kanal analizi.
