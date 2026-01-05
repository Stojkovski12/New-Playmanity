const API_BASE = "http://localhost:4000";

async function safeJson(res: Response) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

export const authService = {
  async login(username: string, password: string) {
    const res = await fetch(`${API_BASE}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ username, password }),
    });

    const data = await safeJson(res);
    if (!res.ok) throw new Error(data?.message || "Login failed");
    return data;
  },

  async me() {
    const res = await fetch(`${API_BASE}/api/me`, {
      credentials: "include",
    });

    const data = await safeJson(res);
    if (!res.ok) throw new Error(data?.error || "Not logged in");
    return data;
  },

  async logout() {
    const res = await fetch(`${API_BASE}/api/logout`, {
      method: "POST",
      credentials: "include",
    });

    return (await safeJson(res)) ?? { ok: res.ok };
  },
};
