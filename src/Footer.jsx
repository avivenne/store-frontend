import React from 'react';
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <div style={thanksStyle}>
        <p>Thank you for visiting our store! We appreciate your business.</p>
      </div>
      <div style={cooperateStyle}>

        <p>We are open to new partnerships. Contact us for business inquiries.</p>
      </div>
      <div style={contactInfoStyle}>
        <a href="mailto:avivenne52@gmail.com" style={contactItemStyle}>
          <FaEnvelope style={iconStyle} />
          <span>contact@mystore.com</span>
        </a>
        <a href="https://wa.me/+212628864977" style={contactItemStyle} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp style={iconStyle} />
          <span>+212628864977</span>
        </a>
        <a href="tel:+212628864977" style={contactItemStyle}>
          <FaPhone style={iconStyle} />
          <span>+212628864977</span>
        </a>
      </div>
    </footer>
  );
};

const footerStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'center', // Changed from 'flex-start' to 'center'
  padding: '5px 10px', // Reduced from '10px'
  backgroundColor: '#333',
  color: '#fff',
  marginTop: '5px', // Reduced from '8px'
  fontSize: '0.9em'
};


const thanksStyle = {
  flex: '1',
};

const cooperateStyle = {
  flex: '1',
};

const contactInfoStyle = {
  flex: '1',
  display: 'flex',
  flexDirection: 'row', // Changed from 'column'
  gap: '10px',
  alignItems: 'center', // Aligns contact items
};

const contactItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '5px', // Reduced from 8px
  textDecoration: 'none',
  color: '#fff',
};

const iconStyle = {
  color: '#25D366',
};

export default Footer;