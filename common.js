const CONFIGURED = !/YOUR-PROJECT|XXXX/.test(CONFIG.SUPABASE_URL + CONFIG.SUPABASE_KEY);
// persist=true 只给 admin 页用；大屏幕和上传页永远以访客身份连接
function makeClient(persist) {
  return supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY,
    persist ? {} : { auth: { persistSession: false, autoRefreshToken: false } });
}
const photoUrl = (db, path) => db.storage.from('photos').getPublicUrl(path).data.publicUrl;
