import React from 'react';
import './marketplace.css';
import Meshy from './src/Image/mesy.png';
import NewFeature from './src/Image/newfeature.png';
import Tutorial from './src/Image/tutorial.png';
import Tutorial1 from './src/Image/TUTORIAL1.png';
import Halloween from './src/Image/Halloween.png';
import Chessboard from './src/Image/chessboard.png';
import Kecoktay from './src/Image/kecoktay.png';
import Printing from './src/Image/3Dprinting.png';
import Youna from './src/Image/Youna.png';
import Wood from './src/Image/wood.png';
import Svelte from './src/Image/svelte.png';
import Girl from './src/Image/Girl.png';
import Deer from './src/Image/deer.png';
import RedMonster from './src/Image/redmonster.png';
import Mirror from './src/Image/mirror.png';
import Cyberfox from './src/Image/cyberfox.png';

const Marketplace = () => {
  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <div className="nav-left">
          <div className="logo">PromptCraft</div>
          <div className="nav-links">
            <a href="#" className="active">Text to 3D</a>
            <a href="#">Pricing</a>
            <a href="#">Image to 3D</a>
            <a href="#">Model Market</a>
          </div>
        </div>
        <div className="nav-right">
          <button className="signup">Sign Up</button>
          <button className="login">Login</button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero">
        <div className="card">
          <span className="badge">NEW</span>
          <img src={Meshy} alt="Meshy" />
        </div>
        <div className="card">
          <span className="badge">FEATURED</span>
          <img src={NewFeature} alt="Featured" />
        </div>
        <div className="card">
          <span className="badge">TRENDING</span>
          <img src={Tutorial} alt="Tutorial" />
        </div>
        <div className="card">
          <img src={Tutorial1} alt="Tutorial 1" />
        </div>
      </div>

      {/* Community Section */}
      <div className="section">
        <div className="section-header">
          <h2>Community Spotlight</h2>
          <div className="filter-container">
            <div className="filter">3D Printing</div>
            <div className="filter">Game Dev</div>
            <div className="filter">Collections</div>
            <div className="filter">Creators</div>
          </div>
        </div>

        <div className="gallery">
          <div className="gallery-card">
            <img src={Halloween} alt="Halloween Decor" />
            <div className="gallery-content">$100</div>
            <div className="card-footer">
              <div className="user-avatar">S</div>
              <div className="user-info">
                <div className="username">Sarah Khan</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.9</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>23</span>
              </div>
            </div>
            <div className="stats">
              <div className="stat-item">
                <i className="fas fa-thumbs-up"></i> 193
              </div>
              <div className="stat-item">
                <i className="fas fa-eye"></i> 2.4K
              </div>
              <div className="stat-item">
                <i className="fas fa-clock"></i> 2 days ago
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Chessboard} alt="Chess Set" />
            <div className="gallery-content">$120</div>
            <div className="card-footer">
              <div className="user-avatar">M</div>
              <div className="user-info">
                <div className="username">Mike Chen</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.8</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>15</span>
              </div>
            </div>
            <div className="stats">
              <div className="stat-item">
                <i className="fas fa-thumbs-up"></i> 181
              </div>
              <div className="stat-item">
                <i className="fas fa-eye"></i> 1.8K
              </div>
              <div className="stat-item">
                <i className="fas fa-clock"></i> 5 days ago
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Kecoktay} alt="Kecotkay" />
            <div className="gallery-content">$150</div>
            <div className="card-footer">
              <div className="user-avatar">A</div>
              <div className="user-info">
                <div className="username">Ahmed R.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>5.0</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>42</span>
              </div>
            </div>
            <div className="stats">
              <div className="stat-item">
                <i className="fas fa-thumbs-up"></i> 301
              </div>
              <div className="stat-item">
                <i className="fas fa-eye"></i> 5.2K
              </div>
              <div className="stat-item">
                <i className="fas fa-clock"></i> 1 day ago
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Printing} alt="3D Printing" />
            <div className="gallery-content">$80</div>
            <div className="card-footer">
              <div className="user-avatar">L</div>
              <div className="user-info">
                <div className="username">Lisa M.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.7</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>8</span>
              </div>
            </div>
            <div className="stats">
              <div className="stat-item">
                <i className="fas fa-thumbs-up"></i> 157
              </div>
              <div className="stat-item">
                <i className="fas fa-eye"></i> 1.2K
              </div>
              <div className="stat-item">
                <i className="fas fa-clock"></i> 3 days ago
              </div>
            </div>
          </div>
        </div>

        <div className="view-more">
          <button>View More Models</button>
        </div>
      </div>

      {/* More Inspiration */}
      <div className="section">
        <div className="inspiration-header">
          <h2>More Inspiration</h2>
          <div className="inspiration-nav">
            <span className="nav-item">Models</span>
            <span className="nav-item">All</span>
            <span className="nav-item">Featured</span>
            <span className="nav-item">Following</span>
            <span className="nav-item">Trending</span>
            <div className="search-container">
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search 3D models..."
              />
              <div className="search-icon"></div>
            </div>
          </div>
        </div>

        <div className="gallery more-grid">
          {/* 8 More Cards - Similar structure */}
          <div className="gallery-card">
            <img src={Youna} alt="Youna Model" />
            <div className="gallery-content">$100</div>
            <div className="card-footer">
              <div className="user-avatar">J</div>
              <div className="user-info">
                <div className="username">John D.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.9</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>12</span>
              </div>
            </div>
          </div>
          
          <div className="gallery-card">
            <img src={Wood} alt="Wood Model" />
            <div className="gallery-content">$120</div>
            <div className="card-footer">
              <div className="user-avatar">E</div>
              <div className="user-info">
                <div className="username">Emma W.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.8</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>9</span>
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Svelte} alt="Svelte Model" />
            <div className="gallery-content">$200</div>
            <div className="card-footer">
              <div className="user-avatar">R</div>
              <div className="user-info">
                <div className="username">Ryan T.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.9</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>28</span>
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Girl} alt="Girl Model" />
            <div className="gallery-content">$230</div>
            <div className="card-footer">
              <div className="user-avatar">A</div>
              <div className="user-info">
                <div className="username">Anna K.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>5.0</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>35</span>
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Deer} alt="Deer Model" />
            <div className="gallery-content">$250</div>
            <div className="card-footer">
              <div className="user-avatar">T</div>
              <div className="user-info">
                <div className="username">Tom H.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.7</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>19</span>
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={RedMonster} alt="Red Monster" />
            <div className="gallery-content">$280</div>
            <div className="card-footer">
              <div className="user-avatar">D</div>
              <div className="user-info">
                <div className="username">David L.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.8</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>24</span>
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Mirror} alt="Mirror Model" />
            <div className="gallery-content">$400</div>
            <div className="card-footer">
              <div className="user-avatar">S</div>
              <div className="user-info">
                <div className="username">Sophia P.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.9</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>17</span>
              </div>
            </div>
          </div>

          <div className="gallery-card">
            <img src={Cyberfox} alt="Cyberfox" />
            <div className="gallery-content">$640</div>
            <div className="card-footer">
              <div className="user-avatar">M</div>
              <div className="user-info">
                <div className="username">Max R.</div>
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>5.0</span>
                </div>
              </div>
              <div className="comments">
                <i className="fas fa-comment"></i>
                <span>56</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Marketplace;
                                                                                                                                                                                                                                    