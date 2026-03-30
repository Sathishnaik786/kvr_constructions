import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  console.warn('⚠️ Missing Supabase environment variables. App will use placeholder data/keys. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to a .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  status: string;
  category?: string;
  location: string;
  created_at: string;
  updated_at?: string;
}

export interface Lead {
  id?: string;
  name: string;
  phone: string;
  message: string;
  project_type: string;
  created_at?: string;
}
