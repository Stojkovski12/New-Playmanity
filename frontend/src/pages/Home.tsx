import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import type { Product } from "../models/Product";
import { productsService } from "../services/productsService";
import { authService } from "../services/authService";

function formatPrice(n: number) {
  return `$${n.toFixed(2)}`;
}

export default function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  // Load featured products from API
  useEffect(() => {
    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const data = await productsService.getAll();
        setProducts(data);
      } catch (e: any) {
        setErr(e?.message || "Failed to load featured products");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const featured = useMemo(() => {
    // pick up to 6 items (mix of games + consoles)
    const games = products.filter((p) => p.category === "games").slice(0, 3);
    const consoles = products
      .filter((p) => p.category === "consoles")
      .slice(0, 3);
    return [...games, ...consoles].slice(0, 6);
  }, [products]);

  const stats = useMemo(() => {
    const gamesCount = products.filter((p) => p.category === "games").length;
    const consolesCount = products.filter((p) => p.category === "consoles").length;
    const avgPrice =
      products.length === 0
        ? 0
        : products.reduce((s, p) => s + p.price, 0) / products.length;

    return { gamesCount, consolesCount, avgPrice };
  }, [products]);

 async function logout() {
  await authService.logout().catch(() => {});
  navigate("/login", { replace: true });
}

  return (
    <Layout
      title="Home"
      subtitle="Playmanity — modern gaming store experience (React + Routing + API + Auth)"
    >
      {/* TOP BAR */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-zinc-400">Playmanity</div>
          <div className="text-2xl font-extrabold tracking-tight">
            Welcome back
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/store"
            className="
              rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold
              hover:bg-white/10 hover:underline hover:underline-offset-4
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/20
            "
            title="Go to Store"
          >
            Store
          </Link>

          <Link
            to="/about"
            className="
              rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold
              hover:bg-white/10 hover:underline hover:underline-offset-4
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400/20
            "
            title="About us"
          >
            About
          </Link>

          <button
            onClick={logout}
            className="
              rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-200
              hover:bg-red-500/20 hover:underline hover:underline-offset-4
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/25
            "
            title="Logout"
          >
            Logout
          </button>
        </div>
      </div>

      {/* HERO */}
      <section
        className="
          relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5
          p-6 md:p-10
          shadow-xl shadow-black/35
        "
      >
        {/* Glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-purple-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative grid gap-10 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-bold text-zinc-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Live catalog from API
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">
              Your next game night starts{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
                here.
              </span>
            </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
  <span className="block">🎮 Browse premium titles and next-gen consoles.</span>
  <span className="mt-2 block">
    Experience lightning-fast navigation, a sleek design built for gamers, and real content that keeps you connected to the latest releases. Just the way a modern gaming hub should be.
  </span>
</p>
           <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/store"
                className="
                  inline-flex items-center justify-center
                  rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-400
                  px-5 py-3 text-sm font-extrabold text-black
                  shadow-lg shadow-purple-500/20
                  transition
                  hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/30 hover:brightness-110
                  active:translate-y-0
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/25
                "
              >
                Enter Store →
              </Link>

              <Link
                to="/about"
                className="
                  inline-flex items-center justify-center
                  rounded-2xl border border-white/15 bg-black/30
                  px-5 py-3 text-sm font-extrabold text-zinc-100
                  transition
                  hover:bg-white/10 hover:underline hover:underline-offset-4
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15
                "
              >
                Learn More
              </Link>
            </div>

            {/* STATS */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <StatCard label="Games" value={loading ? "—" : `${stats.gamesCount}`} />
              <StatCard label="Consoles" value={loading ? "—" : `${stats.consolesCount}`} />
              <StatCard
                label="Avg Price"
                value={loading ? "—" : formatPrice(stats.avgPrice)}
              />
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="rounded-[28px] border border-white/10 bg-black/35 p-5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold">Featured Drops</div>
              <div className="text-xs text-zinc-400">Auto from API</div>
            </div>

            {loading && (
              <div className="mt-4 grid gap-3">
                <SkeletonRow />
                <SkeletonRow />
                <SkeletonRow />
              </div>
            )}

            {err && !loading && (
              <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm font-semibold text-red-200">
                {err}
              </div>
            )}

            {!loading && !err && (
              <div className="mt-4 grid gap-3">
                {featured.slice(0, 3).map((p) => (
                  <MiniFeatured key={p.id} p={p} />
                ))}
              </div>
            )}

            <div className="mt-5">
              <Link
                to="/store"
                className="
                  block w-full rounded-2xl border border-white/10 bg-white/5
                  px-4 py-3 text-center text-sm font-extrabold
                  hover:bg-white/10 hover:underline hover:underline-offset-4
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400/20
                "
              >
                View full catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <CategoryCard
          title="Игри"
          subtitle="Top titles, new releases, best sellers"
          cta="Browse Games"
          to="/store"
          accent="from-purple-500/30 to-transparent"
        />
        <CategoryCard
          title="Конзоли"
          subtitle="Next-gen hardware & premium bundles"
          cta="Browse Consoles"
          to="/store"
          accent="from-cyan-400/25 to-transparent"
        />
      </section>

      {/* FEATURES */}
      <section className="mt-10">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-xs text-zinc-400">Why Gamers Love It</div>
            <h2 className="text-xl font-extrabold">Built for the Next Generation</h2>
          </div>
          <Link
            to="/about"
            className="text-sm font-bold text-zinc-200 hover:underline underline-offset-4"
          >
            Details →
          </Link>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Feature
            title="Component Architecture"
            desc="Reusable UI blocks (Layout, ProductCard, ProtectedRoute)."
            badge="Components"
          />
          <Feature
            title="Client-Side Routing"
            desc="React Router SPA navigation with protected pages."
            badge="Routing"
          />
          <Feature
            title="Real API + Auth"
            desc="Express API for products + session login + CRUD."
            badge="API"
          />
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="mt-10 rounded-[28px] border border-white/10 bg-white/5 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-zinc-400">Ready to shop?</div>
            <div className="text-lg font-extrabold">
              🛒 Open the Store and explore your entire library.
            </div>
          </div>

          <Link
            to="/store"
            className="
              rounded-2xl bg-gradient-to-r from-emerald-400 to-lime-400
              px-5 py-3 text-sm font-extrabold text-black
              shadow-lg shadow-emerald-500/20
              transition
              hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30 hover:brightness-110
              active:translate-y-0
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/25
            "
          >
            Go to Store →
          </Link>
        </div>
      </section>
    </Layout>
  );
}

/* -------------------- UI helpers -------------------- */

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs font-bold text-zinc-400">{label}</div>
      <div className="mt-1 text-xl font-extrabold">{value}</div>
    </div>
  );
}

function SkeletonRow() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
      <div className="h-12 w-12 animate-pulse rounded-xl bg-white/10" />
      <div className="flex-1">
        <div className="h-3 w-3/4 animate-pulse rounded bg-white/10" />
        <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-white/10" />
      </div>
    </div>
  );
}

