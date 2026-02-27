
import React from "react";
import Heros from '../components/Heros'
import { PrinterData } from '../constants/printers';

const Home: React.FC = () => {
    const printers = PrinterData.printers;
    return (
    <div className="dashboard-container">
        <Heros />
    {/* Featured Products */}
    <section className="featured-products">
        <div className="container">
            <h2>Featured Products</h2>
            <div className="products-grid">
              {printers.map((printer, idx) => (
                <div className="product-card" key={printer.name + idx}>
                  <div className="product-image">
                    <img src={printer.image} alt={printer.name} />
                  </div>
                  <h3>{printer.name}</h3>
                  <p className="company">By {printer.company}</p>
                  <p className="price">{printer.price}</p>
                  <ul className="features">
                    {printer.features.map((feature, fidx) => (
                      <li key={fidx}>{feature}</li>
                    ))}
                  </ul>
                  <a href="products.html" className="btn btn-small">View Details</a>
                </div>
              ))}
            </div>
        </div>
    </section>

    {/* Why Choose Us */}
    <section className="why-choose-us">
        <div className="container">
            <h2>Why Choose PrinterHub?</h2>
            <div className="features-grid">
                <div className="feature-item">
                    <h3>Quality Products</h3>
                    <p>We offer only the best printer brands and models from trusted manufacturers.</p>
                </div>
                <div className="feature-item">
                    <h3>Competitive Prices</h3>
                    <p>Get the best prices without compromising on quality and performance.</p>
                </div>
                <div className="feature-item">
                    <h3>Expert Support</h3>
                    <p>Our team of experts is ready to help you choose the right printer for your needs.</p>
                </div>
                <div className="feature-item">
                    <h3>Fast Delivery</h3>
                    <p>Quick and reliable shipping to get your printer to you in no time.</p>
                </div>
            </div>
        </div>
    </section>
    </div>
  );
};

export default Home;
