// Web Şablon 1: Modern Portföy Sitesi
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { 
  Mail, Phone, MapPin, Globe, Linkedin, Github, 
  ExternalLink, Download, ArrowRight, Star
} from 'lucide-react';

interface WebTemplate1Props {
  userData: any;
  theme: any;
}

export function WebTemplate1({ userData, theme }: WebTemplate1Props) {
  console.log('[WEB TEMPLATE 1] Modern portföy sitesi oluşturuluyor...');

  const profile = userData?.profile || {};
  const personal = userData?.personal?.data || {};
  const experience = userData?.experience?.data || [];
  const education = userData?.education?.data || [];
  const skills = userData?.skills?.data || [];
  const projects = userData?.projects?.data || [];
  const certifications = userData?.certifications?.data || [];

  return (
    <div className={`${theme.bg} min-h-screen`}>
      {/* Navigasyon */}
      <nav className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl">{profile.name || 'İsim Soyisim'}</div>
            <div className="flex gap-4">
              <a href="#about" className="text-sm hover:underline">Hakkında</a>
              <a href="#skills" className="text-sm hover:underline">Beceriler</a>
              <a href="#experience" className="text-sm hover:underline">Deneyim</a>
              <a href="#projects" className="text-sm hover:underline">Projeler</a>
              <a href="#contact" className="text-sm hover:underline">İletişim</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 mx-auto mb-6 flex items-center justify-center text-6xl text-white shadow-2xl">
            {profile.name ? profile.name.charAt(0).toUpperCase() : '?'}
          </div>
          <h1 className="text-6xl mb-4 animate-fade-in">{profile.name || 'İsim Soyisim'}</h1>
          <p className={`text-3xl mb-8 ${theme.accent}`}>
            {getProfessionTitle(userData?.preferences?.data?.profession)}
          </p>
          
          {/* CTA Butonları */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button className={`${theme.primary} text-white`}>
              <Download className="h-4 w-4 mr-2" />
              CV İndir
            </Button>
            <Button variant="outline">
              <Mail className="h-4 w-4 mr-2" />
              İletişime Geç
            </Button>
          </div>

          {/* Sosyal Bağlantılar */}
          <div className="flex justify-center gap-4">
            {personal.linkedin && (
              <a href={personal.linkedin} className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
                <Linkedin className="h-5 w-5" />
              </a>
            )}
            {personal.github && (
              <a href={personal.github} className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
                <Github className="h-5 w-5" />
              </a>
            )}
            {personal.website && (
              <a href={personal.website} className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
                <Globe className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Beceriler Section */}
      {skills && skills.length > 0 && (
        <section id="skills" className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className={`text-4xl text-center mb-12 ${theme.accent}`}>Beceriler</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {skills.map((skill: any, index: number) => (
                <div key={index} className={`${theme.card} rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:scale-105`}>
                  <Star className={`h-8 w-8 mx-auto mb-3 ${theme.accent}`} />
                  <div className="font-medium mb-1">{skill.name}</div>
                  <div className="text-sm text-muted-foreground">{skill.level}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deneyim Timeline */}
      {experience && experience.length > 0 && (
        <section id="experience" className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-4xl text-center mb-12 ${theme.accent}`}>İş Deneyimi</h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500"></div>
              
              {experience.map((exp: any, index: number) => (
                <div key={index} className={`relative mb-12 ${index % 2 === 0 ? 'text-right pr-1/2' : 'text-left pl-1/2 ml-auto'} w-full md:w-1/2`}>
                  {/* Timeline Dot */}
                  <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0' : 'left-0'} transform translate-x-1/2 w-4 h-4 rounded-full ${theme.primary} border-4 border-white shadow-lg`}></div>
                  
                  <div className={`${theme.card} rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow ${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                    <h3 className="text-xl mb-1">{exp.position}</h3>
                    <p className={`mb-2 ${theme.accent}`}>{exp.company}</p>
                    <p className="text-sm text-muted-foreground mb-2">
                      {exp.startDate} - {exp.endDate}
                    </p>
                    {exp.description && <p className="text-sm">{exp.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projeler Grid */}
      {projects && projects.length > 0 && (
        <section id="projects" className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className={`text-4xl text-center mb-12 ${theme.accent}`}>Projeler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project: any, index: number) => (
                <div key={index} className={`${theme.card} rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105 group`}>
                  {/* Project Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl">
                    {project.name ? project.name.charAt(0) : '?'}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl mb-2 group-hover:text-blue-600 transition-colors">
                      {project.name || 'Proje Adı'}
                    </h3>
                    {project.description && (
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {project.description}
                      </p>
                    )}
                    {project.link && (
                      <a 
                        href={project.link} 
                        className={`text-sm ${theme.accent} flex items-center hover:underline group`}
                      >
                        Projeyi İncele 
                        <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Eğitim */}
      {education && education.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-4xl text-center mb-12 ${theme.accent}`}>Eğitim</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {education.map((edu: any, index: number) => (
                <div key={index} className={`${theme.card} rounded-lg p-6 shadow-lg`}>
                  <h3 className="text-xl mb-2">{edu.school}</h3>
                  <p className={theme.accent}>{edu.degree} - {edu.field}</p>
                  <p className="text-sm text-muted-foreground">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sertifikalar */}
      {certifications && certifications.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-4xl text-center mb-12 ${theme.accent}`}>Sertifikalar</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert: any, index: number) => (
                <div key={index} className="flex items-start space-x-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
                  <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center flex-shrink-0">
                    🏆
                  </div>
                  <div>
                    <h4 className="font-medium">{cert.name}</h4>
                    <p className="text-sm text-gray-600">{cert.issuer}</p>
                    <p className="text-xs text-gray-500">{cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* İletişim Section */}
      <section id="contact" className={`py-20 px-4 ${theme.primary} text-white`}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl mb-6">İletişime Geçin</h2>
          <p className="text-lg mb-8 opacity-90">
            Birlikte çalışmak için benimle iletişime geçebilirsiniz!
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {profile.email && (
              <div className="flex items-center bg-white/10 rounded-lg px-4 py-2">
                <Mail className="h-5 w-5 mr-2" />
                {profile.email}
              </div>
            )}
            {personal.phone && (
              <div className="flex items-center bg-white/10 rounded-lg px-4 py-2">
                <Phone className="h-5 w-5 mr-2" />
                {personal.phone}
              </div>
            )}
            {personal.location && (
              <div className="flex items-center bg-white/10 rounded-lg px-4 py-2">
                <MapPin className="h-5 w-5 mr-2" />
                {personal.location}
              </div>
            )}
          </div>
          <Button variant="secondary" size="lg">
            <Mail className="h-5 w-5 mr-2" />
            E-posta Gönder
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-sm text-muted-foreground bg-white">
        <p>© 2025 {profile.name || 'İsim Soyisim'}. Tüm hakları saklıdır.</p>
        <p className="mt-2">Modern Portföy Şablonu ile oluşturuldu.</p>
      </footer>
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
