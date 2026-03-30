
export async function apiClient(endpoint: string, options: RequestInit = {}) {


  const headers: Record<string, any> = {
    ...options.headers,
    credentials: 'include'
    // Authorization: `Bearer ${session?.access_token}`,
  };

  return fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
    ...options,
    headers
  });
}
