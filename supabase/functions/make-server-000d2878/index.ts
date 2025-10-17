import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2.39.7";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Supabase client oluşturma
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Logger - her istekte log kaydı
app.use('*', logger(console.log));

// CORS ayarları - tüm route'lar için
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-000d2878/health", (c) => {
  console.log("[HEALTH CHECK] Sistem sağlık kontrolü yapılıyor");
  return c.json({ status: "ok", message: "Sunucu çalışıyor" });
});

// ========== KULLANICI KAYIT ==========
app.post("/make-server-000d2878/signup", async (c) => {
  try {
    console.log("[SIGNUP] Yeni kullanıcı kaydı başlatılıyor");
    
    const { email, password, name } = await c.req.json();
    console.log(`[SIGNUP] Kullanıcı bilgileri: email=${email}, name=${name}`);
    
    if (!email || !password || !name) {
      console.error("[SIGNUP] Eksik bilgi hatası");
      return c.json({ error: "Email, şifre ve isim gereklidir" }, 400);
    }

    // Supabase Auth ile kullanıcı oluşturma
    console.log("[SIGNUP] Supabase Auth kullanıcı oluşturuluyor...");
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      email_confirm: true // Email doğrulamasını otomatik onaylıyoruz
    });

    if (error) {
      console.error(`[SIGNUP] Kullanıcı oluşturma hatası: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    console.log(`[SIGNUP] Kullanıcı başarıyla oluşturuldu: userId=${data.user?.id}`);
    
    // Kullanıcı için boş profil oluşturma
    const userId = data.user?.id;
    await kv.set(`user:${userId}:profile`, {
      name,
      email,
      createdAt: new Date().toISOString()
    });
    console.log(`[SIGNUP] Kullanıcı profili KV store'a kaydedildi`);

    return c.json({ 
      success: true, 
      user: data.user,
      message: "Kayıt başarılı! Giriş yapabilirsiniz." 
    });

  } catch (error) {
    console.error(`[SIGNUP] Beklenmeyen hata: ${error}`);
    return c.json({ error: "Kayıt sırasında bir hata oluştu" }, 500);
  }
});

// ========== MESLEK KATEGORİLERİNE GÖRE ŞABLONLARİ ÖNERİR ==========
app.post("/make-server-000d2878/get-recommendations", async (c) => {
  try {
    console.log("[RECOMMENDATIONS] Şablon önerileri isteniyor");
    
    const { profession, style } = await c.req.json();
    console.log(`[RECOMMENDATIONS] Meslek: ${profession}, Stil: ${style}`);

    // Meslek bazlı öneriler
    const recommendations = getRecommendationsByProfession(profession, style);
    console.log(`[RECOMMENDATIONS] ${recommendations.cv.length} CV ve ${recommendations.webpage.length} web sayfası şablonu önerildi`);

    return c.json({ 
      success: true, 
      recommendations 
    });

  } catch (error) {
    console.error(`[RECOMMENDATIONS] Hata: ${error}`);
    return c.json({ error: "Öneri alma hatası" }, 500);
  }
});

// ========== KULLANICI TERCİHLERİNİ KAYDET ==========
app.post("/make-server-000d2878/save-preferences", async (c) => {
  try {
    console.log("[SAVE PREFERENCES] Kullanıcı tercihleri kaydediliyor");
    
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user || authError) {
      console.error("[SAVE PREFERENCES] Yetkilendirme hatası");
      return c.json({ error: "Oturum açmanız gerekiyor" }, 401);
    }

    const { profession, style, cvTemplate, webTemplate, colorScheme } = await c.req.json();
    console.log(`[SAVE PREFERENCES] UserId=${user.id}, Meslek=${profession}, Stil=${style}`);

    await kv.set(`user:${user.id}:preferences`, {
      profession,
      style,
      cvTemplate,
      webTemplate,
      colorScheme,
      updatedAt: new Date().toISOString()
    });

    console.log("[SAVE PREFERENCES] Tercihler başarıyla kaydedildi");
    return c.json({ success: true, message: "Tercihler kaydedildi" });

  } catch (error) {
    console.error(`[SAVE PREFERENCES] Hata: ${error}`);
    return c.json({ error: "Tercihler kaydedilemedi" }, 500);
  }
});

