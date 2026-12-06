import { FaGoogle, FaStar, FaExternalLinkAlt } from 'react-icons/fa';
import './Reviews.css';

const googleMapsUrl = 'https://maps.app.goo.gl/X2i9usFsHgCYnD176?g_st=ac';

// Customer review text supplied by the business owner from Google screenshots.
const featuredReviews = [
    {
        "name": "Reiniel Castro",
        "text": "The best I got locked out of my truck, and he helped me get back in quickly. He was friendly, professional, and careful with my truck. I really appreciate his help and would definitely recommend him!"
    },
    {
        "name": "Andrew",
        "text": "I cannot recommend this locksmith enough! They were incredibly kind, personable, and professional from the moment they arrived. Their skills are truly amazing—they handled everything quickly, efficiently, and with complete expertise. It is so refreshing to work with someone who is not only a master at their craft but also genuinely pleasant and respectful. If you ever find yourself in need of a locksmith, look no further. Five stars!!"
    },
    {
        "name": "Kendra",
        "text": "Mike! Thank you for helping me out tonight! I really appreciated how kind and professional you were and how easy you made the whole process. The customer service was excellent, and I’d definitely recommend you to anyone who needs a locksmith!"
    }
];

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
                <h3>5.0 out of 5 · 65 Five-Star Google Reviews</h3>
                <p>As of December 6, 2026. Read the latest customer feedback for A Good Locksmith in Lillington, North Carolina, directly on Google Maps.</p>
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: '24px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                    <FaGoogle aria-hidden="true" /> Read Our Google Reviews <FaExternalLinkAlt aria-hidden="true" />
                </a>
                <p style={{ marginTop: '16px' }}>Already a customer? You can also share your honest experience on our Google listing.</p>
            </div>
        </div>
    </section>
);

export default Reviews;
