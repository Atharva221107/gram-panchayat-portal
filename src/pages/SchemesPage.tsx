import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSchemes, useScheme } from '../hooks/useQueries';
import { format } from '../lib/utils';
import { FileText, ExternalLink, Phone, ArrowRight, Search, X } from 'lucide-react';

const categories = [
  { value: 'all', label: 'All Categories' },
  { value: 'welfare', label: 'Welfare' },
  { value: 'agriculture', label: 'Agriculture' },
  { value: 'education', label: 'Education' },
  { value: 'health', label: 'Health' },
  { value: 'housing', label: 'Housing' },
  { value: 'employment', label: 'Employment' },
];

export function SchemesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const category = searchParams.get('category') || 'all';
  const { data: schemes, isLoading } = useSchemes({ category: category !== 'all' ? category : undefined });

  const filtered = schemes?.filter((s: any) => !searchQuery || s.scheme_name.toLowerCase().includes(searchQuery.toLowerCase()) || s.description?.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><Link to="/" className="hover:text-navy-900">Home</Link><span>/</span><span className="text-navy-900">Government Schemes</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">Government Schemes</h1>
          <p className="mt-2 text-lg text-navy-600">Explore various government welfare schemes</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search schemes..." className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-navy-200 focus:border-royal-500 focus:ring-2 focus:ring-royal-500/20 outline-none" />
            {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-navy-400 hover:text-navy-600"><X className="w-4 h-4" /></button>}
          </div>
          <select value={category} onChange={(e) => setSearchParams(e.target.value === 'all' ? {} : { category: e.target.value })} className="input max-w-xs">
            {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{[1, 2, 3].map((i) => <div key={i} className="card p-6 animate-pulse"><div className="h-4 bg-navy-100 rounded w-1/3 mb-4" /><div className="h-6 bg-navy-100 rounded w-3/4" /></div>)}</div>
        ) : filtered && filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((s: any) => (
              <div key={s.id} className="card p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge bg-navy-100 text-navy-700">{s.category}</span>
                  {s.is_featured && <span className="badge bg-saffron-100 text-saffron-700">Featured</span>}
                </div>
                <h3 className="text-lg font-semibold text-navy-900 line-clamp-2">{s.scheme_name}</h3>
                {s.description && <p className="mt-2 text-navy-600 text-sm line-clamp-2">{s.description}</p>}
                <div className="mt-4 pt-4 border-t border-navy-100 flex items-center justify-between">
                  <span className="text-xs text-navy-500">{format(s.created_at)}</span>
                  <Link to={`/schemes/${s.id}`} className="text-royal-600 hover:text-royal-700 text-sm font-medium flex items-center gap-1">Details <ArrowRight className="w-4 h-4" /></Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16"><FileText className="w-16 h-16 text-navy-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-navy-900">No Schemes Found</h3><p className="mt-2 text-navy-500">No schemes matching your criteria were found.</p></div>
        )}
      </div>
    </div>
  );
}

export function SchemeDetailPage() {
  const id = window.location.pathname.split('/').pop() || '';
  const { data: scheme, isLoading } = useScheme(id);

  if (isLoading) return <div className="container-custom py-16"><div className="animate-pulse space-y-4"><div className="h-8 bg-navy-100 rounded w-1/3" /><div className="h-64 bg-navy-100 rounded" /></div></div>;
  if (!scheme) return <div className="container-custom py-16 text-center"><h1 className="text-2xl font-bold">Scheme Not Found</h1></div>;

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><Link to="/" className="hover:text-navy-900">Home</Link><span>/</span><Link to="/schemes" className="hover:text-navy-900">Schemes</Link><span>/</span><span className="text-navy-900">{scheme.scheme_name}</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">{scheme.scheme_name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="badge bg-navy-100 text-navy-700">{scheme.category}</span>
            {scheme.is_featured && <span className="badge bg-saffron-100 text-saffron-700">Featured</span>}
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {scheme.description && <div className="card p-8"><h3 className="text-lg font-semibold text-navy-900 mb-3">Description</h3><p className="text-navy-700 leading-relaxed">{scheme.description}</p></div>}
            {scheme.benefits && <div className="card p-8"><h3 className="text-lg font-semibold text-navy-900 mb-3">Benefits</h3><p className="text-navy-700">{scheme.benefits}</p></div>}
            {scheme.eligibility && <div className="card p-8"><h3 className="text-lg font-semibold text-navy-900 mb-3">Eligibility</h3><p className="text-navy-700">{scheme.eligibility}</p></div>}
            {scheme.required_documents?.length > 0 && (
              <div className="card p-8">
                <h3 className="text-lg font-semibold text-navy-900 mb-3">Required Documents</h3>
                <ul className="space-y-2">{scheme.required_documents.map((doc: string, i: number) => <li key={i} className="flex items-center gap-3 text-navy-600"><FileText className="w-4 h-4 text-navy-400" />{doc}</li>)}</ul>
              </div>
            )}
            {scheme.application_process && <div className="card p-8"><h3 className="text-lg font-semibold text-navy-900 mb-3">Application Process</h3><p className="text-navy-700">{scheme.application_process}</p></div>}
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-navy-900 mb-4">Quick Links</h3>
              {scheme.official_website_url && <a href={scheme.official_website_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-center mb-3">Apply Now <ExternalLink className="w-4 h-4" /></a>}
              {scheme.pdf_url && <a href={scheme.pdf_url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full justify-center">Download PDF</a>}
            </div>
            {scheme.helpline_number && (
              <div className="card p-6"><h3 className="text-lg font-semibold text-navy-900 mb-3">Helpline</h3><a href={`tel:${scheme.helpline_number}`} className="flex items-center gap-3 text-royal-600 text-lg font-medium"><Phone className="w-5 h-5" />{scheme.helpline_number}</a></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
