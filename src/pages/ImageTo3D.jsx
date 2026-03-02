import React, { useState, useEffect } from "react";
import './ImageTo3D.css';  

export default function ImageTo3D() {
  const [multiView, setMultiView] = useState(false);
  const [activeMode, setActiveMode] = useState("🖼️");
  const [activeSidebarIcon, setActiveSidebarIcon] = useState("Image");

  const toggleButtonGroup = (btn, group, stateSetter) => stateSetter(btn);
  const handleMultiToggle = () => setMultiView(!multiView);
  const handleSidebarClick = (iconName) => {
    setActiveSidebarIcon(iconName);
    if (iconName === "Image") setActiveMode("🖼️");
  };

  const generateModel = () => {
    alert("Model generation in progress...");
    setTimeout(() => alert("Model has been successfully generated!"), 2000);
  };

  const navigateTo = (page) => {
    if (page === "Home") {
      window.location.href = '/';
    } else {
      alert("Navigate to: " + page);
    }
  };

  useEffect(() => {
    if (activeSidebarIcon === "Image") {
      setActiveMode("🖼️");
    }
  }, [activeSidebarIcon]);

  return (
    <div className="app"> 
      
      {/* NAVBAR */}
      <header className="header">  
        <h1 
          className="font-semibold tracking-wide text-white cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigateTo("Home")}
        >
          Prompt Craft
        </h1>
        <nav className="flex-1 flex justify-center gap-6 max-w-2xl">
          {["Text to 3D", "Pricing", "Image to 3D", "Model Market", "Video to 3D"].map((item, idx) => (
            <button
              key={idx}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                item === "Image to 3D" 
                  ? "image-to-3d-active"  // ✅ CSS Class
                  : "text-gray-300 hover:bg-[#0b3a33]/50 hover:text-white hover:scale-105"
              }`}
              onClick={() => navigateTo(item)}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="flex gap-3">
          <button className="signup px-6 py-2 font-semibold hover:scale-105 shadow-md hover:shadow-lg transition-all duration-300">
            Sign Up
          </button>
          <button className="login px-6 py-2 font-semibold hover:scale-105 transition-all duration-300">
            Login
          </button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="layout">  
        
        {/* ICON SIDEBAR */}
        <aside className="sidebar"> 
          {["Image", "Model", "Remesh", "Texture", "Animate"].map((icon) => (
            <div
              key={icon}
              className={`icon ${activeSidebarIcon === icon ? 'active' : ''}`}  // ✅ CSS Classes
              onClick={() => handleSidebarClick(icon)}
              title={icon}
            >
              <span className="text-xl mb-1">
                {icon === "Image" ? "🖼️" : 
                 icon === "Model" ? "📦" : 
                 icon === "Remesh" ? "🔷" : 
                 icon === "Texture" ? "🎨" : "🕺"}
              </span>
              <span className="leading-tight text-xs">{icon}</span>
            </div>
          ))}
        </aside>

        {/* LEFT PANEL */}
        <aside className="left"> 
          
          {/* New Model Header */}
          <div className="new">  
            <h2 className="text-[#C5F955] font-bold text-xl">New Model</h2>
            <button 
              className="w-12 h-12 bg-[#C5F955] text-[#061c17] rounded-2xl font-bold hover:scale-110 shadow-lg hover:shadow-green-500/30 transition-all duration-300"
              onClick={generateModel}
            >
              ✨
            </button>
          </div>

          {/* Mode Toggle */}
          <div className="modeBox">  
            {["🖼️", "🧊"].map((mode, idx) => (
              <div
                key={idx}
                className={`modeBtn ${activeMode === mode ? 'active' : ''}`}  // ✅ CSS Classes
                onClick={() => setActiveMode(mode)}
              >
                {mode}
              </div>
            ))}
          </div>

          {/* Prompt Input */}
          <label className="text-xs opacity-80 font-medium block mb-2">Prompt</label>
          <textarea
            className="input"  
            placeholder="Describe your 3D model (e.g., 'futuristic cyberpunk car with neon lights')"
            rows={4}
          />

          {/* Model Name */}
          <label className="text-xs opacity-80 font-medium block mb-2">Name</label>
          <input 
            className="input"
            placeholder="Cyber Car v1.0"
          />

          {/* Model Type Toggle */}
          <label className="text-xs opacity-80 font-medium block mb-3">Model Type</label>
          <div className="toggleRow"> 
            {["Standard", "Low Poly"].map((type) => (
              <button
                key={type}
                className={`flex-1 py-3 px-4 rounded-full text-xs font-semibold transition-all duration-300 ${
                  activeMode === type ? 'active' : ''
                }`}
                onClick={() => setActiveMode(type)}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Multi-view Toggle */}
          <div className="multi">  
            <span>Multi-view Beta <span className="text-[#C5F955] font-semibold">NEW</span></span>
            <div
              className={`switch ${multiView ? 'on' : ''}`}  
              onClick={handleMultiToggle}
            >
              <div className="dot"></div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="generate-wrapper bg-[#0e3c33]/80 rounded-2xl p-6 shadow-2xl border border-teal-900/40 mb-6">
            <div className="flex justify-between text-xs opacity-70 mb-4">
              <span>~45 seconds</span>
              <span>🪙 25 credits</span>
            </div>
            <button className="generate">  
              ✨ Generate 3D Model
            </button>
          </div>
        </aside>

        {/* CENTER */}
        <main className="center">  
          <div className="w-32 h-32 bg-[#1a4a40]/60 backdrop-blur-xl rounded-3xl flex items-center justify-center mb-8 shadow-2xl border-4 border-white/20 animate-pulse">
            <span className="text-4xl">🖼️</span>
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-[#C5F955] to-emerald-400 bg-clip-text text-transparent drop-shadow-lg">
            {activeSidebarIcon} Mode Active
          </h2>
          <p className="text-lg opacity-80 max-w-lg mb-6 leading-relaxed">
            Upload your image or describe what you want to create. Multi-view support enabled for better results.
          </p>
          {multiView && (
            <div className="bg-[#C5F955]/20 backdrop-blur-sm px-6 py-3 rounded-2xl text-sm font-semibold border-2 border-[#C5F955]/30 shadow-lg">
              🚀 Multi-view Beta Active - Upload up to 4 angles
            </div>
          )}
        </main>

        {/* RIGHT PANEL */}
        <aside className="right">  
          <div className="search"> 
            <input 
              type="text" 
              placeholder="Search generations..." 
              className="flex-1"
            />
            <button>Upload</button>
          </div>

          {/* Generated Assets */}
          <div className="space-y-4">
            <div className="card" onClick={() => alert("Asset selected!")}>
              <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center text-2xl shadow-xl flex-shrink-0">
                🖼️
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm font-semibold text-[#C5F955] truncate">Cyber Dragon v2</h3>
                  <span className="text-xs text-gray-400">2 assets</span>
                </div>
                <span className="text-xs px-3 py-1 bg-[#C5F955]/20 text-[#C5F955] rounded-full font-medium">
                  EXAMPLE
                </span>
              </div>
            </div>

            <div className="card" onClick={() => alert("Asset selected!")}>
              <div className="w-20 h-20 bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-xl flex items-center justify-center text-2xl shadow-xl flex-shrink-0">
                📦
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm font-semibold text-[#C5F955] truncate">Neon Spaceship</h3>
                  <span className="text-xs text-gray-400">1 asset</span>
                </div>
                <span className="text-xs px-3 py-1 bg-[#C5F955]/20 text-[#C5F955] rounded-full font-medium">
                  RECENT
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
