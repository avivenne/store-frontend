import React, { useState } from 'react';
import { FaShoppingCart, FaWhatsapp, FaEnvelope, FaPhone, FaUserShield } from 'react-icons/fa';

const Header = ({ isLoggedIn, setIsLoggedIn, password, setPassword }) => {
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const handleLogin = () => {
    if (password === 'admin123') {
      setIsLoggedIn(true);
      setPassword('');
      setShowAdminPanel(false);
    } else {
      alert('Incorrect password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowAdminPanel(false);
  };

  return (
    <header style={headerStyle}>
      {/* Site Name and Logo */}
      <div style={logoContainerStyle}>
        <h1 style={siteNameStyle}>My Store</h1>
      </div>

      {/* Navigation and Action Items */}
      <nav style={navStyle}>
        {/* Contact Info (simplified) */}
        <div style={contactGroupStyle}>
          <a href="mailto:avivenne52@gmail.com" style={contactItemStyle}>
            <FaEnvelope style={iconStyle} />
          </a>
          <a href="https://wa.me/+212628864977" style={contactItemStyle} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp style={iconStyle} />
          </a>
          <a href="tel:+212628864977" style={contactItemStyle}>
            <FaPhone style={iconStyle} />
          </a>
        </div>

        {/* Admin and Basket */}
        <div style={actionGroupStyle}>
          <div
            onClick={() => setShowAdminPanel(!showAdminPanel)}
            style={adminButtonStyle}
          >
            <FaUserShield style={iconStyle} />
            <span>Admin</span>
          </div>
          <div style={contactItemStyle}>
            <FaShoppingCart style={iconStyle} />
            <span>Basket</span>
          </div>
        </div>

        {/* Admin Login/Logout Card */}
        {showAdminPanel && (
          <div style={adminCardStyle}>
            {isLoggedIn ? (
              // Logout view
              <>
                <h4>Welcome, Admin!</h4>
                <button onClick={handleLogout} style={logoutButtonStyle}>
                  Logout
                </button>
              </>
            ) : (
              // Login view
              <>
                <h4>Admin Login</h4>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={inputStyle}
                />
                <button onClick={handleLogin} style={loginButtonStyle}>
                  Login
                </button>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

// ---


//Here's the refined CSS for a more modern appearance.
const headerStyle = {
  position: 'fixed',
  top: 10,
  width: '100%',  
  backgroundColor: '#f8f9fa',
  display: 'flex',  
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 20px',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  zIndex: 1000, 
  boxSizing: 'border-box',  
  borderBottom: '2px solid #e9ecef',
  height: '60px',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  transition: 'background-color 0.3s ease',
  backdropFilter: 'saturate(180%) blur(20px)',
  WebkitBackdropFilter: 'saturate(180%) blur(20px)',
  borderRadius: '0 0 10px 10px',
  animation: 'fadeInDown 0.5s ease',
  '@keyframes fadeInDown': {
    '0%': { opacity: 0, transform: 'translateY(-20px)' },
    '100%': { opacity: 1, transform: 'translateY(0)' },
  },  

    

};

const logoContainerStyle = {
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1.5rem',
  color: '#343a40',
  textDecoration: 'none',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  letterSpacing: '1px',
};
const siteNameStyle = {
  margin: 0,
};
const navStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  position: 'relative',
};
const contactGroupStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
};
const actionGroupStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
};
const contactItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
  color: '#343a40',
  textDecoration: 'none',
  fontSize: '1.2rem',
  cursor: 'pointer',
  transition: 'color 0.3s ease',
};

const iconStyle = {
  fontSize: '1.5rem',
};
const adminButtonStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
  color: '#343a40',
  cursor: 'pointer',
  fontSize: '1.2rem',
  transition: 'color 0.3s ease',
};
const adminCardStyle = {
  position: 'absolute',
  top: '60px',
  right: '0',
  backgroundColor: '#ffffff',
  border: '1px solid #dee2e6',
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  padding: '20px',
  width: '250px',
  zIndex: 1000,
};
const inputStyle = {
  width: '100%',
  padding: '8px',
  margin: '10px 0',
  borderRadius: '4px',
  border: '1px solid #ced4da',
  fontSize: '1rem',
};
const loginButtonStyle = {
  width: '100%',
  padding: '10px',
  backgroundColor: '#28a745',
  color: '#ffffff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '1rem',
  transition: 'background-color 0.3s ease',
};
const logoutButtonStyle = {
  width: '100%',
  padding: '10px',
  backgroundColor: '#dc3545',
  color: '#ffffff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '1rem',
  transition: 'background-color 0.3s ease',
};
export default Header;
//---
// The Header component includes site name, contact icons, a shopping cart, and an admin login/logout panel.

// The admin panel toggles visibility and allows login with a preset password.
// Styling is done inline for simplicity, but can be moved to a separate CSS file if preferred.
// The component uses React Icons for visual elements.
// The admin password is hardcoded as 'admin123' for demonstration purposes.
// In a production environment, implement secure authentication methods.
// The Header component includes site name, contact icons, a shopping cart, and an admin login/logout panel.
// The admin panel toggles visibility and allows login with a preset password.
// Styling is done inline for simplicity, but can be moved to a separate CSS file if preferred.
// The component uses React Icons for visual elements.
// The admin password is hardcoded as 'admin123' for demonstration purposes.
// In a production environment, implement secure authentication methods.
// The Header component includes site name, contact icons, a shopping cart, and an admin login/logout panel.
// The admin panel toggles visibility and allows login with a preset password.
// Styling is done inline for simplicity, but can be moved to a separate CSS file if preferred.
// The component uses React Icons for visual elements.
// The admin password is hardcoded as 'admin123' for demonstration purposes.
// In a production environment, implement secure authentication methods.
// The Header component includes site name, contact icons, a shopping cart, and an admin login/logout panel.
// The admin panel toggles visibility and allows login with a preset password.
// Styling is done inline for simplicity, but can be moved to a separate CSS file if preferred.
// The component uses React Icons for visual elements.
// The admin password is hardcoded as 'admin123' for demonstration purposes.

// In a production environment, implement secure authentication methods.
// The Header component includes site name, contact icons, a shopping cart, and an admin login/logout panel.
// The admin panel toggles visibility and allows login with a preset password.
// Styling is done inline for simplicity, but can be moved to a separate CSS file if preferred.

