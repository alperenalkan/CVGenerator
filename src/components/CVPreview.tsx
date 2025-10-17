import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CVTemplate1 } from './cv-templates/CVTemplate1';
import { CVTemplate2 } from './cv-templates/CVTemplate2';
import { LayoutGrid, LayoutList } from 'lucide-react';

interface CVPreviewProps {
  userData: any;
}

export function CVPreview({ userData }: CVPreviewProps) {
  console.log('[CV PREVIEW] CV önizlemesi oluşturuluyor...');

  const preferences = userData?.preferences?.data || userData?.preferences || {};
  const [selectedTemplate, setSelectedTemplate] = useState<'template1' | 'template2'>('template1');

  // Stil bazlı renk şemaları
  const colorSchemes: Record<string, any> = {
    modern: { primary: 'bg-blue-600', accent: 'text-blue-600', border: 'border-blue-600' },
    classic: { primary: 'bg-slate-700', accent: 'text-slate-700', border: 'border-slate-700' },
    creative: { primary: 'bg-purple-600', accent: 'text-purple-600', border: 'border-purple-600' },
    minimal: { primary: 'bg-gray-600', accent: 'text-gray-600', border: 'border-gray-600' }
  };

  const currentScheme = colorSchemes[preferences.style] || colorSchemes.modern;

  return (
    <div className="space-y-4">
      {/* Şablon Seçici */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>CV Önizleme</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">{preferences.style || 'modern'} stil</Badge>
              <Badge variant="outline">Şablon {selectedTemplate === 'template1' ? '1' : '2'}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-muted-foreground">
              CV şablonunu seçin:
            </div>
            <div className="flex space-x-2">
              <Button
                variant={selectedTemplate === 'template1' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTemplate('template1')}
              >
                <LayoutGrid className="h-4 w-4 mr-2" />
                İki Sütunlu
              </Button>
              <Button
                variant={selectedTemplate === 'template2' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTemplate('template2')}
              >
                <LayoutList className="h-4 w-4 mr-2" />
                Klasik
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CV Şablonları */}
      <Card>
        <CardContent className="p-0">
          <div className="max-h-[800px] overflow-y-auto">
            {selectedTemplate === 'template1' && (
              <CVTemplate1 userData={userData} colorScheme={currentScheme} />
            )}
            {selectedTemplate === 'template2' && (
              <CVTemplate2 userData={userData} colorScheme={currentScheme} />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Bilgilendirme */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground space-y-2">
            <p><strong>İki Sütunlu Şablon:</strong> Modern görünüm, sol tarafta kişisel bilgiler ve beceriler, sağ tarafta deneyim ve eğitim.</p>
            <p><strong>Klasik Şablon:</strong> Geleneksel tek sütun düzeni, üstten alta tüm bilgiler.</p>
            <p className="text-xs mt-3 text-amber-600">💡 İpucu: PDF indirme özelliği yakında eklenecek!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
