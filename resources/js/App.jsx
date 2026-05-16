import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import '../css/app.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const apiBaseUrl = 'http://localhost:8000/api';

  // Fetch all products
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${apiBaseUrl}/products`);
      setProducts(response.data.data);
    } catch (err) {
      setError('Failed to fetch products. Make sure Laravel server is running on http://localhost:8000');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle create product
  const handleCreateProduct = async (formData) => {
    try {
      const response = await axios.post(`${apiBaseUrl}/products`, formData);
      setProducts([...products, response.data.data]);
      setShowForm(false);
      alert('Product created successfully!');
    } catch (err) {
      console.error('Error creating product:', err);
      alert('Error creating product: ' + (err.response?.data?.message || err.message));
    }
  };

  // Handle update product
  const handleUpdateProduct = async (formData) => {
    if (!editingProduct) return;
    try {
      const response = await axios.put(
        `${apiBaseUrl}/products/${editingProduct.id}`,
        formData
      );
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? response.data.data : p))
      );
      setEditingProduct(null);
      setShowForm(false);
      alert('Product updated successfully!');
    } catch (err) {
      console.error('Error updating product:', err);
      alert('Error updating product: ' + (err.response?.data?.message || err.message));
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }
    try {
      await axios.delete(`${apiBaseUrl}/products/${productId}`);
      setProducts(products.filter((p) => p.id !== productId));
      alert('Product deleted successfully!');
    } catch (err) {
      console.error('Error deleting product:', err);
      alert('Error deleting product: ' + (err.response?.data?.message || err.message));
    }
  };

  // Handle edit click
  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Handle close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📦 Product Management CRUD</h1>
        <p>A simple Laravel & React CRUD Application</p>
      </header>

      <main className="app-main">
        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Action Buttons */}
        <div className="actions-section">
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingProduct(null);
              setShowForm(!showForm);
            }}
          >
            {showForm ? '❌ Cancel' : '➕ Add New Product'}
          </button>
          <button className="btn btn-secondary" onClick={fetchProducts}>
            🔄 Refresh
          </button>
        </div>

        {/* Form Section */}
        {showForm && (
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
            onCancel={handleCloseForm}
          />
        )}

        {/* Loading State */}
        {loading && <div className="loading">Loading products...</div>}

        {/* Products List */}
        {!loading && (
          <ProductList
            products={products}
            onEdit={handleEditClick}
            onDelete={handleDeleteProduct}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Laravel CRUD App with React Frontend | Node.js v20</p>
      </footer>
    </div>
  );
}

export default App;
