import { useState } from 'react';
import { useSiteSettings, useEmergencyContacts } from '../hooks/useQueries';
import { Phone, Mail, MapPin, Clock, Send, AlertTriangle } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const { data: settings } = useSiteSettings();
  const { data: emergencyContacts } = useEmergencyContacts();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><span className="hover:text-navy-900 cursor-pointer" onClick={() => window.location.href = '/'}>Home</span><span>/</span><span className="text-navy-900">Contact</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">Contact Us</h1>
          <p className="mt-2 text-lg text-navy-600">Get in touch with the Gram Panchayat office</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card p-8">
              <h2 className="text-xl font-semibold text-navy-900 mb-6">Send us a message</h2>
              {submitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex p-4 rounded-full bg-emerald-50 text-emerald-600 mb-4"><Send className="w-8 h-8" /></div>
                  <h3 className="text-lg font-semibold text-navy-900">Message Sent!</h3>
                  <p className="mt-2 text-navy-600">Thank you for reaching out. We'll get back to you soon.</p>
                  <button onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="btn btn-primary mt-4">Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="label">Full Name <span className="text-red-500">*</span></label><input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input" placeholder="Your name" /></div>
                    <div><label className="label">Email Address <span className="text-red-500">*</span></label><input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input" placeholder="your@email.com" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="label">Phone Number</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input" placeholder="Your phone number" /></div>
                    <div><label className="label">Subject <span className="text-red-500">*</span></label><input type="text" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="input" placeholder="Subject" /></div>
                  </div>
                  <div><label className="label">Message <span className="text-red-500">*</span></label><textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="input resize-none" placeholder="Your message..." /></div>
                  <button type="submit" className="btn btn-primary"><Send className="w-4 h-4" />Send Message</button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-navy-900 mb-4">Office Information</h3>
              <div className="space-y-4">
                {settings?.office_address && <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-royal-500 flex-shrink-0 mt-0.5" /><div><p className="font-medium text-navy-900">Address</p><p className="text-sm text-navy-600">{settings.office_address}</p></div></div>}
                {settings?.office_phone?.map((phone: string, i: number) => <div key={i} className="flex items-start gap-3"><Phone className="w-5 h-5 text-royal-500 flex-shrink-0 mt-0.5" /><div><p className="font-medium text-navy-900">Phone</p><a href={`tel:${phone}`} className="text-sm text-navy-600 hover:text-royal-600">{phone}</a></div></div>)}
                {settings?.office_email && <div className="flex items-start gap-3"><Mail className="w-5 h-5 text-royal-500 flex-shrink-0 mt-0.5" /><div><p className="font-medium text-navy-900">Email</p><a href={`mailto:${settings.office_email}`} className="text-sm text-navy-600 hover:text-royal-600">{settings.office_email}</a></div></div>}
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center gap-3 mb-4"><Clock className="w-5 h-5 text-royal-500" /><h3 className="text-lg font-semibold text-navy-900">Office Timings</h3></div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-navy-600">Monday - Friday</span><span className="font-medium text-navy-900">10:00 AM - 5:00 PM</span></div>
                <div className="flex justify-between"><span className="text-navy-600">Saturday</span><span className="font-medium text-navy-900">10:00 AM - 1:00 PM</span></div>
                <div className="flex justify-between"><span className="text-navy-600">Sunday</span><span className="badge bg-red-100 text-red-700">Closed</span></div>
                <p className="text-navy-500 text-xs pt-3 border-t border-navy-100">Office remains closed on public holidays.</p>
              </div>
            </div>

            {emergencyContacts && emergencyContacts.length > 0 && (
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4"><AlertTriangle className="w-5 h-5 text-red-500" /><h3 className="text-lg font-semibold text-navy-900">Emergency Contacts</h3></div>
                <div className="space-y-3">
                  {emergencyContacts.slice(0, 4).map((c: any) => (
                    <div key={c.id} className="flex items-center justify-between p-3 rounded-lg bg-red-50">
                      <div>
                        <p className="font-medium text-navy-900 text-sm">{c.name}</p>
                        <p className="text-xs text-navy-500">{c.service_type}</p>
                      </div>
                      {c.phone_primary && <a href={`tel:${c.phone_primary}`} className="text-red-600 font-bold hover:text-red-700">{c.phone_primary}</a>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {settings?.google_maps_embed_url && (
          <div className="mt-12">
            <div className="card overflow-hidden">
              <div className="p-6 border-b border-navy-100"><h3 className="text-lg font-semibold text-navy-900">Office Location</h3></div>
              <div className="aspect-[16/9]"><iframe src={settings.google_maps_embed_url} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Office Location" /></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
