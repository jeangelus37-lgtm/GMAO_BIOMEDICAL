const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:8000';

export async function apiGet<T>(path: string): Promise<T> {
  // Empty-state friendly: return [] or {} if backend not reachable
  try {
    const res = await fetch(`${API_BASE}${path}`);
    if (!res.ok) throw new Error('HTTP '+res.status);
    return await res.json();
  } catch {
    // graceful fallback
    return ([] as unknown) as T;
  }
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error('HTTP '+res.status);
    return await res.json();
  } catch {
    // simulate echo
    return (body as T);
  }
}
