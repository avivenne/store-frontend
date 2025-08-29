import React, { useState } from 'react';
import axios from 'axios';

const ProductForm = ({ onProductAdded }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [file, setFile] = useState(null); 
  const [isUploadingFile, setIsUploadingFile] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = image; 

      if (file) {
        const formData = new FormData();
        formData.append('image', file);
        const uploadResponse = await axios.post('http://localhost:3000/upload', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        imageUrl = uploadResponse.data.imageUrl;
      }

      await axios.post('http://localhost:3000/products', {
        product_name: name,
        product_price: price,
        product_description: description,
        product_image: imageUrl,
      });

      alert('Product added successfully!');
      setName('');
      setPrice('');
      setDescription('');
      setImage('');
      setFile(null);
      setIsUploadingFile(false);
      onProductAdded();
    } catch (error) {
      console.error('There was an error adding the product!', error);
      alert('An error occurred while adding the product.');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #eee', marginBottom: '20px' }}>
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '8px' }}
        />
        <input
          type="number"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ padding: '8px' }}
        />
        <textarea
          placeholder="Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: '8px', minHeight: '80px' }}
        />
        <input
          type="text"
          placeholder="Product Image URL"
          value={image}
          onChange={(e) => {
            setImage(e.target.value);
            if (e.target.value) {
              setFile(null); // Clear file state
            }
          }}
          disabled={isUploadingFile}
          style={{ padding: '8px' }}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setFile(e.target.files[0]);
            if (e.target.files[0]) {
              setIsUploadingFile(true);
              setImage(''); 
            } else {
              setIsUploadingFile(false);
            }
          }}
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>Add</button>
      </form>
    </div>
  );
};

export default ProductForm;