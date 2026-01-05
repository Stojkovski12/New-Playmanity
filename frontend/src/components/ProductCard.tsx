import type { Product } from "../models/Product";

export default function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (p: Product) => void;
}) {
  return (
    <div
      className="
        rounded-3xl border border-white/10 bg-white/5 p-4
        shadow-xl shadow-black/30
        transition-all duration-200
        hover:-translate-y-1 hover:border-purple-400/30
        hover:shadow-2xl hover:shadow-black/40
      "
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40">
        <img
          src={product.image}
          alt={product.title}
          className="h-44 w-full object-contain p-3"
          loading="lazy"
        />
      </div>

      <h3 className="mt-3 line-clamp-2 text-sm font-extrabold">
        {product.title}
      </h3>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-zinc-200">
          ${product.price.toFixed(2)}
        </p>

        <button
          onClick={() => onAdd(product)}
          className="
            rounded-2xl
            bg-gradient-to-r from-purple-500 to-cyan-400
            px-4 py-2 text-xs font-extrabold text-black
            shadow-lg shadow-purple-500/25
            transition-all duration-200
            hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/40 hover:brightness-110
            active:translate-y-0
            cursor-pointer
            focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/30
          "
        >
          Додади во кошничка
        </button>
      </div>
    </div>
  );
}
