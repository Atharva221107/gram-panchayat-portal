import { Link } from 'react-router-dom';
import { useVillageInfo } from '../hooks/useQueries';
import { MapPin, Users, Thermometer, Building, GraduationCap, Heart, Target } from 'lucide-react';

export function AboutPage() {
  const { data: villageInfo, isLoading } = useVillageInfo();

  if (isLoading) return <div className="container-custom py-16"><div className="animate-pulse space-y-8"><div className="h-64 bg-navy-100 rounded-2xl" /><div className="h-32 bg-navy-100 rounded-2xl" /></div></div>;

  const sections = [
    { title: 'History', content: villageInfo?.history, icon: Building },
    { title: 'Geography & Location', content: villageInfo?.location, icon: MapPin },
    { title: 'Climate', content: villageInfo?.climate, icon: Thermometer },
    { title: 'Economy', content: villageInfo?.economy, icon: Users },
    { title: 'Agriculture', content: villageInfo?.agriculture, icon: Target },
    { title: 'Culture', content: villageInfo?.culture, icon: Heart },
    { title: 'Education', content: villageInfo?.education, icon: GraduationCap },
    { title: 'Healthcare', content: villageInfo?.healthcare, icon: Heart },
    { title: 'Transportation', content: villageInfo?.transportation, icon: MapPin },
    { title: 'Future Development', content: villageInfo?.future_development_plans, icon: Target },
  ];

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4">
            <Link to="/" className="hover:text-navy-900">Home</Link>
            <span>/</span>
            <span className="text-navy-900">About Village</span>
          </nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">{villageInfo?.village_name || 'About Village'}</h1>
          {villageInfo?.tagline && <p className="mt-2 text-lg text-navy-600">{villageInfo.tagline}</p>}
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="card p-8 lg:p-12 mb-12">
          <p className="text-xl text-navy-700 leading-relaxed">{villageInfo?.introduction || 'Welcome to our village. This page provides comprehensive information about our village, its people, culture, and development.'}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-12">
          <div className="text-center"><div className="inline-flex p-3 rounded-xl bg-royal-50 text-royal-600 mb-3"><Users className="w-6 h-6" /></div><p className="text-2xl font-bold text-navy-900">{villageInfo?.population?.toLocaleString() || '-'}</p><p className="text-sm text-navy-500">Population</p></div>
          <div className="text-center"><div className="inline-flex p-3 rounded-xl bg-emerald-50 text-emerald-600 mb-3"><Users className="w-6 h-6" /></div><p className="text-2xl font-bold text-navy-900">{villageInfo?.male_population?.toLocaleString() || '-'}</p><p className="text-sm text-navy-500">Male</p></div>
          <div className="text-center"><div className="inline-flex p-3 rounded-xl bg-saffron-50 text-saffron-600 mb-3"><Users className="w-6 h-6" /></div><p className="text-2xl font-bold text-navy-900">{villageInfo?.female_population?.toLocaleString() || '-'}</p><p className="text-sm text-navy-500">Female</p></div>
          <div className="text-center"><div className="inline-flex p-3 rounded-xl bg-navy-50 text-navy-600 mb-3"><MapPin className="w-6 h-6" /></div><p className="text-2xl font-bold text-navy-900">{villageInfo?.total_wards || '-'}</p><p className="text-sm text-navy-500">Wards</p></div>
          <div className="text-center"><div className="inline-flex p-3 rounded-xl bg-royal-50 text-royal-600 mb-3"><MapPin className="w-6 h-6" /></div><p className="text-xl font-bold text-navy-900">{villageInfo?.total_area || '-'}</p><p className="text-sm text-navy-500">Area</p></div>
          <div className="text-center"><div className="inline-flex p-3 rounded-xl bg-emerald-50 text-emerald-600 mb-3"><Building className="w-6 h-6" /></div><p className="text-2xl font-bold text-navy-900">{villageInfo?.altitude || '-'}</p><p className="text-sm text-navy-500">Altitude</p></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {sections.filter(s => s.content).map((section) => (
            <div key={section.title} className="card p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2 rounded-lg bg-navy-50 text-navy-600"><section.icon className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">{section.title}</h3>
                  <p className="mt-2 text-navy-600 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {villageInfo?.major_crops && villageInfo.major_crops.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-navy-900 mb-4">Major Crops</h2>
            <div className="flex flex-wrap gap-3">{villageInfo.major_crops.map((crop: string, i: number) => <span key={i} className="badge bg-emerald-100 text-emerald-700 text-base px-4 py-2">{crop}</span>)}</div>
          </div>
        )}

        {villageInfo?.tourist_places && villageInfo.tourist_places.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-navy-900 mb-4">Tourist Places</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{villageInfo.tourist_places.map((place: string, i: number) => <div key={i} className="card p-6 hover:shadow-lg transition-all">{place}</div>)}</div>
          </div>
        )}

        {villageInfo?.google_maps_embed_url && (
          <div className="card overflow-hidden">
            <div className="p-4 border-b border-navy-100"><h3 className="text-lg font-semibold text-navy-900">Location</h3></div>
            <div className="aspect-[16/9]"><iframe src={villageInfo.google_maps_embed_url} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Village Location" /></div>
          </div>
        )}
      </div>
    </div>
  );
}
