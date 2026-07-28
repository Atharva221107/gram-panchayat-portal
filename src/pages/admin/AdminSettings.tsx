import { useEffect, useState } from 'react';
import { useSiteSettings, useUpdateSiteSettings, useVillageInfo, useUpdateVillageInfo } from '../../hooks/useQueries';
import { ChevronLeft, Save } from 'lucide-react';

export function AdminSettings() {
  const { data: settings } = useSiteSettings();
  const { data: village } = useVillageInfo();
  const updateSettings = useUpdateSiteSettings();
  const updateVillage = useUpdateVillageInfo();
  const [tab, setTab] = useState<'site' | 'village'>('site');
  const [loading, setLoading] = useState(false);

  const [siteForm, setSiteForm] = useState({
    site_name: '',
    logo_url: '',
    hero_banner_url: '',
    office_address: '',
    office_phone: '',
    office_email: '',
    office_timings: '',
  });

  const [villageForm, setVillageForm] = useState({
    village_name: '',
    tagline: '',
    introduction: '',
    population: '',
    total_wards: '',
    total_schools: '',
    total_hospitals: '',
  });

  useEffect(() => {
    if (settings) {
      setSiteForm({
        site_name: settings.site_name || '',
        logo_url: settings.logo_url || '',
        hero_banner_url: settings.hero_banner_url || '',
        office_address: settings.office_address || '',
        office_phone: (settings.office_phone || []).join(', '),
        office_email: settings.office_email || '',
        office_timings: settings.office_timings || '',
      });
    }
  }, [settings]);

  useEffect(() => {
    if (village) {
      setVillageForm({
        village_name: village.village_name || '',
        tagline: village.tagline || '',
        introduction: village.introduction || '',
        population: village.population?.toString() || '',
        total_wards: village.total_wards?.toString() || '',
        total_schools: village.total_schools?.toString() || '',
        total_hospitals: village.total_hospitals?.toString() || '',
      });
    }
  }, [village]);

  const handleSaveSite = async () => {
    setLoading(true);
    try {
      await updateSettings.mutateAsync({
        id: settings?.id,
        ...siteForm,
        office_phone: siteForm.office_phone.split(',').map((p) => p.trim()).filter(Boolean),
      } as any);
      alert('Saved!');
    } catch { alert('Error saving'); }
    setLoading(false);
  };

  const handleSaveVillage = async () => {
    setLoading(true);
    try {
      await updateVillage.mutateAsync({
        id: village?.id,
        ...villageForm,
        population: parseInt(villageForm.population) || null,
        total_wards: parseInt(villageForm.total_wards) || null,
        total_schools: parseInt(villageForm.total_schools) || null,
        total_hospitals: parseInt(villageForm.total_hospitals) || null,
      } as any);
      alert('Saved!');
    } catch { alert('Error saving'); }
    setLoading(false);
  };

  return (
    <div>
      <div className="mb-6">
        <button onClick={() => window.location.href = '/admin'} className="text-sm text-navy-500 hover:text-navy-600 mb-2 flex items-center gap-1"><ChevronLeft className="w-4 h-4" />Dashboard</button>
        <h1 className="text-2xl font-bold text-navy-900">Settings</h1>
      </div>

      <div className="flex gap-4 mb-6">
        {[
          { id: 'site', label: 'Site Settings' },
          { id: 'village', label: 'Village Info' },
        ].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id as any)} className={`px-4 py-2 rounded-lg font-medium ${tab === t.id ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-600'}`}>{t.label}</button>
        ))}
      </div>

      {tab === 'site' ? (
        <div className="card p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div><label className="label">Site Name</label><input className="input" value={siteForm.site_name} onChange={(e) => setSiteForm({ ...siteForm, site_name: e.target.value })} /></div>
            <div><label className="label">Logo URL</label><input className="input" value={siteForm.logo_url} onChange={(e) => setSiteForm({ ...siteForm, logo_url: e.target.value })} placeholder="https://" /></div>
            <div><label className="label">Hero Banner URL</label><input className="input" value={siteForm.hero_banner_url} onChange={(e) => setSiteForm({ ...siteForm, hero_banner_url: e.target.value })} placeholder="https://" /></div>
            <div><label className="label">Office Phone (comma-separated)</label><input className="input" value={siteForm.office_phone} onChange={(e) => setSiteForm({ ...siteForm, office_phone: e.target.value })} /></div>
            <div><label className="label">Office Email</label><input className="input" value={siteForm.office_email} onChange={(e) => setSiteForm({ ...siteForm, office_email: e.target.value })} /></div>
            <div><label className="label">Office Timings</label><input className="input" value={siteForm.office_timings} onChange={(e) => setSiteForm({ ...siteForm, office_timings: e.target.value })} /></div>
            <div className="md:col-span-2"><label className="label">Office Address</label><textarea className="input resize-none" rows={2} value={siteForm.office_address} onChange={(e) => setSiteForm({ ...siteForm, office_address: e.target.value })} /></div>
          </div>
          <div className="flex justify-end"><button onClick={handleSaveSite} disabled={loading} className="btn btn-primary"><Save className="w-4 h-4" />{loading ? 'Saving...' : 'Save'}</button></div>
        </div>
      ) : (
        <div className="card p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div><label className="label">Village Name</label><input className="input" value={villageForm.village_name} onChange={(e) => setVillageForm({ ...villageForm, village_name: e.target.value })} /></div>
            <div><label className="label">Tagline</label><input className="input" value={villageForm.tagline} onChange={(e) => setVillageForm({ ...villageForm, tagline: e.target.value })} /></div>
            <div className="md:col-span-2"><label className="label">Introduction</label><textarea className="input resize-none" rows={3} value={villageForm.introduction} onChange={(e) => setVillageForm({ ...villageForm, introduction: e.target.value })} /></div>
            <div><label className="label">Population</label><input type="number" className="input" value={villageForm.population} onChange={(e) => setVillageForm({ ...villageForm, population: e.target.value })} /></div>
            <div><label className="label">Total Wards</label><input type="number" className="input" value={villageForm.total_wards} onChange={(e) => setVillageForm({ ...villageForm, total_wards: e.target.value })} /></div>
            <div><label className="label">Total Schools</label><input type="number" className="input" value={villageForm.total_schools} onChange={(e) => setVillageForm({ ...villageForm, total_schools: e.target.value })} /></div>
            <div><label className="label">Total Hospitals</label><input type="number" className="input" value={villageForm.total_hospitals} onChange={(e) => setVillageForm({ ...villageForm, total_hospitals: e.target.value })} /></div>
          </div>
          <div className="flex justify-end"><button onClick={handleSaveVillage} disabled={loading} className="btn btn-primary"><Save className="w-4 h-4" />{loading ? 'Saving...' : 'Save'}</button></div>
        </div>
      )}
    </div>
  );
}
