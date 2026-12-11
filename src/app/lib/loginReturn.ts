const key = 'kge_google_return';

export function getReturnPath(value: unknown): string | null {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || /[\\\u0000-\u0020]/.test(value)) return null;
  const url = new URL(value, window.location.origin);
  if (url.origin !== window.location.origin || /^\/(?:login|pretest)(?:\/|$)/i.test(url.pathname)) return null;
  return url.pathname + url.search + url.hash;
}

export function rememberGoogleReturnPath(value: unknown) {
  try {
    const next = getReturnPath(value);
    if (next) sessionStorage.setItem(key, next);
    else sessionStorage.removeItem(key);
  } catch { /* storage dapat diblokir oleh browser */ }
}

export function readGoogleReturnPath() {
  try { return getReturnPath(sessionStorage.getItem(key)); } catch { return null; }
}
