export async function post(kind, payload) {
  let res;
  try {
    res = await fetch(`/api/${kind}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {
    throw new Error('Could not reach the server. Check your internet connection and try again.');
  }
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON error body */
  }
  if (!res.ok) throw new Error(data?.error || 'Something went wrong. Please try again.');
  return data;
}

export const LEVELS = ['Class 6-8', 'Matric (Class 9-10)', 'Intermediate (Class 11-12)', 'University'];
export const LIMITS = { topic: 200, notes: 6000 };
