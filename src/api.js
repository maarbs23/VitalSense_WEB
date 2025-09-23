// Simple API layer to centralize HTTP calls.
// Replace endpoint URLs with your backend routes.

const defaultHeaders = { 'Content-Type': 'application/json' };

async function httpGet(path) {
  const res = await fetch(path, { headers: defaultHeaders });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return await res.json();
}

async function httpPost(path, body) {
  const res = await fetch(path, {
    method: 'POST',
    headers: defaultHeaders,
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`POST ${path} failed: ${res.status}`);
  return await res.json();
}

// Reads
export const fetchUserLogs = () => httpGet('/api/user-logs');
export const fetchHeartRateTrend = () => httpGet('/api/heart-rate-trend');
export const fetchHealthMetrics = () => httpGet('/api/health-metrics');
export const fetchStudents = (query = '') => httpGet(`/api/students?search=${encodeURIComponent(query)}`);

// Writes
export const createStaffMember = (payload) => httpPost('/api/staff', payload);
export const createStudent = (payload) => httpPost('/api/students', payload);

// Example: add auth header here if needed
export function setAuthToken(token) {
  if (token) defaultHeaders['Authorization'] = `Bearer ${token}`;
  else delete defaultHeaders['Authorization'];
}


