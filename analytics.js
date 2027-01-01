/* Optional public page-view counter. Uses Supabase RLS; never expose a service-role key. */
const ROHON_SUPABASE_URL = 'PASTE_SUPABASE_PROJECT_URL';
const ROHON_SUPABASE_ANON_KEY = 'PASTE_SUPABASE_ANON_KEY';
(async()=>{if(!window.supabase||ROHON_SUPABASE_URL.startsWith('PASTE_'))return;try{const db=window.supabase.createClient(ROHON_SUPABASE_URL,ROHON_SUPABASE_ANON_KEY);await db.from('page_views').insert({path:location.pathname,referrer:document.referrer||null});}catch(e){/* analytics must never block page rendering */}})();
