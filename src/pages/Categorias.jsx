import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CartaoAtor from '../components/CartaoAtor';
import { tmdbService } from '../services/api';

function Categorias() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query');

  const [genero, setGenero] = useState(''); 
  const [nacionalidade, setNacionalidade] = useState('');
  const [atores, setAtores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchAtores = async () => {
      try {
        setLoading(true);
        setErro(null);
        
        const atoresComDetalhes = await tmdbService.getAtoresComDetalhes(query, controller.signal);

        let atoresFiltrados = atoresComDetalhes;

        if (genero) {
          atoresFiltrados = atoresFiltrados.filter(
            (ator) => ator.gender === Number(genero)
          );
        }

        if (nacionalidade) {
          atoresFiltrados = atoresFiltrados.filter(
            (ator) => ator.place_of_birth && ator.place_of_birth.includes(nacionalidade)
          );
        }

        setAtores(atoresFiltrados);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setErro('Não foi possível carregar as categorias no momento.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAtores();

    return () => {
      controller.abort();
    };
  }, [query, genero, nacionalidade]);

  return (
    <div className="pagina-categorias">
      <h2>{query ? `Categorias: Filtrando "${query}"` : "Explorar Categorias"}</h2>
      
      <div className="filtros" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <label htmlFor="nacionalidade-select">Nacionalidade: </label>
          <select
            id="nacionalidade-select"
            value={nacionalidade}
            onChange={(e) => setNacionalidade(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '4px', marginLeft: '0.5rem' }}
          >
            <option value="">Todas</option>
            <option value="Brazil">Brasileiro</option>
            <option value="USA">Americano</option>
            <option value="UK">Britânico</option>
          </select>
        </div>

        <div>
          <label htmlFor="genero-pessoa">Gênero: </label>
          <select 
            id="genero-pessoa"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '4px', marginLeft: '0.5rem' }}
          >
            <option value="">Todos</option>
            <option value="1">Feminino</option>
            <option value="2">Masculino</option>
            <option value="3">Não-binário</option>
          </select>
        </div>
      </div>

      {loading && <p>Buscando informações no banco de dados, aguarde...</p>}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      {!loading && !erro && (
        <div className="grade-atores">
          {atores.length > 0 ? (
            atores.map((ator) => (
              <CartaoAtor key={ator.id} ator={ator} />
            ))
          ) : (
            <p>Nenhum ator encontrado com estes filtros.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Categorias;