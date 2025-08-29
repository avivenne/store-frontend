import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import CustomerView from './CustomerView';
import Header from './Header';
import Footer from './Footer';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [refreshList, setRefreshList] = useState(0); 

  const handleProductAdded = () => {
    setRefreshList(prev => prev + 1);
  };

  return (
    <div>
      <Header
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        password={password}
        setPassword={setPassword}
      />
      <main style={{ marginTop: '80px', marginBottom: '80px' }}>
        {isLoggedIn ? (
          <>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ display: 'inline' }}>Admin Dashboard</h2>
            </div>
            <ProductForm onProductAdded={handleProductAdded} />
            <ProductList key={refreshList} />
          </>
        ) : (
          <>
            <h2>Customer View</h2>
            <CustomerView />
            
            <hr style={{ margin: '40px 0' }} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;