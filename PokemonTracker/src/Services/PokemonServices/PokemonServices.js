import { getTypeData } from "../PokemonApiServices/PokemonApiServices";
import {
  WIN_STRING_TYPE_MATCH,
  WIN_TYPE_MATCH,
  WIN_STRING_TYPE_PREVIOUS_WIN,
  WIN_TYPE_PREVIOUS_WIN,
  WIN_STRING_NEW_WIN,
  WIN_TYPE_NEW_WIN,
  WIN_STRING_TYPE_NO_ADVANTAGE,
  WIN_TYPE_NO_ADVANTAGE,
} from "../../constants";

// simple in-memory cache to avoid repeated network calls for the same type
const typeDataCache = new Map();

/**
 * Return the primary type string for a given pokemon object.
 * Accepts either the normalized shape returned by getPokemonById
 * or any object with a `types` array or `primaryType` field.
 *
 * @param {object} pokemon
 * @returns {string}
 */
function getPrimaryType(pokemon) {
  if (!pokemon) throw new Error("pokemon object is required");
  if (pokemon.primaryType) return pokemon.primaryType;
  if (Array.isArray(pokemon.types) && pokemon.types.length) {
    // some shapes use { types: ["fire", "flying"] }
    return pokemon.types[0];
  }
  throw new Error("unable to determine primary type from pokemon");
}

/**
 * Helper that fetches damage relations for a type and caches the result.
 */
async function fetchTypeData(type) {
  if (typeDataCache.has(type)) {
    return typeDataCache.get(type);
  }
  let data;
  try {
    data = await getTypeData(type);
  }
  catch(error) {
    console.error(error);
    throw error;
  }
  
  typeDataCache.set(type, data);
  return data;
}

/**
 * Compare two pokemon and determine which one has the type advantage.
 *
 * The return value is an object containing both a short identifier
 * (`win_t`) and a human–readable string (`win_s`) suitable for UI display.
 *
 * @param {object} previousPokemon
 * @param {object} currentPokemon
 * @returns {{win_s:string,win_t:string}}
 */
export async function comparePokemon(previousPokemon, currentPokemon) {
    let prevType, currType;
    try {
      prevType = getPrimaryType(previousPokemon);
      currType = getPrimaryType(currentPokemon);
    }
    catch(e) {
        console.error(e);
        return { 
                win_s: "error compearing types",
                win_t: null
               };
    }

  // quick path when both share the same type
  if (prevType === currType) {
    return {
      win_s: WIN_STRING_TYPE_MATCH,
      win_t: WIN_TYPE_MATCH,
    };
  }

  // fetch both type records in parallel and use the cached helper
  let currentTypeData, previousTypeData;
  try {
    [currentTypeData, previousTypeData] = await Promise.all([
      fetchTypeData(currType),
      fetchTypeData(prevType),
    ]);
 }
 catch(error) {
  console.error(error);
  return { 
                win_s: "error compearing types",
                win_t: null
               };
 }

  const currentStrongAgainst = currentTypeData.double_damage_to.map((t) => t.name);
  const previousStrongAgainst = previousTypeData.double_damage_to.map((t) => t.name);

  if (currentStrongAgainst.includes(prevType)) {
    return {
      win_s: WIN_STRING_NEW_WIN,
      win_t: WIN_TYPE_NEW_WIN,
    };
  }

  if (previousStrongAgainst.includes(currType)) {
    return {
      win_s: WIN_STRING_TYPE_PREVIOUS_WIN,
      win_t: WIN_TYPE_PREVIOUS_WIN,
    };
  }

  return {
    win_s: WIN_STRING_TYPE_NO_ADVANTAGE,
    win_t: WIN_TYPE_NO_ADVANTAGE,
  };
}

// exposed for testing/debugging; callers can clear the cache when needed
export function clearTypeCache() {
  typeDataCache.clear();
}
