import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bbtrdspkmulpchipesgn.supabase.co';
const supabaseKey = 'sb_publishable_nEfpC8WgIexkw9soOpQdOA_LvGZnt7B';

export const supabase = createClient(supabaseUrl, supabaseKey);
