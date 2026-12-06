import { servicePages } from '../data/servicePages';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import ServiceAreas from '../components/ServiceAreas';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';
import Products from '../components/Products';
import Footer from '../components/Footer';
import HomepageJingle from '../components/HomepageJingle';

const HomePage = () => {
    return (
        <>
            <HomepageJingle />
            <Header />
            <main>
                <Hero />
                <About />
                <Services />
                <section className="services"><div className="container"><h2>Explore Our Locksmith Services</h2><div className="services-grid">{servicePages.map(p => <article className="service-card" key={p.slug}><h3><a href={'/services/' + p.slug}>{p.title}</a></h3><p>{p.subtitle}</p></article>)}</div></div></section>
                <ServiceAreas />
                <Reviews />
                <Contact />
                <Products />
            </main>
            <Footer />
        </>
    );
};

export default HomePage;
