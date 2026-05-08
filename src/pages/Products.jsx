import { useState } from "react";
import { products } from "../data/products";

function Products() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    return matchSearch && matchCategory;
  });

  const openWhatsApp = (product) => {
    const phone = "255616161452"; // 🔴 REPLACE

    const message = `🏗️ Hello, I am interested in your product:

📦 Product: ${product.name}
📄 Description: ${product.description}

Please provide availability and full details.`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* HEADER */}
      <h1 className="text-4xl font-bold text-center text-gray-800">
        Our Construction Products
      </h1>

      <p className="text-center text-gray-500 mt-2">
        Quality materials for strong and lasting construction
      </p>

      {/* SEARCH + FILTER (UPGRADED) */}
      <div className="flex flex-col md:flex-row gap-3 mt-8">

        {/* SEARCH */}
        <input
          className="w-full md:w-1/2 border border-gray-300 p-3 rounded-lg
                     text-gray-800 placeholder-gray-400
                     focus:outline-none focus:ring-2 focus:ring-green-500
                     bg-white shadow-sm"
          placeholder="🔍 Search products..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* FILTER */}
        <select
          value={category}
          className="border p-3 rounded-lg focus:ring-2 focus:ring-green-500"
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Products</option>
          <option value="cement">Cement</option>
          <option value="other">Other Materials</option>
        </select>
      </div>

      {/* RESULTS */}
      <div className="mt-6 text-gray-600">
        Showing <b>{filtered.length}</b> products
      </div>

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <div className="text-center mt-10 text-gray-500">
          😢 No products found. Try another search.
        </div>
      )}

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6 mt-6">

        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white border rounded-xl shadow-sm
                       hover:shadow-xl hover:-translate-y-1
                       transition duration-300 overflow-hidden"
          >

            {/* IMAGE */}
            <img
              src={p.image}
              alt={p.name}
              className="h-44 w-full object-cover cursor-pointer"
              onClick={() => setSelected(p)}
            />

            {/* CONTENT */}
            <div className="p-4">

              {/* CATEGORY BADGE */}
              <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                {p.category.toUpperCase()}
              </span>

              <h2 className="text-lg font-bold mt-2 text-gray-800">
                {p.name}
              </h2>

              <p className="text-gray-600 text-sm mt-1">
                {p.description}
              </p>

              {/* GRADES */}
              {p.grades && (
                <div className="flex gap-2 mt-2">
                  {p.grades.map((g, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-100 rounded text-xs"
                    >
                      Grade {g}
                    </span>
                  ))}
                </div>
              )}

              {/* BUTTON */}
              <button
                onClick={() => openWhatsApp(p)}
                className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg
                           hover:bg-green-700 transition"
              >
                📲 Request on WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-xl">

            <img
              src={selected.image}
              className="w-full h-44 object-cover rounded"
            />

            <h2 className="text-xl font-bold mt-3">
              {selected.name}
            </h2>

            <p className="text-gray-600 mt-2">
              {selected.description}
            </p>

            {selected.grades && (
              <div className="mt-3">
                <p className="font-semibold">Available Grades:</p>
                <div className="flex gap-2 mt-1">
                  {selected.grades.map((g, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-100 rounded text-sm"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => openWhatsApp(selected)}
              className="mt-5 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              📲 Contact on WhatsApp
            </button>

            <button
              onClick={() => setSelected(null)}
              className="mt-2 w-full bg-red-500 text-white py-2 rounded"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Products;