import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useSearch } from '../hooks/useQueries';
import { Search, Bell, FileText, Users, ChevronRight, X } from 'lucide-react';
import { format } from '../lib/utils';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const { data: results, isLoading } = useSearch(query);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setQuery(q);
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) setSearchParams({ q: query.trim() });
  };

  const total = (results?.announcements?.length || 0) + (results?.schemes?.length || 0) + (results?.notices?.length || 0);

  return (
    <div className="min-h-screen bg-navy-50/50">
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-6">Search</h1>
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search announcements, schemes, notices..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy-200 focus:border-royal-500 focus:ring-2 focus:ring-royal-500/20 outline-none text-lg" />
              {query && <button type="button" onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-navy-400 hover:text-navy-600"><X className="w-5 h-5" /></button>}
            </div>
          </form>
        </div>
      </div>

      <div className="container-custom py-12">
        {isLoading ? (
          <div className="space-y-6">{[1, 2, 3].map((i) => <div key={i} className="card p-6 animate-pulse"><div className="h-4 bg-navy-100 rounded w-1/4 mb-3" /><div className="h-5 bg-navy-100 rounded w-3/4" /></div>)}</div>
        ) : query.length >= 2 ? (
          total > 0 ? (
            <div className="space-y-8">
              {results?.announcements && results.announcements.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2"><Bell className="w-5 h-5" />Announcements ({results.announcements.length})</h2>
                  <div className="space-y-3">{results.announcements.map((item: any) => <Link key={item.id} to={`/announcements/${item.id}`} className="block card p-4 hover:shadow-md transition-shadow"><div className="flex items-start justify-between gap-4"><div><h3 className="font-medium text-navy-900 hover:text-royal-600">{item.title}</h3><p className="mt-2 text-xs text-navy-500">{format(item.created_at)}</p></div><ChevronRight className="w-5 h-5 text-navy-400" /></div></Link>)}</div>
                </div>
              )}
              {results?.schemes && results.schemes.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2"><Users className="w-5 h-5" />Government Schemes ({results.schemes.length})</h2>
                  <div className="space-y-3">{results.schemes.map((item: any) => <Link key={item.id} to={`/schemes/${item.id}`} className="block card p-4 hover:shadow-md transition-shadow"><div className="flex items-start justify-between gap-4"><div><h3 className="font-medium text-navy-900 hover:text-royal-600">{item.scheme_name}</h3><p className="mt-2 text-xs text-navy-500">{format(item.created_at)}</p></div><ChevronRight className="w-5 h-5 text-navy-400" /></div></Link>)}</div>
                </div>
              )}
              {results?.notices && results.notices.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-navy-900 mb-4 flex items-center gap-2"><FileText className="w-5 h-5" />Notices ({results.notices.length})</h2>
                  <div className="space-y-3">{results.notices.map((item: any) => <Link key={item.id} to="/notices" className="block card p-4 hover:shadow-md transition-shadow"><div className="flex items-start justify-between gap-4"><div><h3 className="font-medium text-navy-900 hover:text-royal-600">{item.title}</h3><p className="mt-2 text-xs text-navy-500">{format(item.created_at)}</p></div><ChevronRight className="w-5 h-5 text-navy-400" /></div></Link>)}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16"><Search className="w-16 h-16 text-navy-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-navy-900">No Results Found</h3><p className="mt-2 text-navy-600">No results found for "{query}". Try different keywords.</p></div>
          )
        ) : (
          <div className="text-center py-16"><Search className="w-16 h-16 text-navy-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-navy-900">Search for something</h3><p className="mt-2 text-navy-600">Type at least 2 characters to search across announcements, schemes, and notices.</p></div>
        )}
      </div>
    </div>
  );
}
