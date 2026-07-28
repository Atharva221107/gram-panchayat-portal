import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAnnouncements, useAnnouncement } from '../hooks/useQueries';
import { format, isExpired } from '../lib/utils';
import { Bell, Calendar, Clock, Pin, Search, X, ChevronRight } from 'lucide-react';

export function AnnouncementsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const { data: announcements, isLoading } = useAnnouncements();

  const filtered = announcements?.filter((a: any) => {
    if (category !== 'all' && a.category !== category) return false;
    if (isExpired(a.end_date)) return false;
    if (!searchQuery) return true;
    return a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.description?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const pinned = filtered?.filter((a: any) => a.is_pinned);
  const regular = filtered?.filter((a: any) => !a.is_pinned);

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><Link to="/" className="hover:text-navy-900">Home</Link><span>/</span><span className="text-navy-900">Announcements</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">Announcements</h1>
          <p className="mt-2 text-lg text-navy-600">Stay updated with the latest village news</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search announcements..." className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-navy-200 focus:border-royal-500 focus:ring-2 focus:ring-royal-500/20 outline-none" />
            {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-navy-400 hover:text-navy-600"><X className="w-4 h-4" /></button>}
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input max-w-xs">
            <option value="all">All Categories</option>
            <option value="general">General</option>
            <option value="emergency">Emergency</option>
            <option value="event">Events</option>
            <option value="meeting">Meetings</option>
            <option value="tender">Tenders</option>
          </select>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{[1, 2, 3].map((i) => <div key={i} className="card animate-pulse"><div className="aspect-video bg-navy-100" /><div className="p-6 space-y-3"><div className="h-4 bg-navy-100 rounded w-1/3" /><div className="h-6 bg-navy-100 rounded w-3/4" /></div></div>)}</div>
        ) : filtered && filtered.length > 0 ? (
          <div>
            {pinned && pinned.length > 0 && (
              <div className="mb-12">
                <div className="flex items-center gap-2 mb-6"><Pin className="w-5 h-5 text-saffron-500" /><h2 className="text-xl font-bold text-navy-900">Pinned Announcements</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{pinned.map((a: any) => <AnnouncementCard key={a.id} announcement={a} featured />)}</div>
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-navy-900 mb-6">All Announcements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{regular?.map((a: any) => <AnnouncementCard key={a.id} announcement={a} />)}</div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16"><Bell className="w-16 h-16 text-navy-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-navy-900">No Announcements Found</h3><p className="mt-2 text-navy-500">No active announcements matching your criteria.</p></div>
        )}
      </div>
    </div>
  );
}

function AnnouncementCard({ announcement, featured = false }: { announcement: any; featured?: boolean }) {
  return (
    <div className={`card-hover ${featured ? 'border-saffron-200 bg-gradient-to-br from-saffron-50/50 to-white' : ''}`}>
      {announcement.image_url ? <img src={announcement.image_url} alt={announcement.title} className="w-full aspect-video object-cover" /> : <div className="w-full aspect-video bg-gradient-to-br from-navy-100 to-navy-50 flex items-center justify-center"><Bell className="w-12 h-12 text-navy-300" /></div>}
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {announcement.is_pinned && <span className="badge bg-saffron-100 text-saffron-700"><Pin className="w-3 h-3 mr-1" />Pinned</span>}
          <span className="badge bg-navy-100 text-navy-700">{announcement.category}</span>
        </div>
        <h3 className="text-lg font-semibold text-navy-900 line-clamp-2">{announcement.title}</h3>
        {announcement.description && <p className="mt-2 text-navy-600 text-sm line-clamp-2">{announcement.description}</p>}
        <div className="mt-4 flex items-center gap-4 text-xs text-navy-500">
          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{format(announcement.created_at)}</span>
          {announcement.end_date && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Until {format(announcement.end_date)}</span>}
        </div>
        <div className="mt-4 pt-4 border-t border-navy-100 flex justify-between">
          {announcement.attachment_url ? <a href={announcement.attachment_url} target="_blank" rel="noopener noreferrer" className="text-sm text-navy-600 hover:text-royal-600">Attachment</a> : <span />}
          <Link to={`/announcements/${announcement.id}`} className="text-royal-600 hover:text-royal-700 text-sm font-medium flex items-center gap-1">Read more <ChevronRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </div>
  );
}

export function AnnouncementDetailPage() {
  const id = window.location.pathname.split('/').pop() || '';
  const { data: announcement, isLoading } = useAnnouncement(id);

  if (isLoading) return <div className="container-custom py-16"><div className="animate-pulse space-y-4"><div className="h-8 bg-navy-100 rounded w-1/3" /><div className="h-64 bg-navy-100 rounded" /></div></div>;
  if (!announcement) return <div className="container-custom py-16 text-center"><h1 className="text-2xl font-bold">Announcement Not Found</h1></div>;

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><Link to="/" className="hover:text-navy-900">Home</Link><span>/</span><Link to="/announcements" className="hover:text-navy-900">Announcements</Link><span>/</span><span className="text-navy-900">{announcement.title}</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">{announcement.title}</h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-navy-500">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{format(announcement.created_at)}</span>
            <span className="badge bg-navy-100 text-navy-700">{announcement.category}</span>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="card overflow-hidden">
          {announcement.image_url && <img src={announcement.image_url} alt={announcement.title} className="w-full aspect-video lg:aspect-[21/9] object-cover" />}
          <div className="p-8">
            {announcement.description && <div className="prose prose-lg max-w-none"><p className="text-navy-700 leading-relaxed whitespace-pre-line">{announcement.description}</p></div>}
            {announcement.attachment_url && (
              <div className="mt-8 pt-8 border-t border-navy-100">
                <a href={announcement.attachment_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Download Attachment</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
