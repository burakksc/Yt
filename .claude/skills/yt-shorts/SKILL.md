---
name: yt-shorts
description: Long-form videodan veya sıfırdan YouTube Shorts (9:16, ≤60 sn) üretme - en iyi anları seçme, dikey yeniden düzen, altyazı. "Shorts yap", "kısa video", "dikey versiyon", "reels/tiktok" denildiğinde kullan.
metadata:
  version: 1.0.0
---
# YT Shorts

## Önce hafıza
- Kaynak video notu (senaryo + analiz: hangi bölüm en çok izlendi?), `Marka Rehberi` (Shorts vurgu rengi), `Hook Kalıpları`.

## Adımlar
1. Kaynaktan 2–3 aday an seç: kendi başına anlaşılır, tek fikir, güçlü ilk cümle.
2. Her aday için mini senaryo (`yt-script` Shorts yapısı).
3. Remotion: `video/src/videos/<slug>/shorts/<n>.tsx`, 1080×1920, `ShortsHook` bileşeniyle açılış. Long-form sahne bileşenlerini yeniden kullan, yeniden yazma.
4. Altyazı: `remotion-captions` skill'i; büyük, kelime-kelime vurgulu, üst/alt 250px dışında.
5. Kontrol kareleri al (ilk kare = hook mu?) → render.

## Kalite kriterleri
- İlk karede hook metni okunur.
- ≤ 60 sn; son cümle başa döngü yapıyor.
- Altyazılar güvenli alanda.

## Sonra
Kaynak video notuna "Shorts" alt başlığıyla link + kendi video notu (`format: short`). `vault-memory` → `retro`.

## Öğrenilenler
- (henüz yok)

## Changelog
- 1.0.0 (2026-11-13): ilk sürüm.

## Güvenli yayın standardı (zorunlu, 2026-11-21)
Her teslim `vault/02-Kanal/Güvenli Yayın Standardı.md` ve `Yayın Öncesi Kontrol Listesi.md` ile uyumlu olmalı: önce kamu malı/CC0 görsel, sonra CC BY; sahne sahne atıflı açıklama (`scripts/media/gizem_credits.py <slug> --nolinks`); AI/sentetik etiketi; başlık yanıltıcı değil; teslimde risk özeti. Lisansı doğrulanamayan görsel kullanılmaz.

## Hızlı yol (2026-12-06)
`scripts/shorts/make_short.sh <slug>`: stories.json + prompts.json hazırsa ses → görsel → hazırlık → render (crf 23, tek adım) → faststart remux. Aynı anda tek render; Shorts ≤60 sn.

## Kural (2026-12-08, kullanıcı)
- Her Short **10 sahne / 10 görsel**; kısa cümleler (sahne başı ~3–5 sn).
- Başlıkta emoji + `#shorts`.

## Kural: uzun işleri bitene kadar takip et (kullanıcı, 2026-12-08)
- Render/görsel üretimi gibi uzun işleri başlatınca **ya turu bitene kadar açık tut** (≤590 sn bekleme döngüleri) **ya da arka planda bekçi ajan başlat**: kuyruk ölürse (konteyner yeniden başlatma, Chrome zaman aşımı) yeniden başlatır, bitince haber verir.
- Kuyruk scriptleri idempotent olmalı (scripts/shorts/make_short.sh, scripts/queue/run_*.sh).
- Aynı anda tek ağır iş (bir render veya bir SDXL); ikisi birden bellek yetmezliği yapar.
- Biten her videoyu hemen kontrol edip gönder; kullanıcı "biten var mı" diye sormak zorunda kalmasın.

