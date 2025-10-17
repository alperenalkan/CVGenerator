import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { 
  Briefcase, ChefHat, Palette, Stethoscope, GraduationCap, 
  Building2, Sparkles, BookOpen, Layers, ArrowRight, Check 
} from 'lucide-react';

interface OnboardingWizardProps {
  accessToken: string;
  onComplete: (preferences: any) => void;
}

// Meslek seçenekleri
const professions = [
  { id: 'muhendis', name: 'Mühendis', icon: Briefcase, description: 'Yazılım, inşaat, makine vb.' },
  { id: 'asci', name: 'Aşçı / Chef', icon: ChefHat, description: 'Mutfak sanatları' },
  { id: 'tasarimci', name: 'Tasarımcı', icon: Palette, description: 'Grafik, web, iç mimari' },
  { id: 'doktor', name: 'Doktor / Sağlık', icon: Stethoscope, description: 'Sağlık profesyoneli' },
  { id: 'ogretmen', name: 'Öğretmen / Eğitimci', icon: GraduationCap, description: 'Eğitim alanı' },
  { id: 'isinsani', name: 'İş İnsanı', icon: Building2, description: 'Yönetim ve iş dünyası' },
  { id: 'diger', name: 'Diğer', icon: Layers, description: 'Genel meslek' }
];

// Stil seçenekleri
const styles = [
  { id: 'modern', name: 'Modern', description: 'Çağdaş ve dinamik tasarım', color: 'bg-blue-500' },
  { id: 'classic', name: 'Klasik', description: 'Geleneksel ve profesyonel', color: 'bg-slate-700' },
  { id: 'creative', name: 'Yaratıcı', description: 'Renkli ve dikkat çekici', color: 'bg-purple-500' },
  { id: 'minimal', name: 'Minimal', description: 'Sade ve temiz', color: 'bg-gray-400' }
];

