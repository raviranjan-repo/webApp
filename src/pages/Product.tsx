import React from "react";
import "../styles/Product.css";

const Product: React.FC = () => {
  return (
    <div className="product-page">
      <main className="container">
        <section className="product-info">
          <div className="product-details">
            <div className="product-image">
              <span>🎯 Product Image</span>
            </div>
            <div className="product-description">
              <h3>About Our Product</h3>
              <p>
                Our product is designed to solve modern business challenges with
                innovative solutions and cutting-edge technology. We provide a
                seamless experience that helps you achieve your goals faster and
                more efficiently.
              </p>
              <p>
                Built with industry best practices and backed by extensive
                research, our product delivers unmatched value and reliability to
                thousands of satisfied customers worldwide.
              </p>
              <button
                className="btn"
                onClick={() => alert("Explore more details!")}
              >
                Learn More
              </button>
            </div>
          </div>
        </section>

        <section className="features">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>⚡ Fast Performance</h3>
              <p>
                Lightning-fast processing speeds ensure your work is completed in
                seconds, not minutes.
              </p>
            </div>
            <div className="feature-card">
              <h3>🔒 Secure</h3>
              <p>
                Enterprise-grade security with end-to-end encryption to protect
                your data.
              </p>
            </div>
            <div className="feature-card">
              <h3>📱 Responsive</h3>
              <p>
                Works seamlessly across all devices - desktop, tablet, and
                mobile.
              </p>
            </div>
            <div className="feature-card">
              <h3>🎯 Easy to Use</h3>
              <p>Intuitive interface designed for users of all skill levels.</p>
            </div>
            <div className="feature-card">
              <h3>📊 Analytics</h3>
              <p>
                Advanced reporting and analytics to track your performance in
                real-time.
              </p>
            </div>
            <div className="feature-card">
              <h3>🚀 Scalable</h3>
              <p>
                Grows with your business - scale from startup to enterprise
                effortlessly.
              </p>
            </div>
          </div>
        </section>

        <section className="pricing">
          <h2>Pricing Plans</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Starter</h3>
              <div className="price">$29</div>
              <div className="price-period">per month</div>
              <ul className="pricing-features">
                <li>5 GB Storage</li>
                <li>Basic Support</li>
                <li>1 User</li>
                <li>Community Access</li>
              </ul>
              <button className="btn">Choose Plan</button>
            </div>
            <div className="pricing-card featured">
              <h3>Professional</h3>
              <div className="price">$79</div>
              <div className="price-period">per month</div>
              <ul className="pricing-features">
                <li>100 GB Storage</li>
                <li>Priority Support</li>
                <li>5 Users</li>
                <li>Advanced Analytics</li>
              </ul>
              <button className="btn">Choose Plan</button>
            </div>
            <div className="pricing-card">
              <h3>Enterprise</h3>
              <div className="price">Custom</div>
              <div className="price-period">contact sales</div>
              <ul className="pricing-features">
                <li>Unlimited Storage</li>
                <li>24/7 Dedicated Support</li>
                <li>Unlimited Users</li>
                <li>Custom Integration</li>
              </ul>
              <button className="btn">Contact Sales</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="product-footer">
        <div className="container">
          <p>&copy; 2026 WebApp. All rights reserved.</p>
          <p>
            <a href="/">Privacy Policy</a> |<a href="/">Terms of Service</a> |
            <a href="/">Contact Us</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Product;
