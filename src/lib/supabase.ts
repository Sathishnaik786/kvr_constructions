import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  status: 'completed' | 'ongoing';
  location: string;
  created_at: string;
  updated_at: string;
}

export interface Lead {
  id?: string;
  name: string;
  phone: string;
  message: string;
  project_type: string;
  created_at?: string;
}
