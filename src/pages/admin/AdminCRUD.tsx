import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAnnouncements, useCreateAnnouncement, useUpdateAnnouncement, useDeleteAnnouncement } from '../../hooks/useQueries';
import { Plus, Pencil, Trash2, ChevronLeft } from 'lucide-react';
import { format } from '../../lib/utils';

export function AnnouncementsAdmin() {
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const { data: items, isLoading } = useAnnouncements();
  const createMutation = useCreateAnnouncement();
  const updateMutation = useUpdateAnnouncement();
  const deleteMutation = useDeleteAnnouncement();

  const handleDelete = async (id: string) => {
    if (confirm('Delete this announcement?')) await deleteMutation.mutateAsync(id);
  };

  const handleSave = async (data: any) => {
    if (editing) await updateMutation.mutateAsync({ id: editing.id, data });
    else await createMutation.mutateAsync(data);
    setShowModal(false);
    setEditing(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <button onClick={() => window.location.href = '/admin'} className="text-sm text-navy-500 hover:text-navy-600 mb-2 flex items-center gap-1"><ChevronLeft className="w-4 h-4" />Dashboard</button>
          <h1 className="text-2xl font-bold text-navy-900">Announcements</h1>
        </div>
        <button onClick={() => { setEditing(null); setShowModal(true); }} className="btn btn-primary"><Plus className="w-4 h-4" />Add</button>
      </div>

      {isLoading ? <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="card p-4 animate-pulse"><div className="h-4 bg-navy-100 rounded w-3/4" /></div>)}</div> :
        items && items.length > 0 ? (
          <div className="space-y-4">
            {items.map((item: any) => (
              <div key={item.id} className="card p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">{item.title}</h3>
                  <p className="text-sm text-navy-500">{format(item.created_at)}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditing(item); setShowModal(true); }} className="p-2 rounded-lg hover:bg-navy-50 text-navy-600"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        ) : <div className="text-center py-16"><p className="text-navy-500">No announcements. Click Add to create one.</p></div>
      }

      {showModal && <AnnouncementModal item={editing} onClose={() => { setShowModal(false); setEditing(null); }} onSave={handleSave} />}
    </div>
  );
}

function AnnouncementModal({ item, onClose, onSave }: { item: any; onClose: () => void; onSave: (data: any) => void }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: item?.title || '',
    description: item?.description || '',
    image_url: item?.image_url || '',
    category: item?.category || 'general',
    is_pinned: item?.is_pinned || false,
    is_active: item?.is_active ?? true,
    end_date: item?.end_date || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave(form);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/50">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-navy-100">
          <h2 className="text-xl font-semibold text-navy-900">{item ? 'Edit' : 'Add'} Announcement</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-navy-50">X</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="label">Title <span className="text-red-500">*</span></label><input type="text" required className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="label">Description</label><textarea className="input resize-none" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div><label className="label">Image URL</label><input type="url" className="input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://" /></div>
          <div><label className="label">Category</label><select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option value="general">General</option><option value="emergency">Emergency</option><option value="event">Event</option><option value="meeting">Meeting</option><option value="tender">Tender</option></select></div>
          <div><label className="label">End Date</label><input type="date" className="input" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} /></div>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_pinned} onChange={(e) => setForm({ ...form, is_pinned: e.target.checked })} className="w-4 h-4" /><span className="text-sm">Pinned</span></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="w-4 h-4" /><span className="text-sm">Active</span></label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary">{loading ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function NoticesAdmin() {
  const [showModal, setShowModal] = useState(false);
  const { data: items, isLoading } = useNotices();
  const createMutation = useCreateNotice();
  const deleteMutation = useDeleteNotice();

  const handleDelete = async (id: string) => {
    if (confirm('Delete this notice?')) await deleteMutation.mutateAsync(id);
  };

  const handleSave = async (data: any) => {
    await createMutation.mutateAsync(data);
    setShowModal(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <button onClick={() => window.location.href = '/admin'} className="text-sm text-navy-500 hover:text-navy-600 mb-2 flex items-center gap-1"><ChevronLeft className="w-4 h-4" />Dashboard</button>
          <h1 className="text-2xl font-bold text-navy-900">Notices</h1>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary"><Plus className="w-4 h-4" />Add</button>
      </div>

      {isLoading ? <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="card p-4 animate-pulse"><div className="h-4 bg-navy-100 rounded w-3/4" /></div>)}</div> :
        items && items.length > 0 ? (
          <div className="space-y-4">
            {items.map((item: any) => (
              <div key={item.id} className="card p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">{item.title}</h3>
                  <p className="text-sm text-navy-500">{format(item.created_at)}</p>
                </div>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        ) : <div className="text-center py-16"><p className="text-navy-500">No notices.</p></div>
      }

      {showModal && <NoticeModal onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  );
}

function NoticeModal({ onClose, onSave }: { onClose: () => void; onSave: (data: any) => void }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', file_url: '', file_type: 'pdf', category: 'general' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave(form);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-navy-100">
          <h2 className="text-xl font-semibold text-navy-900">Add Notice</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-navy-50">X</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="label">Title <span className="text-red-500">*</span></label><input type="text" required className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="label">File URL <span className="text-red-500">*</span></label><input type="url" required className="input" value={form.file_url} onChange={(e) => setForm({ ...form, file_url: e.target.value })} placeholder="https://" /></div>
          <div><label className="label">File Type</label><select className="input" value={form.file_type} onChange={(e) => setForm({ ...form, file_type: e.target.value })}><option value="pdf">PDF</option><option value="jpg">JPG</option><option value="png">PNG</option></select></div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary">{loading ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function GalleryAdmin() {
  const [showModal, setShowModal] = useState(false);
  const { data: items, isLoading } = useGalleryImages();
  const createMutation = useCreateImage();
  const deleteMutation = useDeleteImage();

  const handleDelete = async (id: string) => {
    if (confirm('Delete this image?')) await deleteMutation.mutateAsync(id);
  };

  const handleSave = async (data: any) => {
    await createMutation.mutateAsync(data);
    setShowModal(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <button onClick={() => window.location.href = '/admin'} className="text-sm text-navy-500 hover:text-navy-600 mb-2 flex items-center gap-1"><ChevronLeft className="w-4 h-4" />Dashboard</button>
          <h1 className="text-2xl font-bold text-navy-900">Gallery</h1>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary"><Plus className="w-4 h-4" />Add Photo</button>
      </div>

      {isLoading ? <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">{[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="aspect-square bg-navy-100 rounded-xl animate-pulse" />)}</div> :
        items && items.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {items.map((item: any) => (
              <div key={item.id} className="relative group">
                <img src={item.image_url} alt="" className="aspect-square object-cover rounded-xl w-full" />
                <div className="absolute inset-0 bg-navy-900/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                  <button onClick={() => handleDelete(item.id)} className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        ) : <div className="text-center py-16"><p className="text-navy-500">No photos.</p></div>
      }

      {showModal && <ImageModal onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  );
}

function ImageModal({ onClose, onSave }: { onClose: () => void; onSave: (data: any) => void }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ image_url: '', caption: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave(form);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-navy-100">
          <h2 className="text-xl font-semibold text-navy-900">Add Photo</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-navy-50">X</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="label">Image URL <span className="text-red-500">*</span></label><input type="url" required className="input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://" /></div>
          <div><label className="label">Caption</label><input type="text" className="input" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} /></div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary">{loading ? 'Adding...' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export { AnnouncementsAdmin as SchemesAdmin, AnnouncementsAdmin as MembersAdmin, AnnouncementsAdmin as EmergencyAdmin };
