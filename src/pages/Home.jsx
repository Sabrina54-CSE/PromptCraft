import React, { useState, useRef } from 'react';
import './Home.css';

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const collectionRef = useRef(null);
  const modelsRef = useRef(null);

  const slide = (id, val) => {
    const ref = id === 'c' ? collectionRef : modelsRef;
    if (ref.current) {
      ref.current.scrollLeft += val;
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const navigateToImageTo3D = () => {
    window.location.href = '/image-to-3d';
  };

  return (
    <div className="home-container">
      <Navbar onNavigateToImageTo3D={navigateToImageTo3D} />
      <Hero />
      <Showcase 
        collectionRef={collectionRef}
        modelsRef={modelsRef}
        onSlide={slide}
      />
      <Workspace />
      <Category />
      <GenerateSection />
      <StudioHero />
      <Reviews />
      <FAQ activeFaq={activeFaq} onToggleFaq={toggleFaq} />
      <Footer />
    </div>
  );
};

const Navbar = ({ onNavigateToImageTo3D }) => (
  <nav className="navbar">
    <h2>Prompt Craft</h2>
    <ul className="nav-links">
      <li>Text to 3D</li>
      <li className="nav-active" onClick={onNavigateToImageTo3D}>Image to 3D</li>
      <li>Pricing</li>
      <li>Model Market</li>
      <li>Video to 3D</li>
    </ul>
    <div className="nav-buttons">
      <button className="signup-btn">Sign Up</button>
      <button className="login-btn">Login</button>
    </div>
  </nav>
);

const Hero = () => (
  <section className="hero-section">
    <div className="hero-grid">
      <div className="hero-img-placeholder">Image 1</div>
      <div className="hero-img-placeholder">Image 2</div>
      <div className="hero-img-placeholder">Image 3</div>
      <div className="hero-img-placeholder">Image 4</div>
    </div>
    <div className="hero-text">
      <h1>IMAGINE, TYPE <br /> & See your Imagination</h1>
      <p>Turn your ideas into 3D Models — Just Type or Upload</p>
      <button className="generate-btn">Generate ✨</button>
      <button className="examples-btn">Examples</button>
    </div>
  </section>
);

const Showcase = ({ collectionRef, modelsRef, onSlide }) => (
  <section className="showcase-section">
    <h2>Showcase</h2>
    
    <div className="row-head">
      <h4>Users Collections</h4>
      <div className="slider-controls">
        <button className="arrow-btn" onClick={() => onSlide('c', -320)}>‹</button>
        <button className="arrow-btn" onClick={() => onSlide('c', 320)}>›</button>
      </div>
    </div>
    <div className="slider">
      <div className="track" ref={collectionRef}>
        <CollectionCard />
        <CollectionCard />
        <CollectionCard />
        <CollectionCard />
      </div>
    </div>

    <div className="row-head">
      <h4>3D Models</h4>
      <div className="slider-controls">
        <button className="arrow-btn" onClick={() => onSlide('m', -260)}>‹</button>
        <button className="arrow-btn" onClick={() => onSlide('m', 260)}>›</button>
      </div>
    </div>
    <div className="slider">
      <div className="track" ref={modelsRef}>
        <ModelCard />
        <ModelCard />
        <ModelCard />
        <ModelCard />
        <ModelCard />
      </div>
    </div>
  </section>
);

const CollectionCard = () => (
  <div className="card collection-card">
    <div className="card-img-placeholder">Collection</div>
    <div className="user-tag">User Name</div>
  </div>
);

const ModelCard = () => (
  <div className="card model-card">
    <div className="card-img-placeholder">3D Model</div>
    <div className="user-tag">User Name</div>
  </div>
);

const Workspace = () => (
  <section className="workspace-section">
    <div className="logo-strip">
      <div className="logo-placeholder">Unity</div>
      <div className="logo-placeholder">Avatar</div>
      <div className="logo-placeholder">Space Ape</div>
      <div className="logo-placeholder">Pixion</div>
      <p>Use Models in Your Workspace</p>
      <div className="logo-placeholder">RadAI</div>
      <div className="logo-placeholder">RadAI 2</div>
    </div>

    <div className="tool-row">
      <ToolCard title="Text to 3D" desc="Generate 3D models from text prompts." badge="Text" />
      <ToolCard title="Image to 3D" desc="Turn an image into a 3D model in seconds." badge="PNG" />
      <ToolCard title="AI Texturing" desc="Texture 3D models effortlessly." badge="Textures" />
      <ToolCard title="Smart Remesh" desc="High-quality assets in seconds." badge="3D" />
    </div>

    <EnterpriseSection />
  </section>
);

const ToolCard = ({ title, desc, badge }) => (
  <div className="tool-card">
    <h3>{title}</h3>
    <p>{desc}</p>
    <div className="tool-img-placeholder" />
    <span className="badge">{badge}</span>
  </div>
);

const EnterpriseSection = () => (
  <div className="enterprise-wrap">
    <div className="enterprise-text">
      <small>Industry Standard Connection</small>
      <h2>Advanced Enterprise<br/>Controls and Administration</h2>
      <p>Our services for organizations with powerful tools for secure access, data privacy, collaboration and governance.</p>
    </div>
    <div className="enterprise-diagram">
      <div className="enterprise-placeholder">Enterprise Diagram</div>
      <div className="enterprise-caption">
        <h4>Multi-Team Management</h4>
        <p>For enterprise organizations handling multiple games and large teams, we allow you to create and manage multiple team workspaces.</p>
      </div>
    </div>
  </div>
);


const Category = () => {
  const categories = [
    { label: "Film Production" },
    { label: "Product Design" },
    { label: "Education" },
    { label: "Game Development" },
    { label: "3D Printing" },
    { label: "VR/AR" },
    { label: "Interior Design" }
  ];

  return (
    <section className="category-section">
      <div className="category-top">
        <h2>Category</h2>
        <button className="explore-btn">Explore More →</button>
      </div>
      <div className="category-row">
        {categories.map((cat, index) => (
          <CatCard key={index} {...cat} />
        ))}
      </div>
    </section>
  );
};

const CatCard = ({ label }) => (
  <div className="cat-card">
    <div className="cat-img-placeholder" />
    <p>{label}</p>
  </div>
);


const GenerateSection = () => (
  <section className="generate-section">
    <div className="gen-title">
      <h2>Upload Multiple Side Image of an Object and Generate 3D</h2>
      <p>Take full control of the creation process—tweak input settings, refine results, and fine-tune every detail.</p>
    </div>
    <div className="gen-top">
      <div className="gen-card big">
        <div className="gen-img-placeholder">Free Retry</div>
        <h3>Free Retry</h3>
        <p>With the same prompt, you can re-generate models for free.</p>
      </div>
      <div className="gen-right">
        <div className="monster-placeholder">Multi Side</div>
        <h4>Multi Side Image to 3D</h4>
        <p>Create front, side, and back view images of your concept.</p>
      </div>
    </div>
    <div className="gen-card wide">
      <div className="gen-img-placeholder">Texture Editing</div>
      <h3>AI Texture Editing</h3>
      <p>Create unlimited textures on the same mesh by adjusting prompts.</p>
    </div>
  </section>
);


const StudioHero = () => (
  <section className="studio-hero">
    <div className="hero-left">
      <h1>ONLINE STUDIO FOR<br/><span>3D MODEL EDITING</span></h1>
      <p className="hero-desc">
        Turn text or images into 3D models in seconds.
      </p>
      <div className="hero-tags">
        <span>Blender</span>
        <span>Maya</span>
        <span>Unity</span>
      </div>
      <button className="hero-btn">Online Studio ✦</button>
    </div>
    <div className="hero-right">
      <div className="studio-placeholder">Studio Screenshot</div>
    </div>
  </section>
);


const Reviews = () => {
  const reviews = [
    { text: "Fast 3D model creation improved my workflow!", name: "Mostakin", role: "Developer" },
    { text: "Effortless 3D generation!", name: "Sabrina", role: "AI Engineer" },
    { text: "Transformed my 3D asset creation!", name: "Israt", role: "3D Artist" }
  ];

  return (
    <section className="reviews-section">
      <p className="review-sub">User Review for AI Generative Website</p>
      <h2 className="review-title">Top Review from our Happy Users</h2>
      <div className="review-grid">
        {reviews.map((review, index) => (
          <ReviewCard key={index} {...review} />
        ))}
      </div>
      <a href="#" className="review-link">See all the reviews ↗</a>
    </section>
  );
};

const ReviewCard = ({ text, name, role }) => (
  <div className="review-card">
    <div className="stars">★★★★★</div>
    <p className="review-text">{text}</p>
    <div className="review-user">
      <div className="user-avatar">{name[0]}</div>
      <div>
        <h4>{name}</h4>
        <span>{role}</span>
      </div>
    </div>
  </div>
);


const FAQ = ({ activeFaq, onToggleFaq }) => {
  const faqs = [
    { question: "How many models can I create?", answer: "As many as your plan allows." },
    { question: "Can I edit models?", answer: "Yes, edit in studio or export." },
    { question: "Generation time?", answer: "Seconds to minutes." }
  ];

  return (
    <section className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-box">
        {faqs.map((faq, index) => (
          <div key={index} className={`faq-item ${activeFaq === index ? 'active' : ''}`}>
            <button className="faq-question" onClick={() => onToggleFaq(index)}>
              {faq.question}
              <span>▾</span>
            </button>
            <div className="faq-answer">
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


const Footer = () => (
  <footer className="footer-section">
    <div className="footer-grid">
      <div className="footer-col">
        <h3 className="footer-logo">Prompt Craft</h3>
        <div className="footer-social">
          <span>✕</span><span>◎</span><span>▶</span>
        </div>
      </div>
      <div className="footer-col">
        <h4>FEATURES</h4>
        <a href="#">Text to 3D</a>
        <a href="#">Image to 3D</a>
      </div>
      <div className="footer-col">
        <h4>LEARN</h4>
        <a href="#">Blog</a>
        <a href="#">Docs</a>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2026 Prompt Craft</p>
    </div>
  </footer>
);

export default Home;
