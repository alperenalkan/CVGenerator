import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { WebTemplate1 } from './web-templates/WebTemplate1';
import { WebTemplate2 } from './web-templates/WebTemplate2';
import { Sparkles, LayoutGrid } from 'lucide-react';

interface WebPagePreviewProps {
  userData: any;
}

export function WebPagePreview({ userData }: WebPagePreviewProps) {
  console.log('[WEB PREVIEW] Web sayfası önizlemesi oluşturuluyor...');

  const preferences = userData?.preferences?.data || userData?.preferences || {};
  const [selectedTemplate, setSelectedTemplate] = useState<'template1' | 'template2'>('template1');

  // Stil bazlı tema ayarları
  const themes: Record<string, any> = {
    modern: {
      bg: 'bg-gradient-to-br from-blue-50 to-indigo-100',
      primary: 'bg-blue-600 hover:bg-blue-700',
      accent: 'text-blue-600',
      card: 'bg-white'
    },
    classic: {
      bg: 'bg-gray-100',
      primary: 'bg-slate-700 hover:bg-slate-800',
      accent: 'text-slate-700',
      card: 'bg-white'
    },
    creative: {
      bg: 'bg-gradient-to-br from-purple-50 to-pink-100',
      primary: 'bg-purple-600 hover:bg-purple-700',
      accent: 'text-purple-600',
      card: 'bg-white'
    },
    minimal: {
      bg: 'bg-white',
      primary: 'bg-gray-800 hover:bg-gray-900',
      accent: 'text-gray-800',
      card: 'bg-gray-50'
    }
  };

  const currentTheme = themes[preferences.style] || themes.modern;

  return (
    <div className="space-y-4">
      {/* Şablon Seçici */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Web Sayfası Önizleme</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">{preferences.style || 'modern'} tema</Badge>
              <Badge variant="outline">Şablon {selectedTemplate === 'template1' ? '1' : '2'}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-muted-foreground">
              Web sayfası şablonunu seçin:
            </div>
            <div className="flex space-x-2">
              <Button
                variant={selectedTemplate === 'template1' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTemplate('template1')}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Modern Portföy
              </Button>
              <Button
                variant={selectedTemplate === 'template2' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTemplate('template2')}
              >
                <LayoutGrid className="h-4 w-4 mr-2" />
                Minimal Kartlar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Web Şablonları */}
      <Card>
        <CardContent className="p-0">
          <div className="max-h-[800px] overflow-y-auto border rounded-lg">
            {selectedTemplate === 'template1' && (
              <WebTemplate1 userData={userData} theme={currentTheme} />
            )}
            {selectedTemplate === 'template2' && (
              <WebTemplate2 userData={userData} theme={currentTheme} />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Bilgilendirme */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground space-y-2">
            <p><strong>Modern Portföy:</strong> Hero section, timeline deneyim görünümü, proje kartları ve tam sayfa tasarım.</p>
            <p><strong>Minimal Kartlar:</strong> Kart bazlı, sade ve temiz görünüm, kolay taranabilir içerik düzeni.</p>
            <p className="text-xs mt-3 text-blue-600">🌐 Her iki şablon da tam responsive tasarıma sahiptir!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
