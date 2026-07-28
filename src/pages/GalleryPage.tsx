import { useState } from 'react';
import { useGalleryImages, useAlbums } from '../hooks/useQueries';
import { Image, Camera, ChevronLeft, ChevronRight, X, Folder } from 'lucide-react';

export function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { data: albums } = useAlbums();
  const { data: images, isLoading } = useGalleryImages(selectedAlbum || undefined);

  const filtered = images?.filter((img: any) => !searchQuery || img.caption?.toLowerCase().includes(searchQuery.toLowerCase()));

  const openLightbox = (url: string) => {
    setLightbox(url);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = '';
  };

  const navigate = (dir: 'prev' | 'next') => {
    if (!lightbox || !filtered) return;
    const idx = filtered.findIndex((img: any) => img.image_url === lightbox);
    if (idx === -1) return;
    let newIdx = dir === 'prev' ? idx - 1 : idx + 1;
    if (newIdx < 0) newIdx = filtered.length - 1;
    if (newIdx >= filtered.length) newIdx = 0;
    setLightbox(filtered[newIdx].image_url);
  };

  return (
    <div>
      <div className="bg-white border-b border-navy-100">
        <div className="container-custom py-8 lg:py-12">
          <nav className="flex items-center gap-2 text-sm text-navy-500 mb-4"><span className="hover:text-navy-900 cursor-pointer" onClick={() => window.location.href = '/'}>Home</span><span>/</span><span className="text-navy-900">Photo Gallery</span></nav>
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-900">Photo Gallery</h1>
          <p className="mt-2 text-lg text-navy-600">Explore photos from village events and activities</p>
        </div>
      </div>

      <div className="container-custom py-12">
        {albums && albums.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <button onClick={() => setSelectedAlbum(null)} className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedAlbum === null ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-600 hover:bg-navy-100'}`}>All Photos</button>
              {albums.map((a: any) => (
                <button key={a.id} onClick={() => setSelectedAlbum(a.id)} className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedAlbum === a.id ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-600 hover:bg-navy-100'}`}>
                  {a.name} <Image className="w-3 h-3 inline ml-1" />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="max-w-md mb-8">
          <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search photos..." className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-royal-500 focus:ring-2 focus:ring-royal-500/20 outline-none" />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">{Array.from({ length: 12 }).map((_, i) => <div key={i} className="aspect-square bg-navy-100 rounded-xl animate-pulse" />)}</div>
        ) : filtered && filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filtered.map((img: any) => (
              <button key={img.id} onClick={() => openLightbox(img.image_url)} className="aspect-square rounded-xl overflow-hidden relative group focus:outline-none focus:ring-2 focus:ring-royal-500">
                <img src={img.image_url} alt={img.caption || 'Gallery'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-navy-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><span className="text-white text-sm">View</span></div>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-16"><Camera className="w-16 h-16 text-navy-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-navy-900">No Photos Found</h3><p className="mt-2 text-navy-500">No photos matching your criteria.</p></div>
        )}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-sm flex items-center justify-center" onClick={closeLightbox}>
          <button onClick={(e) => { e.stopPropagation(); navigate('prev'); }} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={(e) => { e.stopPropagation(); navigate('next'); }} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"><ChevronRight className="w-6 h-6" /></button>
          <button onClick={closeLightbox} className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"><X className="w-6 h-6" /></button>
          <img src={lightbox} alt="Gallery preview" className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
