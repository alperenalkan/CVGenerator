import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Plus, Trash2, Save } from 'lucide-react';

interface Field {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'url' | 'email' | 'select';
  placeholder: string;
  options?: string[];
}

interface CategoryInputProps {
  category: string;
  title: string;
  description: string;
  fields: Field[];
  initialData?: any;
  onSave: (data: any) => void;
  isMultiple?: boolean; // Birden fazla kayıt eklenebilir mi (örn: deneyim, eğitim)
}

export function CategoryInput({
  category,
  title,
  description,
  fields,
  initialData,
  onSave,
  isMultiple = false
}: CategoryInputProps) {
  const [data, setData] = useState<any>(isMultiple ? [] : {});

  useEffect(() => {
    console.log(`[CATEGORY INPUT] ${category} kategorisi yükleniyor...`);
    if (initialData) {
      setData(initialData);
      console.log(`[CATEGORY INPUT] ${category} mevcut verisi yüklendi`);
    } else if (isMultiple) {
      setData([createEmptyItem()]);
      console.log(`[CATEGORY INPUT] ${category} için boş form oluşturuldu`);
    } else {
      setData(createEmptyItem());
    }
  }, [initialData, category]);

  const createEmptyItem = () => {
    const item: any = {};
    fields.forEach(field => {
      item[field.name] = '';
    });
    return item;
  };

  const handleSingleChange = (fieldName: string, value: string) => {
    console.log(`[CATEGORY INPUT] ${category}.${fieldName} güncellendi`);
    setData({ ...data, [fieldName]: value });
  };

  const handleMultipleChange = (index: number, fieldName: string, value: string) => {
    console.log(`[CATEGORY INPUT] ${category}[${index}].${fieldName} güncellendi`);
    const newData = [...data];
    newData[index] = { ...newData[index], [fieldName]: value };
    setData(newData);
  };

  const addItem = () => {
    console.log(`[CATEGORY INPUT] ${category} kategorisine yeni kayıt ekleniyor`);
    setData([...data, createEmptyItem()]);
  };

  const removeItem = (index: number) => {
    console.log(`[CATEGORY INPUT] ${category}[${index}] siliniyor`);
    const newData = data.filter((_: any, i: number) => i !== index);
    setData(newData.length > 0 ? newData : [createEmptyItem()]);
  };

  const handleSave = () => {
    console.log(`[CATEGORY INPUT] ${category} kaydediliyor:`, data);
    onSave(data);
  };

  const renderField = (
    field: Field,
    value: string,
    onChange: (value: string) => void,
    elementId: string
  ) => {
    if (field.type === 'textarea') {
      return (
        <Textarea
          id={elementId}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
        />
      );
    } else if (field.type === 'select' && field.options) {
      return (
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id={elementId} aria-labelledby={`${elementId}-label`}>
            <SelectValue placeholder={field.placeholder} />
          </SelectTrigger>
          <SelectContent>
            {field.options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    } else {
      return (
        <Input
          id={elementId}
          type={field.type}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {isMultiple ? (
          <div className="space-y-6">
            {data.map((item: any, index: number) => (
              <div key={index} className="border rounded-lg p-4 relative">
                {data.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(index)}
                    className="absolute top-2 right-2"
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fields.map((field) => (
                    <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                      <Label id={`${category}-${index}-${field.name}-label`} htmlFor={`${category}-${index}-${field.name}`}>{field.label}</Label>
                      {renderField(
                        field,
                        item[field.name] || '',
                        (value) => handleMultipleChange(index, field.name, value),
                        `${category}-${index}-${field.name}`
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <Button variant="outline" onClick={addItem} className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Yeni Ekle
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map((field) => (
              <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                <Label id={`${category}-${field.name}-label`} htmlFor={`${category}-${field.name}`}>{field.label}</Label>
                {renderField(
                  field,
                  data[field.name] || '',
                  (value) => handleSingleChange(field.name, value),
                  `${category}-${field.name}`
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-6">
          <Button onClick={handleSave} className="w-full">
            <Save className="mr-2 h-4 w-4" />
            Kaydet
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
