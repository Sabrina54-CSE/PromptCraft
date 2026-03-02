import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">PromptCraft</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/image-to-3d">Image → 3D</Link>
        <Link to="/prompt">Prompt</Link>
      </div>
    </div>
  );
}

export default Navbar;