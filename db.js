const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_pPgjp61LvWAIGXGBUWlPmw_4dagy4_1';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.addEventListener('DOMContentLoaded', () => {
  if (db) {
    console.log('✅ База данных Sypermine успешно подключена!');
  }
});
