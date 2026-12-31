---
name: yt-seo
description: YouTube başlık, açıklama, etiket, bölümler (chapters), hashtag ve sabit yorum yazma. "SEO", "açıklama yaz", "başlık öner", "etiket", "chapters" denildiğinde kullan.
metadata:
  version: 1.0.0
---
# YT SEO — Metadata

## Önce hafıza
- Video notu (vaat, senaryo süreleri, seçilen thumbnail), `YouTube Temelleri`.

## Çıktılar
1. **Başlık:** 3 aday, ≤ 60 karakter, ana anahtar kelime ilk 3 kelimede. Thumbnail metniyle çakışmasın.
2. **Açıklama:** ilk 2 satır = vaat + anahtar kelime; sonra özet, kaynaklar (araştırmadan), ilgili videolar.
3. **Bölümler:** senaryo tablosundaki sürelerden; `00:00` ile başlar, ≥3 bölüm, her biri ≥10 sn.
4. **Etiketler:** 8–15, geniş → dar.
5. **Hashtag:** en fazla 3 (Shorts'ta `#shorts` dahil).
6. **Sabit yorum:** izleyiciyi yoruma çağıran tek soru.

## Kalite kriterleri
- Karakter limitleri sağlanmış (başlık ≤100, ideal ≤60; açıklama ≤5000).
- Bölüm zamanları render edilmiş videonun gerçek süresiyle uyumlu (render sonrası kontrol).

## Sonra
Video notu "6. SEO" + `status: seo`. `vault-memory` → `retro`. Sıradaki: `yt-publish`.

## Öğrenilenler
- (henüz yok)

## Changelog
- 1.0.0 (2026-11-13): ilk sürüm.

## Kural: yayın metni teslimi (kullanıcı, 2026-12-31)
- Her video **ayrı ayrı** gönderilir; videonun hemen altına o videonun metinleri gelir.
- Üç ayrı kod bloğu: **Başlık**, **Açıklama** (tam metin: açıklama + kaynak + Visuals/Voice/Music + footer + hashtag, tek blokta, hiçbir şey eklemeden kopyala-yapıştır), **Etiket**.
- "Ortak satırları sona ekle" gibi parçalı yazma YOK.
