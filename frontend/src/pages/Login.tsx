import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ modern toast
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  function showToast(msg: string, type: "success" | "error") {
    setToast({ msg, type });
    window.setTimeout(() => setToast(null), 2200);
  }

  // If already logged in (session exists), go to home
  useEffect(() => {
    authService
      .me()
      .then((r) => {
        if (r.user) navigate("/home", { replace: true });
      })
      .catch(() => {});
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      showToast("Please enter your username and password.", "error");
      return;
    }

    setLoading(true);
    try {
      // ✅ REAL API LOGIN (POST /api/login)
      await authService.login(username.trim(), password.trim());

      // ✅ modern success message BEFORE redirect
      showToast("✅ Signed in successfully. Redirecting…", "success");

      // small delay feels like a real app
      window.setTimeout(() => navigate("/home", { replace: true }), 700);
    } catch (err: any) {
      const msg = err?.message || "Sign in failed";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout
      title="Sign in to Playmanity"
      subtitle="Access your catalog, cart, and personalized experience."
    >
      {/* ✅ Toast (fixed, modern) */}
      {toast && (
        <div
          className={`
            fixed bottom-6 right-6 z-50
            rounded-2xl border border-white/10 bg-black/70 backdrop-blur
            px-4 py-3 text-sm font-semibold text-zinc-100
            shadow-xl shadow-black/40
            ${toast.type === "success" ? "ring-1 ring-emerald-400/30" : "ring-1 ring-red-400/30"}
          `}
        >
          {toast.msg}
        </div>
      )}

      <div className="grid gap-8 md:grid-cols-2">
        {/* LEFT CARD */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
          <h2 className="text-xl font-bold">Welcome back</h2>
          <p className="mt-2 text-sm text-zinc-300">
            Use the test credentials to enter.
          </p>

          <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm">
            <div className="text-zinc-400">Test credentials</div>
            <div className="mt-1 font-semibold">admin / user</div>
          </div>

          <div className="mt-6 text-xs text-zinc-400">
            If sign-in fails, confirm the backend is running on <b>http://localhost:4000</b>.
          </div>
        </div>

        {/* FORM CARD */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div>
              <label className="text-xs font-semibold text-zinc-300">
                Username
              </label>
              <input
                className="mt-1 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none
                           focus:border-purple-500/60 focus:ring-4 focus:ring-purple-500/10"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-300">
                Password
              </label>
              <input
                className="mt-1 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none
                           focus:border-cyan-400/60 focus:ring-4 focus:ring-cyan-400/10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="user"
                type="password"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200">
                {error}
              </div>
            )}

            <button
              disabled={loading}
              className="mt-1 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-400 px-4 py-3 text-sm font-extrabold text-black
                         shadow-lg shadow-purple-500/20 transition
                         hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/30 hover:opacity-95
                         active:translate-y-0
                         focus-visible:ring-4 focus-visible:ring-purple-500/20
                         disabled:opacity-60"
              type="submit"
            >
              {loading ? "Signing in..." : "SIGN IN"}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
