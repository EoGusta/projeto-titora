import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CartaoAtor from '../components/CartaoAtor';
import { tmdbService } from '../services/api';

function Pesquisa() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query');
  
  const [resultados, setResultados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (!query) {
      setResultados([]);
      return;
    }

    const controller = new AbortController();

    const buscarAtor = async () => {
      try {
        setLoading(true);
        setErro(null);
        const dados = await tmdbService.searchPessoas(query, controller.signal);
        setResultados(dados);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setErro('Ocorreu um erro ao realizar a busca. Tente novamente.');
        }
      } finally {
        setLoading(false);
      }
    };

    buscarAtor();

    return () => {
      controller.abort();
    };
  }, [query]);

  return (
    <div className="pagina-pesquisa">
      <h2>Resultados para: "{query}"</h2>
      
      {loading && <p>Realizando busca, aguarde...</p>}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}
      
      {!loading && !erro && (
        <div className="grade-atores">
          {resultados.length > 0 ? (
            resultados.map((ator) => (
              <CartaoAtor key={ator.id} ator={ator} />
            ))
          ) : (
            <p>Nenhum ator encontrado.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Pesquisa;