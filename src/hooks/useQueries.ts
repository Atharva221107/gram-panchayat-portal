import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

// Village Info
export function useVillageInfo() {
  return useQuery({
    queryKey: ['village-info'],
    queryFn: async () => {
      const { data, error } = await supabase.from('village_info').select('*').maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useUpdateVillageInfo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('village_info').update(data).eq('id', data.id).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['village-info'] }),
  });
}

// Announcements
export function useAnnouncements(options?: { limit?: number }) {
  return useQuery({
    queryKey: ['announcements', options],
    queryFn: async () => {
      let query = supabase.from('announcements').select('*').eq('is_active', true).order('is_pinned', { ascending: false }).order('created_at', { ascending: false });
      if (options?.limit) query = query.limit(options.limit);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}

export function useAnnouncement(id: string) {
  return useQuery({
    queryKey: ['announcement', id],
    queryFn: async () => {
      const { data, error } = await supabase.from('announcements').select('*').eq('id', id).single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateAnnouncement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('announcements').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['announcements'] }),
  });
}

export function useUpdateAnnouncement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const { data: result, error } = await supabase.from('announcements').update(data).eq('id', id).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['announcements'] }),
  });
}

export function useDeleteAnnouncement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('announcements').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['announcements'] }),
  });
}

// Notices
export function useNotices(options?: { limit?: number }) {
  return useQuery({
    queryKey: ['notices', options],
    queryFn: async () => {
      let query = supabase.from('notices').select('*').order('created_at', { ascending: false });
      if (options?.limit) query = query.limit(options.limit);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}

export function useCreateNotice() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('notices').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notices'] }),
  });
}

export function useDeleteNotice() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('notices').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notices'] }),
  });
}

// Government Schemes
export function useSchemes(options?: { limit?: number; category?: string }) {
  return useQuery({
    queryKey: ['schemes', options],
    queryFn: async () => {
      let query = supabase.from('government_schemes').select('*').eq('is_active', true).order('is_featured', { ascending: false }).order('created_at', { ascending: false });
      if (options?.limit) query = query.limit(options.limit);
      if (options?.category) query = query.eq('category', options.category);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}

export function useScheme(id: string) {
  return useQuery({
    queryKey: ['scheme', id],
    queryFn: async () => {
      const { data, error } = await supabase.from('government_schemes').select('*').eq('id', id).single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateScheme() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('government_schemes').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['schemes'] }),
  });
}

export function useDeleteScheme() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('government_schemes').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['schemes'] }),
  });
}

// Gallery
export function useAlbums() {
  return useQuery({
    queryKey: ['albums'],
    queryFn: async () => {
      const { data, error } = await supabase.from('gallery_albums').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

export function useGalleryImages(albumId?: string) {
  return useQuery({
    queryKey: ['gallery-images', albumId],
    queryFn: async () => {
      let query = supabase.from('gallery_images').select('*').order('created_at', { ascending: false });
      if (albumId) query = query.eq('album_id', albumId);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}

export function useCreateImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('gallery_images').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['gallery-images'] }),
  });
}

export function useDeleteImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('gallery_images').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['gallery-images'] }),
  });
}

// Panchayat Members
export function usePanchayatMembers() {
  return useQuery({
    queryKey: ['panchayat-members'],
    queryFn: async () => {
      const { data, error } = await supabase.from('panchayat_members').select('*').eq('is_current', true).order('display_order', { ascending: true });
      if (error) throw error;
      return data;
    },
  });
}

export function useCreateMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('panchayat_members').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['panchayat-members'] }),
  });
}

export function useDeleteMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('panchayat_members').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['panchayat-members'] }),
  });
}

// Former Sarpanch
export function useFormerSarpanch() {
  return useQuery({
    queryKey: ['former-sarpanch'],
    queryFn: async () => {
      const { data, error } = await supabase.from('former_sarpanch').select('*').order('term_start_year', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

export function useCreateFormerSarpanch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('former_sarpanch').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['former-sarpanch'] }),
  });
}

export function useDeleteFormerSarpanch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('former_sarpanch').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['former-sarpanch'] }),
  });
}

// Emergency Contacts
export function useEmergencyContacts() {
  return useQuery({
    queryKey: ['emergency-contacts'],
    queryFn: async () => {
      const { data, error } = await supabase.from('emergency_contacts').select('*').eq('is_active', true).order('display_order', { ascending: true });
      if (error) throw error;
      return data;
    },
  });
}

export function useCreateEmergencyContact() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('emergency_contacts').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['emergency-contacts'] }),
  });
}

export function useDeleteEmergencyContact() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('emergency_contacts').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['emergency-contacts'] }),
  });
}

// Site Settings
export function useSiteSettings() {
  return useQuery({
    queryKey: ['site-settings'],
    queryFn: async () => {
      const { data, error } = await supabase.from('site_settings').select('*').maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useUpdateSiteSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { data: result, error } = await supabase.from('site_settings').update(data).eq('id', data.id).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['site-settings'] }),
  });
}

// Departments
export function useDepartments() {
  return useQuery({
    queryKey: ['departments'],
    queryFn: async () => {
      const { data, error } = await supabase.from('departments').select('*').order('display_order', { ascending: true });
      if (error) throw error;
      return data;
    },
  });
}

// Global Search
export function useSearch(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: async () => {
      if (query.length < 2) return { announcements: [], schemes: [], notices: [] };
      const searchPattern = `%${query}%`;
      const [announcements, schemes, notices] = await Promise.all([
        supabase.from('announcements').select('id, title, created_at').or(`title.ilike.${searchPattern}`).eq('is_active', true).limit(5),
        supabase.from('government_schemes').select('id, scheme_name, created_at').or(`scheme_name.ilike.${searchPattern}`).eq('is_active', true).limit(5),
        supabase.from('notices').select('id, title, created_at').or(`title.ilike.${searchPattern}`).limit(5),
      ]);
      return { announcements: announcements.data || [], schemes: schemes.data || [], notices: notices.data || [] };
    },
    enabled: query.length >= 2,
  });
}
