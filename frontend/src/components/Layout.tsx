import * as React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";

type LayoutProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default function Layout({
  title,
  subtitle,
  children,
}: LayoutProps) {
  const location = useLocation();

  // hide navbar on login page
  const hideNavbar =
    location.pathname === "/" || location.pathname === "/login";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {!hideNavbar && <Navbar />}

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Page header */}
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-zinc-400 max-w-2xl">
              {subtitle}
            </p>
          )}
        </header>

        {/* Page content */}
        <section>{children}</section>
      </main>
    </div>
  );
}
