import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePanchayatMembers, useFormerSarpanch, useDepartments } from '../hooks/useQueries';
import { Users, Phone, Mail, Calendar, Building } from 'lucide-react';
import { format } from '../lib/utils';

export function PanchayatPage() {
  const [activeTab, setActiveTab] = useState<'members' | 'former' | 'departments'>('members');
  const { data: members } = usePanchayatMembers();
  const { data: former } = useFormerSarpanch();
  const { data: departments } = useDepartments();

  const sarpanch = members?.find((m: any) => m.designation.toLowerCase().includes('sarpanch'));
  const otherMembers = members?.filter((m: any) => !m.designation.toLowerCase().includes('sarpanch'));

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><Link to="/" className="hover:text-navy-900">Home</Link><span>/</span><span className="text-navy-900">Gram Panchayat</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">Gram Panchayat</h1>
          <p className="mt-2 text-lg text-navy-600">Meet your elected representatives</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="flex gap-2 mb-8">
          {[{ id: 'members', label: 'Elected Members' }, { id: 'former', label: 'Former Sarpanch' }, { id: 'departments', label: 'Departments' }].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-600 hover:bg-navy-100'}`}>{tab.label}</button>
          ))}
        </div>

        {activeTab === 'members' && (
          <div>
            {sarpanch && (
              <div className="card p-8 mb-8 bg-gradient-to-br from-royal-50 to-white border-royal-100">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  {sarpanch.photo_url ? <img src={sarpanch.photo_url} alt={sarpanch.name} className="w-40 h-40 rounded-2xl object-cover" /> : <div className="w-40 h-40 rounded-2xl bg-navy-100 flex items-center justify-center"><Users className="w-16 h-16 text-navy-300" /></div>}
                  <div className="text-center lg:text-left">
                    <span className="badge bg-royal-100 text-royal-700 mb-3">Village Head</span>
                    <h2 className="text-3xl font-bold text-navy-900">{sarpanch.name}</h2>
                    <p className="text-lg text-navy-600 mt-1">{sarpanch.designation}</p>
                    <div className="mt-4 flex flex-wrap justify-center lg:justify-start gap-4">
                      {sarpanch.phone && <a href={`tel:${sarpanch.phone}`} className="flex items-center gap-2 text-navy-600 hover:text-royal-600"><Phone className="w-4 h-4" />{sarpanch.phone}</a>}
                      {sarpanch.email && <a href={`mailto:${sarpanch.email}`} className="flex items-center gap-2 text-navy-600 hover:text-royal-600"><Mail className="w-4 h-4" />{sarpanch.email}</a>}
                    </div>
                    {sarpanch.term_start_date && sarpanch.term_end_date && <p className="mt-4 text-sm text-navy-500"><Calendar className="w-4 h-4 inline mr-1" />Term: {format(sarpanch.term_start_date)} - {format(sarpanch.term_end_date)}</p>}
                  </div>
                </div>
              </div>
            )}

            {otherMembers && otherMembers.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-navy-900 mb-6">Ward Members</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {otherMembers.map((m: any) => (
                    <div key={m.id} className="card p-6 text-center hover:shadow-lg transition-all">
                      {m.photo_url ? <img src={m.photo_url} alt={m.name} className="w-24 h-24 rounded-xl object-cover mx-auto" /> : <div className="w-24 h-24 rounded-xl bg-navy-100 flex items-center justify-center mx-auto"><Users className="w-10 h-10 text-navy-300" /></div>}
                      <h4 className="mt-4 text-lg font-semibold text-navy-900">{m.name}</h4>
                      <p className="text-navy-600">{m.designation}</p>
                      {m.ward_number && <span className="badge bg-navy-100 text-navy-700 mt-2">Ward {m.ward_number}</span>}
                      {m.phone && <p className="mt-4 text-sm text-navy-500">{m.phone}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'former' && former && former.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {former.map((f: any) => (
              <div key={f.id} className="card p-6 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  {f.photo_url ? <img src={f.photo_url} alt={f.name} className="w-16 h-16 rounded-xl object-cover" /> : <div className="w-16 h-16 rounded-xl bg-navy-100 flex items-center justify-center"><Users className="w-8 h-8 text-navy-300" /></div>}
                  <div>
                    <h4 className="font-semibold text-navy-900">{f.name}</h4>
                    {f.term_start_year && <p className="text-sm text-navy-600">{f.term_start_year} - {f.term_end_year || 'Present'}</p>}
                  </div>
                </div>
                {f.notable_contributions && <p className="mt-4 text-sm text-navy-600">{f.notable_contributions}</p>}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'departments' && departments && departments.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((d: any) => (
              <div key={d.id} className="card p-6 hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-navy-50"><Building className="w-6 h-6 text-navy-600" /></div>
                  <div>
                    <h4 className="font-semibold text-navy-900">{d.name}</h4>
                    {d.head_name && <p className="text-sm text-navy-600">Head: {d.head_name}</p>}
                    {d.description && <p className="mt-2 text-sm text-navy-600">{d.description}</p>}
                    {d.contact_number && <p className="mt-3 text-sm text-navy-500"><Phone className="w-3 h-3 inline mr-1" />{d.contact_number}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
