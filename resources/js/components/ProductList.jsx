import React from 'react';
import '../../css/ProductList.css';

function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products yet</h3>
        <p>Click "Add New Product" to create your first product</p>
      </div>
    );
  }

  return (
    <div className="products-container">
      <h2>Products ({products.length})</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            {product.image && (
              <img src={product.image} alt={product.name} className="product-image" />
            )}
            <div className="product-content">
              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="description">{product.description}</p>
              <div className="product-meta">
                <span className="price">${parseFloat(product.price).toFixed(2)}</span>
                <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
                  Stock: {product.stock}
                </span>
              </div>
              <div className="product-actions">
                <button
                  className="btn btn-edit"
                  onClick={() => onEdit(product)}
                  title="Edit product"
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn btn-delete"
                  onClick={() => onDelete(product.id)}
                  title="Delete product"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
            <div className="product-id">ID: {product.id}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
