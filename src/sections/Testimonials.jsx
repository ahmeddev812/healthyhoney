import React from 'react';
import TestimonialCard from '../Components/Widgets/TestimonialCard.jsx';
import '../Styles/variables.css';
import '../Styles/sections.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'Portland, OR',
      rating: 5,
      text: 'The Wildflower Honey is absolutely divine! I\'ve been using it in my morning tea and the flavor is incredible. My family loves it!'
    },
    {
      id: 2,
      name: 'Michael Chen',
      location: 'Austin, TX',
      rating: 5,
      text: 'As someone with allergies, I\'ve noticed a significant improvement since I started taking a spoonful of HoneyPure every day. The quality is unmatched.'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      location: 'Miami, FL',
      rating: 5,
      text: 'I\'ve tried many brands, but HoneyPure\'s Citrus Blossom Honey is the best. The flavor is perfect and the customer service is excellent.'
    },
    {
      id: 4,
      name: 'David Wilson',
      location: 'Denver, CO',
      rating: 5,
      text: 'The Manuka honey has been a game-changer for my immune system. Worth every penny for the quality and health benefits.'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      location: 'Seattle, WA',
      rating: 5,
      text: 'I use HoneyPure honey in all my baking. The Lavender Honey gives my desserts a unique floral note that everyone loves.'
    },
    {
      id: 6,
      name: 'James Miller',
      location: 'Chicago, IL',
      rating: 5,
      text: 'Sustainable, organic, and delicious. What more could you ask for? HoneyPure is now our family\'s go-to honey brand.'
    }
  ];

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Join thousands of satisfied customers who have made HoneyPure their choice.
        </p>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;