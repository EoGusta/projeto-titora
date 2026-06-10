import { useState, useEffect } from 'react';

const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const url = `https://api.themoviedb.org/3/person/popular?api_key=${apiKey}&language=pt-BR`;

function Categorias() {
  const [nacionalidade, setNacionalidade] = useState('');
  const [atores, setAtores] = useState([]);

  useEffect(() => {
    const fetchAtores = async () => {
      const baseUrl = 'URL_BASE_DA_API_AQUI';
      const url = nacionalidade 
        ? `${baseUrl}&region=${nacionalidade}` 
        : baseUrl;

      try {
        const response = await fetch(url);
        const data = await response.json();
        setAtores(data.results || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAtores();
  }, [nacionalidade]);

  return (
    <div className="pagina-categorias">
      <h2>Explorar Categorias</h2>
      
      <div className="filtros">
        <label htmlFor="nacionalidade-select">Nacionalidade: </label>
        <select
          id="nacionalidade-select"
          value={nacionalidade}
          onChange={(e) => setNacionalidade(e.target.value)}
        >
          <option value="">Todas</option>
          <option value="BR">Brasileiro</option>
          <option value="US">Americano</option>
          <option value="GB">Britânico</option>
        </select>
      </div>

      <div className="grade-atores">
        {atores.map((ator) => (
          <div key={ator.id} className="cartao-ator">
            <p>{ator.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categorias;