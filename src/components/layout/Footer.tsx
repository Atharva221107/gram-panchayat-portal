import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, ExternalLink } from 'lucide-react';
import { useSiteSettings, useVillageInfo } from '../../hooks/useQueries';

const quickLinks = [
  { name: 'About Village', path: '/about' },
  { name: 'Gram Panchayat', path: '/panchayat' },
  { name: 'Government Schemes', path: '/schemes' },
  { name: 'Announcements', path: '/announcements' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact Us', path: '/contact' },
];

const govLinks = [
  { name: 'India.gov.in', url: 'https://www.india.gov.in' },
  { name: 'Digital India', url: 'https://www.digitalindia.gov.in' },
  { name: 'eGram Swaraj', url: 'https://egramswaraj.gov.in' },
];

export function Footer() {
  const { data: settings } = useSiteSettings();
  const { data: villageInfo } = useVillageInfo();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              {settings?.logo_url ? (
                <img src={settings.logo_url} alt="Logo" className="h-12 w-auto brightness-200" />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">GP</span>
                </div>
              )}
              <h3 className="text-lg font-semibold">{villageInfo?.village_name || 'Gram Panchayat'}</h3>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed mb-4">{villageInfo?.tagline || 'Official website of the village panchayat providing digital access to government services and information.'}</p>
            <div className="flex items-center gap-3">
              {settings?.social_facebook && <a href={settings.social_facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"><Facebook className="w-4 h-4" /></a>}
              {settings?.social_twitter && <a href={settings.social_twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"><Twitter className="w-4 h-4" /></a>}
              {settings?.social_instagram && <a href={settings.social_instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"><Instagram className="w-4 h-4" /></a>}
              {settings?.social_youtube && <a href={settings.social_youtube} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"><Youtube className="w-4 h-4" /></a>}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-200 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}><Link to={link.path} className="text-navy-300 hover:text-white text-sm transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-200 mb-4">Government Links</h4>
            <ul className="space-y-2">
              {govLinks.map((link) => (
                <li key={link.name}><a href={link.url} target="_blank" rel="noopener noreferrer" className="text-navy-300 hover:text-white text-sm transition-colors flex items-center gap-1">{link.name} <ExternalLink className="w-3 h-3" /></a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-200 mb-4">Contact Us</h4>
            <ul className="space-y-3">
              {settings?.office_address && (
                <li><a href={settings.google_maps_embed_url || '#'} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-navy-300 hover:text-white text-sm transition-colors"><MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" /><span>{settings.office_address}</span></a></li>
              )}
              {settings?.office_phone?.map((phone, i) => (
                <li key={i}><a href={`tel:${phone}`} className="flex items-center gap-3 text-navy-300 hover:text-white text-sm transition-colors"><Phone className="w-4 h-4 flex-shrink-0" /><span>{phone}</span></a></li>
              ))}
              {settings?.office_email && (
                <li><a href={`mailto:${settings.office_email}`} className="flex items-center gap-3 text-navy-300 hover:text-white text-sm transition-colors"><Mail className="w-4 h-4 flex-shrink-0" /><span>{settings.office_email}</span></a></li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-navy-400">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            </div>
            <div className="text-center md:text-right">
              <p>{settings?.copyright_text || `© ${year} All Rights Reserved`}</p>
              {settings?.developed_by && <p className="text-navy-500 mt-1">Developed by {settings.developed_by}</p>}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
