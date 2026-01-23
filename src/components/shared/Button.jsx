import React from 'react';
import '../../Styles/variables.css';
import './Button.css';

const Button = ({ children, variant = 'primary', size = 'medium', onClick, type = 'button', ...props }) => {
  const buttonClass = `btn btn-${variant} btn-${size}`;
  
  return (
    <button 
      className={buttonClass} 
      onClick={onClick} 
      type={type}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;