function MiniFeatured({ p }: { p: Product }) {
  return (
    <div
      className="
        group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3
        transition hover:bg-white/10
      "
    >
      <img
        src={p.image}
        alt={p.title}
        className="h-12 w-12 rounded-xl border border-white/10 bg-black/30 object-cover p-1"
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-extrabold">{p.title}</div>
        <div className="text-xs text-zinc-300">{formatPrice(p.price)}</div>
      </div>
      <div className="text-xs font-bold text-zinc-400 group-hover:text-zinc-200">
        →
      </div>
    </div>
  );
}

function CategoryCard({
  title,
  subtitle,
  cta,
  to,
  accent,
}: {
  title: string;
  subtitle: string;
  cta: string;
  to: string;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent}`} />
      <div className="relative">
        <div className="text-xs text-zinc-400">Category</div>
        <div className="mt-1 text-2xl font-extrabold">{title}</div>
        <div className="mt-2 text-sm text-zinc-300">{subtitle}</div>

        <Link
          to={to}
          className="
            mt-5 inline-flex items-center rounded-2xl border border-white/15 bg-black/30
            px-4 py-2 text-sm font-extrabold
            hover:bg-white/10 hover:underline hover:underline-offset-4
            focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15
          "
        >
          {cta} →
        </Link>
      </div>
    </div>
  );
}

function Feature({
  title,
  desc,
  badge,
}: {
  title: string;
  desc: string;
  badge: string;
}) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <div className="inline-flex rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-bold text-zinc-200">
        {badge}
      </div>
      <div className="mt-3 text-lg font-extrabold">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-zinc-300">{desc}</div>
    </div>
  );
}
