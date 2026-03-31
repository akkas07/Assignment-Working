import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [cart, setCart] = useState([])

  const products = [
    { id: 1, title: "AI Writing Pro", tag: "Best Seller", price: "$29/Mo", description: "Generate high-quality content...", features: ["Unlimited AI generations", "50+ templates", "Grammar checker"] },
    { id: 2, title: "Design Templates Pack", tag: "Popular", price: "$49/One-Time", description: "2000+ premium templates...", features: ["2000+ templates", "Monthly updates", "Commercial license"] },
    { id: 3, title: "Premium Stock Assets", tag: "New", price: "$19/Mo", description: "Access millions of royalty-free assets...", features: ["10M+ assets", "Commercial use", "No attribution"] },
    { id: 4, title: "Automation Toolkit", tag: "Popular", price: "$79/Mo", description: "Automate repetitive tasks...", features: ["50+ automations", "API access", "Custom workflows"] },
    { id: 5, title: "Resume Builder Pro", tag: "New", price: "$15/One-Time", description: "Create professional resumes...", features: ["100+ templates", "ATS optimization", "Export to PDF"] },
    { id: 6, title: "Social Media Content Kit", tag: "Best Seller", price: "$39/Mo", description: "Complete toolkit for social media...", features: ["5000+ assets", "Scheduler included", "Analytics dashboard"] },
    { id: 7, title: "Video Editing Suite", tag: "Popular", price: "$59/Mo", description: "Edit videos with premium tools...", features: ["HD export", "Transitions", "Effects library"] },
    { id: 8, title: "Marketing Analytics Pro", tag: "New", price: "$99/Mo", description: "Track and optimize campaigns...", features: ["Real-time analytics", "Custom dashboards", "Export reports"] }
  ]

  const toggleCart = (product) => {
    if (cart.includes(product.id)) {
      setCart(cart.filter(id => id !== product.id))
    } else {
      setCart([...cart, product.id])
    }
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="brand">DigiTools</span>
        </div>
        <ul className="nav-menu">
          <li><a href="#products">Products</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <div className="nav-actions">
          <span className="cart">🛒</span>
          <a href="#login" className="login-link">Login</a>
          <button className="get-started-btn">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="promo">
        <div className="promo-text">
          <h2>New AI-Powered Tools Available</h2>
          <h1>Supercharge Your Digital Workflow</h1>
          <p>
            Access premium AI tools, design assets, templates, and productivity software—all in one place. 
            Start creating faster today.
          </p>
          <div className="promo-buttons">
            <button className="explore-btn">Explore Products</button>
            <button className="demo-btn">Watch Demo</button>
          </div>
        </div>
        <div className="promo-image">
          <img src={heroImg} alt="Digital Workflow" />
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="stat-item">
          <h2>50K+</h2>
          <p>Active Users</p>
        </div>
        <div className="divider"></div>
        <div className="stat-item">
          <h2>200+</h2>
          <p>Premium Tools</p>
        </div>
        <div className="divider"></div>
        <div className="stat-item">
          <h2>4.9</h2>
          <p>Rating</p>
        </div>
      </section>

      {/* Product Cards */}
      <section className="products" id="products">
        <h2>Premium Digital Tools</h2>
        <p>Choose from our curated collection of premium digital products designed to boost your productivity and creativity.</p>

        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <h3>{product.title} <span className="tag">{product.tag}</span></h3>
              <p>{product.description}</p>
              <strong>{product.price}</strong>
              <ul>
                {product.features.map((f, i) => <li key={i}>✔ {f}</li>)}
              </ul>
              <div className="card-buttons">
                <button 
                  className={cart.includes(product.id) ? "remove-btn" : "buy-btn"} 
                  onClick={() => toggleCart(product)}
                >
                  {cart.includes(product.id) ? "Remove" : "Buy Now"}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-info">
          Cart ({cart.length})
        </div>
      </section>

      {/* Get Started Section */}
      <section className="get-started">
        <h2>Get Started In 3 Steps</h2>
        <p>Start using premium digital tools in minutes, not hours.</p>

        <div className="steps-grid">
          <div className="step-card">
            <div className="icon">👤</div>
            <h3>1. Create Account</h3>
            <p>Sign up for free in seconds. No credit card required to get started.</p>
          </div>

          <div className="step-card">
            <div className="icon">🧊</div>
            <h3>2. Choose Products</h3>
            <p>Browse our catalog and select the tools that fit your needs.</p>
          </div>

          <div className="step-card">
            <div className="icon">🚀</div>
            <h3>3. Start Creating</h3>
            <p>Download and start using your premium tools immediately.</p>
          </div>
        </div>
      </section>
      <section>

    <div className="App">
      <section className="pricing">
        <h2>Simple, Transparent Pricing</h2>
        <p>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
        <div className="plans">
          <div className="plan">
            <h3>Starter</h3>
            <p className="price">$0 / Month</p>
            <ul>
              <li>✔ Access to 10 free tools</li>
              <li>✔ Basic templates</li>
              <li>✔ Community support</li>
              <li>✔ 1 project per month</li>
            </ul>
            <button>Get Started Free</button>
          </div>

          <div className="plan popular">
            <h3>Pro <span>(Most Popular)</span></h3>
            <p className="price">$29 / Month</p>
            <ul>
              <li>✔ Access to all premium tools</li>
              <li>✔ Unlimited templates</li>
              <li>✔ Priority support</li>
              <li>✔ Unlimited projects</li>
              <li>✔ Cloud sync</li>
              <li>✔ Advanced analytics</li>
            </ul>
            <button>Start Pro Trial</button>
          </div>

          <div className="plan">
            <h3>Enterprise</h3>
            <p className="price">$99 / Month</p>
            <ul>
              <li>✔ Everything in Pro</li>
              <li>✔ Team collaboration</li>
              <li>✔ Custom integrations</li>
              <li>✔ Dedicated support</li>
              <li>✔ SLA guarantee</li>
              <li>✔ Custom branding</li>
            </ul>
            <button>Contact Sales</button>
          </div>
        </div>
      </section>

      <section className="banner">
        <h2>Ready To Transform Your Workflow?</h2>
        <p>Join thousands of professionals who are already using DigiTools to work smarter.</p>
        <div className="banner-buttons">
          <button>Explore Products</button>
          <button>View Pricing</button>
        </div>
        <p className="trial">14-day free trial • No credit card required • Cancel anytime</p>
      </section>

      <footer className="footer">
        <h3>DigiTools</h3>
        <p>Premium digital tools for creators, professionals, and businesses.</p>
        <div className="footer-links">
          <div>
            <h4>Product</h4>
            <ul>
              <li>Features</li>
              <li>Pricing</li>
              <li>Templates</li>
              <li>Integrations</li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>About</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li>Documentation</li>
              <li>Help Center</li>
              <li>Community</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
        <p>©2026 DigiTools. All rights reserved.</p>
        <p>Privacy Policy • Terms of Service • Cookies</p>
      </footer>
    </div>

      </section>
    </>
  )
}

export default App