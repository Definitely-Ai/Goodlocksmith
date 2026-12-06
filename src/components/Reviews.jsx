import { FaGoogle, FaStar, FaExternalLinkAlt } from 'react-icons/fa';
import './Reviews.css';

const googleMapsUrl = 'https://maps.app.goo.gl/X2i9usFsHgCYnD176?g_st=ac';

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
