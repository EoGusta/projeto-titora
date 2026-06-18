import { useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';

function Navbar() {
  const [busca, setBusca] = useState('');
  const [mostrarDropdown, setMostrarDropdown] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const queryAtual = searchParams.get('query');
  const linkCategorias = queryAtual ? `/categorias?query=${queryAtual}` : '/categorias';

  const fazerBusca = (e) => {
    e.preventDefault();
    if (busca.trim()) {
      navigate(`/pesquisa?query=${busca}`);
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
        {/* Usando NavLink para destacar a rota ativa (Critério A2) */}
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "link-menu ativo" : "link-menu"}
        >
          Início
        </NavLink>

        <div
          className="menu-categorias-container"
          onMouseEnter={() => setMostrarDropdown(true)}
          onMouseLeave={() => setMostrarDropdown(false)}
        >
          {/* NavLink aqui também para destacar a tela de Categorias */}
          <NavLink 
            to={linkCategorias} 
            className={({ isActive }) => isActive ? "link-menu ativo" : "link-menu"}
          >
            Categorias
          </NavLink>
          
          {mostrarDropdown && (
            <div className="dropdown-categorias">
              {/* O Link normal continua aqui para os sub-menus, e agora ele está importado! */}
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