import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { tmdbService } from '../services/api';

function DetalhesAtor() {
  const { id } = useParams();
  const [ator, setAtor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const obterDetalhes = async () => {
      try {
        setLoading(true);
        setErro(null);
        const dados = await tmdbService.getDetalhesAtor(id, controller.signal);
        setAtor(dados);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setErro('Não foi possível carregar os detalhes deste ator.');
        }
      } finally {
        setLoading(false);
      }
    };

    obterDetalhes();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (loading) return <p>Carregando perfil do ator...</p>;
  if (erro) return <p style={{ color: 'red' }}>{erro}</p>;
  if (!ator) return <p>Ator não encontrado.</p>;

  return (
    <div className="detalhes-ator-container">
      <div className="foto-perfil-detalhe">
        {ator.profile_path ? (
          <img 
            src={`https://image.tmdb.org/t/p/w300${ator.profile_path}`} 
            alt={ator.name} 
            style={{ borderRadius: '8px', maxWidth: '300px' }}
          />
        ) : (
          <div className="sem-foto" style={{ width: '300px', height: '450px', backgroundColor: '#cbd5e0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Sem Foto
          </div>
        )}
      </div>
      <div className="informacoes-ator" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2>{ator.name}</h2>
        <p><strong>Data de Nascimento:</strong> {ator.birthday || "Não informada"}</p>
        <p><strong>Local de Nascimento:</strong> {ator.place_of_birth || "Não informado"}</p>
        <p><strong>Biografia:</strong></p>
        <p className="biografia-texto" style={{ lineHeight: '1.6', textAlign: 'justify' }}>
          {ator.biography || "Biografia não disponível em português."}
        </p>
      </div>
    </div>
  );
}

export default DetalhesAtor;