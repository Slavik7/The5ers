export const API_URL =
  import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

type Query = Record<string, string | number | boolean | undefined | null>;
type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type TokenGetter = () => string | null;
let getToken: TokenGetter = () => localStorage.getItem('token'); // will be replaced by Redux
let onUnauthorized: (() => void) | null = null;

export function setTokenGetter(fn: TokenGetter) {
  getToken = fn;
}
export function setUnauthorizedHandler(fn: (() => void) | null) {
  onUnauthorized = fn;
}

function withQuery(url: string, q?: Query) {
  if (!q) return url;
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(q))
    if (v !== undefined && v !== null) sp.set(k, String(v));
  const qs = sp.toString();
  return qs ? `${url}?${qs}` : url;
}

export class ApiError extends Error {
  constructor(public status: number, message: string, public details?: any) {
    super(message);
  }
}

async function request<T>(
  path: string,
  method: Method,
  body?: unknown,
  query?: Query
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(withQuery(`${API_URL}/${path}`, query), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (res.status === 204) return undefined as T;

  let data: any = null;
  try {
    data = await res.json();
  } catch {}

  if (!res.ok) {
    if (res.status === 401 && onUnauthorized) onUnauthorized();
    const msg = (data && (data.message || data.error)) || res.statusText;
    throw new ApiError(res.status, msg, data);
  }
  return data as T;
}

export const http = {
  get: <T>(p: string, q?: Query) => request<T>(p, 'GET', undefined, q),
  post: <T>(p: string, b?: unknown) => request<T>(p, 'POST', b),
  put: <T>(p: string, b?: unknown) => request<T>(p, 'PUT', b),
  patch: <T>(p: string, b?: unknown) => request<T>(p, 'PATCH', b),
  del: <T>(p: string) => request<T>(p, 'DELETE'),
};
