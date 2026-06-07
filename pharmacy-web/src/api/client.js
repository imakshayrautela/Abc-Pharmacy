// Thin wrapper around fetch for the Pharmacy API.
// All requests go to /api/* which is proxied to the .NET backend in dev
// and served from the same origin in production.

const BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      message = body.error || body.title || message;
    } catch {
      /* response had no JSON body */
    }
    throw new Error(message);
  }

  return res.status === 204 ? null : res.json();
}

export const api = {
  listMedicines: (search) =>
    request(`/medicines${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  createMedicine: (medicine) =>
    request('/medicines', { method: 'POST', body: JSON.stringify(medicine) }),
  deleteMedicine: (id) => request(`/medicines/${id}`, { method: 'DELETE' }),

  listSales: () => request('/sales'),
  recordSale: (sale) =>
    request('/sales', { method: 'POST', body: JSON.stringify(sale) }),
};
