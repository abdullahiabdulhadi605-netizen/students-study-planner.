// ===============================
// SUPABASE CONFIG
// ===============================

const SUPABASE_URL = "https://vzrxphpnhncnnukdhkhf.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_HYBjD9I9SiqvC0NnQKdERA_7dD9yxqt";

console.log(window.supabase);

const { createClient } = window.supabase;

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log(supabase);