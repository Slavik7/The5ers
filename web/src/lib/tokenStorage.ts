export function loadToken(): string | null {
  try {
    return localStorage.getItem('token');
  } catch {
    return null;
  }
}
export function saveToken(token: string | null) {
  try {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  } catch {}
}