// ========== KATEGORİ VERİSİ KAYDET ==========
app.post("/make-server-000d2878/save-category", async (c) => {
  try {
    console.log("[SAVE CATEGORY] Kategori verisi kaydediliyor");
    
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user || authError) {
      console.error("[SAVE CATEGORY] Yetkilendirme hatası");
      return c.json({ error: "Oturum açmanız gerekiyor" }, 401);
    }

    const { category, data } = await c.req.json();
    console.log(`[SAVE CATEGORY] UserId=${user.id}, Kategori=${category}, Veri boyutu=${JSON.stringify(data).length} byte`);

    await kv.set(`user:${user.id}:${category}`, {
      data,
      updatedAt: new Date().toISOString()
    });

    console.log(`[SAVE CATEGORY] ${category} kategorisi başarıyla kaydedildi`);
    return c.json({ success: true, message: `${category} kaydedildi` });

  } catch (error) {
    console.error(`[SAVE CATEGORY] Hata: ${error}`);
    return c.json({ error: "Veri kaydedilemedi" }, 500);
  }
});

// ========== KULLANICI VERİLERİNİ ÇEKME ==========
app.get("/make-server-000d2878/get-user-data", async (c) => {
  try {
    console.log("[GET USER DATA] Kullanıcı verileri çekiliyor");
    
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user || authError) {
      console.error("[GET USER DATA] Yetkilendirme hatası");
      return c.json({ error: "Oturum açmanız gerekiyor" }, 401);
    }

    console.log(`[GET USER DATA] UserId=${user.id} için veriler yükleniyor`);

    // Tüm kullanıcı verilerini çek
    const keys = [
      `user:${user.id}:profile`,
      `user:${user.id}:preferences`,
      `user:${user.id}:personal`,
      `user:${user.id}:experience`,
      `user:${user.id}:education`,
      `user:${user.id}:skills`,
      `user:${user.id}:hobbies`,
      `user:${user.id}:projects`,
      `user:${user.id}:certifications`
    ];

    const results = await kv.mget(keys);
    console.log(`[GET USER DATA] ${results.filter(r => r !== null).length} kategori verisi bulundu`);

    const userData = {
      profile: results[0],
      preferences: results[1],
      personal: results[2],
      experience: results[3],
      education: results[4],
      skills: results[5],
      hobbies: results[6],
      projects: results[7],
      certifications: results[8]
    };

    return c.json({ success: true, data: userData });

  } catch (error) {
    console.error(`[GET USER DATA] Hata: ${error}`);
    return c.json({ error: "Veriler yüklenemedi" }, 500);
  }
});

