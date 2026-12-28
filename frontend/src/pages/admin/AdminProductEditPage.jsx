import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Sparkles, Image, Check } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import Loader from '../../components/common/Loader';
import api from '../../services/api';

const AdminProductEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    brand: 'ModeLane Atelier',
    category: 'Men',
    subCategory: 'Apparel',
    description: '',
    price: 99.0,
    discountPrice: 0,
    countInStock: 15,
    images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800'],
    sizes: 'S, M, L, XL',
    colors: 'Black, White, Charcoal',
    isFeatured: false,
  });

  const [imageInput, setImageInput] = useState('');

  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        try {
          const { data } = await api.get(`/products/${id}`);
          const p = data.product;
          setFormData({
            name: p.name || '',
            brand: p.brand || 'ModeLane Atelier',
            category: p.category || 'Men',
            subCategory: p.subCategory || 'Apparel',
            description: p.description || '',
            price: p.price || 0,
            discountPrice: p.discountPrice || 0,
            countInStock: p.countInStock || 0,
            images: p.images || [],
            sizes: p.sizes?.join(', ') || 'S, M, L, XL',
            colors: p.colors?.join(', ') || 'Black, White',
            isFeatured: p.isFeatured || false,
          });
        } catch (err) {
          console.error('Failed to load product:', err);
          setErrorMsg('Failed to load product details.');
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEditMode]);

  const handleAddImage = () => {
    if (imageInput.trim()) {
      setFormData({
        ...formData,
        images: [...formData.images, imageInput.trim()],
      });
      setImageInput('');
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, idx) => idx !== indexToRemove),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSaving(true);

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        discountPrice: Number(formData.discountPrice) || 0,
        countInStock: Number(formData.countInStock),
        sizes: formData.sizes.split(',').map((s) => s.trim()).filter(Boolean),
        colors: formData.colors.split(',').map((c) => c.trim()).filter(Boolean),
      };

      if (isEditMode) {
        await api.put(`/admin/products/${id}`, payload);
      } else {
        await api.post('/admin/products', payload);
      }

      navigate('/admin/products');
    } catch (err) {
      console.error('Failed to save product:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to save product changes.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Product Editor" subtitle="Loading piece details...">
        <Loader text="Retrieving product attributes..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title={isEditMode ? 'Edit Catalog Piece' : 'Create New Collection Piece'}
      subtitle={isEditMode ? `Updating SKU ID: ${id}` : 'Fill in the specifications to publish a new piece.'}
    >
      <div className="max-w-4xl">
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-2 text-xs text-stone-500 hover:text-stone-900 mb-6 font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Product Inventory</span>
        </Link>

        {errorMsg && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-md">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl border border-stone-200 shadow-sm space-y-6 text-xs">
          {/* Section 1: Core Details */}
          <div>
            <h3 className="font-editorial text-base font-bold text-stone-900 pb-3 border-b border-stone-100">
              Basic Specification
            </h3>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-stone-700 font-semibold mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Double-Faced Cashmere Trench Coat"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Brand Name *</label>
                <input
                  type="text"
                  required
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Category Department *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 font-medium"
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Outerwear">Outerwear</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Footwear">Footwear</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-stone-700 font-semibold mb-1">Description *</label>
                <textarea
                  rows="4"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide details about fabric, silhouette, lining, origins..."
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Section 2: Pricing & Stock */}
          <div className="pt-4 border-t border-stone-100">
            <h3 className="font-editorial text-base font-bold text-stone-900 pb-3 border-b border-stone-100">
              Pricing & Stock Levels
            </h3>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">Regular Price ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Sale / Discount Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.discountPrice}
                  onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Inventory Quantity *</label>
                <input
                  type="number"
                  required
                  value={formData.countInStock}
                  onChange={(e) => setFormData({ ...formData, countInStock: e.target.value })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Variants (Sizes & Colors) */}
          <div className="pt-4 border-t border-stone-100">
            <h3 className="font-editorial text-base font-bold text-stone-900 pb-3 border-b border-stone-100">
              Variants & Options
            </h3>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">
                  Sizes (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.sizes}
                  onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                  placeholder="e.g. S, M, L, XL"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">
                  Colors (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.colors}
                  onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                  placeholder="e.g. Camel, Noir, Oatmeal"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Imagery */}
          <div className="pt-4 border-t border-stone-100">
            <h3 className="font-editorial text-base font-bold text-stone-900 pb-3 border-b border-stone-100">
              Imagery & Galleries
            </h3>

            <div className="mt-4 space-y-3">
              <div className="flex gap-2">
                <input
                  type="url"
                  value={imageInput}
                  onChange={(e) => setImageInput(e.target.value)}
                  placeholder="Paste high-res Unsplash image URL..."
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="px-4 py-2 bg-stone-900 text-white rounded-md font-semibold hover:bg-stone-800"
                >
                  Add
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 pt-2">
                {formData.images.map((url, idx) => (
                  <div key={idx} className="relative aspect-[3/4] bg-stone-100 rounded-md overflow-hidden border">
                    <img src={url} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 bg-stone-900 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Signature Feature Toggle */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
            <div>
              <span className="font-semibold text-stone-800 block">Signature Showcase Item</span>
              <span className="text-stone-500 text-[11px]">Display this piece in the home page master curation slider</span>
            </div>
            <input
              type="checkbox"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="w-5 h-5 accent-stone-900 cursor-pointer"
            />
          </div>

          {/* Save Button */}
          <div className="pt-6 border-t border-stone-200 flex justify-end gap-4">
            <Link
              to="/admin/products"
              className="px-6 py-3 border border-stone-300 rounded-md font-semibold text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-md font-semibold uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Publishing...' : 'Save & Publish Product'}</span>
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminProductEditPage;
