# Restoran, Salon ve KOBİ Kayıp Ciro Hesaplayıcı & Otomasyon Kontrol Listesi

**Canlı Araç:** [https://metinalici41.github.io/](https://metinalici41.github.io/)

Türkiye'deki restoran ve kafeler, kuaför/berber ve güzellik merkezleri ile üretim yapan çok şubeli KOBİ'ler için geliştirilmiş **ücretsiz, reklamsız, kayıt gerektirmeyen ve açık kaynak (MIT)** web hesaplayıcısıdır. Tüm hesaplamalar doğrudan tarayıcıda çalışır; hiçbir kullanıcı verisi sunucuya gönderilmez.

---

## Neler Hesaplanabilir?

### 1. Restoran & Kafe — Cevapsız Çağrı ve No-Show Kayıp Cirosu
Yoğun servis saatlerinde (ör. Cuma–Cumartesi 19:00–21:30) ve mesai dışında açılamayan telefonların ve haber vermeden gelmeyen masaların aylık/yıllık etkisini ölçer:

- `Haftalık Kayıp Masa = Haftalık Cevapsız Çağrı × (Dönüşüm Oranı / 100)`
- `Aylık Cevapsız Çağrı Kaybı = Haftalık Kayıp Masa × Ortalama Masa Hesabı × 4,33`
- `Aylık No-Show Kaybı = Haftalık Gelmeyen Masa × Ortalama Masa Hesabı × 4,33`
- `Yıllık Toplam Kayıp = (Haftalık Kayıp Masa + Haftalık Gelmeyen Masa) × Ortalama Masa Hesabı × 52`
- `İhtiyatlı Geri Kazanım Tahmini = Yıllık Toplam Kayıp × 0,75`

### 2. Kuaför, Berber & Güzellik Merkezi — Boş Koltuk ve Komisyon Kıyaslaması
Unutulan randevuların koltuk kaybını ve aracı pazar yeri komisyonlarını kendi markanızla çalışan %0 komisyonlu randevu düzeniyle karşılaştırır:

- `Aylık Boş Koltuk Kaybı = Haftalık Boş Kalan Randevu × Ortalama İşlem Tutarı × 4,33`
- `Aylık Aracı Komisyonu = Aylık Randevu Adedi × Ortalama İşlem Tutarı × (Komisyon Oranı / 100)`
- `Yıllık Toplam Gelir Sızıntısı = (Aylık Boş Koltuk Kaybı + Aylık Aracı Komisyonu) × 12`
- `Korunabilir Yıllık Kazanç = (Aylık Boş Koltuk Kaybı × 0,70 + Aylık Aracı Komisyonu) × 12`

### 3. Üretim & Çok Şubeli KOBİ ERP — Fire, Geç Maliyet Güncelleme ve Excel Mesaisi
Reçeteye işlenmeyen süreç firesinin, tedarikçi fiyat artışlarının satış listesine geç yansımasının ve manuel tablo birleştirme mesaisinin yıllık nakit/saat etkisini gösterir:

- `Aylık Görünmeyen Fire = Aylık Hammadde ve Ambalaj Alımı × (Fire Oranı / 100)`
- `Aylık Geç Fiyat Yansıtma Kaybı = Aylık Hammadde ve Ambalaj Alımı × (Marj Kaybı Oranı / 100)`
- `Yıllık Görünmeyen Nakit Erimesi = (Aylık Fire + Aylık Marj Kaybı) × 12`
- `Yıllık Kurtarılabilir Mesai = Haftalık Excel Mesaisi × 52 × 0,80`

---

## 12 Maddelik İşletme Otomasyon Hazırlık Kontrol Listesi

Araç içinde üç sektör için dörder maddeden oluşan, tarayıcıda yerel saklanan ve tek tıkla panoya özet kopyalanabilen **12 maddelik hazır kontrol listesi** yer alır:

1. **Restoran & Kafe:** İlk çalışta karşılama, 3 saat önce WhatsApp masa teyidi, çok dilli karşılama + Türkçe özet, %0 komisyonlu müşteri verisi.
2. **Kuaför & Güzellik Salonu:** Uygulama indirmeden 20 saniyede randevu, şahsi/grup sohbet koruma filtresi, 1 saat önce hatırlatma, otomatik günlük personel hakedişi.
3. **Üretim & Çok Şubeli KOBİ:** Tek onayla stok + cari + prim güncelleme, ambalaj/fire bağlı yaşayan reçeteler, merkez-şube canlı depo takibi, rol bazlı yetki.

---

## Canlı Sistem Örnekleri ve Detaylı Saha Rehberleri

| Sektör | Canlı Önizleme / Çözüm Sayfası | Saha Rehberi |
| --- | --- | --- |
| **Restoran Sesli Asistan** | [Restoran Sesli Yapay Zekâ Asistanı](https://metinruzgar.com/restoran-sesli-yapay-zeka-asistani) | [Restoranlarda No-Show Nasıl Önlenir?](https://metinruzgar.com/rehber/restoran-no-show-gelmeyen-masa-nasil-onlenir) |
| **Restoran Rezervasyon** | [Komisyonsuz Restoran Rezervasyon Otomasyonu](https://metinruzgar.com/restoran-rezervasyon-otomasyonu) | [Sabit Hat Sesli Asistan Kurulumu](https://metinruzgar.com/rehber/restoran-sabit-hat-yapay-zeka-sesli-asistan-kurulumu) |
| **Kuaför & Berber** | [Kuaför Randevu Sistemi & Zarif Kuaför Vaka Analizi](https://metinruzgar.com/kuafor-randevu-sistemi#hizli-onizleme) | [Komisyonsuz Kuaför Randevu Sistemi](https://metinruzgar.com/rehber/uygulamasiz-kuafor-whatsapp-randevu-sistemi) |
| **Güzellik Merkezi** | [Güzellik Merkezi Seans ve Cihaz Paneli](https://metinruzgar.com/guzellik-merkezi-randevu-sistemi#canli-onizleme) | [Tüm İşletme Rehberleri](https://metinruzgar.com/rehber) |
| **KOBİ Merkezi ERP** | [Merkezi ERP Panel Yönetimi Canlı Simülatörü](https://metinruzgar.com/erp-panel-yonetimi#canli-onizleme) | [Excel'den Web Tabanlı ERP'ye Geçiş](https://metinruzgar.com/rehber/excelden-web-tabanli-erp-sistemine-gecis-rehberi) · [Üretimde Reçete ve Fire Maliyeti](https://metinruzgar.com/rehber/uretimde-recete-ve-fire-maliyeti-nasil-hesaplanir) |

---

## Lisans

Bu depo **MIT Lisansı** altında açık kaynak olarak paylaşılmıştır. Geliştirici: **[Metin Rüzgar](https://metinruzgar.com/)**.
