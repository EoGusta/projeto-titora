import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Categorias from './pages/Categorias';
import DetalhesAtor from './pages/DetalhesAtor';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <div className="main-layout">
          <Navbar />
          <main className="content-area">
            <Routes> 
              <Route path="/" element={<Home />} />
              <Route path="/categorias" element={<Categorias />} />
              <Route path="/ator/:id" element={<DetalhesAtor />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;