# KTÜ Kurumsal Web Sitesi ve Kampüs Portalı

Karadeniz Teknik Üniversitesi (KTÜ) için hazırlanmış, kurumsal ana sayfa ile öğrenci, akademisyen ve yönetici portallarını içeren bir web tasarımı projesidir.

**Grup No:** 3
**Ders:** Web Tasarımı
**Yayın Linki:** https://odev.great-site.net/public/

---

## 1. Proje Hakkında

Proje; üniversitenin tanıtım sayfasından başlayıp giriş ekranı üzerinden üç ayrı kullanıcı portalına ulaşan bir web sitesidir. Site HTML, CSS ve JavaScript ile hazırlanmıştır. Gerçek bir sunucu veya veritabanı yoktur. Portal verileri tarayıcıda (localStorage) tutulur ve sistem **demo amaçlı** çalışır.

## 2. Proje Ekibi ve Görev Dağılımı

**Grup No:** 3

| Öğrenci No | Ad Soyad | Ana Görev |
|---|---|---|
| 458568 | Mert Metin Dönmez | Tasarım şeklinin oluşturulması ve kontrolü |
| 445239 | Burak Kılınç | Kodların yazımı |
| 458264 | Hamdi Berk İlmek | Projenin yayınlanması |

### Mert Metin Dönmez (458568): Tasarım

Projenin görsel yapısının nasıl olacağının belirlenmesinde ve tasarımın kontrol edilmesinde görev aldı.

- Sitenin genel tasarım yönünün belirlenmesi: kurumsal ve sade bir üniversite sitesi görünümü
- Sayfaların düzeninin (ana sayfa, giriş ekranı, öğrenci, akademisyen ve yönetici portalları, duyuru detayı) planlanması
- Renk paleti, yazı tipi ve genel görsel bütünlüğün seçilmesi
- Hazırlanan sayfaların tasarıma uygunluk açısından kontrol edilmesi
- Mobil ve masaüstü görünümlerin, görsel ve metin yerleşiminin gözden geçirilmesi

### Burak Kılınç (445239): Kodlama

Sayfaların HTML, CSS ve JavaScript ile yazılmasında görev aldı.

- Altı sayfanın (`index.html`, `giris.html`, `portal-ogrenci.html`, `portal-ogretmen.html`, `admin.html`, `duyuru-detay.html`) kodlanması
- Ana sayfadaki tanıtım videosu bölümü, rakamlarla KTÜ alanı ve mobil menünün hazırlanması
- Giriş ekranındaki rol sekmeleri, doğrulama kodu (captcha) ve demo hızlı geçiş butonlarının yazılması
- Portallardaki ders ve not görünümü, ders programı, sınav takvimi ve yazdırma işlevlerinin kodlanması
- Yönetici panelinde duyuru ekleme, düzenleme ve silme, kullanıcı ve rol yönetimi ile sistem günlüklerinin hazırlanması
- Verilerin tarayıcıda (localStorage) saklanmasını sağlayan JavaScript kodlarının yazılması

### Hamdi Berk İlmek (458264): Yayınlama

Hazırlanan projenin internet üzerinden herkesin erişebileceği hale getirilmesinde görev aldı.

- Proje dosyalarının (sayfalar, `assets` klasörü, video ve görseller) hosting ortamına yüklenmesi
- Yayına alınan sitenin sayfa geçişleri, görseller ve video açısından kontrol edilmesi

## 3. Sayfalar ve Özellikler

| Sayfa | Dosya | Açıklama |
|---|---|---|
| Ana Sayfa | `index.html` | Tanıtım videolu açılış bölümü, rakamlarla KTÜ, 12 fakülte, kampüs yaşamı, duyurular, başvuru alanı ve alt bilgi |
| Giriş | `giris.html` | Merkezi kimlik doğrulama ekranı. Öğrenci, akademisyen ve yönetici sekmeleri, doğrulama kodu (captcha) ve demo hızlı geçiş butonları |
| Öğrenci Portalı | `portal-ogrenci.html` | Öğrenci Bilgi Sistemi (ÖBS): ders ve not görünümü, ders programı, sınav takvimi, danışman bilgisi, yazdırma |
| Akademisyen Portalı | `portal-ogretmen.html` | Akademik Bilgi Sistemi (ABS): akademisyen işlemleri ve dışa aktarma |
| Yönetici Paneli | `admin.html` | Bilgi İşlem yönetim konsolu: duyuru oluşturma, düzenleme ve silme, kullanıcı ve rol yönetimi, ağ ve güvenlik, sistem günlükleri, sunucu metrikleri |
| Duyuru Detayı | `duyuru-detay.html` | Duyuru ve etkinlik detayı, ekler, diğer duyurular, bağlantı kopyalama ve yazdırma |

**Genel özellikler:**
- Mobil uyumlu (responsive) tasarım ve mobil menü
- Kurumsal renk paleti ve KTÜ logosu
- Tanıtım videosu: ana sayfada arka plan olarak oynar, istenirse ayrı pencerede (modal) açılır
- Giriş, duyuru ve portal verilerinin tarayıcıda saklandığı demo yapı

## 4. Kullanılan Şablon

Hazır bir şablon kullanılmamıştır. Tasarım ve kodlar ekip tarafından sıfırdan hazırlanmıştır. Tasarım için Karadeniz Teknik Üniversitesi'nin resmî web sitesi ([ktu.edu.tr](https://www.ktu.edu.tr)) kurumsal kimlik açısından referans alınmıştır.

## 5. Kullanılan Yapay Zekâ Araçları

Projede **OpenCode** üzerinden aşağıdaki yapay zekâ modelleri kullanılmıştır:

- **DeepSeek**
- **Claude**
- **ChatGPT**

## 6. Kullanılan Teknolojiler ve Kütüphaneler

- **HTML5, CSS3, JavaScript (Vanilla JS):** Harici bir JavaScript kütüphanesi veya framework kullanılmamıştır.
- **Google Fonts:**
  - [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3)
  - [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4)
  - [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)

## 7. Video ve Görsel Kaynakları

- **Tanıtım videosu:** KTÜ TV tanıtım filmi (`assets/video/video.mp4`)
- **Fotoğraflar:** KTÜ Kurumsal İletişim (kampüs, kampüs yaşamı ve kapı fotoğrafları)
- **Logo:** Karadeniz Teknik Üniversitesi resmî logosu
- **Resmî bağlantılar:** [ktu.edu.tr](https://www.ktu.edu.tr), [KTÜ YouTube](https://www.youtube.com/tcktu1955)

Video, fotoğraf ve logoların tüm hakları Karadeniz Teknik Üniversitesi'ne aittir. Bu proje yalnızca eğitim amacıyla hazırlanmıştır.

## 8. Dosya Yapısı

```
├── index.html
├── giris.html
├── portal-ogrenci.html
├── portal-ogretmen.html
├── admin.html
├── duyuru-detay.html
└── assets/
    ├── css/styles.css
    ├── js/main.js
    ├── images/ktu/
    ├── video/video.mp4
    ├── logo.png
    ├── favicon.png
    └── apple-touch-icon.png
```

## 9. Nasıl Çalıştırılır?

1. Proje klasörünü indirin.
2. `index.html` dosyasını tarayıcıda açın.
3. Sağ üstteki "Bilgi Sistemi Girişi" butonundan giriş sayfasına gidin ve demo hızlı geçiş butonlarıyla portalları inceleyin.

---

*Grup 3 · 2026*