import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Parish = {
  id: string;
  name: string;
  address: string;
  city: string;
  postal_code: string;
  latitude: number;
  longitude: number;
  phone: string;
  email: string;
  mass_schedule: Record<string, string[]>;
  description: string;
  active: boolean;
  created_at: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  parish_id?: string;
  category: string;
  image_url?: string;
  created_at: string;
};

export type Community = {
  id: string;
  name: string;
  description: string;
  category: string;
  contact_email: string;
  meeting_day: string;
  meeting_time: string;
  parish_id?: string;
  active: boolean;
  created_at: string;
};

export type BibleVerse = {
  id: string;
  reference: string;
  text: string;
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  created_at: string;
};

export type Donation = {
  id: string;
  amount: number;
  donor_name: string;
  donor_email: string;
  parish_id?: string;
  message: string;
  donation_date: string;
  created_at: string;
};
