import { useEffect, useMemo, useState } from "react";
import type { Product } from "../models/Product";
import { productsService } from "../services/productsService";
import { authService } from "../services/authService";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";

type CartItem = { product: Product; qty: number };

type ToastKind = "info" | "success" | "warn" | "error";
type ToastState = { msg: string; kind: ToastKind } | null;

export default function Store() {
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);

  // ✅ Modern toast (top-center, visible, auto-hide)
  const [toast, setToast] = useState<ToastState>(null);

  function showToast(msg: string, kind: ToastKind = "info") {
    setToast({ msg, kind });
    window.setTimeout(() => setToast(null), 2400);
  }

  // Require session cookie (API auth)
  useEffect(() => {
    authService
      .me()
      .then((r) => {
        if (!r.user) navigate("/login", { replace: true });
      })
      .catch(() => navigate("/login", { replace: true }));
  }, [navigate]);

  // Load catalog from API (async)
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await productsService.getAll();
        setProducts(data);
      } catch (err: any) {
        setError(err?.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const games = useMemo(
    () => products.filter((p) => p.category === "games"),
    [products]
  );
  const consoles = useMemo(
    () => products.filter((p) => p.category === "consoles"),
    [products]
  );

  // ✅ FIX: do NOT duplicate; show "already in cart"
  function addToCart(p: Product) {
    setCart((prev) => {
      const exists = prev.some((x) => x.product.id === p.id);

      if (exists) {
        showToast(`ℹ️ "${p.title}" is already in your cart.`, "info");
        return prev; // ✅ NO changes
      }

      showToast(`✅ Added to cart: "${p.title}"`, "success");
      return [...prev, { product: p, qty: 1 }];
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((x) => x.product.id !== id));
    showToast("🗑️ Removed item from cart.", "info");
  }

  function changeQty(id: string, qty: number) {
    const safe = Number.isFinite(qty) ? qty : 1;
    setCart((prev) =>
      prev.map((x) =>
        x.product.id === id
          ? { ...x, qty: Math.max(1, Math.floor(safe)) }
          : x
      )
    );
  }

  const total = useMemo(() => {
    let sum = 0;
    for (const item of cart) sum += item.product.price * item.qty;
    return Math.round(sum * 100) / 100;
  }, [cart]);

  async function logout() {
    await authService.logout().catch(() => {});
    navigate("/login", { replace: true });
  }

  function purchase() {
    if (cart.length === 0) {
      showToast("⚠️ Your cart is empty.", "warn");
      return;
    }

    // ✅ message BEFORE redirect
    showToast("✅ Purchase successful! Redirecting to PayPal…", "success");

    window.setTimeout(() => {
      window.open("https://www.paypal.com/mk/signin", "_blank");
    }, 1100);
  }

  return (
    <Layout title="Store" subtitle="Live catalog from API + cart state (React)">
      {/* Top bar */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <div className="text-xs text-zinc-400">Playmanity</div>
          <h1 className="text-2xl font-extrabold">Gaming Store</h1>
        </div>

        <button
          onClick={logout}
          className="
            rounded-xl px-4 py-2 text-sm font-bold
            border border-white/15 text-zinc-200
            transition-all duration-200
            hover:bg-red-500/15 hover:text-red-300 hover:border-red-400/40
            hover:underline hover:underline-offset-4
            cursor-pointer
            focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30
          "
        >
          Logout
        </button>
      </div>

      {/* ✅ TOAST: TOP-CENTER (higher + modern) */}
      {toast && (
        <div className="fixed top-5 left-1/2 z-50 -translate-x-1/2">
          <div
            className={`
              rounded-2xl border border-white/10 bg-black/70 backdrop-blur
              px-5 py-3 text-sm font-semibold text-zinc-100
              shadow-xl shadow-black/40
              ${toast.kind === "success" ? "ring-1 ring-emerald-400/35" : ""}
              ${toast.kind === "warn" ? "ring-1 ring-yellow-400/35" : ""}
              ${toast.kind === "error" ? "ring-1 ring-red-400/35" : ""}
              ${toast.kind === "info" ? "ring-1 ring-cyan-300/20" : ""}
            `}
          >
            {toast.msg}
          </div>
        </div>
      )}

      {loading && (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-zinc-200">
          Loading products...
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-6 font-semibold text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* GAMES */}
          <div className="mt-2 flex items-end justify-between gap-4">
            <h2 className="text-lg font-extrabold">Игри</h2>
            <div className="text-xs text-zinc-400">{games.length} products</div>
          </div>

          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>

          {/* CONSOLES */}
          <div className="mt-10 flex items-end justify-between gap-4">
            <h2 className="text-lg font-extrabold">Конзоли</h2>
            <div className="text-xs text-zinc-400">
              {consoles.length} products
            </div>
          </div>

          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {consoles.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>

          {/* CART */}
          <div className="mt-12 flex items-end justify-between gap-4">
            <h2 className="text-lg font-extrabold">Cart</h2>
            <div className="text-xs text-zinc-400">{cart.length} items</div>
          </div>

          {cart.length === 0 ? (
            <div className="mt-3 rounded-3xl border border-white/10 bg-white/5 p-6 text-zinc-300">
              Cart is empty.
            </div>
          ) : (
            <div className="mt-3 grid gap-3">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="
                    flex flex-wrap items-center justify-between gap-4
                    rounded-3xl border border-white/10 bg-white/5 p-4
                  "
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="h-14 w-14 rounded-2xl border border-white/10 object-cover bg-black/40 p-1"
                    />
                    <div>
                      <div className="font-extrabold">{item.product.title}</div>
                      <div className="text-sm text-zinc-300">
                        ${item.product.price.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      value={item.qty}
                      onChange={(e) =>
                        changeQty(item.product.id, Number(e.target.value))
                      }
                      className="
                        w-20 rounded-xl border border-white/10 bg-black/40
                        px-3 py-2 text-sm font-bold text-zinc-100
                        outline-none
                        focus:border-purple-500/60 focus:ring-4 focus:ring-purple-500/10
                      "
                    />

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="
                        rounded-xl px-4 py-2 text-sm font-bold
                        border border-red-400/30 text-red-200
                        transition-all duration-200
                        hover:bg-red-500/15 hover:border-red-400/60
                        hover:underline hover:underline-offset-4
                        cursor-pointer
                        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30
                      "
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div className="mt-2 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold text-zinc-300">Total</div>
                  <div className="text-xl font-extrabold">
                    ${total.toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={purchase}
                  className="
                    mt-4 w-full rounded-2xl
                    bg-gradient-to-r from-emerald-400 to-lime-400
                    px-4 py-3 text-sm font-extrabold text-black
                    shadow-lg shadow-emerald-500/20
                    transition-all duration-200
                    hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30 hover:brightness-110
                    active:translate-y-0
                    cursor-pointer
                    focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/25
                  "
                  type="button"
                >
                  Купи
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
