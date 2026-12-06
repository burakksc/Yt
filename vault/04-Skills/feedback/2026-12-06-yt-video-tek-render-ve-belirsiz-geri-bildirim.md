---
tags: [skill-feedback]
skill: yt-video
date: 2026-12-06
type: hata
severity: orta
status: açık
---
# Feedback: yt-video — 2026-12-06
**Görev:** Shorts ve 4K cozy render'ları.

**Ne oldu:** Eski `remotion render` süreçleri kapanmadan yenisi başlatıldı; iki render aynı anda koştu, işler çok yavaşladı ("çok uzun sürüyor"). Ayrıca kullanıcı "olmamış" deyince hangi işi kastettiğini sormadan yanlış videoyu askıya aldım.

**Kök neden:** Render öncesi çalışan süreç kontrolü ve belirsiz geri bildirimde netleştirme adımı yok.

**Önerilen değişiklik:** Render başlatmadan önce `pgrep -f "remotion render"` ile çalışan süreci kontrol et/kapat; kullanıcının "olmamış/bu" gibi belirsiz ifadesinde hangi videoyu kastettiğini tek soruyla netleştir.

**Kanıt:** pgrep çıktısında iki GizemDyatlov render'ı; kullanıcı: "Baska fikir benim olmamistan kastim en son yaptigin cozy videosuydu".
