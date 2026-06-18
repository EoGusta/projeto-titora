import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="pagina-404" style={{ textAlign: 'center', padding: '5rem' }}>
      <h2>Erro 404</h2>
      <p>Página não encontrada.</p>
      <Link to="/" style={{ color: '#3182ce' }}>Voltar para o Início</Link>
    </div>
  );
}

export default NotFound;