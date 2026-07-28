import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Search, Phone, Clock, User } from 'lucide-react';
import { useSiteSettings } from '../../hooks/useQueries';

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About Village', path: '/about' },
  { name: 'Gram Panchayat', path: '/panchayat' },
  { name: 'Government Schemes', path: '/schemes' },
  { name: 'Announcements', path: '/announcements' },
  { name: 'Important Notices', path: '/notices' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { data: settings } = useSiteSettings();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-navy-100 shadow-sm">
      <div className="bg-navy-900 text-white text-sm">
        <div className="container-custom py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-navy-200">
            {settings?.office_phone?.[0] && (
              <a href={`tel:${settings.office_phone[0]}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{settings.office_phone[0]}</span>
              </a>
            )}
            {settings?.office_timings && (
              <span className="hidden md:flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {settings.office_timings}
              </span>
            )}
          </div>
          <Link to="/admin" className="flex items-center gap-1.5 text-navy-200 hover:text-white transition-colors">
            <User className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </Link>
        </div>
      </div>

      <div className="container-custom">
        <div className="flex items-center justify-between py-4 gap-4">
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            {settings?.logo_url ? (
              <img src={settings.logo_url} alt="Logo" className="h-12 w-auto object-contain" />
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-navy-900 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">GP</span>
                </div>
                <div>
                  <h1 className="text-lg font-bold text-navy-900 leading-tight">{settings?.site_name || 'Gram Panchayat'}</h1>
                  {settings?.office_name && <p className="text-xs text-navy-500">{settings.office_name}</p>}
                </div>
              </div>
            )}
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navigation.slice(0, 6).map((item) => (
              <Link key={item.path} to={item.path} className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive(item.path) ? 'text-navy-900 bg-navy-50' : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'}`}>
                {item.name}
              </Link>
            ))}
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-navy-600 hover:text-navy-900 hover:bg-navy-50 rounded-lg transition-colors">
                More <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-xl border border-navy-100 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  {navigation.slice(6).map((item) => (
                    <Link key={item.path} to={item.path} className="block px-4 py-2 text-sm text-navy-600 hover:text-navy-900 hover:bg-navy-50">
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-navy-600 hover:text-navy-900 hover:bg-navy-50 rounded-lg transition-colors" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-navy-600 hover:text-navy-900 hover:bg-navy-50 rounded-lg transition-colors" aria-label="Menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="absolute inset-x-0 top-full bg-white border-b border-navy-100 shadow-lg animate-slide-down">
            <div className="container-custom py-4">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
                  <input ref={searchRef} type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search announcements, schemes, notices..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy-200 focus:border-royal-500 focus:ring-2 focus:ring-royal-500/20 outline-none" />
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden container-custom pb-4 animate-slide-down">
          <nav className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link key={item.path} to={item.path} className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive(item.path) ? 'text-navy-900 bg-navy-50' : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'}`}>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
