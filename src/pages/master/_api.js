export const SESSION_KEY = "gfornex.master.token";
export const API_URL =
  String(
    import.meta.env.VITE_API_URL ||
      import.meta.env.VITE_API_BASE_URL ||
      "http://localhost:5000",
  )
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/api$/i, "") + "/api";
export const PUBLIC_ORIGIN = String(
  import.meta.env.VITE_PUBLIC_SITE_URL || "https://gfornex.com",
).replace(/\/+$/, "");

export function readToken() {
  try {
    return sessionStorage.getItem(SESSION_KEY) || "";
  } catch {
    return "";
  }
}
export function storeToken(token) {
  try {
    if (token) sessionStorage.setItem(SESSION_KEY, token);
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* private browser storage can be disabled */
  }
}
export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}
export async function api(
  path,
  { method = "GET", body, token, signal, blob = false } = {},
) {
  const headers = { Accept: blob ? "application/pdf" : "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const isForm = body instanceof FormData;
  if (body !== undefined && !isForm)
    headers["Content-Type"] = "application/json";
  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      headers,
      signal,
      cache: "no-store",
      body:
        body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError(
      "Cannot connect to the backend. Check your API URL, server and CORS settings.",
      0,
    );
  }
  if (response.status === 401 && token) {
    window.dispatchEvent(
      new CustomEvent("gfornex:unauthorized", { detail: { token } }),
    );
  }
  if (blob && response.ok) return response.blob();
  const data = await response.json().catch(() => null);
  if (!response.ok || data?.success === false) {
    throw new ApiError(
      data?.message || "Request failed (" + response.status + ")",
      response.status,
      data,
    );
  }
  if (data === null)
    throw new ApiError(
      "Unexpected server response. Check the backend API URL.",
      response.status,
    );
  return data;
}
export const withQuery = (path, params = {}) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "")
      query.set(key, String(value));
  }
  return path + (query.size ? "?" + query : "");
};
export const authAPI = {
  login: (body) => api("/auth/master/login", { method: "POST", body }),
  profile: (token, signal) => api("/auth/master/profile", { token, signal }),
  register: (body, token) =>
    api("/auth/master/register", { method: "POST", body, token }),
  logout: (token) => api("/auth/master/logout", { method: "POST", token }),
  forgot: (body) =>
    api("/auth/master/forgot-password", { method: "POST", body }),
  reset: (body) => api("/auth/master/reset-password", { method: "POST", body }),
};
export const adminAPI = {
  dashboard: (token) => api("/auth/master/dashboard", { token }),
  saveJob: (id, body, token) =>
    api("/jobs" + (id ? "/" + id : ""), {
      method: id ? "PUT" : "POST",
      body,
      token,
    }),
  jobStatus: (id, status, token) =>
    api("/jobs/" + id + "/status", {
      method: "PATCH",
      body: { status },
      token,
    }),
  archiveJob: (id, token) => api("/jobs/" + id, { method: "DELETE", token }),
  saveBlog: (id, body, token) =>
    api("/blogs" + (id ? "/" + id : ""), {
      method: id ? "PUT" : "POST",
      body,
      token,
    }),
  blogStatus: (id, status, token) =>
    api("/blogs/" + id + "/status", {
      method: "PATCH",
      body: { status },
      token,
    }),
  deleteBlog: (id, token) => api("/blogs/" + id, { method: "DELETE", token }),
  updateApplication: (id, body, token) =>
    api("/applications/" + id + "/status", { method: "PATCH", body, token }),
  retryGreeting: (id, token) =>
    api("/applications/" + id + "/retry-greeting", { method: "POST", token }),
  deleteApplication: (id, token) =>
    api("/applications/" + id, { method: "DELETE", token }),
  resume: (id, token) =>
    api("/applications/" + id + "/resume", { token, blob: true }),
};
