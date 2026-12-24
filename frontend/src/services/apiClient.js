const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * Lightweight fetch wrapper for the BrightPath Spring Boot REST API.
 */
export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }

  return response.json();
}
