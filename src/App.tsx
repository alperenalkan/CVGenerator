import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './utils/supabase/info';
import { AuthForm } from './components/AuthForm';
import { OnboardingWizard } from './components/OnboardingWizard';
import { Dashboard } from './components/Dashboard';
import { Toaster } from './components/ui/sonner';

type AppState = 'auth' | 'onboarding' | 'dashboard';

export default function App() {
  const [appState, setAppState] = useState<AppState>('auth');
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const supabase = createClient(
    `https://${projectId}.supabase.co`,
    publicAnonKey
  );

  // Sayfa yüklendiğinde mevcut oturum kontrolü
  useEffect(() => {
    console.log('[APP] Uygulama başlatılıyor...');
    checkExistingSession();
  }, []);

  const checkExistingSession = async () => {
    console.log('[APP] Mevcut oturum kontrol ediliyor...');
    
    try {
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error(`[APP] Oturum kontrol hatası: ${error.message}`);
        setIsCheckingSession(false);
        return;
      }

      if (data.session) {
        console.log('[APP] Aktif oturum bulundu, kullanıcı otomatik giriş yapılıyor');
        setAccessToken(data.session.access_token);
        
        // Kullanıcının onboarding'i tamamlayıp tamamlamadığını kontrol et
        const hasCompletedOnboarding = await checkOnboardingStatus(data.session.access_token);
        
        if (hasCompletedOnboarding) {
          console.log('[APP] Kullanıcı daha önce onboarding tamamlamış, dashboard\'a yönlendiriliyor');
          setAppState('dashboard');
        } else {
          console.log('[APP] Kullanıcı onboarding tamamlamamış, wizard\'a yönlendiriliyor');
          setAppState('onboarding');
        }
      } else {
        console.log('[APP] Aktif oturum bulunamadı, giriş ekranı gösteriliyor');
      }
    } catch (error) {
      console.error(`[APP] Oturum kontrolünde beklenmeyen hata: ${error}`);
    } finally {
      setIsCheckingSession(false);
    }
  };

  const checkOnboardingStatus = async (token: string): Promise<boolean> => {
    try {
      console.log('[APP] Onboarding durumu kontrol ediliyor...');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-000d2878/get-user-data`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      const result = await response.json();
      
      // Eğer preferences varsa, onboarding tamamlanmış demektir
      const hasPreferences = result.success && result.data?.preferences?.data?.profession;
      console.log(`[APP] Onboarding durumu: ${hasPreferences ? 'Tamamlanmış' : 'Tamamlanmamış'}`);
      
      return hasPreferences;
    } catch (error) {
      console.error(`[APP] Onboarding kontrol hatası: ${error}`);
      return false;
    }
  };

  // Başarılı giriş sonrası
  const handleAuthSuccess = async (token: string) => {
    console.log('[APP] Kimlik doğrulama başarılı, token alındı');
    setAccessToken(token);
    
    // Onboarding durumunu kontrol et
    const hasCompleted = await checkOnboardingStatus(token);
    
    if (hasCompleted) {
      console.log('[APP] Kullanıcı dashboard\'a yönlendiriliyor');
      setAppState('dashboard');
    } else {
      console.log('[APP] Kullanıcı onboarding\'e yönlendiriliyor');
      setAppState('onboarding');
    }
  };

  // Onboarding tamamlandığında
  const handleOnboardingComplete = (preferences: any) => {
    console.log('[APP] Onboarding tamamlandı, dashboard\'a geçiliyor', preferences);
    setAppState('dashboard');
  };

  // Çıkış yapma
  const handleLogout = async () => {
    console.log('[APP] Kullanıcı çıkış yapıyor...');
    
    try {
      await supabase.auth.signOut();
      console.log('[APP] Çıkış başarılı');
      setAccessToken(null);
      setAppState('auth');
    } catch (error) {
      console.error(`[APP] Çıkış hatası: ${error}`);
    }
  };

  // Oturum kontrolü devam ediyorsa yükleniyor ekranı
  if (isCheckingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Yükleniyor...</p>
          <p className="text-sm text-muted-foreground mt-2">Oturum kontrol ediliyor</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Toast bildirimleri için */}
      <Toaster position="top-right" />

      {/* Uygulama durumuna göre ekran göster */}
      {appState === 'auth' && (
        <AuthForm onAuthSuccess={handleAuthSuccess} />
      )}

      {appState === 'onboarding' && accessToken && (
        <OnboardingWizard 
          accessToken={accessToken} 
          onComplete={handleOnboardingComplete} 
        />
      )}

      {appState === 'dashboard' && accessToken && (
        <Dashboard 
          accessToken={accessToken} 
          onLogout={handleLogout} 
        />
      )}
    </>
  );
}