## Kural (2026-12-09): arka plan müziği + görsel stil
- **Shorts müziği dönüşümlü (kullanıcı 2026-12-09: "bir Q bir O"):** `scripts/shorts/next_bed.py` sıradakini seçer (cristales ↔ clean_soul); gizem_build.py bunu stories.json[slug].bed'e otomatik yazar ve kredi satırını basar. Özel (çizgisel) comp'larda da `next_bed.py` çalıştırıp o bed'i kullan. Clean Soul = Kevin MacLeod (incompetech.com) CC BY 4.0 → açıklamaya atıf ZORUNLU.
- Eski varsayılan: Mixkit "Cristales" (Eugenio Mininni, Mixkit Music Free License) → `video/public/gizem/bed_cristales.m4a` (ortalama −39 dB'e normalize, `volume={1} loop`). Kullanıcı ritimli/lo-fi/chill parçaları reddetti; "çok sakin" istiyor. Açıklamaya: `Music: "Cristales" by Eugenio Mininni (Mixkit).`
- İstisna: yılan zehri Short'u (`SnakeLine`) için kullanıcı "Relax Beat" (Arulo) seçti.
- **Görsel stil:** AI foto + zoom (slayt) yerine **çizgisel/vektörel** kodla çizilmiş SVG sahneler (KarTanesiShort tarzı). Referans: `vault/03-Bilgi/Çizgisel Short Stili.md`, örnek kod `video/src/videos/gizem/SnakeLine.tsx`.

## Müzik seviyesi (2026-12-13)
- Kullanıcı: "altta müzik yok". Bed dosyaları -39 dB ortalamaydı (anlatıcı ~-20 dB) → telefonda duyulmuyor. bed_cristales ve bed_clean_soul +8 dB yapıldı (ortalama -31 dB). Bundan sonra bed bu seviyede.
- Cristales kaynağının ilk ~90 sn neredeyse sessizdi (-55/-60 dB) → Shorts boyunca müzik duyulmuyordu. bed_cristales.m4a: 95–282 sn kesildi, dynaudnorm + ortalama -31 dB. Yeni bed eklerken ilk 60 sn seviyesini 5 sn pencerelerle ölç.

## Müzik seviyesi 2 (2026-12-15)
- Kullanıcı: "Muzik cok yuksek sesli, biraz kis". LineKit bed volume 1 → 0.5 (~-6 dB). Tüm vektör Shorts için geçerli; yeni bed eklerken bu seviyeyi koru.
- 2026-12-15: "Proverbs müziği hâlâ yüksek" → Cristales dosyası Clean Soul'dan 4,4 dB yüksekti; Cristales -8 dB (ortalama -34,6). Videoda müzik aralarda ~-47/-50 dB, ses ~-24 dB.
- 2026-12-15: Kullanıcı: "hâlâ yüksek, şarkıdan inleme sesi geliyor" → **Cristales rotasyondan ÇIKARILDI** (inleme gibi ses). Shorts artık hep Clean Soul; dosya ayrıca -6 dB kısıldı. Yeni bed seçilene kadar rotasyon yok.
- 2026-12-24: Kullanıcı: "alttaki müzik çok az duyuluyor". bed_clean_soul.m4a +8 dB (dosya ortalaması -37 → -28 dB; LineKit volume 0.5 kaldı). Konuşma aralarında müzik ≈ -40 dB, konuşma ≈ -24…-28 dB. Bu seviyeyi koru; daha da kısma.

## Kural: gerçek kişi fotoğrafı yok (kullanıcı, 2026-12-29)
- Shorts ve tüm videolarda gerçek/tanınabilir insan fotoğrafı kullanma (kamu malı olsa bile). İnsan gerekiyorsa çizim silüet/ikon kullan. Fotoğraflar: manzara, nesne, uydu/uzay.

## Kural: yayın metni teslimi (kullanıcı, 2026-12-31)
- Her video **ayrı ayrı** gönderilir; videonun hemen altına o videonun metinleri gelir.
- Üç ayrı kod bloğu: **Başlık**, **Açıklama** (tam metin: açıklama + kaynak + Visuals/Voice/Music + footer + hashtag, tek blokta, hiçbir şey eklemeden kopyala-yapıştır), **Etiket**.
- "Ortak satırları sona ekle" gibi parçalı yazma YOK.

## Kural: dosyayı silme + sentetik etiketi (2026-12-31)
- Gönderilen video, kullanıcı "yükledim/tamam" diyene kadar `video/out/ready` içinde KALIR (silince tekrar istendi, yeniden render gerekti).
- Studio "Altered or synthetic content": çizgi film/animasyon ve TTS anlatıcı → **Hayır**. Gerçekçi AI foto/video (gerçek gibi görünen kişi, yer, olay) varsa → **Evet**.
- 2026-12-31: Kullanıcı istemcisinde tur ortasındaki metinler görünmüyor; dosyalar da bazen görünmüyor. Teslim: tüm videoları turun SONUNDA tek SendUserFile ile gönder, hemen ardından son mesajda aynı sırayla Başlık/Açıklama/Etiket blokları.
- 2026-01-02 (kesin düzen): Kullanıcı istemcisinde tur ortası metinler görünmüyor. Her videoyu AYRI SendUserFile ile gönder ve o videonun Başlık/Açıklama/Etiket metnini dosyanın `caption` alanına tam olarak yaz (video kartının hemen altında görünür). Son mesajda aynı metinler kod bloklarıyla tekrar.
