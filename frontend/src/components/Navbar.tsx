// frontend/src/components/Navbar.tsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

function NavItem({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  const { pathname } = useLocation();
  const active = pathname === to;

  return (
    <Link
      to={to}
      className={`
        rounded-xl px-4 py-2 text-sm font-extrabold transition
        border border-white/10
        ${active ? "bg-white/10 text-white" : "bg-white/5 text-zinc-200 hover:bg-white/10 hover:underline hover:underline-offset-4"}
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/20
      `}
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const navigate = useNavigate();

  async function logout() {
    await authService.logout().catch(() => {});
    navigate("/login", { replace: true });
  }

  return (
    <div className="mx-auto mb-6 max-w-6xl">
      <div
        className="
          flex flex-wrap items-center justify-between gap-3
          rounded-3xl border border-white/10 bg-white/5
          px-4 py-3 shadow-xl shadow-black/30
        "
      >
        {/* Left brand */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-400 p-[2px]">
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-zinc-950 text-sm font-extrabold">
              P
            </div>
          </div>
          <div className="leading-tight">
            <div className="text-xs text-zinc-400">Playmanity</div>
            <div className="text-sm font-extrabold">Gaming Store</div>
          </div>
        </div>

        {/* Right nav */}
        <div className="flex flex-wrap items-center gap-2">
          <NavItem to="/home" label="Home" />
          <NavItem to="/store" label="Store" />
          <NavItem to="/about" label="About" />
          <NavItem to="/contact" label="Contact" />

          <button
            onClick={logout}
            className="
              rounded-xl px-4 py-2 text-sm font-extrabold
              border border-red-400/30 bg-red-500/10 text-red-200
              transition
              hover:bg-red-500/20 hover:underline hover:underline-offset-4
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/25
            "
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
