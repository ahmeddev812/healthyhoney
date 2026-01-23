import React from 'react';
import '../../Styles/variables.css';
import './Card.css';

const Card = ({ children, className = '', hover = true, ...props }) => {
  const cardClass = `card ${hover ? 'card-hover' : ''} ${className}`;
  
  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  );
};

export default Card;