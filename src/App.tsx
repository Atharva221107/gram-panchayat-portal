import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PanchayatPage } from './pages/PanchayatPage';
import { SchemesPage, SchemeDetailPage } from './pages/SchemesPage';
import { AnnouncementsPage, AnnouncementDetailPage } from './pages/AnnouncementsPage';
import { NoticesPage } from './pages/NoticesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { SearchPage } from './pages/SearchPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AnnouncementsAdmin, NoticesAdmin, GalleryAdmin } from './pages/admin/AdminCRUD';
import { AdminSettings } from './pages/admin/AdminSettings';

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 5 * 60 * 1000 } } });

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-navy-900"></div></div>;
  if (!user) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="panchayat" element={<PanchayatPage />} />
              <Route path="schemes" element={<SchemesPage />} />
              <Route path="schemes/:id" element={<SchemeDetailPage />} />
              <Route path="announcements" element={<AnnouncementsPage />} />
              <Route path="announcements/:id" element={<AnnouncementDetailPage />} />
              <Route path="notices" element={<NoticesPage />} />
              <Route path="gallery" element={<GalleryPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="search" element={<SearchPage />} />
            </Route>
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="announcements" element={<AnnouncementsAdmin />} />
              <Route path="notices" element={<NoticesAdmin />} />
              <Route path="schemes" element={<AnnouncementsAdmin />} />
              <Route path="members" element={<AnnouncementsAdmin />} />
              <Route path="gallery" element={<GalleryAdmin />} />
              <Route path="emergency" element={<AnnouncementsAdmin />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
