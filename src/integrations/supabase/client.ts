import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate credentials at startup
if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    '❌ Supabase credentials missing!\n' +
    `  VITE_SUPABASE_URL: ${supabaseUrl ? '✅ set' : '❌ MISSING'}\n` +
    `  VITE_SUPABASE_ANON_KEY: ${supabaseAnonKey ? '✅ set' : '❌ MISSING'}\n` +
    '  Make sure your .env file is in the project root and restart the dev server.'
  );
}

// Log the URL being used (key is kept hidden for security)
console.log('🔗 Supabase URL:', supabaseUrl);
console.log('🔑 Supabase Key:', supabaseAnonKey ? `${supabaseAnonKey.substring(0, 20)}...` : 'MISSING');

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');