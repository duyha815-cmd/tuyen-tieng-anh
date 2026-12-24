// Chỉ dùng cho bản web: đăng nhập Supabase, rồi giả lập db/user của Claude để app.js chạy nguyên như cũ (không có gia sư AI).
// Khóa publishable được phép công khai; dữ liệu được bảo vệ bằng RLS (xem supabase.sql).
{
  const URL_ = 'https://gqhortxtvfhaczqshaxr.supabase.co', KEY = 'sb_publishable_ndwm3dbEF2ANFQ3Chkmtkw_e-txPIOP';
  const id = x => document.getElementById(x), msg = t => id('auth-msg').textContent = t;
  let signUp = false, started = false, sb = null;
  id('auth-switch').onclick = () => {
    signUp = !signUp;
    id('auth-title').textContent = id('auth-go').textContent = signUp ? 'Đăng ký' : 'Đăng nhập';
    id('auth-switch').textContent = signUp ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Đăng ký';
    id('auth-name').hidden = !signUp; id('auth-pass').autocomplete = signUp ? 'new-password' : 'current-password'; msg('');
  };
  const ERR = { invalid_credentials: 'Sai email hoặc mật khẩu.', user_already_exists: 'Email này đã đăng ký, hãy đăng nhập.', signup_disabled: 'App đang tạm đóng đăng ký.', email_not_confirmed: 'Email chưa được xác nhận.', weak_password: 'Mật khẩu yếu quá, thử mật khẩu dài hơn.', over_email_send_rate_limit: 'Máy chủ gửi thư quá nhiều, đợi một giờ rồi thử lại.' };
  id('auth').onsubmit = async e => {
    e.preventDefault(); if (!sb) return; const email = id('auth-email').value.trim(), password = id('auth-pass').value;
    id('auth-go').disabled = true; msg('Đang xử lý…');
    try {
      const signIn = () => sb.auth.signInWithPassword({ email, password });
      let { data, error } = signUp ? await sb.auth.signUp({ email, password, options: { data: { name: id('auth-name').value.trim().slice(0, 40) } } }) : await signIn();
      // Đăng ký lại email đã có: Supabase giả vờ thành công (identities rỗng) hoặc báo quá nhiều thư, nên thử đăng nhập luôn.
      if (signUp && !data.session) {
        const old = await signIn();
        if (old.data.session) ({ data, error } = old);
        else if (data.user && !data.user.identities?.length) error = { code: 'user_already_exists' };
      }
      if (signUp && error?.code === 'user_already_exists') id('auth-switch').onclick();
      if (error) msg(ERR[error.code] || 'Chưa được: ' + error.message);
      else if (!data.session) msg('Mở email để xác nhận tài khoản, rồi quay lại đăng nhập.');
      else enter(data.session);
    } catch { msg('Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.'); }
    if (!started) id('auth-go').disabled = false;
  };
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s); });
  async function enter(session) {
    if (started) return; started = true;
    const uid = session.user.id, none = { exists: false, metadata: {}, data: () => undefined };
    const row = {
      async get() { const { data, error } = await sb.from('progress').select('data').eq('user_id', uid).maybeSingle(); if (error) throw error; return data ? { exists: true, metadata: {}, data: () => data.data } : none; },
      async set(v) { const { error } = await sb.from('progress').upsert({ user_id: uid, data: v }); if (error) throw error; },
    };
    const list = { orderBy: () => list, limit: () => list, get: async () => ({ docs: [] }) };
    const caps = { db: { doc: () => row, collection: () => list }, user: { id: async () => uid } };
    window.WEB = { uid, name: String(session.user.user_metadata?.name || ''), logout: async () => { await sb.auth.signOut(); location.reload(); } };
    window.claude = { use: async n => caps[n] ?? null };
    id('login').remove(); id('nav').hidden = id('main').hidden = false;
    try { for (const f of ['course-vocab.js', 'course-skills.js', 'roadmap.js', 'core.js', 'app.js']) await load(f); }
    catch { id('main').textContent = 'Chưa tải được app. Kiểm tra mạng rồi mở lại.'; }
  }
  if (!window.supabase) { msg('Không tải được phần đăng nhập. Kiểm tra mạng rồi mở lại.'); id('auth-go').disabled = true; }
  else { sb = window.supabase.createClient(URL_, KEY); sb.auth.getSession().then(({ data }) => data.session && enter(data.session)); }
}
