"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API = "http://localhost:5000/api";

export default function DashboardPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }

    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch(`${API}/products`, { headers }).then((r) => r.json()),
      fetch(`${API}/orders`, { headers }).then((r) => r.json()),
    ])
      .then(([productData, orderData]) => {
        setProducts(Array.isArray(productData) ? productData : []);
        setOrders(Array.isArray(orderData) ? orderData : []);
      })
      .catch(() => setError("Could not load data. Is the backend running?"));
  }, [router]);

  const lowStock = products.filter((p) => p.stock <= p.lowStockLevel);
  const totalSales = orders.reduce((sum, o) => sum + Number(o.total), 0);

  function logout() {
    localStorage.removeItem("token");
    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">NexaERP Dashboard</h1>
          <button
            onClick={logout}
            className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
          >
            Log out
          </button>
        </div>

        {error && <p className="mb-4 rounded bg-red-50 p-3 text-red-600">{error}</p>}

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card title="Products" value={products.length} color="from-indigo-500 to-blue-500" />
          <Card title="Low stock" value={lowStock.length} color="from-orange-500 to-red-500" />
          <Card title="Total sales" value={`ETB ${totalSales.toFixed(2)}`} color="from-green-500 to-teal-500" />
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Products</h2>
          <table className="w-full text-left text-sm text-gray-800">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="py-2">SKU</th>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="py-2">{p.sku}</td>
                  <td>{p.name}</td>
                  <td>{Number(p.price).toFixed(2)}</td>
                  <td className={p.stock <= p.lowStockLevel ? "font-bold text-red-600" : ""}>
                    {p.stock}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

function Card({ title, value, color }) {
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${color} p-6 text-white shadow`}>
      <p className="text-sm opacity-90">{title}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}