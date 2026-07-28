import { useState } from 'react';
import { useNotices } from '../hooks/useQueries';
import { format, formatFileSize } from '../lib/utils';
import { FileText, Calendar, Download, ExternalLink, Search, X, Eye } from 'lucide-react';

export function NoticesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const { data: notices, isLoading } = useNotices();

  const filtered = notices?.filter((n: any) => {
    if (category !== 'all' && n.category !== category) return false;
    if (!searchQuery) return true;
    return n.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getFileIcon = (type: string) => {
    const icons: Record<string, { bg: string; icon: JSX.Element }> = {
      pdf: { bg: 'bg-red-50', icon: <FileText className="w-6 h-6 text-red-500" /> },
      jpg: { bg: 'bg-blue-50', icon: <Eye className="w-6 h-6 text-blue-500" /> },
      png: { bg: 'bg-blue-50', icon: <Eye className="w-6 h-6 text-blue-500" /> },
    };
    return icons[type.toLowerCase()] || { bg: 'bg-navy-50', icon: <FileText className="w-6 h-6 text-navy-500" /> };
  };

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><span className="hover:text-navy-900 cursor-pointer" onClick={() => window.location.href = '/'}>Home</span><span>/</span><span className="text-navy-900">Important Notices</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">Important Notices</h1>
          <p className="mt-2 text-lg text-navy-600">Access official documents and government orders</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search notices..." className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-navy-200 focus:border-royal-500 focus:ring-2 focus:ring-royal-500/20 outline-none" />
            {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-navy-400 hover:text-navy-600"><X className="w-4 h-4" /></button>}
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input max-w-xs">
            <option value="all">All Categories</option>
            <option value="general">General</option>
            <option value="government">Government Orders</option>
            <option value="tender">Tenders</option>
            <option value="recruitment">Recruitment</option>
          </select>
        </div>

        {isLoading ? (
          <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="card p-4 animate-pulse"><div className="h-4 bg-navy-100 rounded w-3/4" /></div>)}</div>
        ) : filtered && filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((n: any) => {
              const { bg, icon } = getFileIcon(n.file_type);
              return (
                <div key={n.id} className="card p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className={`flex-shrink-0 p-4 rounded-xl ${bg}`}>{icon}</div>
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="badge bg-navy-100 text-navy-700">{n.category}</span>
                      <span className="text-xs text-navy-500 uppercase">{n.file_type}</span>
                    </div>
                    <h3 className="font-medium text-navy-900">{n.title}</h3>
                    {n.description && <p className="text-sm text-navy-600 line-clamp-1">{n.description}</p>}
                    <div className="mt-2 flex items-center gap-4 text-xs text-navy-500">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{format(n.created_at)}</span>
                      {n.file_size && <span>{formatFileSize(n.file_size)}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a href={n.file_url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary text-sm"><Eye className="w-4 h-4" />View</a>
                    <a href={n.file_url} download className="btn btn-primary text-sm"><Download className="w-4 h-4" />Download</a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16"><FileText className="w-16 h-16 text-navy-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-navy-900">No Notices Found</h3><p className="mt-2 text-navy-500">No official notices matching your criteria.</p></div>
        )}
      </div>
    </div>
  );
}
