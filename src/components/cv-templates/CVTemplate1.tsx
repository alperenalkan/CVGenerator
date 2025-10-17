// CV Şablon 1: Modern İki Sütunlu Tasarım
import { Badge } from '../ui/badge';
import { 
  Mail, Phone, MapPin, Globe, Linkedin, Github, 
  Briefcase, GraduationCap, Award, Star, Heart, FolderOpen 
} from 'lucide-react';

interface CVTemplate1Props {
  userData: any;
  colorScheme: any;
}

export function CVTemplate1({ userData, colorScheme }: CVTemplate1Props) {
  console.log('[CV TEMPLATE 1] Modern iki sütunlu şablon oluşturuluyor...');

  const profile = userData?.profile || {};
  const personal = userData?.personal?.data || {};
  const experience = userData?.experience?.data || [];
  const education = userData?.education?.data || [];
  const skills = userData?.skills?.data || [];
  const hobbies = userData?.hobbies?.data || [];
  const projects = userData?.projects?.data || [];
  const certifications = userData?.certifications?.data || [];

  return (
    <div className="bg-white shadow-lg overflow-hidden" style={{ minHeight: '297mm' }}>
      <div className="grid grid-cols-12">
        {/* Sol Sütun - Koyu Arka Plan */}
        <div className={`col-span-4 ${colorScheme.primary} text-white p-8 space-y-6`}>
          {/* Profil Fotoğrafı Placeholder */}
          <div className="w-32 h-32 rounded-full bg-white/20 mx-auto flex items-center justify-center text-5xl">
            {profile.name ? profile.name.charAt(0).toUpperCase() : '?'}
          </div>

          {/* İletişim Bilgileri */}
          <div className="space-y-3">
            <h3 className="border-b border-white/30 pb-2 mb-3">İLETİŞİM</h3>
            {profile.email && (
              <div className="flex items-start space-x-2 text-sm">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="break-all">{profile.email}</span>
              </div>
            )}
            {personal.phone && (
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>{personal.phone}</span>
              </div>
            )}
            {personal.location && (
              <div className="flex items-start space-x-2 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{personal.location}</span>
              </div>
            )}
            {personal.website && (
              <div className="flex items-start space-x-2 text-sm">
                <Globe className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="break-all">{personal.website}</span>
              </div>
            )}
            {personal.linkedin && (
              <div className="flex items-center space-x-2 text-sm">
                <Linkedin className="h-4 w-4 flex-shrink-0" />
                <span>LinkedIn</span>
              </div>
            )}
            {personal.github && (
              <div className="flex items-center space-x-2 text-sm">
                <Github className="h-4 w-4 flex-shrink-0" />
                <span>GitHub</span>
              </div>
            )}
          </div>

          {/* Beceriler */}
          {skills && skills.length > 0 && (
            <div className="space-y-3">
              <h3 className="border-b border-white/30 pb-2 mb-3">BECERİLER</h3>
              <div className="space-y-2">
                {skills.map((skill: any, index: number) => (
                  <div key={index} className="text-sm">
                    <div className="flex justify-between mb-1">
                      <span>{skill.name}</span>
                      <span className="text-xs opacity-75">{skill.level}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-1.5">
                      <div 
                        className="bg-white rounded-full h-1.5" 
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
            </div>
          )}

          {/* Hobiler */}
          {hobbies && hobbies.length > 0 && (
            <div className="space-y-3">
              <h3 className="border-b border-white/30 pb-2 mb-3">HOBİLER</h3>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((hobby: any, index: number) => (
                  <span key={index} className="text-xs bg-white/20 px-2 py-1 rounded">
                    {hobby.hobby}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sertifikalar */}
          {certifications && certifications.length > 0 && (
            <div className="space-y-3">
              <h3 className="border-b border-white/30 pb-2 mb-3">SERTİFİKALAR</h3>
              {certifications.map((cert: any, index: number) => (
                <div key={index} className="text-sm">
                  <div className="font-medium">{cert.name}</div>
                  <div className="text-xs opacity-75">{cert.issuer}</div>
                  <div className="text-xs opacity-75">{cert.date}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sağ Sütun - Açık Arka Plan */}
        <div className="col-span-8 p-8 space-y-6">
          {/* Başlık */}
          <div className="border-b-4 pb-4" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
            <h1 className="text-4xl mb-2">{profile.name || 'İsim Soyisim'}</h1>
            <p className={`text-xl ${colorScheme.accent}`}>
              {getProfessionTitle((userData?.preferences?.data || userData?.preferences || {}).profession)}
            </p>
          </div>

          {/* İş Deneyimi */}
          {experience && experience.length > 0 && (
            <div>
              <div className="flex items-center mb-4">
                <Briefcase className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
                <h2 className="text-2xl">İş Deneyimi</h2>
              </div>
              <div className="space-y-4">
                {experience.map((exp: any, index: number) => (
                  <div key={index} className="relative pl-6 border-l-2" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
                    <div className="absolute -left-2 top-1 w-4 h-4 rounded-full" style={{ backgroundColor: colorScheme.primary.replace('bg-', '') }}></div>
                    <h3 className="text-lg">{exp.position || 'Pozisyon'}</h3>
                    <p className="text-sm text-gray-600 mb-1">
                      {exp.company || 'Şirket'} | {exp.startDate || 'Başlangıç'} - {exp.endDate || 'Bitiş'}
                    </p>
                    {exp.description && <p className="text-sm text-gray-700">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Eğitim */}
          {education && education.length > 0 && (
            <div>
              <div className="flex items-center mb-4">
                <GraduationCap className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
                <h2 className="text-2xl">Eğitim</h2>
              </div>
              <div className="space-y-3">
                {education.map((edu: any, index: number) => (
                  <div key={index} className="pl-6 border-l-2 border-gray-300">
                    <h3 className="text-lg">{edu.degree || 'Derece'} - {edu.field || 'Bölüm'}</h3>
                    <p className="text-sm text-gray-600">
                      {edu.school || 'Okul'} | {edu.year || 'Yıl'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projeler */}
          {projects && projects.length > 0 && (
            <div>
              <div className="flex items-center mb-4">
                <FolderOpen className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
                <h2 className="text-2xl">Projeler</h2>
              </div>
              <div className="space-y-3">
                {projects.map((project: any, index: number) => (
                  <div key={index}>
                    <h3 className="text-lg">{project.name || 'Proje Adı'}</h3>
                    {project.description && <p className="text-sm text-gray-700">{project.description}</p>}
                    {project.link && (
                      <a href={project.link} className={`text-sm ${colorScheme.accent} hover:underline`}>
                        {project.link}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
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
