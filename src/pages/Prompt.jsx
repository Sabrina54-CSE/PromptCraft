import React, { useState, useEffect, useCallback } from 'react';
import './Prompt.css';

const PromptCraft = () => {
  // State management
  const [activeNavbar, setActiveNavbar] = useState('text-to-3d');
  const [activeSidebarIcon, setActiveSidebarIcon] = useState(0);
  const [activeModes, setActiveModes] = useState(0);
  const [activeToggles, setActiveToggles] = useState({
    model: 'Standard',
    pose: 'A-Pose',
    license: 'CC BY 4.0'
  });
  const [multiView, setMultiView] = useState(false);
  const [promptText, setPromptText] = useState('');

  // Toggle functions
  const toggleNavbar = (page) => setActiveNavbar(page);
  const toggleSidebarIcon = (index) => setActiveSidebarIcon(index);
  const toggleMode = (index) => setActiveModes(index);

  const toggleGroup = (value, group) => {
    setActiveToggles(prev => ({ ...prev, [group]: value }));
  };

  const toggleMultiView = () => setMultiView(!multiView);

  // Generate model
  const generateModel = useCallback(() => {
    if (!promptText.trim()) {
      alert('Please enter a prompt first!');
      return;
    }
    alert("Generating 3D model from prompt:\n\n" + promptText);
    setTimeout(() => alert("Model has been successfully generated!"), 2000);
  }, [promptText]);

  // Auth functions
  const openSignup = () => alert("Sign up functionality coming soon!");
  const openLogin = () => alert("Login functionality coming soon!");

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="header">
        <h1 className="logo">Prompt Craft</h1>
        
        <nav className="navbar">
          {['text-to-3d', 'pricing', 'image-to-3d', 'model-market', 'video-to-3d'].map((page, i) => (
            <button
              key={page}
              className={`navbar-btn ${activeNavbar === page ? 'active' : ''}`}
              onClick={() => toggleNavbar(page)}
            >
              {page.replace('-to-3d', ' to 3D').replace('model-market', 'Model Market').replace('pricing', 'Pricing')}
            </button>
          ))}
        </nav>

        <div className="auth-buttons">
          <button className="signup-btn" onClick={openSignup}>Sign Up</button>
          <button className="login-btn" onClick={openLogin}>Login</button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="main-layout">
        {/* ICON SIDEBAR */}
        <aside className="sidebar">
          const sidebarIcons = [
            { emoji: '🖼️', label: 'Image' },
            { emoji: '📦', label: 'Model' },
            { emoji: '🔷', label: 'Remesh' },
            { emoji: '🎨', label: 'Texture' },
            { emoji: '🕺', label: 'Animate' }
          ];
          
          {sidebarIcons.map((icon, index) => (
            <div
              key={icon.label}
              className={`icon ${activeSidebarIcon === index ? 'active' : ''}`}
              onClick={() => toggleSidebarIcon(index)}
            >
              {icon.emoji}<br/>{icon.label}
            </div>
          ))}
        </aside>

        {/* LEFT PANEL */}
        <aside className="left-panel">
          <div className="new-model-section">
            <h2>New Model</h2>
            <button className="quick-gen-btn" onClick={generateModel}>⬆</button>
          </div>

          {/* Modes */}
          <div className="modes-section">
            <div className={`mode-button ${activeModes === 0 ? 'active' : ''}`} onClick={() => toggleMode(0)}>🖼️</div>
            <div className={`mode-button ${activeModes === 1 ? 'active' : ''}`} onClick={() => toggleMode(1)}>🧊</div>
          </div>

          {/* Prompt Input */}
          <div className="prompt-section">
            <label>Prompt</label>
            <textarea
              id="promptInput"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Describe what you want to generate...&#10;Example: 'A futuristic cyberpunk cityscape with neon lights and flying cars, highly detailed, 8k resolution'"
              rows={6}
            />
          </div>

          {/* Name Input */}
          <label>Name</label>
          <input placeholder="Give your generation a name" />

          {/* Model Type */}
          <label>Model Type</label>
          <div className="toggle-group">
            <button
              className={`toggle model ${activeToggles.model === 'Standard' ? 'active' : ''}`}
              onClick={() => toggleGroup('Standard', 'model')}
            >
              Standard
            </button>
            <button
              className={`toggle model ${activeToggles.model === 'Low Poly' ? 'active' : ''}`}
              onClick={() => toggleGroup('Low Poly', 'model')}
            >
              Low Poly
            </button>
          </div>

          {/* AI Model */}
          <label>AI Model</label>
          <select>
            <option>Meshy 6</option>
            <option>Meshy 5</option>
          </select>

          {/* Multi-view Toggle */}
          <div className="multi-view-toggle">
            <span>Multi-view (Beta)</span>
            <div className={`toggle-switch ${multiView ? 'active' : ''}`} onClick={toggleMultiView}>
              <div className="toggle-dot" />
            </div>
          </div>

          {/* Pose */}
          <label>Pose</label>
          <div className="toggle-group">
            <button
              className={`toggle pose ${activeToggles.pose === 'A-Pose' ? 'active' : ''}`}
              onClick={() => toggleGroup('A-Pose', 'pose')}
            >
              A-Pose
            </button>
            <button
              className={`toggle pose ${activeToggles.pose === 'T-Pose' ? 'active' : ''}`}
              onClick={() => toggleGroup('T-Pose', 'pose')}
            >
              T-Pose
            </button>
            <button
              className={`toggle pose ${activeToggles.pose === 'Custom' ? 'active' : ''}`}
              onClick={() => toggleGroup('Custom', 'pose')}
            >
              Custom
            </button>
          </div>

          {/* License */}
          <label>License</label>
          <div className="toggle-group">
            <button
              className={`toggle license ${activeToggles.license === 'CC BY 4.0' ? 'active' : ''}`}
              onClick={() => toggleGroup('CC BY 4.0', 'license')}
            >
              CC BY 4.0
            </button>
            <button
              className={`toggle license ${activeToggles.license === 'Private' ? 'active' : ''}`}
              onClick={() => toggleGroup('Private', 'license')}
            >
              Private
            </button>
          </div>

          {/* Generate Footer */}
          <div className="generate-footer">
            <div className="footer-info">
              <span>1 min</span>
              <span>🪙 20</span>
            </div>
            <button className="generate-btn" onClick={generateModel}>✨ Generate</button>
          </div>
        </aside>

        {/* CENTER */}
        <main className="center-panel">
          <div>
            <h2>What will you create today?</h2>
            <p>Generate a new model from image or text</p>
          </div>
        </main>

        {/* RIGHT PANEL */}
        <aside className="right-panel">
          {/* Search */}
          <div className="search-section">
            <div className="search-container">
              <input placeholder="Search my generation" />
              <button>Upload</button>
            </div>
          </div>

          {/* Toolbar */}
          <div className="toolbar">
            {['th-large', 'cube', 'random', 'filter', 'cart-plus', 'expand', 'bell', 'cloud-upload-alt', 'cogs'].map((icon, i) => (
              <div key={i} className="toolbar-icon">
                <i className={`fas fa-${icon}`} />
              </div>
            ))}
          </div>

          {/* Assets */}
          <div className="assets-section">
            {[
              { name: 'Rustic Guardian', count: 1 },
              { name: 'Whimsical Cottage', count: 1 }
            ].map((asset, i) => (
              <div key={i} className="asset-card">
                <div className="asset-image">
                  <img src="https://via.placeholder.com/64" alt={asset.name} />
                </div>
                <div className="asset-info">
                  <div>
                    <h3>{asset.name}</h3>
                    <span>All {asset.count} asset</span>
                  </div>
                  <span className="asset-tag">EXAMPLE</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PromptCraft;
