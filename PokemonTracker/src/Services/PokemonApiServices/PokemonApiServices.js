

export async function getPokemonById(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!res.ok) {
    // bubble up the status code so the caller has context
    throw new Error(`failed to fetch pokemon ${id}: ${res.status}`);
  }
  const data = await res.json();
  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    height: data.height,
    weight: data.weight,
    types: data.types.map((t) => t.type.name),
    primaryType: data.types[0].type.name,
  };
}

export function getRandomPokemonId() {
  return Math.floor(Math.random() * 1025) + 1;
}


// cache damage relations since type endpoints don't change often
const typeCache = new Map();

export async function getTypeData(type) {
  if (typeCache.has(type)) {
    return typeCache.get(type);
  }

  const response = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
  if (!response.ok) {
    throw new Error(`unable to fetch type ${type}: ${response.status}`);
  }
  const data = await response.json();
  const damage = data.damage_relations;
  typeCache.set(type, damage);
  return damage;
}

// exposed for testing/debugging; callers can clear the cache when needed
export function clearTypeCache() {
  typeCache.clear();
}