import React from 'react';
import '../../Styles/variables.css';
import Card from '../Shared/Card';
import Button from '../Shared/Button';
import './ProductCard.css';


const ProductCard = ({ product }) => {
  return (
    <Card className="product-card">
      <div className="product-image">
        <img 
          src={product.image}
          alt={product.name} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23FFB347"><rect width="100" height="100"/><text x="50" y="50" font-family="Arial" font-size="12" fill="white" text-anchor="middle" dy=".3em">🍯</text></svg>';
          }}
        />
      </div>
      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <Button variant="primary" size="small">Add to Cart</Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;