import PropTypes from 'prop-types';
import { memo } from 'react';
import './PokemonCard.css';

function PokemonCard({ pokemon, title }) {
  return (
    <div className={`pokemon-card ${pokemon ? 'flipped' : ''}`}>
      <div className="card-inner">
        <div className="card-front">
          <p>{title}</p>
        </div>
        <div className="card-back">
          {pokemon ? (
            <>
              <h2>{pokemon.name}</h2>
              <img
                src={pokemon.image}
                alt={pokemon.name}
                className="pokemon-image"
              />
              <div className="pokemon-info">
                <p><strong>Height:</strong> {pokemon.height / 10} m</p>
                <p><strong>Weight:</strong> {pokemon.weight / 10} kg</p>
                <p><strong>Type:</strong> {pokemon.types.join(', ')}</p>
              </div>
            </>
          ) : (
            <p>Loading...</p>
          )}
        </div>
      </div>
    </div>
  );
}

PokemonCard.propTypes = {
  pokemon: PropTypes.shape({
    name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    height: PropTypes.number.isRequired,
    weight: PropTypes.number.isRequired,
    types: PropTypes.arrayOf(PropTypes.string).isRequired,
  }),
  title: PropTypes.string.isRequired,
};

export default memo(PokemonCard);
