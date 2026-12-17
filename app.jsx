import { useState } from "react";

const products = [
  { id: 1, name: "Wireless Headphones", price: 79.99, category: "Electronics" },
  { id: 2, name: "Ceramic Coffee Mug", price: 14.5, category: "Home" },
  { id: 3, name: "Everyday Backpack", price: 49.0, category: "Accessories" },
  { id: 4, name: "Desk Lamp", price: 32.75, category: "Home" },
  { id: 5, name: "Bluetooth Speaker", price: 45.99, category: "Electronics" },
  { id: 6, name: "Cotton T-Shirt", price: 24.0, category: "Clothing" },
];

const categories = ["All categories", ...new Set(products.map((product) => product.category))];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");

  const filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory =
      category === "All categories" || product.category === category;

    return matchesName && matchesCategory;
  });

  return (
    <main className="page">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #f5f7fb; color: #172033; font-family: system-ui, sans-serif; }
        .page { max-width: 1080px; margin: 0 auto; padding: 48px 24px; }
        h1 { margin: 0 0 8px; font-size: 2rem; }
        .subtitle { margin: 0; color: #667085; }
        .filters { display: flex; gap: 12px; margin: 28px 0 24px; }
        .filters input, .filters select { min-height: 44px; padding: 0 12px; border: 1px solid #d0d5dd; border-radius: 8px; background: white; color: inherit; font: inherit; }
        .filters input { flex: 1; min-width: 0; }
        .filters input:focus, .filters select:focus { outline: 2px solid #8b9cf7; outline-offset: 1px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
        .card { padding: 20px; border: 1px solid #e4e7ec; border-radius: 12px; background: white; }
        .card h2 { margin: 0 0 10px; font-size: 1.1rem; }
        .price { margin: 0 0 14px; font-size: 1.25rem; font-weight: 700; }
        .category { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #eef2ff; color: #4338ca; font-size: .85rem; }
        .empty { padding: 32px 16px; border: 1px dashed #cbd5e1; border-radius: 12px; color: #667085; text-align: center; }
        @media (max-width: 560px) { .page { padding: 32px 16px; } .filters { flex-direction: column; } }
      `}</style>
      <header>
        <h1>Our Products</h1>
        <p className="subtitle">Browse our collection and find something you love.</p>
      </header>

      <section className="filters" aria-label="Product filters">
        <input
          type="search"
          aria-label="Search products by name"
          placeholder="Search products by name..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </section>

      {filteredProducts.length > 0 ? (
        <section className="grid" aria-label="Products">
          {filteredProducts.map((product) => (
            <article className="card" key={product.id}>
              <h2>{product.name}</h2>
              <p className="price">${product.price.toFixed(2)}</p>
              <span className="category">{product.category}</span>
            </article>
          ))}
        </section>
      ) : (
        <p className="empty" role="status">
          No products match your search and category.
        </p>
      )}
    </main>
  );
}