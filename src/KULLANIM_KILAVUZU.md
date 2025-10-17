# 📄 Portföy & CV Web Uygulaması - Kullanım Kılavuzu

## 🎯 Uygulama Hakkında

Bu uygulama, kişisel portföy web sitesi ve profesyonel CV oluşturmanızı sağlayan modern bir platform. Farklı meslek kategorileri için özelleştirilmiş şablonlar ve kolay kullanımlı arayüz ile CV'nizi ve web sitenizi dakikalar içinde oluşturabilirsiniz.

## ⚠️ ÖNEMLİ UYARI

**Bu uygulama DEMO amaçlıdır!** Gerçek kişisel verilerinizi (telefon, adres, vs.) kullanmayın. Sadece test amaçlı örnek veriler girin.

## 🚀 Başlangıç

### 1. Kayıt Olma
- Ana sayfada "Kayıt Ol" sekmesine tıklayın
- Ad soyad, e-posta ve şifre (min. 6 karakter) girin
- "Kayıt Ol" butonuna tıklayın

### 2. İlk Kurulum (Onboarding)

#### Adım 1: Meslek Seçimi
Aşağıdaki kategorilerden birini seçin:
- 🔧 **Mühendis** - Yazılım, inşaat, makine vb.
- 👨‍🍳 **Aşçı / Chef** - Mutfak sanatları
- 🎨 **Tasarımcı** - Grafik, web, iç mimari
- 🏥 **Doktor / Sağlık** - Sağlık profesyonelleri
- 📚 **Öğretmen / Eğitimci** - Eğitim alanı
- 💼 **İş İnsanı** - Yönetim ve iş dünyası
- 📋 **Diğer** - Genel meslek

#### Adım 2: Tasarım Stili
Tercih ettiğiniz tasarım stilini seçin:
- 🔵 **Modern** - Çağdaş ve dinamik
- ⚫ **Klasik** - Geleneksel ve profesyonel
- 🟣 **Yaratıcı** - Renkli ve dikkat çekici
- ⚪ **Minimal** - Sade ve temiz

#### Adım 3: Şablon Seçimi
- Mesleğinize ve stilinize özel CV şablonları
- Web sayfası şablonları
- İstediğiniz zaman değiştirebilirsiniz

## 📝 Bilgilerinizi Girin

### Ana Panel
Dashboard'dan profilinizi yönetin:
- **Profil Tamamlama Durumu** - İlerlemenizi takip edin
- **Hızlı İşlemler** - Bilgi düzenleme, önizleme, PDF indirme

### Kategori Bazlı Veri Girişi

#### 👤 Kişisel Bilgiler
- Telefon
- Konum
- Web sitesi
- LinkedIn profili
- GitHub profili

#### 💼 İş Deneyimi
Her pozisyon için:
- Şirket adı
- Pozisyon
- Başlangıç ve bitiş tarihi
- Açıklama

**"Yeni Ekle"** butonuyla birden fazla deneyim ekleyebilirsiniz.

#### 🎓 Eğitim
- Okul adı
- Derece (Lisans, Yüksek Lisans, vb.)
- Bölüm
- Yıl

#### ⭐ Beceriler
- Beceri adı (JavaScript, Photoshop, vb.)
- Seviye (Başlangıç, Orta, İleri, Uzman)

#### ❤️ Hobiler
- Hobi adınızı girin
- İstediğiniz kadar hobi ekleyin

#### 🚀 Projeler
- Proje adı
- Açıklama
- Proje linki

#### 🏆 Sertifikalar
- Sertifika adı
- Veren kurum
- Tarih

## 👁️ Önizleme ve Dışa Aktarma

### CV Önizleme
- **"CV Önizleme"** sekmesine tıklayın
- **İki farklı şablon** arasından seçim yapın:
  - **İki Sütunlu**: Modern görünüm, sol tarafta kişisel bilgiler ve beceriler
  - **Klasik**: Geleneksel tek sütun düzeni, üstten alta düzenli içerik
