import React from 'react';
import ProductCard from '../components/Widgets/ProductCard.jsx';
import '../styles/variables.css';
import '../styles/sections.css';

// IMPORT YOUR IMAGES HERE
import honeyWildflower from '../assets/images/honey-wildflower.png';
import honeyCitrus from '../assets/images/honey-citrus.png';
import honeyManuka from '../assets/images/honey-manuka.png';
import honeyLavender from '../assets/images/honey-lavender.png';
import honeyBuckwheat from '../assets/images/honey-buckwheat.png';
import honeyAcacia from '../assets/images/honey-acacia.png';

function Products() {
  const products = [
    {
      id: 1,
      name: 'Wildflower Honey',
      description: 'Rich, aromatic honey from wildflowers in organic meadows.',
      price: 18.99,
      image: honeyWildflower  
    },
    {
      id: 2,
      name: 'Citrus Blossom Honey',
      description: 'Light, citrusy honey with hints of orange and lemon blossoms.',
      price: 21.99,
      image: honeyCitrus  
    },
    {
      id: 3,
      name: 'Manuka Honey',
      description: 'Premium honey from New Zealand with exceptional health benefits.',
      price: 34.99,
      image: honeyManuka  
    },
    {
      id: 4,
      name: 'Lavender Honey',
      description: 'Delicate floral honey with soothing lavender undertones.',
      price: 19.99,
      image: honeyLavender  
    },
    {
      id: 5,
      name: 'Buckwheat Honey',
      description: 'Dark, robust honey rich in antioxidants and minerals.',
      price: 22.99,
      image: honeyBuckwheat  
    },
    {
      id: 6,
      name: 'Acacia Honey',
      description: 'Light, clear honey with a mild, sweet flavor.',
      price: 17.99,
      image: honeyAcacia  
    }
  ];

  return (
    <section id="products" className="section products-section">
      <div className="container">
        <h2 className="section-title">Our Premium Honey</h2>
        <p className="section-subtitle">
          Each variety is carefully harvested and packaged to preserve its natural goodness.
        </p>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;