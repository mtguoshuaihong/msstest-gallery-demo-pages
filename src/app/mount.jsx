import '../modules/index.js';

export function mountLegacyApp(container) {
  const APP = globalThis.__APP__;
  const { b, Sn, AppShell } = APP;

  if (!b || !Sn || !AppShell) {
    throw new Error('Legacy app failed to initialize: missing b, Sn, or AppShell on globalThis.__APP__');
  }

  if (/Android|webOS|iPhone|iPod|iPad|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || '')) {
    document.documentElement.classList.add('is-mobile-ua');
  }

  b.createRoot(container).render(
    <Sn>
      <AppShell />
    </Sn>,
  );
}
