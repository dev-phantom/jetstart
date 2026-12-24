// When the site is updated while a page is open, that page asks for files that no longer exist.
// Loading it again fixes it. At most once every 20 seconds, so a real outage can't cause a loop.
if (typeof window !== 'undefined') {
  const check = (error: any) => {
    if (error?.name !== 'ChunkLoadError' || !navigator.onLine) return;
    const last = Number(sessionStorage.getItem('refreshed') || 0);
    if (Date.now() - last < 20000) return;
    sessionStorage.setItem('refreshed', String(Date.now()));
    window.location.reload();
  };
  window.addEventListener('unhandledrejection', (e) => check(e.reason));
  window.addEventListener('error', (e) => check(e.error));
}
export {};
