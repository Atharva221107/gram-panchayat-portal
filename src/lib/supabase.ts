import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type InsertTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type UpdateTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];

interface Database {
  public: {
    Tables: {
      village_info: { Row: any; Insert: any; Update: any };
      announcements: { Row: any; Insert: any; Update: any };
      notices: { Row: any; Insert: any; Update: any };
      government_schemes: { Row: any; Insert: any; Update: any };
      gallery_albums: { Row: any; Insert: any; Update: any };
      gallery_images: { Row: any; Insert: any; Update: any };
      panchayat_members: { Row: any; Insert: any; Update: any };
      committee_members: { Row: any; Insert: any; Update: any };
      former_sarpanch: { Row: any; Insert: any; Update: any };
      departments: { Row: any; Insert: any; Update: any };
      office_staff: { Row: any; Insert: any; Update: any };
      emergency_contacts: { Row: any; Insert: any; Update: any };
      site_settings: { Row: any; Insert: any; Update: any };
    };
  };
}
