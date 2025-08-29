import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:3000/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products!', error);
    }
  };

  const handleDelete = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to delete ${productName}?`)) {
      try {
        await axios.delete(`http://localhost:3000/products/${productId}`);
        // Refresh the list after successful deletion
        fetchProducts();
        alert('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product.');
      }
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h3>Admin Product Management</h3>
      <ul style={{ listStyleType: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products.map((product) => (
          <li key={product.product_id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', position: 'relative' }}>
            <img 
              src={product.product_image} 
              alt={product.product_name} 
              style={{ width: '100%', height: '200px', borderRadius: '4px', marginBottom: '10px', objectFit: 'cover' }} 
            />
            <h4 style={{ margin: '0 0 10px 0', textAlign: 'center' }}>{product.product_name}</h4>
            <div style={{ position: 'absolute', top: '5px', right: '5px' }}>
              <button 
                onClick={() => handleDelete(product.product_id, product.product_name)}
                style={{ 
                  backgroundColor: '#dc3545', 
                  color: 'white', 
                  border: 'none', 
                  padding: '5px 10px', 
                  borderRadius: '4px', 
                  cursor: 'pointer',
                  fontSize: '0.8em',
                  opacity: 0.8,
                  transition: 'opacity 0.2s ease',
                }}
                onMouseOver={(e) => e.currentTarget.style.opacity = 1}
                onMouseOut={(e) => e.currentTarget.style.opacity = 0.8}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;