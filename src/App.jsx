import { useEffect, useState } from "react";
import "./App.css";
import ShowProducts from "./components/show-product.jsx";
import Pagination from "./components/paginations.jsx";

const baseUrl = "https://api.freeapi.app/api/v1/public/randomproducts";
const pageItems = 12;

function App() {
  const [products, setProducts] = useState(null);
  const [status, setStatus] = useState("loading");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadedImages, setLoadedImages] = useState({});
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setStatus("loading");
      const url = `${baseUrl}?page=${currentPage}&limit=${pageItems}`;

      try {
        const response = await fetch(url, {
          method: "GET",
          headers: { accept: "application/json" },
          signal: controller.signal,
        });

        const apiData = await response.json();
        const productData = apiData?.data ?? {};

        setProducts(productData.data ?? []);
        setTotalPages(productData.totalPages ?? 1);
        setLoadedImages({});
        setStatus("success");
        setShowToast(true);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }
        setStatus("error");
      }
    }

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, [currentPage]);

  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 2200);
    return () => clearTimeout(timer);
  }, [showToast]);

  if (status === "loading") {
    return (
      <main className="state-shell">
        <div className="state-card">
          <svg
            className="state-icon loading-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <path d="M8 8h8M8 12h6M8 16h4" />
          </svg>
          <h2>Collecting products...</h2>
          <p>Pulling fresh items from catalog.</p>
          <div className="loader-bar">
            <span></span>
          </div>
        </div>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="state-shell">
        <div className="state-card error-state">
          <svg className="state-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3L2 21h20L12 3z" />
            <path d="M12 9v5" />
            <circle cx="12" cy="17" r="1" />
          </svg>
          <h2>Catalog unavailable</h2>
          <p>
            Could not fetch products right now. Please refresh and try again.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Marketplace Explorer</p>
        <h1 className="app-title">Random Product Listing</h1>
        <p className="page-indicator">
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </p>
      </header>

      {showToast ? (
        <div className="toast success-toast" role="status" aria-live="polite">
          <svg className="toast-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 7L10 17l-5-5" />
          </svg>
          Products loaded successfully
        </div>
      ) : null}

      {products !== null ? (
        <ShowProducts
          products={products}
          loadedImages={loadedImages}
          setLoadedImages={setLoadedImages}
        />
      ) : null}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}

export default App;
