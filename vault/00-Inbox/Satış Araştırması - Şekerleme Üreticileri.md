# Satış araştırması: şekerleme üreticileri (YouTube dışı iş)
Kullanıcının işi için (şeker/çikolata sarma-paketleme makinesi satışı) dünyadaki şekerleme üreticilerinin e-posta + kilit kişi listesi.

## Tablo
Claude Sheets: https://claude.ai/artifact/Hcdamso9C3xAwJaFmdBNm9 — TEK sayfa "Firma ve E-posta": **Firma adı · E-posta · Kilit kişi** (sabit değerler, formül yok). Kullanıcı başka bilgi istemiyor (2026-12-04); "Firmalar" ve "Bakılan kaynaklar" sayfaları silindi.
**Ayrıntılar (ülke, web, unvan, not) burada:** `vault/00-Inbox/satis-arastirmasi/firmalar-master.tsv` — mükerrer kontrolü buradan; yeni firmalar önce buraya, sonra tablonun sonuna (yalnızca e-postalılar) eklenir.

## Kullanıcı kuralları (kalıcı)
- Sadece yayımlanmış e-posta; tahmin/üretilmiş adres YOK. Birden çok adres "; " ile.
- E-postası olmayan firma e-posta listesine girmez (Firmalar'da "E-posta yok" notuyla kalabilir).
- Ülke ülke ilerle. **Her ülkede ticaret odalarına bak:** ülkenin kendi odaları + ikili odalar (AmCham, AHK, CCI France, Rus odaları vb.) — 2026-12-04.
- Kilit kişiler de istenir (2026-12-04): direktör, ihracat, satın alma, teknik/bakım.
- **Tabloyu her bulguda güncelle ve yan panelde aç** (Artifact open); kullanıcı oradan kopyalıyor — 2026-12-04.
- Yanıtlar Türkçe.
- **Hacim (2026-12-04): kullanıcı "sonuçlar çok az".** Ülke başına sistematik: NACE 10.82 (PKD 10.82.Z, CAEN 1082, TEÁOR 1082, CZ-NACE 10.82) kayıtlı TÜM şirket listeleri + Europages/Kompass + ihracat ajansı profilleri → site → crawl2.js. Hedef: büyük pazarda 50–100, küçükte 20–40. KOBİ dahil (sadece üretici).
- **Görünen tablo (2026-12-04): SADECE Firma adı · E-posta · Kilit kişi** (LinkedIn için isim). Başka sayfa/sütun yok.
- **Odak (2026-12-04): çikolata, şeker ve şekerleme ÜRETİCİLERİ.** Pastane/pasta-tatlı ağırlıklılar e-posta listesine girmez (Firmalar notunda kalır). Kullanıcıya lazım olan: firma adı + e-posta. "Ülke ve E-posta" sayfası artık A Ülke · B Firma · C E-posta (FILTER).
- **Kaynaklar kullanıcıyı ilgilendirmiyor (2026-12-04):** "Bakılan kaynaklar" sayfası gizlendi; kaynak takibi bu notta / gizli sayfada. Kullanıcıya sadece sonuç (firma, e-posta, kilit kişi) göster, kaynak listesi verme.

## Araçlar
- Ağ: Yt ortamı 2026-12-04'te kullanıcı onayıyla "unrestricted" yapıldı.
- Playwright e-posta çıkarıcı (mailto + metin + Cloudflare): scratchpad `sekerleme/tools/emails.js` (geçici). Kalıcı lazım olursa scripts/ altına al.

## İlerleme
- 2026-12-04 Ermenistan: 7 firma e-postalı (Grand Candy 5 adres, Yerevan Chocolate Co. info + ihracat müdürü), Arcolad e-postasız. Odalar: AmCham (şekerleme üyesi yok), ArmCCI site hatası, CCIFA/CCI France üye listesi yok.

## Kaynak takibi (benim için)
Ermenistan: AmCham rehberi (tüketim ürünleri, şekerleme yok) · ArmCCI site 400 · CCIFA/CCI France liste yok · Alman/Rus odaları yok · Spyur (e-posta form) · armproduct.am (verimli) · Prodexpo kataloğu · firma siteleri (Playwright).
- 2026-12-04 Polonya (19), Romanya (11), Macaristan (17) eklendi — paralel general-purpose ajanlar (crawl2.js + KRS/aleo + HEPA kataloğu + MÉSZ/HUNBISCO). Derin tarama: Simón Coll, Aldor, Americandy. Tablo toplam 126 firma (A1:C127).
- Verimli kaynaklar: HEPA (Macar ihracat ajansı) fuar PDF'i; Polonya KRS/aleo.com (yönetim kurulu); firma kontakt sayfaları (Playwright).
- 2026-12-04 akşam: genişletme turu — HU +32, RO +35, MD +8, CZ +41, PL +45 → tablo 287 firma (A1:C288). Ajan araçları: crawl3.js (crawl2 + başlık), crawl_hu.js (kapcsolat/impresszum), curlmail.py. Kotalar: web arama ~200/ajan; listafirme detay sayfaları Cloudflare arkasında.
- 2026-12-06: Kullanıcı: "Avrupadaki tüm ülkeleri araştır, özellikle Türkiye ile iş yapmış olanları." 7 bölge ajanı (DE; AT/CH/LI; FR/BE/NL/LU; IT/ES/PT/MT/SM; Balkanlar+GR+CY; UK/IE/Nordik; Baltık/SK/UA). Ortak brief: scratchpad `sekerleme/BRIEF.md`. Rusya/Belarus yaptırım riski nedeniyle hariç (kullanıcıya söylendi). Türkiye bağlantısı (kaynaklı) olanlar tabloda ayrı sayfa "Türkiye bağlantılı" (aynı 3 sütun) + ana listede. Birleştirme: `tools/merge_agent.py` (master'a ekler, mükerrer ayıklar, satır JSON'u basar).

- 2026-12-06: Tüm Avrupa turu tamamlandı (IT/ES/PT/MT 171, UK/IE/Nordik 172, AT/CH/LI 69, FR/Benelüks 172, Balkanlar/GR/CY 54). Sheet: 1129 firma, Türkiye bağlantılı 20. Takip adayı: Leonidas (e-posta yok; TR heyeti katılımcıları CEO P. de Selliers, C. Goossens, G. Bauvin). Eksik kalanlar: Portekiz, Avusturya, Sırbistan/Bulgaristan derinliği, KKTC/Kosova/Karadağ.
- 2026-12-10: Mısır eklendi (39 firma; TR bağlantılı: Elvan Egypt, Candynile/Averest, Foods Heim). E-postasız güçlü aday: MCC Confectionery (Kervan Gıda–Al-Shahin JV, Sharqia).
