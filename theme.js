// ライト／ダークの切り替え。選んだテーマは localStorage に保存し、未選択のときは端末の設定に従う。
(() => {
  const KEY = 'df-theme';
  const root = document.documentElement;
  const media = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  const read = () => { try { const v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch { return null; } };
  const write = v => { try { localStorage.setItem(KEY, v); } catch {} };
  const effective = () => read() || (media && media.matches ? 'dark' : 'light');

  function apply() {
    const saved = read();
    if (saved) root.setAttribute('data-theme', saved); else root.removeAttribute('data-theme');
    const dark = effective() === 'dark';
    // ロゴは画面の明暗に合わせて切り替える（picture の media 指定を上書き）。
    document.querySelectorAll('.brand picture source').forEach(s => { s.media = dark ? 'all' : 'not all'; });
    document.querySelectorAll('[data-theme-toggle]').forEach(b => {
      b.setAttribute('aria-pressed', String(dark));
      b.dataset.mode = dark ? 'dark' : 'light';
    });
  }

  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';

  function makeButton() {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme-toggle';
    b.setAttribute('data-theme-toggle', '');
    b.setAttribute('aria-label', 'Light / Dark');
    b.title = 'Light / Dark';
    b.innerHTML = `<span class="icon-sun">${SUN}</span><span class="icon-moon">${MOON}</span>`;
    b.addEventListener('click', () => { write(effective() === 'dark' ? 'light' : 'dark'); apply(); });
    return b;
  }

  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const desktop = document.querySelector('.desktop-nav');
    if (desktop) desktop.appendChild(makeButton());
    const mobile = document.querySelector('.mobile-menu');
    if (mobile) mobile.appendChild(makeButton());
    apply();
  });
  if (media && media.addEventListener) media.addEventListener('change', apply);
})();
