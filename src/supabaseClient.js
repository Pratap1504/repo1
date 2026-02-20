import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://drnhgbslkatgoiaesgmk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRybmhnYnNsa2F0Z29pYWVzZ21rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzODIzNzEsImV4cCI6MjA4Njk1ODM3MX0.M7yq9TaylrG5LuTDWu7Gu_hhPdhCDAbvmd_bdm61xps';

export const supabase = createClient(supabaseUrl, supabaseKey);