export function OnboardingWizard({ accessToken, onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedProfession, setSelectedProfession] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [recommendations, setRecommendations] = useState<any>(null);
  const [selectedCVTemplate, setSelectedCVTemplate] = useState('');
  const [selectedWebTemplate, setSelectedWebTemplate] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Adım 1: Meslek seçimi
  const handleProfessionNext = async () => {
    if (!selectedProfession) {
      toast.error('Lütfen bir meslek seçin');
      return;
    }
    
    console.log(`[ONBOARDING] Adım 1 tamamlandı - Meslek: ${selectedProfession}`);
    setStep(2);
  };

  // Adım 2: Stil seçimi ve öneri alma
  const handleStyleNext = async () => {
    if (!selectedStyle) {
      toast.error('Lütfen bir stil seçin');
      return;
    }

    console.log(`[ONBOARDING] Adım 2 tamamlandı - Stil: ${selectedStyle}`);
    console.log('[ONBOARDING] Sunucudan şablon önerileri alınıyor...');
    setIsLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-000d2878/get-recommendations`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            profession: selectedProfession,
            style: selectedStyle
          })
        }
      );

      const result = await response.json();

      if (result.success) {
        console.log(`[ONBOARDING] ${result.recommendations.cv.length} CV ve ${result.recommendations.webpage.length} web şablonu önerildi`);
        console.log('[ONBOARDING] CV Şablonları:', result.recommendations.cv);
        console.log('[ONBOARDING] Web Şablonları:', result.recommendations.webpage);
        setRecommendations(result.recommendations);
        setStep(3);
      } else {
        console.error('[ONBOARDING] Öneri alma başarısız:', result);
        toast.error('Öneriler alınamadı');
      }
    } catch (error) {
      console.error(`[ONBOARDING] Öneri alma hatası: ${error}`);
      toast.error('Bağlantı hatası');
    } finally {
      setIsLoading(false);
    }
  };

  // Adım 3: Tercih kaydetme
  const handleComplete = async () => {
    if (!selectedCVTemplate || !selectedWebTemplate) {
      toast.error('Lütfen CV ve web sayfası şablonu seçin');
      return;
    }

    console.log('[ONBOARDING] Tercihler kaydediliyor...');
    setIsLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-000d2878/save-preferences`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            profession: selectedProfession,
            style: selectedStyle,
            cvTemplate: selectedCVTemplate,
            webTemplate: selectedWebTemplate,
            colorScheme: styles.find(s => s.id === selectedStyle)?.color
          })
        }
      );

      const result = await response.json();

      if (result.success) {
        console.log('[ONBOARDING] Tercihler başarıyla kaydedildi');
        toast.success('Kurulum tamamlandı!', {
          description: 'Artık profilinizi düzenleyebilirsiniz'
        });
        
        onComplete({
          profession: selectedProfession,
          style: selectedStyle,
          cvTemplate: selectedCVTemplate,
          webTemplate: selectedWebTemplate
        });
      } else {
        toast.error('Kayıt başarısız');
      }
    } catch (error) {
      console.error(`[ONBOARDING] Tercih kaydetme hatası: ${error}`);
      toast.error('Bir hata oluştu');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex space-x-2">
              <Badge variant={step >= 1 ? "default" : "outline"}>1</Badge>
              <Badge variant={step >= 2 ? "default" : "outline"}>2</Badge>
              <Badge variant={step >= 3 ? "default" : "outline"}>3</Badge>
            </div>
            <Sparkles className="h-6 w-6 text-yellow-500" />
          </div>
          <CardTitle>
            {step === 1 && 'Mesleğinizi Seçin'}
            {step === 2 && 'Tarzınızı Belirleyin'}
            {step === 3 && 'Şablonlarınızı Seçin'}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Size özel şablonlar önerebilmemiz için mesleğinizi seçin'}
            {step === 2 && 'Hangi tasarım stilini tercih ediyorsunuz?'}
            {step === 3 && 'CV ve web sayfanız için şablon seçin (İstediğiniz zaman değiştirebilirsiniz)'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Adım 1: Meslek Seçimi */}
          {step === 1 && (
            <div className="space-y-4">
              <RadioGroup value={selectedProfession} onValueChange={setSelectedProfession}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {professions.map((prof) => (
                    <Label
                      key={prof.id}
                      htmlFor={prof.id}
                      className={`flex items-center space-x-3 border-2 rounded-lg p-4 cursor-pointer transition-all hover:bg-accent ${
                        selectedProfession === prof.id ? 'border-primary bg-accent' : 'border-border'
                      }`}
                    >
                      <RadioGroupItem value={prof.id} id={prof.id} />
                      <prof.icon className="h-6 w-6 text-primary" />
                      <div className="flex-1">
                        <div>{prof.name}</div>
                        <div className="text-xs text-muted-foreground">{prof.description}</div>
                      </div>
                    </Label>
                  ))}
                </div>
              </RadioGroup>
              <Button onClick={handleProfessionNext} className="w-full">
                Devam Et <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Adım 2: Stil Seçimi */}
          {step === 2 && (
            <div className="space-y-4">
              <RadioGroup value={selectedStyle} onValueChange={setSelectedStyle}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {styles.map((style) => (
                    <Label
                      key={style.id}
                      htmlFor={style.id}
                      className={`flex items-center space-x-3 border-2 rounded-lg p-4 cursor-pointer transition-all hover:bg-accent ${
                        selectedStyle === style.id ? 'border-primary bg-accent' : 'border-border'
                      }`}
                    >
                      <RadioGroupItem value={style.id} id={style.id} />
                      <div className={`h-8 w-8 rounded ${style.color}`}></div>
                      <div className="flex-1">
                        <div>{style.name}</div>
                        <div className="text-xs text-muted-foreground">{style.description}</div>
                      </div>
                    </Label>
                  ))}
                </div>
              </RadioGroup>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Geri
                </Button>
                <Button onClick={handleStyleNext} className="flex-1" disabled={isLoading}>
                  {isLoading ? 'Yükleniyor...' : 'Devam Et'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Adım 3: Şablon Seçimi */}
          {step === 3 && recommendations && (
            <div className="space-y-6">
              {/* CV Şablonları */}
              <div>
                <h3 className="mb-3 flex items-center">
                  <BookOpen className="mr-2 h-5 w-5" />
                  CV Şablonları
                </h3>
                <RadioGroup value={selectedCVTemplate} onValueChange={setSelectedCVTemplate}>
                  <div className="grid grid-cols-1 gap-2">
                    {recommendations.cv.map((template: any) => (
                      <Label
                        key={template.id}
                        htmlFor={`cv-${template.id}`}
                        className={`flex items-start space-x-3 border-2 rounded-lg p-4 cursor-pointer transition-all hover:bg-accent ${
                          selectedCVTemplate === template.id ? 'border-primary bg-accent' : 'border-border'
                        }`}
                      >
                        <RadioGroupItem value={template.id} id={`cv-${template.id}`} className="mt-1" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span>{template.name}</span>
                            <Badge variant="secondary">{template.style}</Badge>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">{template.description}</div>
                        </div>
                      </Label>
                    ))}
                  </div>
                </RadioGroup>
              </div>

              {/* Web Sayfası Şablonları */}
              <div>
                <h3 className="mb-3 flex items-center">
                  <Layers className="mr-2 h-5 w-5" />
                  Web Sayfası Şablonları
                </h3>
                {recommendations.webpage && recommendations.webpage.length > 0 ? (
                  <RadioGroup value={selectedWebTemplate} onValueChange={setSelectedWebTemplate}>
                    <div className="grid grid-cols-1 gap-2">
                      {recommendations.webpage.map((template: any) => (
                        <Label
                          key={template.id}
                          htmlFor={`web-${template.id}`}
                          className={`flex items-start space-x-3 border-2 rounded-lg p-4 cursor-pointer transition-all hover:bg-accent ${
                            selectedWebTemplate === template.id ? 'border-primary bg-accent' : 'border-border'
                          }`}
                        >
                          <RadioGroupItem value={template.id} id={`web-${template.id}`} className="mt-1" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span>{template.name}</span>
                              <Badge variant="secondary">{template.style}</Badge>
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">{template.description}</div>
                          </div>
                        </Label>
                      ))}
                    </div>
                  </RadioGroup>
                ) : (
                  <div className="text-sm text-muted-foreground p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    ⚠️ Web şablonları yüklenemedi. Lütfen console loglarını kontrol edin (F12).
                  </div>
                )}
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  Geri
                </Button>
                <Button onClick={handleComplete} className="flex-1" disabled={isLoading}>
                  {isLoading ? 'Kaydediliyor...' : 'Tamamla'} <Check className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
