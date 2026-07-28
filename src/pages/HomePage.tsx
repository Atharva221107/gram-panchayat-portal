import { Link } from 'react-router-dom';
import { Users, School, Building, Activity, MapPin, Wheat, ArrowRight, ChevronRight, Bell, FileText, ExternalLink } from 'lucide-react';
import { useVillageInfo, useAnnouncements, useSchemes, useNotices, useGalleryImages, usePanchayatMembers, useSiteSettings, useEmergencyContacts } from '../hooks/useQueries';
import { format } from '../lib/utils';

export function HomePage() {
  const { data: villageInfo } = useVillageInfo();
  const { data: settings } = useSiteSettings();
  const { data: announcements } = useAnnouncements({ limit: 3 });
  const { data: schemes } = useSchemes({ limit: 3 });
  const { data: notices } = useNotices({ limit: 3 });
  const { data: galleryImages } = useGalleryImages();
  const { data: members } = usePanchayatMembers();
  const { data: emergencyContacts } = useEmergencyContacts();

  const sarpanch = members?.find((m: any) => m.designation.toLowerCase().includes('sarpanch'));
  const stats = [
    { label: 'Population', value: villageInfo?.population?.toLocaleString() || '-', icon: Users },
    { label: 'Total Wards', value: villageInfo?.total_wards || '-', icon: MapPin },
    { label: 'Schools', value: villageInfo?.total_schools || '-', icon: School },
    { label: 'Hospitals', value: villageInfo?.total_hospitals || '-', icon: Activity },
    { label: 'Anganwadi', value: villageInfo?.total_anganwadi || '-', icon: Building },
    { label: 'Total Area', value: villageInfo?.total_area || '-', icon: MapPin },
  ];

  const heroImage = settings?.hero_banner_url || 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=1920';

  return (
    <div>
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/60" />
        <div className="relative container-custom py-16 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-saffron-500/20 text-saffron-300 mb-4">Welcome to</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">{villageInfo?.village_name || 'Gram Panchayat'}</h1>
            {villageInfo?.tagline && <p className="mt-4 text-xl text-navy-200">{villageInfo.tagline}</p>}
            {villageInfo?.introduction && <p className="mt-6 text-lg text-navy-300 leading-relaxed line-clamp-3">{villageInfo.introduction}</p>}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn btn-accent">Explore Village <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/schemes" className="btn btn-secondary">Government Schemes</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white -mt-12 relative z-10 py-12 lg:py-16">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="card p-4 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="inline-flex p-2 rounded-lg bg-navy-50 text-navy-600 mb-3"><stat.icon className="w-6 h-6" /></div>
                <p className="text-2xl font-bold text-navy-900">{stat.value}</p>
                <p className="text-sm text-navy-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {announcements && announcements.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-navy-900">Latest Announcements</h2>
              <Link to="/announcements" className="text-royal-600 hover:text-royal-700 font-medium flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {announcements.map((a: any) => (
                <div key={a.id} className="card-hover">
                  {a.image_url ? <img src={a.image_url} alt={a.title} className="w-full aspect-video object-cover" /> : <div className="w-full aspect-video bg-gradient-to-br from-navy-100 to-navy-50 flex items-center justify-center"><Bell className="w-12 h-12 text-navy-300" /></div>}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      {a.is_pinned && <span className="badge bg-saffron-100 text-saffron-700">Pinned</span>}
                      <span className="badge bg-navy-100 text-navy-700">{a.category}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-navy-900 line-clamp-2">{a.title}</h3>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-navy-500">{format(a.created_at)}</span>
                      <Link to={`/announcements/${a.id}`} className="text-royal-600 hover:text-royal-700 text-sm font-medium flex items-center gap-1">Read more <ChevronRight className="w-4 h-4" /></Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {sarpanch && (
        <section className="py-12 lg:py-16 bg-gradient-to-br from-navy-50 to-white">
          <div className="container-custom">
            <div className="card p-8 bg-gradient-to-br from-royal-50 to-white border-royal-100">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  {sarpanch.photo_url ? <img src={sarpanch.photo_url} alt={sarpanch.name} className="w-40 h-40 rounded-2xl object-cover" /> : <div className="w-40 h-40 rounded-2xl bg-navy-100 flex items-center justify-center"><Users className="w-16 h-16 text-navy-300" /></div>}
                </div>
                <div>
                  <span className="badge bg-emerald-100 text-emerald-700 mb-3">Sarpanch's Message</span>
                  <h3 className="text-2xl font-bold text-navy-900">{sarpanch.name}</h3>
                  <p className="text-navy-600">{sarpanch.designation}</p>
                  <p className="mt-4 text-navy-700 leading-relaxed">{villageInfo?.introduction || "Welcome to our village's official digital portal. We are committed to transparent governance and citizen empowerment through digital services."}</p>
                  <Link to="/panchayat" className="mt-6 inline-flex items-center gap-2 text-royal-600 hover:text-royal-700 font-medium">Meet the Panchayat <ArrowRight className="w-4 h-4" /></Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {schemes && schemes.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-navy-900">Government Schemes</h2>
              <Link to="/schemes" className="text-royal-600 hover:text-royal-700 font-medium flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schemes.map((s: any) => (
                <div key={s.id} className="card p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                  <span className="badge bg-navy-100 text-navy-700 mb-3">{s.category}</span>
                  <h3 className="text-lg font-semibold text-navy-900 line-clamp-2">{s.scheme_name}</h3>
                  {s.description && <p className="mt-2 text-navy-600 text-sm line-clamp-2">{s.description}</p>}
                  <Link to={`/schemes/${s.id}`} className="mt-4 inline-flex items-center gap-2 text-royal-600 hover:text-royal-700 font-medium text-sm">View Details <ArrowRight className="w-4 h-4" /></Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {notices && notices.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-navy-900">Important Notices</h2>
              <Link to="/notices" className="text-royal-600 hover:text-royal-700 font-medium flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="space-y-4">
              {notices.slice(0, 3).map((n: any) => (
                <div key={n.id} className="card p-4 flex items-center gap-4">
                  <div className="flex-shrink-0 p-3 rounded-xl bg-navy-50"><FileText className="w-6 h-6 text-navy-600" /></div>
                  <div className="flex-grow min-w-0">
                    <h3 className="font-medium text-navy-900 truncate">{n.title}</h3>
                    <p className="text-sm text-navy-500">{format(n.created_at)}</p>
                  </div>
                  <a href={n.file_url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary text-sm">Download <ExternalLink className="w-4 h-4" /></a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {galleryImages && galleryImages.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-navy-900">Photo Gallery</h2>
              <Link to="/gallery" className="text-royal-600 hover:text-royal-700 font-medium flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {galleryImages.slice(0, 6).map((img: any) => (
                <Link key={img.id} to="/gallery" className="aspect-square rounded-xl overflow-hidden group relative">
                  <img src={img.image_url} alt={img.caption || 'Gallery'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/40 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {emergencyContacts && emergencyContacts.length > 0 && (
        <section className="py-12 lg:py-16 bg-navy-900 text-white">
          <div className="container-custom">
            <h2 className="text-2xl font-bold mb-8">Emergency Contacts</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {emergencyContacts.slice(0, 4).map((c: any) => (
                <div key={c.id} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <h3 className="font-semibold text-lg">{c.name}</h3>
                  <p className="text-navy-300 text-sm mt-1">{c.service_type}</p>
                  {c.phone_primary && <a href={`tel:${c.phone_primary}`} className="mt-4 inline-block text-saffron-400 hover:text-saffron-300 font-medium">{c.phone_primary}</a>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {villageInfo?.major_crops && villageInfo.major_crops.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Major Crops</h2>
            <div className="flex flex-wrap gap-4">
              {villageInfo.major_crops.map((crop: string, i: number) => (
                <span key={i} className="flex items-center gap-3 px-6 py-3 bg-emerald-50 rounded-full"><Wheat className="w-5 h-5 text-emerald-600" /><span className="font-medium text-emerald-900">{crop}</span></span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
