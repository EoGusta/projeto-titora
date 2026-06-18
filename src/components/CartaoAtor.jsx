import { Link } from 'react-router-dom';

function CartaoAtor({ ator }) {
  return (
    <Link to={`/ator/${ator.id}`} className="cartao-ator">
      {ator.profile_path ? (
        <img 
          src={`https://image.tmdb.org/t/p/w200${ator.profile_path}`} 
          alt={ator.name} 
        />
      ) : (
        <div className="sem-foto">Sem Foto</div>
      )}
      <h3>{ator.name}</h3>
    </Link>
  );
}

export default CartaoAtor;