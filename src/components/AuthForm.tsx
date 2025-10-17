import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner';
import { LogIn, UserPlus } from 'lucide-react';

interface AuthFormProps {
  onAuthSuccess: (accessToken: string) => void;
}

export function AuthForm({ onAuthSuccess }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  // Giriş formu state'leri
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Kayıt formu state'leri
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const supabase = createClient(
    `https://${projectId}.supabase.co`,
    publicAnonKey
  );

  // Giriş yapma fonksiyonu
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('[AUTH FORM] Giriş işlemi başlatılıyor...');
    setIsLoading(true);

    try {
      console.log(`[AUTH FORM] Email ile giriş deneniyor: ${loginEmail}`);
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) {
        console.error(`[AUTH FORM] Giriş hatası: ${error.message}`);
        toast.error('Giriş başarısız', {
          description: error.message
        });
        return;
      }

      if (data.session) {
        console.log('[AUTH FORM] Giriş başarılı! Access token alındı');
        toast.success('Hoş geldiniz!', {
          description: 'Başarıyla giriş yaptınız'
        });
        onAuthSuccess(data.session.access_token);
      }
    } catch (error) {
      console.error(`[AUTH FORM] Beklenmeyen giriş hatası: ${error}`);
      toast.error('Bir hata oluştu', {
        description: 'Lütfen tekrar deneyin'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Kayıt olma fonksiyonu
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('[AUTH FORM] Kayıt işlemi başlatılıyor...');
    setIsLoading(true);

    try {
      console.log(`[AUTH FORM] Yeni kullanıcı kaydı: ${signupEmail}, ${signupName}`);
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-000d2878/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            email: signupEmail,
            password: signupPassword,
            name: signupName
          })
        }
      );

      const result = await response.json();

      if (!response.ok || result.error) {
        console.error(`[AUTH FORM] Kayıt hatası: ${result.error}`);
        toast.error('Kayıt başarısız', {
          description: result.error || 'Bilinmeyen hata'
        });
        return;
      }

      console.log('[AUTH FORM] Kayıt başarılı! Otomatik giriş yapılıyor...');
      toast.success('Kayıt başarılı!', {
        description: 'Giriş yapılıyor...'
      });

      // Kayıt sonrası otomatik giriş
      const { data, error } = await supabase.auth.signInWithPassword({
        email: signupEmail,
        password: signupPassword,
      });

      if (!error && data.session) {
        console.log('[AUTH FORM] Otomatik giriş başarılı');
        onAuthSuccess(data.session.access_token);
      }
    } catch (error) {
      console.error(`[AUTH FORM] Beklenmeyen kayıt hatası: ${error}`);
      toast.error('Bir hata oluştu', {
        description: 'Lütfen tekrar deneyin'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-center">Portföy & CV Yönetimi</CardTitle>
          <CardDescription className="text-center">
            Profesyonel CV ve portföy sitenizi oluşturun
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Giriş Yap</TabsTrigger>
              <TabsTrigger value="signup">Kayıt Ol</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">E-posta</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="ornek@email.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Şifre</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  <LogIn className="mr-2 h-4 w-4" />
                  {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Ad Soyad</Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Ahmet Yılmaz"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">E-posta</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="ornek@email.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Şifre</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="En az 6 karakter"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                    disabled={isLoading}
                    minLength={6}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  <UserPlus className="mr-2 h-4 w-4" />
                  {isLoading ? 'Kayıt yapılıyor...' : 'Kayıt Ol'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col space-y-2">
          <p className="text-xs text-center text-muted-foreground">
            Bu uygulama demo amaçlıdır. Gerçek kişisel verilerinizi kullanmayın.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
