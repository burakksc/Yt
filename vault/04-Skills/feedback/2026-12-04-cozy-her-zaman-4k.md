# Cozy videolar her zaman 4K
- Kullanıcı (2026-12-04): "4k olması lazımdı cozy videoların." Göl evi 1080p teslim edilmişti → 4K'ya çevrildi.
- Kural: cozy/ambiyans videolarında baştan 4K hat: kaynak görseli Real-ESRGAN ile 4× büyüt (scripts/ai/upscale.py), Remotion `--scale=2` (3840×2160) render, döngüyü x265 slow crf ~32 kapalı GOP kodla, N× stream-copy concat + AAC 96k, tek parça, <400 MiB (bkz. vault/03-Bilgi/Ambiyans Videoları.md, scripts/ambience/make_cozy_hour_4k.sh).
- Etkilenen skill: yt-video.
