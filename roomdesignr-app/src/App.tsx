import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import StyleQuiz from './pages/StyleQuiz';
import Dashboard from './pages/Dashboard';
import RoomEditor from './pages/RoomEditor';
import ShopTheLook from './pages/ShopTheLook';

function App() {
  return (
    <AnimatePresence>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/quiz" element={<StyleQuiz />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/editor/:designId" element={<RoomEditor />} />
        <Route path="/shop/:designId" element={<ShopTheLook />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
