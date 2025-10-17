// Web Şablon 2: Minimal Kart Bazlı Tasarım
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { 
  Mail, Phone, MapPin, Globe, Linkedin, Github, 
  Briefcase, GraduationCap, Award, Code2, Heart
} from 'lucide-react';

interface WebTemplate2Props {
  userData: any;
  theme: any;
}

export function WebTemplate2({ userData, theme }: WebTemplate2Props) {
  console.log('[WEB TEMPLATE 2] Minimal kart bazlı site oluşturuluyor...');

  const profile = userData?.profile || {};
  const personal = userData?.personal?.data || {};
  const experience = userData?.experience?.data || [];
  const education = userData?.education?.data || [];
  const skills = userData?.skills?.data || [];
  const projects = userData?.projects?.data || [];
  const hobbies = userData?.hobbies?.data || [];
  const certifications = userData?.certifications?.data || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Üst Bar - Minimal */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 text-white flex items-center justify-center text-sm">
              {profile.name ? profile.name.charAt(0).toUpperCase() : '?'}
            </div>
            <span>{profile.name || 'İsim Soyisim'}</span>
          </div>
          <div className="flex gap-3">
            {personal.linkedin && (
              <a href={personal.linkedin} className="text-gray-600 hover:text-gray-900">
                <Linkedin className="h-5 w-5" />
              </a>
            )}
            {personal.github && (
              <a href={personal.github} className="text-gray-600 hover:text-gray-900">
                <Github className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Hero Card */}
        <Card className="mb-8 text-center">
          <CardContent className="pt-12 pb-12">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 mx-auto mb-6 flex items-center justify-center text-3xl text-white">
              {profile.name ? profile.name.charAt(0).toUpperCase() : '?'}
            </div>
            <h1 className="text-4xl mb-2">{profile.name || 'İsim Soyisim'}</h1>
            <p className="text-xl text-muted-foreground mb-6">
              {getProfessionTitle(userData?.preferences?.data?.profession)}
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground mb-6">
              {profile.email && (
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-1" />
                  {profile.email}
                </div>
              )}
              {personal.phone && (
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-1" />
                  {personal.phone}
                </div>
              )}
              {personal.location && (
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {personal.location}
                </div>
              )}
              {personal.website && (
                <div className="flex items-center">
                  <Globe className="h-4 w-4 mr-1" />
                  {personal.website}
                </div>
              )}
            </div>

            <Button variant="default">İletişime Geç</Button>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Beceriler Card */}
          {skills && skills.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Code2 className="h-5 w-5 mr-2" />
                  Beceriler
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {skills.map((skill: any, index: number) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2" 
                          style={{ 
                            width: skill.level === 'Uzman' ? '100%' : 
                                   skill.level === 'İleri' ? '80%' : 
                                   skill.level === 'Orta' ? '60%' : '40%' 
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Hobiler Card */}
          {hobbies && hobbies.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-5 w-5 mr-2" />
                  Hobiler
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {hobbies.map((hobby: any, index: number) => (
                    <Badge key={index} variant="secondary">
                      {hobby.hobby}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Deneyim Section */}
        {experience && experience.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Briefcase className="h-5 w-5 mr-2" />
                İş Deneyimi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {experience.map((exp: any, index: number) => (
                <div key={index}>
                  {index > 0 && <Separator className="my-4" />}
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg">{exp.position || 'Pozisyon'}</h3>
                        <p className="text-muted-foreground">{exp.company || 'Şirket'}</p>
                      </div>
                      <Badge variant="outline">
                        {exp.startDate} - {exp.endDate}
                      </Badge>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-muted-foreground mt-2">{exp.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Projeler Grid */}
        {projects && projects.length > 0 && (
          <div className="mt-6">
            <h2 className="text-2xl mb-4">Projeler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((project: any, index: number) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{project.name || 'Proje Adı'}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {project.description && (
                      <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                    )}
                    {project.link && (
                      <a 
                        href={project.link} 
                        className="text-sm text-blue-600 hover:underline flex items-center"
                      >
                        Projeyi Görüntüle
                        <Globe className="h-3 w-3 ml-1" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Eğitim Card */}
        {education && education.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <GraduationCap className="h-5 w-5 mr-2" />
                Eğitim
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {education.map((edu: any, index: number) => (
                <div key={index}>
                  {index > 0 && <Separator className="my-4" />}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3>{edu.school || 'Okul'}</h3>
                      <p className="text-sm text-muted-foreground">
                        {edu.degree || 'Derece'} - {edu.field || 'Bölüm'}
                      </p>
                    </div>
                    <Badge variant="outline">{edu.year}</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Sertifikalar */}
        {certifications && certifications.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="h-5 w-5 mr-2" />
                Sertifikalar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {certifications.map((cert: any, index: number) => (
                  <div key={index} className="flex items-start space-x-2 p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <Award className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-sm">{cert.name}</div>
                      <div className="text-xs text-muted-foreground">{cert.issuer}</div>
                      <div className="text-xs text-muted-foreground">{cert.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <Separator className="mb-6" />
          <p>© 2025 {profile.name || 'İsim Soyisim'}. Minimal şablon ile oluşturuldu.</p>
        </div>
      </div>
    </div>
  );
}

function getProfessionTitle(profession: string): string {
  const titles: Record<string, string> = {
    'muhendis': 'Mühendis',
    'asci': 'Chef / Aşçı',
    'tasarimci': 'Tasarımcı',
    'doktor': 'Doktor',
    'ogretmen': 'Öğretmen',
    'isinsani': 'İş İnsanı',
    'diger': 'Profesyonel'
  };
  return titles[profession] || 'Profesyonel';
}
