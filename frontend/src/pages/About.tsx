import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout
      title="About Playmanity"
      subtitle="A modern gaming store built for Internet Programming — React + TypeScript + API integration."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {/* MAIN */}
        <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
          <h2 className="text-xl font-extrabold">Project Goal</h2>
          <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
            Playmanity is a modern single-page application (SPA) that demonstrates
            component architecture, client-side routing, asynchronous API communication,
            and state handling. The catalog is loaded from a server API, while the UI is
            rendered dynamically using React.
          </p>

          <h3 className="mt-6 text-lg font-extrabold">What makes it “modern”</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            <li>✅ React components (reusable UI blocks)</li>
            <li>✅ React Router navigation (no page reloads)</li>
            <li>✅ Services layer (authService / productsService)</li>
            <li>✅ Async operations using fetch + async/await</li>
            <li>✅ Models with TypeScript interfaces (Product)</li>
            <li>✅ Session login with cookies (credentials: include)</li>
          </ul>

          <h3 className="mt-6 text-lg font-extrabold">Tech Stack</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              ["Frontend", "React + TypeScript + Vite + Tailwind CSS"],
              ["Routing", "react-router-dom"],
              ["Backend API", "Node.js + Express + express-session"],
              ["Data", "products.json (CRUD endpoints)"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-2xl border border-white/10 bg-black/30 p-4"
              >
                <div className="text-xs font-extrabold text-zinc-200">{k}</div>
                <div className="mt-1 text-sm text-zinc-300">{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SIDE CARD */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
          <div className="text-xs text-zinc-400">Playmanity</div>
          <h3 className="mt-1 text-lg font-extrabold">Key Features</h3>

          <div className="mt-4 grid gap-3">
            {[
              ["Catalog from API", "Products are fetched from /api/products."],
              ["Cart", "Add/remove/update quantities + total calculation."],
              ["Login", "API login + sessions."],
              ["CRUD", "Create/Update/Delete products (admin only)."],
            ].map(([t, d]) => (
              <div
                key={t}
                className="rounded-2xl border border-white/10 bg-black/30 p-4"
              >
                <div className="font-extrabold">{t}</div>
                <div className="mt-1 text-sm text-zinc-300">{d}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
            ✅ This project follows modern frontend architecture: SPA + routing + components + services + models + async.
          </div>
        </div>
      </div>
    </Layout>
  );
}
