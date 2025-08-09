// Centralized configuration for API base URL
// Use Vite env var if provided; otherwise default to empty string for same-origin requests
const rawBase: string = (import.meta as any).env?.VITE_API_BASE_URL || '';
export const API_BASE_URL: string = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

function isAbsoluteUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export function buildApiUrl(path: string): string {
  if (!path) return API_BASE_URL;
  if (isAbsoluteUrl(path)) return path;
  const prefix = API_BASE_URL || '';
  if (!path.startsWith('/')) {
    return `${prefix}/${path}`;
  }
  return `${prefix}${path}`;
}