// ========== YARDIMCI FONKSİYONLAR ==========
function getRecommendationsByProfession(profession: string, style: string) {
  console.log(`[RECOMMENDATIONS HELPER] Meslek: ${profession}, Stil: ${style} için öneriler oluşturuluyor`);
  
  const recommendations: any = {
    cv: [],
    webpage: []
  };

  // Meslek bazlı CV önerileri
  if (profession === 'muhendis') {
    recommendations.cv = [
      { id: 'engineer-modern', name: 'Modern Mühendis', style: 'modern', description: 'Teknik becerilerinizi vurgulayan modern tasarım' },
      { id: 'engineer-classic', name: 'Klasik Profesyonel', style: 'classic', description: 'Geleneksel ve kurumsal görünüm' },
      { id: 'engineer-minimal', name: 'Minimal Teknik', style: 'minimal', description: 'Sade ve odaklanmış tasarım' }
    ];
    recommendations.webpage = [
      { id: 'engineer-portfolio', name: 'Teknik Portföy', style: 'modern', description: 'Projelerinizi sergileyen dinamik site' },
      { id: 'engineer-simple', name: 'Basit Profil', style: 'minimal', description: 'İletişim bilgileri odaklı' }
    ];
  } else if (profession === 'asci') {
    recommendations.cv = [
      { id: 'chef-creative', name: 'Yaratıcı Şef', style: 'creative', description: 'Rengarenk ve dikkat çekici tasarım' },
      { id: 'chef-elegant', name: 'Zarif Şef', style: 'classic', description: 'Sofistike ve zarif görünüm' }
    ];
    recommendations.webpage = [
      { id: 'chef-menu', name: 'Menü Vitrini', style: 'creative', description: 'Tariflerinizi sergileyen özel site' },
      { id: 'chef-profile', name: 'Chef Profili', style: 'elegant', description: 'Profesyonel chef portföyü' }
    ];
  } else if (profession === 'tasarimci') {
    recommendations.cv = [
      { id: 'designer-creative', name: 'Yaratıcı Tasarımcı', style: 'creative', description: 'Cesaretli ve farklı tasarım' },
      { id: 'designer-modern', name: 'Modern Portföy', style: 'modern', description: 'Çağdaş ve şık görünüm' }
    ];
    recommendations.webpage = [
      { id: 'designer-portfolio', name: 'Tasarım Portföyü', style: 'creative', description: 'Çalışmalarınızı öne çıkaran site' },
      { id: 'designer-showcase', name: 'Eser Galerisi', style: 'modern', description: 'Görsel ağırlıklı vitrin' }
    ];
  } else if (profession === 'doktor') {
    recommendations.cv = [
      { id: 'doctor-professional', name: 'Profesyonel Doktor', style: 'classic', description: 'Güvenilir ve profesyonel' },
      { id: 'doctor-modern', name: 'Modern Sağlık', style: 'modern', description: 'Çağdaş ve temiz görünüm' }
    ];
    recommendations.webpage = [
      { id: 'doctor-clinic', name: 'Klinik Profili', style: 'classic', description: 'Profesyonel sağlık sitesi' },
      { id: 'doctor-info', name: 'Doktor Bilgi Sayfası', style: 'minimal', description: 'Hasta bilgilendirme odaklı' }
    ];
  } else if (profession === 'ogretmen') {
    recommendations.cv = [
      { id: 'teacher-classic', name: 'Klasik Eğitimci', style: 'classic', description: 'Geleneksel ve güvenilir' },
      { id: 'teacher-modern', name: 'Modern Öğretmen', style: 'modern', description: 'Çağdaş eğitim yaklaşımı' }
    ];
    recommendations.webpage = [
      { id: 'teacher-profile', name: 'Öğretmen Profili', style: 'modern', description: 'Eğitim deneyimi odaklı' },
      { id: 'teacher-portfolio', name: 'Eğitim Portföyü', style: 'classic', description: 'Dersler ve başarılar' }
    ];
  } else if (profession === 'isinsani') {
    recommendations.cv = [
      { id: 'business-executive', name: 'Yönetici CV', style: 'classic', description: 'Kurumsal ve profesyonel' },
      { id: 'business-modern', name: 'Modern İş İnsanı', style: 'modern', description: 'Çağdaş ve dinamik' }
    ];
    recommendations.webpage = [
      { id: 'business-profile', name: 'İş Profili', style: 'classic', description: 'Profesyonel iş sitesi' },
      { id: 'business-portfolio', name: 'Kariyer Portföyü', style: 'modern', description: 'Başarılar ve projeler' }
    ];
  } else {
    // Genel öneriler - tüm diğer meslekler için
    recommendations.cv = [
      { id: 'general-modern', name: 'Modern CV', style: 'modern', description: 'Çağdaş ve profesyonel görünüm' },
      { id: 'general-classic', name: 'Klasik CV', style: 'classic', description: 'Geleneksel ve güvenilir tasarım' },
      { id: 'general-minimal', name: 'Minimal CV', style: 'minimal', description: 'Sade ve etkili sunum' }
    ];
    recommendations.webpage = [
      { id: 'general-portfolio', name: 'Profesyonel Portföy', style: 'modern', description: 'Her meslek için uygun modern site' },
      { id: 'general-card', name: 'Dijital Kartvizit', style: 'minimal', description: 'Sade ve etkili kişisel sayfa' },
      { id: 'general-showcase', name: 'Özgeçmiş Vitrini', style: 'classic', description: 'Klasik ve profesyonel görünüm' }
    ];
  }

  // Stil tercihine göre filtreleme yapma - tüm şablonları göster
  // Bu sayede kullanıcı farklı stil seçeneklerini de görebilir
  console.log(`[RECOMMENDATIONS HELPER] ${recommendations.cv.length} CV ve ${recommendations.webpage.length} web şablonu hazırlandı`);

  return recommendations;
}

console.log("[SERVER] Portföy & CV Uygulaması sunucusu başlatılıyor...");
Deno.serve(app.fetch);
console.log("[SERVER] Sunucu başarıyla başlatıldı ve istekleri dinliyor");
