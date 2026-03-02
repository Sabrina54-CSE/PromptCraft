import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import ImageTo3D from './ImageTo3D';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/image-to-3d" element={<ImageTo3D />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
