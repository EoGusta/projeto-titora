import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const [busca, setBusca] = useState('');
  const [mostrarDropdown, setMostrarDropdown] = useState(false);
  const navigate = useNavigate();

  const fazerBusca = (e) => {
    e.preventDefault();
    if (busca.trim()) {
      navigate(`/ator/search?query=${busca}`);
    }
  };

  return (
    <aside className="sidebar-navegacao">
      <form onSubmit={fazerBusca} className="form-busca">
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Pesquisar ator..."
        />
        <button type="submit">Buscar</button>
      </form>

      <nav className="menu-lateral">
        <Link to="/" className="link-menu">Início</Link>

        <div
          className="menu-categorias-container"
          onMouseEnter={() => setMostrarDropdown(true)}
          onMouseLeave={() => setMostrarDropdown(false)}
        >
          <Link to="/categorias" className="link-menu">Categorias</Link>
          
          {mostrarDropdown && (
            <div className="dropdown-categorias">
              <Link to="/categorias?tipo=populares" className="dropdown-item">Populares</Link>
              <Link to="/categorias?tipo=em-alta" className="dropdown-item">Em Alta</Link>
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}

export default Navbar;