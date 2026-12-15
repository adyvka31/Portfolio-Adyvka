import { ViteReactSSG } from "vite-react-ssg";
import { createRoot as createClientRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes.jsx";
import "./index.css";

const ROUTER_FUTURE = {
  v7_relativeSplatPath: true,
  v7_fetcherPersist: true,
  v7_normalizeFormMethod: true,
  v7_partialHydration: true,
  v7_skipActionErrorRevalidation: true,
  v7_startTransition: true,
};

let isSpaFallbackMismatch = false;

// Mencegah vite-react-ssg melakukan fetch static-loader-data-manifest-*.json
// Seluruh data portofolio dibundel secara statis di modul JS (bukan via data loaders).
// Pre-setting manifest ini mencegah error 404 HTML:
// "SyntaxError: Unexpected token '<', '<!DOCTYPE '... is not valid JSON"
// saat rotasi hash build/deploy atau transisi client-side.
if (typeof window !== "undefined") {
  window.__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__ =
    window.__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__ || {};
  window.__VITE_REACT_SSG_STATIC_LOADER_DATA__ =
    window.__VITE_REACT_SSG_STATIC_LOADER_DATA__ || {};

  // Auto-reload saat ada chunk deployment baru (mencegah error "Failed to fetch dynamically imported module")
  window.addEventListener("vite:preloadError", (event) => {
    event.preventDefault();
    const lastReload = sessionStorage.getItem("app_chunk_reload_time");
    const now = Date.now();
    if (!lastReload || now - parseInt(lastReload, 10) > 10000) {
      sessionStorage.setItem("app_chunk_reload_time", String(now));
      window.location.reload();
    }
  });
  // Service Worker Registration untuk Offline Mode dan Pemuatan Instan 0ms
  if (import.meta.env.PROD && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }

  // Prevent React hydration mismatch (#418) when SPA fallback serves pre-rendered index.html (/)
  // for non-prerendered routes (/404 or unknown slugs).
  const rootEl = document.getElementById("root");
  const canonicalHref = document
    .querySelector('link[rel="canonical"]')
    ?.getAttribute("href");
  if (rootEl && rootEl.hasChildNodes() && canonicalHref) {
    try {
      const normalize = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
      const canonicalPath = normalize(
        new URL(canonicalHref, window.location.origin).pathname,
      );
      const currentPath = normalize(window.location.pathname);
      if (canonicalPath !== currentPath) {
        isSpaFallbackMismatch = true;
        rootEl.innerHTML = "";
        const router = createBrowserRouter(routes, { future: ROUTER_FUTURE });
        createClientRoot(rootEl).render(<RouterProvider router={router} future={{ v7_startTransition: true }} />);
      }
    } catch {
      // Ignore malformed canonical attribute
    }
  }
}

// ViteReactSSG otomatis membungkus aplikasi dengan Data Router
export const createRoot = isSpaFallbackMismatch
  ? undefined
  : ViteReactSSG({
      routes,
      future: ROUTER_FUTURE,
    });
