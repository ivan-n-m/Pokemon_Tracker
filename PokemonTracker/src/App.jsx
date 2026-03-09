import { useState, useCallback } from 'react'
import PokemonCard from './components/PokemonCard/PokemonCard'
import './App.css'
import { getRandomPokemonId, getPokemonById } from './Services/PokemonApiServices/PokemonApiServices.js';
import { comparePokemon } from './Services/PokemonServices/PokemonServices.js';
import { WIN_STRING_TYPE_MATCH, WIN_TYPE_MATCH, WIN_TYPE_NEW_WIN, WIN_TYPE_PREVIOUS_WIN } from './constants.js';

// Simple sound effects using Web Audio API
let audioContext;
const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

const playSound = (frequency, duration, type = 'sine') => {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    // Ignore if Web Audio not supported
  }
};

const playClickSound = () => playSound(800, 0.1, 'square');
const playWinSound = () => playSound(600, 0.3, 'triangle');
const playLoseSound = () => playSound(300, 0.3, 'sawtooth');
const playMatchSound = () => playSound(400, 0.2, 'sine');

function App() {
  const [currentPokemon, setCurrentPokemon] = useState(null);
  const [previousPokemon, setPreviousPokemon] = useState(null);
  const [comparisonResult, setComparisonResult] = useState('');
  const [stats, setStats] = useState({
    typeMatches: 0,
    newWins: 0,
    previousWins: 0,
    totalComparisons: 0,
  });
  const [loading, setLoading] = useState(false);

  // Derived stats with percentages (recomputed each render – lightweight)
  const derivedStats = (() => {
    const total = stats.totalComparisons;
    return {
      ...stats,
      typeMatchesPercent: total > 0 ? ((stats.typeMatches / total) * 100).toFixed(1) : 0,
      newWinsPercent: total > 0 ? ((stats.newWins / total) * 100).toFixed(1) : 0,
      previousWinsPercent: total > 0 ? ((stats.previousWins / total) * 100).toFixed(1) : 0,
    };
  })();

  // Function for comparing pokemons
  const pokemonsDuel = async (previous, current) => {

    setComparisonResult('Comparison in progress...');
    let result;
    try {
      result = await comparePokemon(previous, current);
    } catch(error) {
      console.error(error);
      setComparisonResult("Error comparing pokemons!");
      playLoseSound(); // Error sound
      return;
    };

    setComparisonResult(result.win_s);

    switch(result.win_t) {
      case WIN_TYPE_MATCH:
        playMatchSound();
        setStats(prev => ({
          ...prev,
          typeMatches: prev.typeMatches + 1
        }));
        break;
      case WIN_TYPE_NEW_WIN:
        playWinSound();
        setStats(prev => ({
          ...prev,
          newWins: prev.newWins + 1
        }));
        break;
      case WIN_TYPE_PREVIOUS_WIN:
        playLoseSound();
        setStats(prev => ({
          ...prev,
          previousWins: prev.previousWins + 1
        }));
        break;
      default:
        break;
    }

    setStats(prev => ({
      ...prev,
      totalComparisons: prev.totalComparisons + 1,
    }));
  };

  // Function for loading a random pokemon
  const loadRandomPokemon = useCallback(async () => {
    playClickSound(); // Sound on button click
    setLoading(true);

    let pokemon;
    try {
      pokemon = await getPokemonById(getRandomPokemonId());
    }
    catch(error) {
      console.error('Failed to load Pokemon:', error);
      setComparisonResult('Failed to load Pokemon. Try again.');
      setLoading(false);
      return;
    }
    

    if (pokemon) {
      if (currentPokemon) {
        setPreviousPokemon(currentPokemon)
      }
      setCurrentPokemon(pokemon)
      
      if (currentPokemon) {
        pokemonsDuel(currentPokemon, pokemon);
      }
    }
    setLoading(false)
  }, [currentPokemon]);

 

  return (
    <div className="app">
      <h1>🎮 Pokemon Tracker</h1>
      
      <button 
        onClick={loadRandomPokemon}
        disabled={loading}
        className="load-button"
      >
        {loading ? 'Loading...' : 'Load Random Pokemon'}
        {loading && <div className="spinner"></div>}
      </button>

      <div className="comparison-container">
        <PokemonCard pokemon={previousPokemon} title="Previous Pokemon" />
        <PokemonCard pokemon={currentPokemon} title="Current Pokemon" />
      </div>

      {comparisonResult && (
        <div className="comparison-result">
          <h2>{comparisonResult}</h2>
        </div>
      )}

      <div className="stats">
        <h3>Stats</h3>
        <p>Type Matches: <strong>{derivedStats.typeMatches} ({derivedStats.typeMatchesPercent}%)</strong></p>
        <p>New Pokemon Wins: <strong>{derivedStats.newWins} ({derivedStats.newWinsPercent}%)</strong></p>
        <p>Previous Pokemon Wins: <strong>{derivedStats.previousWins} ({derivedStats.previousWinsPercent}%)</strong></p>
        <p>Total Comparisons: <strong>{derivedStats.totalComparisons}</strong></p>
      </div>
    </div>
  )
}

export default App
