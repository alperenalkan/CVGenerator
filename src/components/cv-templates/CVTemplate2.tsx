// CV Şablon 2: Klasik Tek Sütunlu Tasarım
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { 
  Mail, Phone, MapPin, Globe, Linkedin, Github, 
  Briefcase, GraduationCap, Award, Star, Heart, FolderOpen 
} from 'lucide-react';

interface CVTemplate2Props {
  userData: any;
  colorScheme: any;
}

export function CVTemplate2({ userData, colorScheme }: CVTemplate2Props) {
  console.log('[CV TEMPLATE 2] Klasik tek sütunlu şablon oluşturuluyor...');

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
      {/* Başlık - Tam Genişlik */}
      <div className="text-center border-b-4 pb-6 pt-8 px-8" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
        <h1 className="text-5xl mb-2">{profile.name || 'İsim Soyisim'}</h1>
        <p className={`text-2xl mb-4 ${colorScheme.accent}`}>
          {getProfessionTitle(userData?.preferences?.data?.profession)}
        </p>
        
        {/* İletişim Bilgileri - Yatay */}
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 mt-4">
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
          {personal.linkedin && (
            <div className="flex items-center">
              <Linkedin className="h-4 w-4 mr-1" />
              LinkedIn
            </div>
          )}
          {personal.github && (
            <div className="flex items-center">
              <Github className="h-4 w-4 mr-1" />
              GitHub
            </div>
          )}
        </div>
      </div>

      <div className="px-8 py-6 space-y-8">
        {/* Özet/Profil Bölümü (varsa eklenebilir) */}
        
        {/* Beceriler */}
        {skills && skills.length > 0 && (
          <div>
            <div className="flex items-center mb-4 pb-2 border-b-2" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
              <Star className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
              <h2 className="text-2xl">Beceriler</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {skills.map((skill: any, index: number) => (
                <div key={index} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                  <div className="font-medium">{skill.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{skill.level}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* İş Deneyimi */}
        {experience && experience.length > 0 && (
          <div>
            <div className="flex items-center mb-4 pb-2 border-b-2" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
              <Briefcase className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
              <h2 className="text-2xl">İş Deneyimi</h2>
            </div>
            <div className="space-y-6">
              {experience.map((exp: any, index: number) => (
                <div key={index} className="bg-gray-50 rounded-lg p-5 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl">{exp.position || 'Pozisyon'}</h3>
                    <span className="text-sm text-gray-500 whitespace-nowrap ml-4">
                      {exp.startDate} - {exp.endDate}
                    </span>
                  </div>
                  <p className={`mb-2 ${colorScheme.accent}`}>{exp.company || 'Şirket'}</p>
                  {exp.description && <p className="text-sm text-gray-700">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Eğitim */}
        {education && education.length > 0 && (
          <div>
            <div className="flex items-center mb-4 pb-2 border-b-2" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
              <GraduationCap className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
              <h2 className="text-2xl">Eğitim</h2>
            </div>
            <div className="space-y-4">
              {education.map((edu: any, index: number) => (
                <div key={index} className="flex justify-between items-start bg-gray-50 rounded-lg p-4">
                  <div>
                    <h3 className="text-lg">{edu.school || 'Okul'}</h3>
                    <p className="text-gray-700">{edu.degree || 'Derece'} - {edu.field || 'Bölüm'}</p>
                  </div>
                  <span className="text-sm text-gray-500 whitespace-nowrap ml-4">
                    {edu.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projeler */}
        {projects && projects.length > 0 && (
          <div>
            <div className="flex items-center mb-4 pb-2 border-b-2" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
              <FolderOpen className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
              <h2 className="text-2xl">Projeler</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((project: any, index: number) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h3 className="text-lg mb-2">{project.name || 'Proje Adı'}</h3>
                  {project.description && <p className="text-sm text-gray-700 mb-2">{project.description}</p>}
                  {project.link && (
                    <a href={project.link} className={`text-sm ${colorScheme.accent} hover:underline`}>
                      Projeyi Gör →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sertifikalar */}
        {certifications && certifications.length > 0 && (
          <div>
            <div className="flex items-center mb-4 pb-2 border-b-2" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
              <Award className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
              <h2 className="text-2xl">Sertifikalar</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {certifications.map((cert: any, index: number) => (
                <div key={index} className="flex items-start space-x-3 bg-gray-50 rounded-lg p-3">
                  <Award className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium">{cert.name}</div>
                    <div className="text-sm text-gray-600">{cert.issuer}</div>
                    <div className="text-xs text-gray-500">{cert.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hobiler */}
        {hobbies && hobbies.length > 0 && (
          <div>
            <div className="flex items-center mb-4 pb-2 border-b-2" style={{ borderColor: colorScheme.primary.replace('bg-', '') }}>
              <Heart className={`h-6 w-6 mr-2 ${colorScheme.accent}`} />
              <h2 className="text-2xl">Hobiler & İlgi Alanları</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {hobbies.map((hobby: any, index: number) => (
                <Badge key={index} variant="outline" className="text-sm px-4 py-2">
                  {hobby.hobby}
                </Badge>
              ))}
            </div>
          </div>
        )}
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
