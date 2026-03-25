import { Pokemon } from "@/src/domain/pokemon";
import { getPokemonById } from "./get-pokemon-by-id";

export const getPokemonsByIds = async (ids: number[]): Promise<Pokemon[]> => {
  try {
    const pokemonPromises: Promise<Pokemon>[] = ids.map((id) =>
      getPokemonById(id),
    );

    return await Promise.all(pokemonPromises);
  } catch (error) {
    console.error(error);
    throw new Error(`Error getting pokemons by id: ${ids}`);
  }
};
