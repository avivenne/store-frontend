import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerView = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:3000/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products!', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const openProductModal = (product) => {
    setSelectedProduct(product);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
  };
  
  const whatsappUrl = selectedProduct ? `https://wa.me/?text=Check out this product: ${selectedProduct.product_name} - Price: $${selectedProduct.product_price} - Link: http://localhost:5173/` : '';


  if (loading) {
    return <p>Loading products...</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <ul style={{ listStyleType: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products.map((product) => (
          <li 
            key={product.product_id} 
            onClick={() => openProductModal(product)}
            style={{ 
              border: '1px solid #ddd', 
              padding: '15px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)', 
              cursor: 'pointer' 
            }}
          >
            <img 
              src={product.product_image} 
              alt={product.product_name} 
              style={{ width: '100%', height: '200px', borderRadius: '4px', marginBottom: '10px', objectFit: 'cover' }} 
            />
            <h3 style={{ margin: '0 0 5px 0' }}>{product.product_name}</h3>
            <p style={{ margin: '0 0 10px 0', color: '#555' }}>{product.product_description}</p>
            <p style={{ margin: 0, fontWeight: 'bold', color: '#007bff' }}>درهم{parseFloat(product.product_price).toFixed(2)}</p>
          </li>
        ))}
      </ul>
      
      {selectedProduct && (
        <div 
          onClick={closeProductModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            overflowY: 'auto'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '90%',
              overflowY: 'auto',
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.2)'
            }}
          >
            <button onClick={closeProductModal} style={{ float: 'right', fontSize: '20px', border: 'none', background: 'none', cursor: 'pointer' }}>&times;</button>
            <img 
              src={selectedProduct.product_image}
              alt={selectedProduct.product_name}
              style={{ 
                width: '100%',
                height: 'auto',
                borderRadius: '8px',
                marginBottom: '15px'
              }} 
            />
            <div style={{ padding: '0 10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h2 style={{ margin: 0 }}>{selectedProduct.product_name}</h2>
                    <h3 style={{ margin: 0, color: '#007bff' }}> درهم {parseFloat(selectedProduct.product_price).toFixed(2)}</h3>
                </div>
                <p>{selectedProduct.product_description}</p>
                
                {/* WhatsApp Button */}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', backgroundColor: '#25D366', color: 'white', padding: '10px 15px', borderRadius: '5px', fontWeight: 'bold' }}>
                    <span style={{ fontSize: '24px' }}>&#x1F4AC;</span> تواصل عبر واتساب
                </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerView;