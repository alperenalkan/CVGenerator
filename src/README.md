# 📄 Portföy & CV Web Uygulaması

Modern ve dinamik bir kişisel portföy web sitesi ve CV yönetim sistemi.

## ✨ Özellikler

### 🎨 Çoklu Şablon Desteği

#### CV Şablonları (2 Adet)
1. **İki Sütunlu Modern Şablon**
   - Sol sütun: İletişim bilgileri, beceriler, hobiler, sertifikalar
   - Sağ sütun: İş deneyimi, eğitim, projeler
   - Görsel olarak dengeli ve modern

2. **Klasik Tek Sütunlu Şablon**
   - Geleneksel üstten alta düzen
   - Tüm bilgiler net ve düzenli
   - Profesyonel görünüm

#### Web Sayfası Şablonları (2 Adet)
1. **Modern Portföy Sitesi**
   - Hero section (başlık bölümü)
   - Timeline deneyim görünümü
   - Proje kartları grid düzeni
   - Animasyonlu ve dinamik
   - Navigasyon menüsü

2. **Minimal Kart Bazlı Tasarım**
   - Kart bazlı bileşenler
   - Sade ve temiz görünüm
   - Kolay taranabilir içerik
   - Minimal ve profesyonel

### 🎯 Meslek Bazlı Özelleştirme

7 Farklı Meslek Kategorisi:
- 🔧 Mühendis
- 👨‍🍳 Aşçı / Chef
- 🎨 Tasarımcı
- 🏥 Doktor / Sağlık
- 📚 Öğretmen / Eğitimci
- 💼 İş İnsanı
- 📋 Diğer

### 🌈 4 Farklı Tasarım Stili

- **Modern** - Mavi tonlar, çağdaş ve dinamik
- **Klasik** - Gri/siyah tonlar, geleneksel ve profesyonel
- **Yaratıcı** - Mor/pembe tonlar, renkli ve dikkat çekici
- **Minimal** - Nötr tonlar, sade ve temiz

### 📝 Kategori Bazlı Veri Yönetimi

- 👤 **Kişisel Bilgiler**: Telefon, konum, web sitesi, sosyal medya
- 💼 **İş Deneyimi**: Şirket, pozisyon, tarih, açıklama (çoklu)
- 🎓 **Eğitim**: Okul, derece, bölüm, yıl (çoklu)
- ⭐ **Beceriler**: Beceri adı, seviye (çoklu)
- ❤️ **Hobiler**: İlgi alanları (çoklu)
- 🚀 **Projeler**: Proje adı, açıklama, link (çoklu)
- 🏆 **Sertifikalar**: Sertifika, kurum, tarih (çoklu)

### 🔐 Güvenlik ve Kimlik Doğrulama

- Supabase Auth ile güvenli giriş/kayıt
- Kullanıcı bazlı veri izolasyonu
- Oturum yönetimi
- Otomatik oturum kontrolü

### 📊 Detaylı Log Sistemi

Her işlem console'da loglanır:
- `[APP]` - Uygulama seviyesi
- `[AUTH FORM]` - Giriş/kayıt işlemleri
- `[ONBOARDING]` - İlk kurulum
- `[DASHBOARD]` - Panel işlemleri
- `[CATEGORY INPUT]` - Veri girişi
- `[CV PREVIEW]` - CV önizleme
- `[WEB PREVIEW]` - Web önizleme
- `[SERVER]` - Backend işlemler
- `[CV TEMPLATE 1/2]` - CV şablon render
- `[WEB TEMPLATE 1/2]` - Web şablon render

## 🚀 Kullanım Akışı

1. **Kayıt/Giriş** → Email ve şifre ile kayıt olun
2. **Onboarding** → Meslek ve stil seçin
3. **Şablon Seçimi** → CV ve web şablonlarını seçin
4. **Bilgi Girişi** → Kategorilere göre bilgilerinizi girin
5. **Önizleme** → CV ve web sayfanızı görüntüleyin
6. **Şablon Değiştirme** → İstediğiniz zaman farklı şablonlar deneyin

## 🛠️ Teknoloji Stack

### Frontend
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons
- **Sonner** - Toast notifications

### Backend
- **Supabase** - Database, Auth, Edge Functions
- **Hono** - Web framework (Deno)
- **Deno** - Runtime

### Database
- **Supabase KV Store** - Key-value storage
- Kategorize edilmiş veri yapısı

## 📂 Proje Yapısı

```
├── App.tsx                          # Ana uygulama
├── components/
│   ├── AuthForm.tsx                 # Giriş/kayıt formu
│   ├── OnboardingWizard.tsx         # İlk kurulum sihirbazı
│   ├── Dashboard.tsx                # Ana kontrol paneli
│   ├── CategoryInput.tsx            # Kategori veri girişi
│   ├── CVPreview.tsx                # CV önizleme + şablon seçici
│   ├── WebPagePreview.tsx           # Web önizleme + şablon seçici
│   ├── cv-templates/
│   │   ├── CVTemplate1.tsx          # İki sütunlu CV
│   │   └── CVTemplate2.tsx          # Klasik CV
│   └── web-templates/
│       ├── WebTemplate1.tsx         # Modern portföy
│       └── WebTemplate2.tsx         # Minimal kartlar
├── supabase/functions/server/
│   ├── index.tsx                    # Backend API
│   └── kv_store.tsx                 # Database helper
└── utils/supabase/
    └── info.tsx                     # Supabase config
```

## ⚠️ Önemli Notlar

1. **Demo Amaçlı**: Bu uygulama prototip/demo amaçlıdır
2. **Gerçek Veri Kullanmayın**: Hassas kişisel bilgilerinizi girmeyin
3. **Test Verileri**: Sadece örnek/test verileri kullanın

## 🎯 Planlanan Özellikler

- [ ] PDF dışa aktarma
- [ ] Fotoğraf yükleme
- [ ] Daha fazla şablon seçeneği
- [ ] Özel renk seçici
- [ ] Font seçenekleri
- [ ] Şablon özelleştirme editörü
- [ ] Sosyal medya paylaşımı
- [ ] QR kod oluşturma

## 📖 Dokümantasyon

Detaylı kullanım kılavuzu için `KULLANIM_KILAVUZU.md` dosyasına bakın.

## 🎨 Şablon Önizlemeleri

### CV Şablonları
- **Şablon 1**: İki sütunlu, modern, görsel olarak dengeli
- **Şablon 2**: Tek sütun, klasik, üstten alta düzenli

### Web Şablonları
- **Şablon 1**: Hero + Timeline + Projeler, tam sayfa deneyim
- **Şablon 2**: Kart bazlı, minimal, kolay taranabilir

---

**Geliştirici Notu**: Tüm işlemler detaylı olarak loglanır. Sorun yaşarsanız browser console'unu (F12) açın.
