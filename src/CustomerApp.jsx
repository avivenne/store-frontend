import React from 'react';
import CustomerView from './CustomerView';

function CustomerApp() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to Our Store!</h1>
      <CustomerView />
    </div>
  );
}

export default CustomerApp;