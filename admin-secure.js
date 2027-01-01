/* Configure SUPABASE_URL and SUPABASE_ANON_KEY below. Never put a service-role key in browser code. */
const SUPABASE_URL = 'PASTE_SUPABASE_PROJECT_URL';
const SUPABASE_ANON_KEY = 'PASTE_SUPABASE_ANON_KEY';
const configured = !SUPABASE_URL.startsWith('PASTE_') && !SUPABASE_ANON_KEY.startsWith('PASTE_');
const $ = id => document.getElementById(id);
let client;
if (configured && window.supabase) client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
else $('loginMsg').textContent = 'Setup required: add your Supabase project URL and anon key in admin-secure.js.';
async function showDashboard(user){$('login').hidden=true;$('dashboard').hidden=false;await loadStats();}
async function loadStats(){if(!client)return;const {count,error}=await client.from('page_views').select('*',{count:'exact',head:true});if(error){$('dashMsg').textContent='Analytics unavailable. Check the SQL setup and RLS policies.';return;}$('views').textContent=count??0;const since=new Date(Date.now()-86400000).toISOString();const recent=await client.from('page_views').select('*',{count:'exact',head:true}).gte('created_at',since);$('recent').textContent=recent.count??0;}
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();if(!client)return;const {data,error}=await client.auth.signInWithPassword({email:$('email').value,password:$('password').value});$('loginMsg').textContent=error?error.message:'';if(data.user)await showDashboard(data.user);});
$('logout').addEventListener('click',async()=>{await client.auth.signOut();$('dashboard').hidden=true;$('login').hidden=false;});
(async()=>{if(!client)return;const {data}=await client.auth.getSession();if(data.session)await showDashboard(data.session.user);})();
