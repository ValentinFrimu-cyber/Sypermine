const SUPABASE_URL = 'sb_publishable_pPgjp61LvWAIGXGBUWlPmw_4dagy4_1';
const SUPABASE_KEY = 'sb_publishable_pPgjp61LvWAIGXGBUWlPmw_4dagy4_1';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function testConnection() {
  const { data, error } = await db.auth.getSession();
  if (!error) {
    alert('✅ Связь с базой Sypermine работает идеально!');
  } else {
    alert('❌ Ошибка связи: ' + error.message);
  }
}

testConnection();
