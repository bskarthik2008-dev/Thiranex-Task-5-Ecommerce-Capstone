// Low-level HTTP helper. Every API call in the app goes through getJson(),
// so timeouts, HTTP errors and invalid JSON are handled in exactly one place.

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com').replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 15000;

/** Error with a `kind` the UI can react to: network | timeout | http | notfound | invalid | empty */
export class ApiError extends Error {
  constructor(kind, message, status = null) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
  }
}

/**
 * GET `path` from the API and return parsed JSON.
 * `signal` (optional) lets the caller cancel; cancellation re-throws the original AbortError.
 */
export async function getJson(path, { params, signal } = {}) {
  const url = new URL(`${API_BASE_URL}${path}`);
  if (params) Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, String(value)));

  const timeoutController = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; timeoutController.abort(); }, REQUEST_TIMEOUT_MS);
  const cancel = () => timeoutController.abort();
  if (signal) signal.addEventListener('abort', cancel);

  try {
    let response;
    try {
      response = await fetch(url, { signal: timeoutController.signal, headers: { Accept: 'application/json' } });
    } catch (error) {
      if (signal?.aborted) throw error;
      if (timedOut) throw new ApiError('timeout', 'The product service took too long to respond.');
      throw new ApiError('network', 'Could not reach the product service. Check your internet connection.');
    }

    if (response.status === 404) throw new ApiError('notfound', 'That item could not be found.', 404);
    if (!response.ok) throw new ApiError('http', `The product service returned an error (HTTP ${response.status}).`, response.status);

    try {
      return await response.json();
    } catch (error) {
      if (signal?.aborted) throw error;
      throw new ApiError('invalid', 'The product service sent a response this app could not read.');
    }
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', cancel);
  }
}
