import React from 'react';
import '../../Styles/variables.css';
import Card from '../Shared/Card';
import './TestimonialCard.css';

const TestimonialCard = ({ testimonial }) => {
  return (
    <Card className="testimonial-card">
      <div className="testimonial-rating">
        {'⭐'.repeat(testimonial.rating)}
      </div>
      <p className="testimonial-text">"{testimonial.text}"</p>
      <div className="testimonial-author">
        <div className="author-avatar">
          {testimonial.name.charAt(0)}
        </div>
        <div className="author-info">
          <h4 className="author-name">{testimonial.name}</h4>
          <p className="author-location">{testimonial.location}</p>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;