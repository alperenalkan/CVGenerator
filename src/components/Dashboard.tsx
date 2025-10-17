import React from 'react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { CategoryInput } from './CategoryInput';
import { CVPreview } from './CVPreview';
import { WebPagePreview } from './WebPagePreview';
import { 
  LayoutDashboard, User, FileText, Globe, LogOut, 
  Save, Eye, Download 
} from 'lucide-react';

interface DashboardProps {
  accessToken: string;
  onLogout: () => void;
}

export function Dashboard({ accessToken, onLogout }: DashboardProps) {
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Kullanıcı verilerini yükleme
  useEffect(() => {
    console.log('[DASHBOARD] Kullanıcı verileri yükleniyor...');
    loadUserData();
  }, []);

  const loadUserData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-000d2878/get-user-data`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );

      const result = await response.json();

      if (result.success) {
        console.log('[DASHBOARD] Kullanıcı verileri başarıyla yüklendi');
        setUserData(result.data);
      } else {
        console.error('[DASHBOARD] Veri yükleme hatası');
        toast.error('Veriler yüklenemedi');
      }
    } catch (error) {
      console.error(`[DASHBOARD] Bağlantı hatası: ${error}`);
      toast.error('Bağlantı hatası');
    } finally {
      setIsLoading(false);
    }
  };

  // Kategori verisini kaydetme
  const handleSaveCategory = async (category: string, data: any) => {
    console.log(`[DASHBOARD] ${category} kategorisi kaydediliyor...`);
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-000d2878/save-category`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            category,
            data
          })
        }
      );

      const result = await response.json();

      if (result.success) {
        console.log(`[DASHBOARD] ${category} başarıyla kaydedildi`);
        toast.success('Kaydedildi!', {
          description: `${category} bilgileriniz güncellendi`
        });
        // Optimistic update: userData'yı hemen güncelle
        setUserData((prev: any) => ({
          ...(prev || {}),
          [category]: {
            data,
            updatedAt: new Date().toISOString(),
          },
        }));

        // Ardından arka planda doğru veriyi çek (token sorunları olsa bile UI korunur)
        await loadUserData();
      } else {
        toast.error('Kayıt başarısız');
      }
    } catch (error) {
      console.error(`[DASHBOARD] Kaydetme hatası: ${error}`);
      toast.error('Bir hata oluştu');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Üst menü */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            <h1>Portföy & CV Yönetimi</h1>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {userData?.profile?.name || 'Kullanıcı'}
            </span>
            <Button variant="outline" size="sm" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Çıkış
            </Button>
          </div>
        </div>
      </header>

      {/* Ana içerik */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="dashboard">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Panel
            </TabsTrigger>
            <TabsTrigger value="edit">
              <User className="h-4 w-4 mr-2" />
              Bilgilerim
            </TabsTrigger>
            <TabsTrigger value="cv">
              <FileText className="h-4 w-4 mr-2" />
              CV Önizleme
            </TabsTrigger>
            <TabsTrigger value="web">
              <Globe className="h-4 w-4 mr-2" />
              Web Sayfası
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Ana Sayfa */}
          <TabsContent value="dashboard">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <h3>Profil Tamamlama</h3>
                  <User className="h-5 w-5 text-blue-500" />
                </div>
                <div className="text-3xl mb-1">
                  {calculateProfileCompletion(userData)}%
                </div>
                <p className="text-sm text-muted-foreground">
                  Profilinizi tamamlayın
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <h3>Meslek</h3>
                  <FileText className="h-5 w-5 text-green-500" />
                </div>
                <div className="text-lg mb-1">
                  {getProfessionName((userData?.preferences?.data || userData?.preferences || {}).profession)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Seçili meslek kategorisi
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <h3>Tasarım Stili</h3>
                  <Globe className="h-5 w-5 text-purple-500" />
                </div>
                <div className="text-lg mb-1">
                  {getStyleName((userData?.preferences?.data || userData?.preferences || {}).style)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Seçili şablon stili
                </p>
              </div>
            </div>

            <div className="mt-6 bg-white p-6 rounded-lg border">
              <h2 className="mb-4">Hızlı İşlemler</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Button variant="outline" onClick={() => setActiveTab('edit')} className="justify-start">
                  <User className="mr-2 h-4 w-4" />
                  Bilgilerimi Düzenle
                </Button>
                <Button variant="outline" onClick={() => setActiveTab('cv')} className="justify-start">
                  <Eye className="mr-2 h-4 w-4" />
                  CV Önizlemesi
                </Button>
                <Button variant="outline" onClick={() => setActiveTab('web')} className="justify-start">
                  <Globe className="mr-2 h-4 w-4" />
                  Web Sayfası Önizleme
                </Button>
                <Button variant="outline" onClick={() => toast.info('PDF özelliği yakında!')} className="justify-start">
                  <Download className="mr-2 h-4 w-4" />
                  PDF İndir
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Bilgi Düzenleme */}
          <TabsContent value="edit">
            <div className="space-y-4">
              <CategoryInput
                category="personal"
                title="Kişisel Bilgiler"
                description="Temel bilgilerinizi girin"
                fields={[
                  { name: 'phone', label: 'Telefon', type: 'text', placeholder: '+90 555 123 4567' },
                  { name: 'location', label: 'Konum', type: 'text', placeholder: 'İstanbul, Türkiye' },
                  { name: 'website', label: 'Web Sitesi', type: 'url', placeholder: 'https://ornek.com' },
                  { name: 'linkedin', label: 'LinkedIn', type: 'url', placeholder: 'https://linkedin.com/in/...' },
                  { name: 'github', label: 'GitHub', type: 'url', placeholder: 'https://github.com/...' }
                ]}
                initialData={userData?.personal?.data}
                onSave={(data) => handleSaveCategory('personal', data)}
              />

              <CategoryInput
                category="experience"
                title="İş Deneyimi"
                description="Çalıştığınız yerler ve pozisyonlar"
                fields={[
                  { name: 'company', label: 'Şirket', type: 'text', placeholder: 'ABC Teknoloji' },
                  { name: 'position', label: 'Pozisyon', type: 'text', placeholder: 'Yazılım Geliştirici' },
                  { name: 'startDate', label: 'Başlangıç', type: 'text', placeholder: '01/2020' },
                  { name: 'endDate', label: 'Bitiş', type: 'text', placeholder: 'Devam ediyor' },
                  { name: 'description', label: 'Açıklama', type: 'textarea', placeholder: 'Görev ve sorumluluklarınız...' }
                ]}
                initialData={userData?.experience?.data}
                onSave={(data) => handleSaveCategory('experience', data)}
                isMultiple
              />

              <CategoryInput
                category="education"
                title="Eğitim"
                description="Okullar ve diplomalar"
                fields={[
                  { name: 'school', label: 'Okul', type: 'text', placeholder: 'İstanbul Üniversitesi' },
                  { name: 'degree', label: 'Derece', type: 'text', placeholder: 'Lisans' },
                  { name: 'field', label: 'Bölüm', type: 'text', placeholder: 'Bilgisayar Mühendisliği' },
                  { name: 'year', label: 'Yıl', type: 'text', placeholder: '2015 - 2019' }
                ]}
                initialData={userData?.education?.data}
                onSave={(data) => handleSaveCategory('education', data)}
                isMultiple
              />

              <CategoryInput
                category="skills"
                title="Beceriler"
                description="Teknik ve kişisel becerileriniz"
                fields={[
                  { name: 'name', label: 'Beceri', type: 'text', placeholder: 'JavaScript' },
                  { name: 'level', label: 'Seviye', type: 'select', placeholder: 'Başlangıç', options: ['Başlangıç', 'Orta', 'İleri', 'Uzman'] }
                ]}
                initialData={userData?.skills?.data}
                onSave={(data) => handleSaveCategory('skills', data)}
                isMultiple
              />

              <CategoryInput
                category="hobbies"
                title="Hobiler"
                description="İlgi alanlarınız ve hobileriniz"
                fields={[
                  { name: 'hobby', label: 'Hobi', type: 'text', placeholder: 'Fotoğrafçılık' }
                ]}
                initialData={userData?.hobbies?.data}
                onSave={(data) => handleSaveCategory('hobbies', data)}
                isMultiple
              />

              <CategoryInput
                category="projects"
                title="Projeler"
                description="Yaptığınız önemli projeler"
                fields={[
                  { name: 'name', label: 'Proje Adı', type: 'text', placeholder: 'E-Ticaret Platformu' },
                  { name: 'description', label: 'Açıklama', type: 'textarea', placeholder: 'Proje detayları...' },
                  { name: 'link', label: 'Link', type: 'url', placeholder: 'https://...' }
                ]}
                initialData={userData?.projects?.data}
                onSave={(data) => handleSaveCategory('projects', data)}
                isMultiple
              />

              <CategoryInput
                category="certifications"
                title="Sertifikalar"
                description="Sahip olduğunuz sertifikalar"
                fields={[
                  { name: 'name', label: 'Sertifika', type: 'text', placeholder: 'AWS Solutions Architect' },
                  { name: 'issuer', label: 'Veren Kurum', type: 'text', placeholder: 'Amazon Web Services' },
                  { name: 'date', label: 'Tarih', type: 'text', placeholder: '2023' }
                ]}
                initialData={userData?.certifications?.data}
                onSave={(data) => handleSaveCategory('certifications', data)}
                isMultiple
              />
            </div>
          </TabsContent>

          {/* CV Önizleme */}
          <TabsContent value="cv">
            <CVPreview userData={userData} />
          </TabsContent>

          {/* Web Sayfası Önizleme */}
          <TabsContent value="web">
            <WebPagePreview userData={userData} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

// Yardımcı fonksiyonlar
function calculateProfileCompletion(userData: any): number {
  if (!userData) return 0;
  
  let filled = 0;
  let total = 7;
  
  if (userData.personal?.data) filled++;
  if (userData.experience?.data) filled++;
  if (userData.education?.data) filled++;
  if (userData.skills?.data) filled++;
  if (userData.hobbies?.data) filled++;
  if (userData.projects?.data) filled++;
  if (userData.certifications?.data) filled++;
  
  return Math.round((filled / total) * 100);
}

function getProfessionName(id: string): string {
  const names: Record<string, string> = {
    'muhendis': 'Mühendis',
    'asci': 'Aşçı / Chef',
    'tasarimci': 'Tasarımcı',
    'doktor': 'Doktor / Sağlık',
    'ogretmen': 'Öğretmen',
    'isinsani': 'İş İnsanı',
    'diger': 'Diğer'
  };
  return names[id] || 'Belirtilmemiş';
}

function getStyleName(id: string): string {
  const names: Record<string, string> = {
    'modern': 'Modern',
    'classic': 'Klasik',
    'creative': 'Yaratıcı',
    'minimal': 'Minimal'
  };
  return names[id] || 'Belirtilmemiş';
}
