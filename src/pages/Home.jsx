import { useState, useEffect } from 'react';
import CartaoAtor from '../components/CartaoAtor';
import { tmdbService } from '../services/api';

function Home() {
  const [atores, setAtores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const carregarAtores = async () => {
      try {
        setLoading(true);
        setErro(null);
        // Agora buscando a lista de Em Alta (Trending)
        const dados = await tmdbService.getTrending(controller.signal);
        setAtores(dados);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setErro('Não foi possível carregar os dados. Tente novamente mais tarde.');
        }
      } finally {
        setLoading(false);
      }
    };

    carregarAtores();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="pagina-home">
      <h2>Top 10 Atores em Alta nesta Semana</h2>
      
      {loading && <p className="loading-texto">Carregando atores...</p>}
      {erro && <p className="erro-texto" style={{ color: 'red' }}>{erro}</p>}
      
      {!loading && !erro && (
        <div className="grade-atores">
          {atores.map((ator) => (
            <CartaoAtor key={ator.id} ator={ator} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;