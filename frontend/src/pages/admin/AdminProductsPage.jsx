import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Package, AlertCircle } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import Loader from '../../components/common/Loader';
import api from '../../services/api';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products?limit=100');
      setProducts(data.products);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to remove "${name}" from the catalog?`)) {
      return;
    }

    setDeletingId(id);
    try {
      await api.delete(`/admin/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete product.');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout
      title="Product Inventory Management"
      subtitle="Create, edit, restock, or remove catalog pieces."
    >
      {/* Search & Add New Product Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="relative max-w-sm w-full">
          <input
            type="text"
            placeholder="Search products by title, category, brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-stone-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-stone-900"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>

        <Link
          to="/admin/products/new"
          className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-md text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-colors self-start shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {loading ? (
        <Loader text="Loading product inventory records..." />
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-xl border border-stone-200 p-12 text-center text-xs text-stone-500">
          No matching products found in inventory.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-stone-50/80 border-b border-stone-200 text-stone-500 font-semibold uppercase tracking-wider">
                  <th className="py-3.5 px-6">Product</th>
                  <th className="py-3.5 px-4">Department</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Inventory</th>
                  <th className="py-3.5 px-4">Rating</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredProducts.map((product) => (
                  <tr key={product._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-4 px-6 flex items-center gap-3.5">
                      <img
                        src={product.images?.[0]}
                        alt={product.name}
                        className="w-10 h-14 object-cover rounded bg-stone-100 flex-shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-stone-900 text-sm">{product.name}</p>
                        <p className="text-[11px] text-stone-400">{product.brand}</p>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-stone-700 font-medium">
                      {product.category}
                    </td>

                    <td className="py-4 px-4 font-mono font-bold text-stone-900">
                      ${product.price.toFixed(2)}
                      {product.discountPrice > 0 && (
                        <span className="block text-[10px] text-amber-700">
                          Sale: ${product.discountPrice.toFixed(2)}
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      {product.countInStock > 0 ? (
                        <span className="font-mono font-semibold text-emerald-700">
                          {product.countInStock} in stock
                        </span>
                      ) : (
                        <span className="font-semibold text-rose-700 text-[11px] uppercase">
                          Out of Stock
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-4 text-stone-600 font-medium">
                      ★ {product.rating.toFixed(1)} ({product.numReviews})
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          to={`/admin/products/${product._id}/edit`}
                          className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded transition-colors"
                          title="Edit product"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => handleDelete(product._id, product.name)}
                          disabled={deletingId === product._id}
                          className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors disabled:opacity-30"
                          title="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminProductsPage;
