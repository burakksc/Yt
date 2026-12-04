# Satış araştırması: şekerleme üreticileri (YouTube dışı iş)
Kullanıcının işi için (şeker/çikolata sarma-paketleme makinesi satışı) dünyadaki şekerleme üreticilerinin e-posta + kilit kişi listesi.

## Tablo (tek kaynak)
Claude Sheets: https://claude.ai/artifact/Hcdamso9C3xAwJaFmdBNm9 — sayfalar: "Ülke ve E-posta" (Firmalar'dan FILTER ile otomatik), "Firmalar" (A:L — Firma, E-posta, Ülke, Şehir, Ürünler, Telefon, Web, Kaynak, Not, Kilit kişi(ler), Unvan, Kişi kaynağı), "Bakılan kaynaklar".
Yeni firmalar Firmalar'ın sonuna eklenir (Claude Docs connector, workbook engine).

## Kullanıcı kuralları (kalıcı)
- Sadece yayımlanmış e-posta; tahmin/üretilmiş adres YOK. Birden çok adres "; " ile.
- E-postası olmayan firma e-posta listesine girmez (Firmalar'da "E-posta yok" notuyla kalabilir).
- Ülke ülke ilerle. **Her ülkede ticaret odalarına bak:** ülkenin kendi odaları + ikili odalar (AmCham, AHK, CCI France, Rus odaları vb.) — 2026-12-04.
- Kilit kişiler de istenir (2026-12-04): direktör, ihracat, satın alma, teknik/bakım.
- **Tabloyu her bulguda güncelle ve yan panelde aç** (Artifact open); kullanıcı oradan kopyalıyor — 2026-12-04.
- Yanıtlar Türkçe.
- **Görünen tablo (2026-12-04): SADECE Firma · E-posta · Kilit kişi** (LinkedIn için isim). Sayfa adı "Firma ve E-posta" (FILTER: Firmalar A, B, J). "Firmalar" (ayrıntılar) ve "Bakılan kaynaklar" GİZLİ — veri kaynağı, silinmez.
- **Odak (2026-12-04): çikolata, şeker ve şekerleme ÜRETİCİLERİ.** Pastane/pasta-tatlı ağırlıklılar e-posta listesine girmez (Firmalar notunda kalır). Kullanıcıya lazım olan: firma adı + e-posta. "Ülke ve E-posta" sayfası artık A Ülke · B Firma · C E-posta (FILTER).
- **Kaynaklar kullanıcıyı ilgilendirmiyor (2026-12-04):** "Bakılan kaynaklar" sayfası gizlendi; kaynak takibi bu notta / gizli sayfada. Kullanıcıya sadece sonuç (firma, e-posta, kilit kişi) göster, kaynak listesi verme.

## Araçlar
- Ağ: Yt ortamı 2026-12-04'te kullanıcı onayıyla "unrestricted" yapıldı.
- Playwright e-posta çıkarıcı (mailto + metin + Cloudflare): scratchpad `sekerleme/tools/emails.js` (geçici). Kalıcı lazım olursa scripts/ altına al.

## İlerleme
- 2026-12-04 Ermenistan: 7 firma e-postalı (Grand Candy 5 adres, Yerevan Chocolate Co. info + ihracat müdürü), Arcolad e-postasız. Odalar: AmCham (şekerleme üyesi yok), ArmCCI site hatası, CCIFA/CCI France üye listesi yok.

## Kaynak takibi (benim için)
Ermenistan: AmCham rehberi (tüketim ürünleri, şekerleme yok) · ArmCCI site 400 · CCIFA/CCI France liste yok · Alman/Rus odaları yok · Spyur (e-posta form) · armproduct.am (verimli) · Prodexpo kataloğu · firma siteleri (Playwright).
