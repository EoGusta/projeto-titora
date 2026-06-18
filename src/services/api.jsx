const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

// Função auxiliar (Mapper) para padronizar os dados que vão para o cartão (Critério D1)
const mapAtorBasico = (ator) => ({
  id: ator.id,
  name: ator.name,
  profile_path: ator.profile_path,
  gender: ator.gender
});

export const tmdbService = {
  getPopulares: async (signal) => {
    const response = await fetch(`${BASE_URL}/person/popular?api_key=${API_KEY}&language=pt-BR`, { signal });
    if (!response.ok) throw new Error('Falha ao carregar atores populares.');
    const data = await response.json();
    return data.results.slice(0, 10).map(mapAtorBasico);
  },

  getTrending: async (signal) => {
    const response = await fetch(`${BASE_URL}/trending/person/week?api_key=${API_KEY}&language=pt-BR`, { signal });
    if (!response.ok) throw new Error('Falha ao carregar atores em alta.');
    const data = await response.json();
    return data.results.slice(0, 10).map(mapAtorBasico);
  },
  
  searchPessoas: async (query, signal) => {
    const response = await fetch(`${BASE_URL}/search/person?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=pt-BR`, { signal });
    if (!response.ok) throw new Error('Falha ao buscar resultados.');
    const data = await response.json();
    return data.results.map(mapAtorBasico);
  },

  getAtoresComDetalhes: async (query, signal) => {
    const urlPrincipal = query 
      ? `${BASE_URL}/search/person?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=pt-BR`
      : `${BASE_URL}/person/popular?api_key=${API_KEY}&language=pt-BR`;

    const response = await fetch(urlPrincipal, { signal });
    if (!response.ok) throw new Error('Falha ao carregar a lista de categorias.');
    const data = await response.json();
    const resultadosIniciais = data.results || [];

    // Busca o detalhe de cada ator para pegar a nacionalidade, repassando o signal para poder cancelar
    const atoresDetalhados = await Promise.all(
      resultadosIniciais.map(async (ator) => {
        try {
          const respDetalhe = await fetch(`${BASE_URL}/person/${ator.id}?api_key=${API_KEY}&language=pt-BR`, { signal });
          if (!respDetalhe.ok) return { ...ator, place_of_birth: null };
          const dadosDetalhe = await respDetalhe.json();
          return {
            ...mapAtorBasico(ator),
            place_of_birth: dadosDetalhe.place_of_birth
          };
        } catch {
          return { ...mapAtorBasico(ator), place_of_birth: null };
        }
      })
    );

    return atoresDetalhados;
  },

  getDetalhesAtor: async (id, signal) => {
    const response = await fetch(`${BASE_URL}/person/${id}?api_key=${API_KEY}&language=pt-BR`, { signal });
    if (!response.ok) throw new Error('Falha ao carregar os dados do ator.');
    const data = await response.json();
    return {
      id: data.id,
      name: data.name,
      profile_path: data.profile_path,
      birthday: data.birthday,
      place_of_birth: data.place_of_birth,
      biography: data.biography
    };
  }
};