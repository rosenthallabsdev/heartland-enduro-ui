const API_BASE_URL = import.meta.env.DEV
  ? "http://127.0.0.1:8787/api"
  : "https://heartland-enduro-api.rosenthallabs-dev.workers.dev/api";

export function apiUrl(path: string) {
  return `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
}