- Seçtiğiniz stil ve renklerle CV'nizi görün
- Tüm girdiğiniz bilgiler otomatik olarak düzenlenir

### Web Sayfası Önizleme
- **"Web Sayfası"** sekmesine tıklayın
- **İki farklı şablon** arasından seçim yapın:
  - **Modern Portföy**: Hero section, timeline, proje kartları, tam sayfa tasarım
  - **Minimal Kartlar**: Kart bazlı, sade ve temiz, kolay taranabilir
- Portföy sitenizi canlı önizleyin
- Modern, responsive tasarım
- Her iki şablon da mobil uyumlu

### PDF İndirme
- Dashboard'daki **"PDF İndir"** butonunu kullanın
- (Yakında aktif olacak)

## 🎨 Özelleştirme

### Renk Şemaları
Her stil için otomatik renk paleti:
- **Modern**: Mavi tonları
- **Klasik**: Gri/siyah tonları
- **Yaratıcı**: Mor/pembe tonları
- **Minimal**: Nötr gri tonları

### Layout Değişikliği
- Meslek kategorinize göre optimize edilmiş layoutlar
- CV ve web sayfası ayrı ayrı özelleştirilebilir

## 🔧 Teknik Bilgiler

### Kullanılan Teknolojiler
- **Frontend**: React, Tailwind CSS, shadcn/ui
- **Backend**: Supabase (Auth, Database, Edge Functions)
- **Server**: Hono web framework (Deno)

### Log Sistemi
Tüm işlemler detaylı loglanır:
- `[AUTH FORM]` - Giriş/kayıt işlemleri
- `[ONBOARDING]` - İlk kurulum adımları
- `[DASHBOARD]` - Panel işlemleri
- `[CATEGORY INPUT]` - Veri girişi
- `[SERVER]` - Sunucu tarafı işlemler

Console'u açarak (F12) tüm işlemleri takip edebilirsiniz.

## 💡 İpuçları

1. **Düzenli Kaydet**: Her kategoriyi doldurduktan sonra "Kaydet" butonuna tıklayın
2. **Tam Bilgi Girin**: Profil tamamlama %100'e yaklaştıkça CV daha profesyonel görünür
3. **Önizleme Yapın**: Bilgi girdikten sonra mutlaka önizleme yapın
4. **Farklı Stiller Deneyin**: İstediğiniz zaman tasarım stilini değiştirebilirsiniz
5. **Kısa ve Öz**: Açıklamalarda net ve kısa cümleler kullanın

## 🆘 Sorun Giderme

### Giriş Yapamıyorum
- E-posta ve şifrenizi kontrol edin
- Kayıt olduktan sonra aynı bilgilerle giriş yapın
- Console loglarını kontrol edin (F12)

### Verilerim Kaydedilmiyor
- İnternet bağlantınızı kontrol edin
- Giriş yapıp yapmadığınızı kontrol edin
- Sayfayı yenileyip tekrar deneyin

### Önizleme Boş Görünüyor
- Önce bilgilerinizi girip kaydedin
- Sayfayı yenileyin
- Dashboard'dan "Bilgilerim" sekmesine gidip verileri kontrol edin

## 📞 Yardım

Sorun yaşıyorsanız:
1. Console loglarını kontrol edin (F12)
2. Sayfayı yenileyin
3. Çıkış yapıp tekrar giriş yapın
4. Tarayıcı cache'ini temizleyin

## 🔐 Güvenlik

- Şifreler güvenli bir şekilde hash'lenir
- Tüm veriler Supabase'de saklanır
- HTTPS ile şifreli bağlantı
- **Ancak**: Gerçek kişisel verilerinizi kullanmayın!

## ✨ Gelecek Özellikler

- [ ] PDF dışa aktarma
- [ ] Şablon özelleştirme paneli
- [ ] Fotoğraf yükleme
- [ ] Sosyal medya entegrasyonu
- [ ] Çoklu dil desteği
- [ ] QR kod oluşturma

---

**Keyifli kullanımlar! 🎉**
