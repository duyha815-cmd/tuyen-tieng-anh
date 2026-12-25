// Chỉ dùng cho bản web: đăng nhập Supabase, rồi giả lập db/user của Claude để app.js chạy nguyên như cũ (không có gia sư AI).
// Khóa publishable được phép công khai; dữ liệu được bảo vệ bằng RLS (xem supabase.sql).
{
  const URL_ = 'https://gqhortxtvfhaczqshaxr.supabase.co', KEY = 'sb_publishable_ndwm3dbEF2ANFQ3Chkmtkw_e-txPIOP';
  const id = x => document.getElementById(x), msg = t => id('auth-msg').textContent = t;
  let mode = 'in', started = false, sb = null, fresh = null; // in: đăng nhập, up: đăng ký, forgot: xin link, new: đặt mật khẩu mới
  const TEXT = { in: ['Đăng nhập', 'Đăng nhập', 'Chưa có tài khoản? Đăng ký'], up: ['Đăng ký', 'Đăng ký', 'Đã có tài khoản? Đăng nhập'], forgot: ['Quên mật khẩu', 'Gửi link đặt lại', 'Quay lại đăng nhập'], new: ['Đặt mật khẩu mới', 'Lưu và vào học', ''] };
  const show = m => {
    mode = m; [id('auth-title').textContent, id('auth-go').textContent, id('auth-switch').textContent] = TEXT[m]; msg('');
    const on = (x, yes) => { id(x).hidden = !yes; id(x).disabled = !yes; }; // ô ẩn phải tắt, không thì trình duyệt chặn gửi vì ô bắt buộc
    on('auth-name', m === 'up'); on('auth-email', m !== 'new'); on('auth-pass', m !== 'forgot'); on('auth-forgot', m === 'in'); on('auth-switch', m !== 'new');
    id('auth-pass').autocomplete = m === 'in' ? 'current-password' : 'new-password'; id('auth-pass').placeholder = m === 'new' ? 'Mật khẩu mới, ít nhất 8 ký tự' : 'Mật khẩu, ít nhất 8 ký tự';
  };
  id('auth-switch').onclick = () => show(mode === 'in' ? 'up' : 'in');
  id('auth-forgot').onclick = () => { show('forgot'); id('auth-pass').value = ''; };
  const ERR = { invalid_credentials: 'Sai email hoặc mật khẩu.', user_already_exists: 'Email này đã đăng ký, hãy đăng nhập.', signup_disabled: 'App đang tạm đóng đăng ký.', email_not_confirmed: 'Email chưa được xác nhận.', weak_password: 'Mật khẩu yếu quá, thử mật khẩu dài hơn.', over_email_send_rate_limit: 'Máy chủ gửi thư quá nhiều, đợi một giờ rồi thử lại.', over_request_rate_limit: 'Bấm nhiều quá rồi, đợi vài phút nhé.', email_address_not_authorized: 'App chưa gửi được thư tới email này. Hãy nhắn người đưa link app để được giúp.', same_password: 'Mật khẩu mới phải khác mật khẩu cũ.' };
  const fail = error => msg(ERR[error.code] || 'Chưa được: ' + error.message);
  id('auth').onsubmit = async e => {
    e.preventDefault(); if (!sb) return; const email = id('auth-email').value.trim(), password = id('auth-pass').value;
    id('auth-go').disabled = true; msg('Đang xử lý…');
    try {
      if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
        error ? fail(error) : msg('Nếu email này đã đăng ký, link đặt lại mật khẩu sẽ tới trong vài phút. Nhớ xem cả mục Thư rác.');
        id('auth-go').disabled = false; return;
      }
      if (mode === 'new') {
        const { error } = await sb.auth.updateUser({ password });
        error ? fail(error) : enter(fresh); id('auth-go').disabled = false; return;
      }
      const signUp = mode === 'up', signIn = () => sb.auth.signInWithPassword({ email, password });
      let { data, error } = signUp ? await sb.auth.signUp({ email, password, options: { data: { name: id('auth-name').value.trim().slice(0, 40) } } }) : await signIn();
      // Đăng ký lại email đã có: Supabase giả vờ thành công (identities rỗng) hoặc báo quá nhiều thư, nên thử đăng nhập luôn.
      if (signUp && !data.session) {
        const old = await signIn();
        if (old.data.session) ({ data, error } = old);
        else if (data.user && !data.user.identities?.length) error = { code: 'user_already_exists' };
      }
      if (signUp && error?.code === 'user_already_exists') show('in');
      if (error) fail(error);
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
    window.WEB = { uid, name: String(session.user.user_metadata?.name || ''), doiMk: password => sb.auth.updateUser({ password }), logout: async () => { await sb.auth.signOut(); location.reload(); } };
    window.claude = { use: async n => caps[n] ?? null };
    // Ảnh khoang tàu nằm trong kho riêng, chỉ người đã đăng nhập tải được. Chậm quá 3 giây hoặc lỗi thì dùng hình vẽ khoang-ve.webp.
    const anh = sb.storage.from('anh').download('khoang-3.webp').then(({ data }) => { if (data) { WEB.anh = URL.createObjectURL(data); document.documentElement.style.setProperty('--khoang', `url(${WEB.anh})`); } }).catch(() => {});
    await Promise.race([anh, new Promise(r => setTimeout(r, 3000))]);
    id('login').remove(); id('nav').hidden = id('main').hidden = false;
    try { for (const f of ['course-vocab.js', 'course-skills.js', 'course-thi.js', 'course-truong.js', 'roadmap.js', 'core.js', 'kho-de.js', 'art.js', 'art-kho.js', 'art-kho2.js', 'fx.js', 'giao-dien.js', 'tao-de.js', 'app.js']) await load(f); }
    catch { id('main').textContent = 'Chưa tải được app. Kiểm tra mạng rồi mở lại.'; }
  }
  if (!window.supabase) { msg('Không tải được phần đăng nhập. Kiểm tra mạng rồi mở lại.'); id('auth-go').disabled = true; }
  else {
    const hash = location.hash, reset = /type=recovery/.test(hash), dead = /error_code=/.test(hash); // đọc trước, vì Supabase sẽ xóa phần này
    sb = window.supabase.createClient(URL_, KEY);
    sb.auth.getSession().then(({ data }) => {
      if (reset || dead) history.replaceState(null, '', location.pathname);
      if (data.session && reset) { fresh = data.session; show('new'); }
      else if (data.session) enter(data.session);
      else if (reset || dead) { show('forgot'); msg('Link này đã hết hạn hoặc đã dùng rồi. Nhập email để lấy link mới.'); }
    });
  }
}
