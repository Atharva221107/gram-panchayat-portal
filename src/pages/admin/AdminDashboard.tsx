import { Link } from 'react-router-dom';
import { useAnnouncements, useSchemes, useNotices, useGalleryImages, usePanchayatMembers, useEmergencyContacts, useVillageInfo } from '../../hooks/useQueries';
import { Megaphone, FileText, Layers, Image, Users, Phone, Calendar, Plus, ArrowRight } from 'lucide-react';

export function AdminDashboard() {
  const { data: announcements } = useAnnouncements();
  const { data: schemes } = useSchemes();
  const { data: notices } = useNotices();
  const { data: images } = useGalleryImages();
  const { data: members } = usePanchayatMembers();
  const { data: emergency } = useEmergencyContacts();
  const { data: villageInfo } = useVillageInfo();

  const stats = [
    { label: 'Announcements', value: announcements?.length || 0, icon: Megaphone, href: '/admin/announcements', color: 'royal' },
    { label: 'Schemes', value: schemes?.filter(s => s.is_active).length || 0, icon: Layers, href: '/admin/schemes', color: 'emerald' },
    { label: 'Notices', value: notices?.length || 0, icon: FileText, href: '/admin/notices', color: 'saffron' },
    { label: 'Photos', value: images?.length || 0, icon: Image, href: '/admin/gallery', color: 'royal' },
    { label: 'Members', value: members?.length || 0, icon: Users, href: '/admin/members', color: 'navy' },
    { label: 'Emergency', value: emergency?.length || 0, icon: Phone, href: '/admin/emergency', color: 'red' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
        <p className="mt-1 text-navy-600">{villageInfo?.village_name || 'Gram Panchayat'} Administration</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.href} className="card p-4 hover:shadow-md transition-shadow">
            <div className={`inline-flex p-2 rounded-xl bg-${stat.color}-50 text-${stat.color}-600 mb-3`}><stat.icon className="w-5 h-5" /></div>
            <p className="text-2xl font-bold text-navy-900">{stat.value}</p>
            <p className="text-xs text-navy-500">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between p-4 border-b border-navy-100">
              <h2 className="font-semibold text-navy-900">Recent Announcements</h2>
              <Link to="/admin/announcements" className="btn btn-secondary text-sm">View All</Link>
            </div>
            <div className="divide-y divide-navy-100">
              {announcements?.slice(0, 5).map((a: any) => (
                <div key={a.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-navy-900">{a.title}</p>
                    <p className="text-xs text-navy-500 flex items-center gap-1 mt-1"><Calendar className="w-3 h-3" />{new Date(a.created_at).toLocaleDateString()}</p>
                  </div>
                  {a.is_pinned && <span className="badge bg-saffron-100 text-saffron-700">Pinned</span>}
                </div>
              ))}
              {(!announcements || announcements.length === 0) && <div className="p-8 text-center text-navy-500">No announcements yet</div>}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-4">
            <h2 className="font-semibold text-navy-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { name: 'Add Announcement', href: '/admin/announcements' },
                { name: 'Add Notice', href: '/admin/notices' },
                { name: 'Add Scheme', href: '/admin/schemes' },
                { name: 'Upload Photos', href: '/admin/gallery' },
              ].map((a) => (
                <Link key={a.name} to={a.href} className="flex items-center gap-3 p-3 rounded-lg hover:bg-navy-50 transition-colors">
                  <div className="p-2 rounded-lg bg-royal-50 text-royal-600"><Plus className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-navy-700">{a.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {villageInfo && (
            <div className="card p-4">
              <h2 className="font-semibold text-navy-900 mb-4">Village Statistics</h2>
              <div className="space-y-3">
                <div className="flex justify-between"><span className="text-sm text-navy-600">Population</span><span className="text-sm font-medium text-navy-900">{villageInfo.population?.toLocaleString() || '-'}</span></div>
                <div className="flex justify-between"><span className="text-sm text-navy-600">Total Wards</span><span className="text-sm font-medium text-navy-900">{villageInfo.total_wards || '-'}</span></div>
                <div className="flex justify-between"><span className="text-sm text-navy-600">Schools</span><span className="text-sm font-medium text-navy-900">{villageInfo.total_schools || '-'}</span></div>
                <div className="flex justify-between"><span className="text-sm text-navy-600">Hospitals</span><span className="text-sm font-medium text-navy-900">{villageInfo.total_hospitals || '-'}</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
