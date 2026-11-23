import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY before building the app.');
}

const supabaseEndpoint = new URL(supabaseUrl);
const isLocalDevelopmentEndpoint = import.meta.env.DEV
  && ['localhost', '127.0.0.1'].includes(supabaseEndpoint.hostname);
if (supabaseEndpoint.protocol !== 'https:' && !isLocalDevelopmentEndpoint) {
  throw new Error('The Supabase endpoint must use HTTPS.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
