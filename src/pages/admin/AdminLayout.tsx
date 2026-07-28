import { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Megaphone, FileText, Users, Layers, Image, Phone, Settings, Building2, ChevronLeft, ChevronRight, Menu, X, LogOut } from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { name: 'Announcements', path: '/admin/announcements', icon: Megaphone },
  { name: 'Notices', path: '/admin/notices', icon: FileText },
  { name: 'Schemes', path: '/admin/schemes', icon: Layers },
  { name: 'Members', path: '/admin/members', icon: Users },
  { name: 'Gallery', path: '/admin/gallery', icon: Image },
  { name: 'Emergency', path: '/admin/emergency', icon: Phone },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(path);

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-navy-50/50">
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-navy-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} hidden lg:flex`}>
        <div className="flex items-center justify-between p-4 border-b border-navy-800">
          {sidebarOpen && <Link to="/" className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"><Building2 className="w-4 h-4" /></div><span className="font-semibold">Admin Portal</span></Link>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-navy-800 transition-colors">{sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}</button>
        </div>
        <nav className="flex-grow overflow-y-auto py-4">
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${isActive(item.path) ? 'bg-white/10 text-white' : 'text-navy-300 hover:bg-navy-800 hover:text-white'}`}>
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-navy-800">
          {sidebarOpen && <div className="mb-4"><p className="text-sm text-navy-400">Logged in as</p><p className="text-sm font-medium truncate">{user?.email}</p></div>}
          <button onClick={handleSignOut} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg bg-navy-800 hover:bg-navy-700 transition-colors ${!sidebarOpen && 'justify-center'}`}>
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-navy-950/50" onClick={() => setMobileOpen(false)} />
          <aside className="fixed inset-y-0 left-0 w-72 bg-navy-900 text-white flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-navy-800"><span className="font-semibold">Admin Portal</span><button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-navy-800"><X className="w-5 h-5" /></button></div>
            <nav className="flex-grow overflow-y-auto py-4">
              {menuItems.map((item) => (
                <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 px-6 py-3 ${isActive(item.path) ? 'bg-white/10 text-white' : 'text-navy-300 hover:bg-navy-800 hover:text-white'}`}>
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-navy-800">
              <button onClick={handleSignOut} className="flex items-center gap-3 w-full px-4 py-3 rounded-lg bg-navy-800 hover:bg-navy-700 transition-colors"><LogOut className="w-5 h-5" /><span>Sign Out</span></button>
            </div>
          </aside>
        </div>
      )}

      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:pl-64' : 'lg:pl-20'}`}>
        <header className="sticky top-0 z-40 bg-white border-b border-navy-100 px-4 py-3 lg:px-6 flex items-center gap-4">
          <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg hover:bg-navy-50 lg:hidden"><Menu className="w-6 h-6" /></button>
          <div className="flex-grow" />
          <Link to="/" className="btn btn-secondary text-sm">View Website</Link>
        </header>
        <main className="p-4 lg:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
