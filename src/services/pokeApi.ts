export interface PokemonResult {
  name: string;
  url: string;
}

export interface PokeApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonResult[];
}

export async function getPokemons(
  limit = 24,
  offset = 0,
): Promise<PokeApiResponse> {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
  );

  if (!response.ok) {
    throw new Error("Error al obtener los pokemones");
  }

  return response.json();
}
