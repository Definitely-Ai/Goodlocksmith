import { FaGoogle, FaStar, FaExternalLinkAlt } from 'react-icons/fa';
import './Reviews.css';

import { googleMapsUrl, featuredReviews, reviewSnapshot } from '../data/googleReviews.js';

const Reviews = () => (
    <section className="reviews" id="reviews" aria-labelledby="google-reviews-title">
        <div className="container">
            <div className="section-title">
                <h2 id="google-reviews-title"><span className="blue-text">NORTH CAROLINA GOOGLE REVIEWS</span></h2>
                <div className="patriotic-divider">
                    <span className="line"></span><span>⭐</span><span className="line"></span>
                </div>
                <p>Trusted by our North Carolina community</p>
            </div>
            <h3 style={{ textAlign: 'center', marginBottom: '24px' }}>Recent Customer Reviews</h3>
            <div className="testimonials-grid">
                {featuredReviews.map((review) => (
                    <article key={review.name} className="testimonial-card">
                        <div className="testimonial-rating" aria-label="5 out of 5 stars">
                            {Array.from({ length: 5 }, (_, i) => <FaStar key={i} aria-hidden="true" />)}
                        </div>
                        <h3>{review.name}</h3>
                        <p>“{review.text}”</p>
                        <div className="testimonial-footer">
                            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="review-link"><FaGoogle aria-hidden="true" /> Google review</a>
                        </div>
                    </article>
                ))}
            </div>
            <div className="testimonial-cta">
                <div className="stars-row" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => <FaStar key={i} className="star-icon" />)}
                </div>
                <h3>{reviewSnapshot.rating} out of 5 · {reviewSnapshot.count} Five-Star Google Reviews</h3>
                <p>As of {reviewSnapshot.date}. Read the latest customer feedback for A Good Locksmith in Lillington, North Carolina, directly on Google Maps.</p>
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: '24px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                    <FaGoogle aria-hidden="true" /> Read Our Google Reviews <FaExternalLinkAlt aria-hidden="true" />
                </a>
                <p style={{ marginTop: '16px' }}>Already a customer? You can also share your honest experience on our Google listing.</p>
            </div>
        </div>
    </section>
);

export default Reviews;
