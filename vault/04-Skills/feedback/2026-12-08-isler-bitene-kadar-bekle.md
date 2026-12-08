---
tags: [skill-feedback]
skill: yt-video
date: 2026-12-08
type: kullanıcı-düzeltmesi
severity: yüksek
status: açık
---
# Feedback: uzun işlerde bitene kadar bekle
**Ne oldu:** Konteyner yeniden başlayınca arka plan render kuyrukları öldü, kullanıcı "başka biten yok mu" diye sormak zorunda kaldı.
**Kural (kullanıcı):** "Her zaman bitene kadar bekle ya da ajanı beklet."
**Önerilen değişiklik:** Uzun render/üretim işlerinde ya turu bitene kadar açık tut (≤590 sn bekleme döngüleri) ya da arka planda bir bekçi ajan başlat; ajan kuyruğu ölürse yeniden başlatır, bitince haber verir. Kuyruk scriptleri idempotent olmalı.
**Kanıt:** uptime 0–1 dk, /tmp/surv.log yarıda; kullanıcı mesajı 2026-12-08.
